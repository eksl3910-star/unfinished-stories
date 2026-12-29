// Initial Chinese batch: formatting, canonical story preservation and locale-specific boot.
const assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
if(process.argv[2]==='--locale'){
 const {run}=require('./verify-story.cjs');
 const locale=process.env.STORY_TEST_LOCALE;
 assert.equal(run('I18N.locale'),locale);
 const snapshot=run('JSON.stringify({titles:END_TITLES,node:STORY_NODES["KY-101"],patch:STORY_PATCH})');
 if(locale==='zh-CN'){
  for(const [source,want]of [['시작하기','开始'],['위 내용을 이해했습니다','我已理解以上内容'],['오후 3:12','下午3:12'],['2026년 11월 6일 금요일','2026年11月6日 星期五'],['댓글 25개 모두 보기','查看全部25条评论'],['엔딩 2 / 9','结局 2 / 9'],['사진 3장','3张照片']])assert.equal(run(`I18N.t(${JSON.stringify(source)})`),want);
  run(`state.name='신유'`);assert.equal(run(`I18N.t(state.name)`),'신유');
  assert.equal(run(`Object.keys(ZH_CALL_CAPTIONS).length`),3);
  assert.equal(run(`Object.values(ZH_CN).some(s=>/[가-힣ㄱ-ㅎㅏ-ㅣぁ-ゖァ-ヺ]/.test(s))`),false,'Chinese dictionary has no Korean or kana values');
  assert.equal(run(`I18N.t('비공식 가상 팬 픽션')`),'非官方虚构同人故事');
  run(`current='photo'`);assert.equal(run(`I18N.t('정보')`),'信息');
  run(`current='settings'`);assert.equal(run(`I18N.t('정보')`),'关于本机');
  assert.equal(run(`I18N.t('금요일')`),'星期五');
  assert.equal(run(`I18N.t('도구 폴더')`),'工具文件夹');
 }
 console.log('SNAPSHOT '+snapshot);return;
}
let original;
for(const locale of ['ko','ja','zh-CN']){
 const output=execFileSync(process.execPath,[__filename,'--locale'],{encoding:'utf8',env:{...process.env,STORY_TEST_LOCALE:locale}});
 const snapshot=output.split('\n').find(l=>l.startsWith('SNAPSHOT '));
 if(original)assert.equal(snapshot,original);else original=snapshot;
 console.log('PASS '+locale+': boot, original story/patch preserved'+(locale==='zh-CN'?', Chinese formatting and captions':''));
}
