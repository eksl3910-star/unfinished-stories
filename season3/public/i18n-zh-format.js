
function zhFormat(text,t){
 const s=text.trim();let m;
 if((m=s.match(/^배터리 (\d+)%$/)))return '电池 '+m[1]+'%';
 if((m=s.match(/^(.+) 폴더$/)))return t(m[1])+'文件夹';
 if((m=s.match(/^(.+) 위젯$/)))return t(m[1])+'小组件';
 if((m=s.match(/^([월화수목금토일])요일$/)))return '星期'+({월:'一',화:'二',수:'三',목:'四',금:'五',토:'六',일:'日'}[m[1]]);
 if(s.includes('\n'))return text.split('\n').map(t).join('\n');
 if((m=s.match(/^《(.*)》$/)))return '《'+t(m[1])+'》';
 if((m=s.match(/^(?:(\d+)년 )?(\d+)월 (\d+)일(?: ([월화수목금토일])요일)?$/)))return (m[1]?m[1]+'年':'')+m[2]+'月'+m[3]+'日'+(m[4]?' 星期'+({월:'一',화:'二',수:'三',목:'四',금:'五',토:'六',일:'日'}[m[4]]):'');
 if((m=s.match(/^(\d+)월$/)))return m[1]+'月';
 if((m=s.match(/^(\d+)일$/)))return m[1]+'日';
 if((m=s.match(/^(오전|오후)\s*(\d+:\d+)(.*)$/)))return (m[1]==='오전'?'上午':'下午')+m[2]+t(m[3]);
 if((m=s.match(/^(\d+(?:\.\d+)?)(천|만|분|시간|일)( 전)?$/)))return m[1]+({천:'千',만:'万',분:'分钟',시간:'小时',일:'天'}[m[2]])+(m[3]?'前':'');
 if((m=s.match(/^(\d+)개의 항목$/)))return m[1]+'个项目';
 if((m=s.match(/^댓글 (\d+)개 모두 보기$/)))return '查看全部'+m[1]+'条评论';
 if((m=s.match(/^엔딩 (\d+) \/ (\d+)$/)))return '结局 '+m[1]+' / '+m[2];
 if((m=s.match(/^사진 (\d+)장$/)))return m[1]+'张照片';
 if((m=s.match(/^(@[\w.]+ · )(.*)$/)))return m[1]+t(m[2]);
 return text;
}
