const PREFIX='/X';
export const isMounted=path=>path===PREFIX||path.startsWith(PREFIX+'/');
export function rewriteText(text,html=false){
  text=text.replace(/(["'`])\/(api|media|assets)\//g,(_,quote,folder)=>quote+PREFIX+'/'+folder+'/');
  text=text.replace(/location\.origin\s*\+\s*(['"])\/\1/g,"location.origin+'/X/'");
  return html?text.replace(/<head(?:\s[^>]*)?>/i,match=>match+'<base href="/X/">'):text;
}
async function boundedText(response){
  const reader=response.body?.getReader();if(!reader)return '';
  const decoder=new TextDecoder();let text='',size=0;
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>4*1024*1024){await reader.cancel();throw Error('Mounted text asset exceeds 4MiB');}text+=decoder.decode(value,{stream:true});}
  return text+decoder.decode();
}
/* (2026-11-15) scripts and stylesheets are rewritten as they stream, a line at a time, instead of read whole: the season-2 bundle
   was 4,000,110 bytes against the 4 MiB read limit above, and one more file in it would have answered 500 to every season-2 start.
   A cut is made only after a newline, and not while the text before it ends in "location.origin" (that rewrite may span a newline). */
function rewriteStream(body){
  const dec=new TextDecoder(),enc=new TextEncoder();let carry='';
  return body.pipeThrough(new TransformStream({
    transform(chunk,out){carry+=dec.decode(chunk,{stream:true});const cut=carry.lastIndexOf('\n')+1;
      if(!cut||/location\.origin[\s+]*$/.test(carry.slice(0,cut)))return;out.enqueue(enc.encode(rewriteText(carry.slice(0,cut))));carry=carry.slice(cut);},
    flush(out){carry+=dec.decode();if(carry)out.enqueue(enc.encode(rewriteText(carry)));}
  }));
}
export async function serveMounted(request,env,ctx,application){
  const original=new URL(request.url);
  if(original.hostname==='three-unfinished-stories.example.workers.dev'){
    const target=new URL('https://example.com');
    target.pathname=isMounted(original.pathname)?original.pathname:PREFIX+original.pathname;
    if(target.pathname===PREFIX||target.pathname===PREFIX+'/index.html')target.pathname=PREFIX+'/';
    target.search=original.search;
    return new Response(null,{status:308,headers:{Location:target.href,'Cache-Control':'public, max-age=300'}});
  }
  if(!isMounted(original.pathname))return application.fetch(request,env,ctx);
  if(original.pathname===PREFIX){const target=new URL(request.url);target.pathname=PREFIX+'/';return new Response(null,{status:308,headers:{Location:target.href,'Cache-Control':'no-store'}});}
  const internal=new URL(request.url);internal.pathname=internal.pathname.slice(PREFIX.length)||'/';
  const forwarded=new Request(internal,request);
  // Transformed text has its own URL; upstream validators must not skip its body.
  forwarded.headers.delete('If-None-Match');forwarded.headers.delete('If-Modified-Since');
  const response=await application.fetch(forwarded,env,ctx),headers=new Headers(response.headers);
  const location=headers.get('Location');
  if(location){const target=new URL(location,internal);if(target.origin===internal.origin&&!isMounted(target.pathname)){target.pathname=PREFIX+target.pathname;headers.set('Location',target.href);}}
  const type=headers.get('Content-Type')||'';
  if(request.method==='HEAD'&&/text\/html|(?:text|application)\/(?:javascript|x-javascript)|text\/css/.test(type))for(const name of ['Content-Length','Content-Encoding','ETag'])headers.delete(name);
  if(request.method==='GET'&&response.status===200&&/text\/html|(?:text|application)\/(?:javascript|x-javascript)|text\/css/.test(type)){
    const html=type.includes('text/html');
    const body=html?rewriteText(await boundedText(response),true):response.body?rewriteStream(response.body):'';
    for(const name of ['Content-Length','Content-Encoding','ETag','Content-MD5'])headers.delete(name);
    if(type.includes('text/html'))headers.set('Cache-Control','no-cache');
    /* (2026-11-15: hundreds of boot-stall/boot-fail reports a day, every language) the game's bundles and stylesheet carry their content's
       hash in the name (app.*.js, app2.*.js, g.*.js, app.*.css): a new build is a new name, so a phone may keep them — a second visit
       then starts at once instead of downloading the whole game again (they were sent with max-age=0 and no validator) */
    if(/^\/(?:app2?|g)\.[0-9a-f]{10}\.(?:js|css)$/.test(internal.pathname))headers.set('Cache-Control','public, max-age=31536000, immutable');
    return new Response(body,{status:response.status,headers});
  }
  /* audio and video assets answer a Range request with 206: the cached static files came back as a full 200, and iPhone Safari
     will not play a recording or a video (call voices, short YouTube clips, Instagram reels) unless byte ranges are answered.
     The static-asset response often has no Content-Length, so the body is read up to 12 MB to know its size; a bigger file
     (the 22–25 MB fallback copies of the long videos, which normally come from R2 /media) is passed on whole as before. */
  if(request.method==='GET'&&response.status===200&&/^(?:audio|video)\//.test(type)&&request.headers.get('Range')&&response.body){
    const LIMIT=12*1024*1024,declared=Number(response.headers.get('Content-Length'))||0;
    if(!declared||declared<=LIMIT){
      const reader=response.body.getReader(),chunks=[];let read=0,over=false;
      while(true){const {done,value}=await reader.read();if(done)break;chunks.push(value);read+=value.byteLength;if(read>LIMIT){over=true;break;}}
      if(over){headers.set('Accept-Ranges','none');const rest=new ReadableStream({start(c){for(const x of chunks)c.enqueue(x);},async pull(c){const {done,value}=await reader.read();if(done)c.close();else c.enqueue(value);},cancel(){reader.cancel();}});return new Response(rest,{status:200,headers});}
      const all=new Uint8Array(read);{let o=0;for(const x of chunks){all.set(x,o);o+=x.byteLength;}}const size=read;
      const m=/^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range').trim());
      let start=null,end=null;
      if(m&&(m[1]||m[2])){if(m[1]===''){const n=Number(m[2]);start=Math.max(0,size-n);end=size-1;}else{start=Number(m[1]);end=m[2]===''?size-1:Math.min(size-1,Number(m[2]));}}
      if(start===null||start>end||start>=size){headers.set('Content-Range',`bytes */${size}`);headers.set('Accept-Ranges','bytes');headers.set('Content-Length','0');return new Response(null,{status:416,headers});}
      const part=all.subarray(start,end+1);
      headers.set('Content-Range',`bytes ${start}-${end}/${size}`);headers.set('Accept-Ranges','bytes');headers.set('Content-Length',String(part.byteLength));
      return new Response(part,{status:206,headers});
    }
  }
  if(/^(?:audio|video)\//.test(type))headers.set('Accept-Ranges','bytes');
  return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
}
