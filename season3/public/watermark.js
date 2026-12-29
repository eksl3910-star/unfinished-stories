/* 빌드 번호를 페이지에 적어 둔다(build 가 TUS_BUILD_ID 를 넣는다). 화면에는 보이지 않는다. */
(()=>{
const WM=Object.freeze({work:'unfinished-stories',owner:'unfinished-stories contributors',contact:'',origin:'https://example.com/',year:2026,build:typeof TUS_BUILD_ID!=='undefined'?TUS_BUILD_ID:'dev'});
try{Object.defineProperty(window,'__tusWatermark',{value:WM,enumerable:false});}catch(e){}
})();
