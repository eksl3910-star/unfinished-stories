

(()=>{if(window.TUS_STORY!==2)return;window.S2_GAME_TITLE='대사 783';
const SVv=()=>ST().s,T=()=>s2Truth(),by=o=>(o[T()]??o.def);

const S2_BASE={cheat:20,crop:15,family:10};
const S2_LEAN_SCENES=['S2-SB-01','S2-DH-01','S2-YJ-01','S2-SY-01'];
const S2_LEAN=[
 ['하ㅅㅂ',{cheat:25}],['대사 784',{family:12,crop:13}],['대사 785',{cheat:25}],['대사 786',{family:25}],['대사 787',{crop:25}],
 ['대사 788',{cheat:25}],['대사 789',{cheat:25}],['ㄴㄷ몰라',{cheat:25}],['대사 790',{crop:25}],['대사 791',{cheat:25}],
 ['대사 792',{family:25}],['대사 793',{family:25}],['아직',{crop:25}],['대사 794',{cheat:25}],
 ['대사 795',{crop:25}],['대사 796',{crop:25}],['대사 797',{cheat:25}],['대사 798',{crop:25}],

 ['대사 799',{crop:25}],['대사 800',{crop:25}],['대사 801',{crop:25}],['대사 802',{cheat:25}],['대사 803',{cheat:25}],
 ['대사 804',{family:12,crop:13}],['대사 805',{crop:25}],['대사 806',{family:25}],
 ['대사 807',{crop:25}],['대사 808',{crop:25}],['대사 809',{crop:25}],['대사 810',{cheat:25}],['대사 811',{crop:25}],['대사 812',{crop:25}],['대사 813',{family:12,crop:13}],
 ['대사 814',{cheat:25}],['대사 815',{family:25}],['대사 816',{crop:25}],['대사 817',{crop:25}],['ㅇㅎ',{cheat:25}],['ㅇㅋ',{cheat:25}],
 ['대사 818',{crop:25}],['대사 819',{cheat:25}],['대사 820',{crop:25}],

 ['대사 821',{family:60}],['대사 822',{cheat:60}],['[읽씹]',{cheat:60}],['대사 823',{cheat:60}],
 ['대사 824',{family:60}],['대사 825',{cheat:60}],['대사 826',{family:60}],

 ['대사 827',{cheat:25}],['대사 828',{cheat:25}],['대사 829',{cheat:25}],['대사 830',{cheat:25}],['대사 831',{cheat:60}],
 ['대사 832',{crop:25}],['대사 833',{crop:25}],['대사 834',{family:12,crop:13}],['대사 835',{crop:25}],
 ['대사 836',{crop:25}],['대사 837',{family:25}],['대사 838',{cheat:25}]];

const S2_LEAN_DEFAULT=null,S2_LEAN_DEFAULT_SY=null;
window.S2_LEAN=S2_LEAN;
const s2Norm=x=>String(x||'').replace(/입씹/g,'읽씹').replace(/[\s.,…·?!~'"]/g,'');
const s2ChoiceText=c=>s2Norm([typeof c.t==='string'?c.t:'',...(Array.isArray(c.more)?c.more:[])].join(''));
const s2LeanOf=(c,id)=>{const t=s2ChoiceText(c);if(!t)return null;const hit=S2_LEAN.find(([k])=>s2Norm(k)===t);return hit?hit[1]:(String(id).split('~')[0]==='S2-SY-01'?S2_LEAN_DEFAULT_SY:S2_LEAN_DEFAULT);};

const s2Weights=(s,extra,extraId)=>{const w={...S2_BASE};const add=(c,id)=>{const l=c&&s2LeanOf(c,id);if(l)for(const [k,v] of Object.entries(l))w[k]+=v;};
 for(const [id,n] of Object.entries(STORY_NODES)){if(!S2_LEAN_SCENES.includes(id.split('~')[0]))continue;const i=s.nodes?.[id]?.choice;if(i!=null)add(n.choices[i],id);}
 add(extra,extraId);const sum=w.cheat+w.crop+w.family;return {cheat:Math.round(w.cheat*100/sum),crop:Math.round(w.crop*100/sum),family:Math.round(w.family*100/sum),_w:w,_sum:sum};};
const s2Lead=p=>['crop','family'].reduce((a,b)=>p[b]>p[a]?b:a,'cheat');
const s2Draw=p=>{let r=Math.random()*p._sum;for(const k of ['cheat','crop','family']){r-=p._w[k];if(r<0)return k;}return 'cheat';};
function s2Lock(extra,extraId){const s=ST(),sv=s.s;if(sv.S2_TRUTH_LOCKED)return sv.S2_TRUTH;const p=s2Weights(s,extra,extraId);
 sv.S2_TRUTH=s2Draw(p);sv.S2_TRUTH_P={cheat:p.cheat,crop:p.crop,family:p.family};sv.S2_TRUTH_LOCKED=true;try{save();}catch(e){}return sv.S2_TRUTH;}

function s2Truth(){try{const s=ST(),sv=s.s;if(sv.S2_TRUTH_LOCKED&&sv.S2_TRUTH)return sv.S2_TRUTH;
 if((s.day||0)>=1)return s2Lock();sv.S2_TRUTH=s2Lead(s2Weights(s));return sv.S2_TRUTH;}catch(e){return 'cheat';}}
window.S2_TRUTH_ODDS=()=>s2Weights(ST());
const IMG_CROP='assets/story2/photo-crop.webp',IMG_FULL='assets/story2/photo-full.webp',IMG_FRIEND='assets/story2/friend-ig.webp';
window.S2_IMG={crop:IMG_CROP,full:IMG_FULL,friend:IMG_FRIEND};
const PHOTO_LINK={link:'https://x.com/i/status/1987442031',title:'대사 839',host:'x.com',post:'S2-X001'};

for(const k of Object.keys(STORY_NODES))delete STORY_NODES[k];
for(const k of Object.keys(STORY_DAYS))delete STORY_DAYS[k];
STORY_D0.splice(0,STORY_D0.length);
if(typeof STORY_CALLS!=='undefined')for(const k of Object.keys(STORY_CALLS))delete STORY_CALLS[k];
for(const k of Object.keys(END_META))delete END_META[k];
for(const k of Object.keys(END_SCENES))delete END_SCENES[k];
if(typeof END_TITLES!=='undefined')for(const k of Object.keys(END_TITLES))delete END_TITLES[k];

STORY_PAST.sy=STORY_PAST.sy.filter(x=>x[0]<0).concat([[0,'14:02','them','대사 840'],[0,'14:02','them','대사 841'],[0,'14:05','me','대사 842'],[0,'14:06','me','대사 843'],[0,'14:07','them','대사 844']]);
STORY_PAST.sb=(STORY_PAST.sb||[]).filter(x=>x[0]<0);

const N=(id,conv,at,lines,choices,extra={})=>{STORY_NODES[id]={conv,at,lines,choices,...extra};};

N('S2-SB-01','sb','21:42',['야','대사 845',PHOTO_LINK,'대사 846'],[
 {t:'대사 847',r:['ㅇㅇ…','대사 848',{img:IMG_CROP}],then:[
  {t:'대사 849',r:['??','대사 850','대사 851'],fx:{S2_SEEN:true}},
  {t:'대사 852',r:['ㅇㅇ 그치','대사 853','대사 854'],fx:{S2_SEEN:true}}]},
 {t:'대사 855',r:[{img:IMG_CROP},'대사 856','대사 857'],then:[
  {t:'대사 858',r:['대사 859','대사 860','대사 861'],fx:{S2_SEEN:true}},
  {t:'대사 862',r:['대사 863','대사 864'],fx:{S2_SEEN:true}}]},
 {t:'대사 865',r:['아니','대사 866',{img:IMG_CROP},'대사 867'],then:[
  {t:'대사 868',r:['ㅇㅇ','대사 869','바로'],fx:{S2_SEEN:true}},
  {t:'대사 870',r:['대사 871','대사 872'],fx:{S2_SEEN:true}}]},
 {t:'대사 873',r:['대사 874','대사 875',{img:IMG_CROP}],then:[
  {t:'대사 876',r:['대사 877','대사 878'],fx:{S2_SEEN:true}},
  {t:'대사 879',r:['대사 880','대사 881'],fx:{S2_SEEN:true,SY_TRUST:1}}]}
]);
N('S2-DH-01','dh','22:06',['야','대사 882','대사 883'],[
 {t:'대사 884',r:['헐','대사 885','대사 886'],fx:{DH_BOND:2},then:[
  {t:'대사 887',r:['대사 888','대사 889']},
  {t:'ㅇㅋ',r:['대사 890','대사 891']}]},
 {t:'대사 892',r:['대사 893','대사 894','대사 895'],fx:{DH_BOND:1}},
 {t:'대사 896',r:['대사 897','대사 898'],fx:{DH_BOND:1,S2_DH_ASK:true}},
 {t:'대사 899',r:['ㅇㅋ','대사 900'],fx:{PLAYER_BOUNDARY:1}}
]);
N('S2-YJ-01','yj','22:31',['대사 901','대사 902'],[
 {t:'아직',r:['대사 903','대사 904'],fx:{YJ_BOND:2},then:[
  {t:'대사 905',r:['대사 906','대사 907'],fx:{S2_DOUBT:1}},
  {t:'대사 908',r:['응','대사 909']}]},
 {t:'대사 797',r:['대사 322','대사 910'],fx:{YJ_BOND:1}},
 {t:'대사 911',r:['대사 912','대사 913'],fx:{YJ_BOND:1}},
 {t:'대사 914',r:['응','대사 915'],fx:{PLAYER_BOUNDARY:1}}
]);
N('S2-SY-01','sy','23:48',['미안','대사 916','대사 917','대사 918'],[
 {t:'대사 919',r:()=>by({cheat:['대사 920','대사 921'],family:['…그게','대사 922'],crop:['대사 923','대사 924']}),fx:{SY_RESP:1},then:[
  {t:'대사 925',r:['응','대사 926']},
  {t:'대사 927',r:['…알아','대사 928'],fx:{PLAYER_BOUNDARY:1}}]},
 {t:'대사 929',r:['응','대사 930','대사 931'],fx:{SY_TRUST:2}},
 {t:'대사 932',r:['ㅋㅋ…','대사 933','대사 934'],fx:{SY_TRUST:1}},
 {t:'대사 935',r:['…응','대사 936'],fx:{SY_TRUST:3,S2_SY01_SETTLED:true}},
 {t:'대사 937',r:['…','대사 938','대사 939'],fx:{PLAYER_BOUNDARY:2,SY_TRUST:-2,S2_SY01_SETTLED:true}},

 {t:'[읽씹]',r:['대사 940','대사 941'],fx:{PLAYER_BOUNDARY:1,SY_TRUST:-1}}
]);

N('S2-SB-02','sb','10:12',['대사 942','대사 943','대사 944'],[
 {t:'대사 945',r:['대사 946','대사 947'],then:[
  {t:'대사 948',r:['대사 949','대사 950'],fx:{S2_WANT_IG:true}},
  {t:'대사 951',r:['대사 952','대사 953']}]},
 {t:'대사 954',r:['대사 955','대사 956'],fx:{SY_TRUST:1}},
 {t:'대사 957',r:['대사 958','대사 959'],fx:{S2_PROTECT:1}},

 {t:'대사 960',r:['대사 961','대사 962'],fx:{SY_RESP:1},then:[

  {t:'대사 963',r:[]}],get hide(){return !!SVv().S2_SY01_SETTLED;}},
 {t:'대사 964',r:['그치','대사 965','대사 966']}
]);
N('S2-SY-02','sy','11:34',['대사 967','대사 968'],[
 {t:'대사 969',r:()=>by({cheat:['…응','대사 970'],family:['대사 971','대사 972'],crop:['응','대사 973']}),fx:{SY_RESP:1},then:[
  {t:'대사 974',r:()=>by({cheat:['대사 975','대사 976'],family:['대사 977','대사 978'],crop:['대사 979','대사 980']}),fx:{S2_HINT:1}},
  {t:'ㅇㅋ',r:['응','대사 981']},

  {t:'대사 982',r:['대사 983','대사 984','대사 985','대사 986','대사 987'],fx:{PLAYER_BOUNDARY:1,S2_HINT:1},get hide(){return T()!=='longhair';}}]},
 {t:'대사 988',r:['…알아','대사 989'],fx:{SY_RESP:2}},
 {t:'대사 990',r:['대사 991','미안'],fx:{PLAYER_BOUNDARY:1}},
 {t:'대사 992',r:['나는…','대사 993'],fx:{SY_TRUST:2}},
 {t:'ㅇ',r:['…','대사 994'],fx:{SY_TRUST:-1}}
]);
N('S2-DH-02','dh','13:05',['대사 995','대사 996','대사 997'],[
 {t:'대사 998',r:['ㅇㅇ','대사 999'],fx:{DH_BOND:2},then:[
  {t:'대사 1000',r:()=>by({cheat:['대사 1001','대사 1002'],family:['대사 1003','대사 1004'],crop:['대사 1005','대사 1006']}),fx:{S2_HINT:1}},
  {t:'대사 1007',r:['대사 1008']}]},
 {t:'대사 1009',r:['대사 1010','대사 1011'],fx:{DH_BOND:3}},
 {t:'대사 1012',r:['ㅇㅋㅇㅋ','대사 1013'],fx:{DH_BOND:-1}},
 {t:'대사 1014',r:()=>by({cheat:['몰라','대사 1015'],family:['대사 1016','대사 1017'],crop:['대사 1018','대사 1019']}),fx:{S2_HINT:1,DH_BOND:1}}
]);
N('S2-YJ-02','yj','15:20',['대사 177','대사 1020'],[
 {t:'아직',r:['먹어','대사 1021'],fx:{YJ_BOND:2}},
 {t:'대사 1022',r:['대사 1023','대사 1024'],fx:{YJ_BOND:1,SY_TRUST:1}},
 {t:'대사 1025',r:()=>by({cheat:['…없어','대사 1026'],family:['대사 1027','대사 1028'],crop:['대사 1029','대사 1030']}),fx:{S2_HINT:1,YJ_BOND:1}},
 {t:'대사 1031',r:['응','대사 1032'],fx:{YJ_BOND:1}}
]);
N('S2-SY-03','sy','22:10',['지금 통화 어려워서','대사 1033','대사 1034'],[
 {t:'대사 1035',r:['…','미안'],fx:{PLAYER_BOUNDARY:1},then:[
  {t:'대사 1036',r:()=>by({cheat:['…','대사 1037','대사 1038'],family:['대사 1039','대사 1040'],crop:['대사 1041','대사 1042']}),fx:{S2_TOLD:true},then:[
   {t:'…진짜?',r:()=>by({cheat:['응','…'],family:['응','대사 1043'],crop:['응','대사 1044']})},
   {t:'대사 1045',r:['미안','대사 1046']}]},
  {t:'됐어',r:['…응','대사 939']}]},
 {t:'대사 1047',r:['대사 322','대사 1048'],fx:{SY_TRUST:1}},
 {t:'너는?',r:['대사 1049','대사 1050'],fx:{SY_TRUST:1}},
 {t:'대사 1051',r:['…미안','대사 1052'],fx:{S2_DOUBT:1}},
 {t:'대사 1053',r:['…','응','대사 1054'],fx:{S2_BREAK_TALK:true,SY_TRUST:-2}}
]);

N('S2-SB-03','sb','11:02',()=>by({
 crop:['야','대사 1055','대사 1056','대사 1057','대사 1058'],
 def:['야','대사 1055','대사 1059','대사 1057','대사 1060','대사 1061']}),[
 {t:'대사 1062',r:['ㅇㅇ','대사 1063'],fx:{S2_WILL_LOOK:true}},
 {t:'대사 1064',r:['대사 1065','대사 1066'],fx:{S2_PROTECT:1}},
 {t:'대사 1067',r:['ㅇㅋ..','대사 1068'],fx:{SY_TRUST:1}},
 {t:'대사 1069',r:['대사 1070','대사 1071'],fx:{S2_DOUBT:1}}
]);
N('S2-SY-04','sy','14:30',()=>SVv().S2_ASK_SY?['대사 1072','대사 1073']:['대사 1074'],[
 {t:'대사 1075',r:()=>by({cheat:['…응','대사 1076','대사 1077','대사 1078'],family:['대사 1039','대사 1079','대사 1080'],crop:['대사 1081','대사 1082','대사 1083']}),fx:{S2_TOLD:true,SY_RESP:2},then:[
  {t:'대사 1084',r:()=>by({cheat:['미안','대사 1085'],family:['응','대사 1086'],crop:['응','대사 1087']}),fx:{SY_TRUST:1}},
  {t:'대사 1088',r:()=>by({cheat:['…','대사 1089'],family:['대사 1090','대사 1091'],crop:['대사 1092','대사 1093']}),fx:{S2_PROOF:true}}]},
 {t:'대사 1094',r:['…응','대사 1095'],fx:{PLAYER_BOUNDARY:1}},
 {t:'대사 1096',r:['대사 1097','대사 1098'],fx:{S2_BREAKUP:true,SY_TRUST:-5},then:[

  {t:'됐어',r:['대사 1099','대사 1100'],fx:{S2_BREAKUP:true},then:[
   {t:'대사 1101',r:()=>by({cheat:['대사 1102','대사 1103'],family:['대사 1039','대사 1104'],crop:['대사 1105','대사 1106']}),fx:{S2_TOLD:true}},
   {t:'대사 1107',r:[],fx:{S2_BREAKUP:true,S2_SELF_END:true}}]},
  {t:'대사 1108',r:()=>by({cheat:['대사 1102','대사 1103'],family:['대사 1039','대사 1104'],crop:['대사 1105','대사 1106']}),fx:{S2_TOLD:true}}]},
 {t:'난 너 믿어',r:['…','대사 930','대사 1109'],fx:{SY_TRUST:3}},
 {t:'대사 1110',r:()=>by({cheat:['…응','대사 1111'],family:['응','대사 1112'],crop:['응','대사 1113']}),fx:{S2_HINT:1}}
]);
N('S2-DH-03','dh','17:40',['야','대사 1114','대사 1115'],[
 {t:'대사 1116',r:['대사 1117','대사 1118'],fx:{DH_BOND:2}},
 {t:'대사 1119',r:['대사 1120','대사 1121'],fx:{DH_BOND:3},then:[
  {t:'대사 1122',r:['대사 1123'],fx:{DH_BOND:1}},
  {t:'대사 1124',r:['대사 1125']}]},
 {t:'대사 1126',r:['오','대사 1127'],then:[
  {t:'대사 1128',r:['ㅇㅋ','대사 1129']},
  {t:'대사 1130',r:['대사 322','대사 1131']}]},
 {t:'대사 1132',r:['ㅇㅋ','대사 1133'],fx:{DH_BOND:-1}}
]);
N('S2-YJ-03','yj','21:15',['대사 1134'],[
 {t:'대사 1135',r:['대사 1136','대사 1137'],fx:{YJ_BOND:2}},
 {t:'대사 1138',r:['대사 1139','대사 1140'],fx:{YJ_BOND:3}},
 {t:'대사 1141',r:['조금','대사 1142'],fx:{YJ_BOND:1}},
 {t:'잘게',r:['대사 1143'],fx:{YJ_BOND:1}}
]);

N('S2-SB-04','sb','12:20',()=>SVv().S2_BREAKUP?['대사 1144','대사 1145']:['대사 1146','대사 1147','대사 1148'],[
 {t:'대사 1149',r:['대사 1150','대사 1151'],then:[
  {t:'대사 1152',r:()=>by({cheat:['…진짜?','대사 1153'],family:['대사 1154','대사 1155'],crop:['대사 1156','대사 1157']}),fx:{S2_EXPOSE_IDEA:true}},
  {t:'대사 1158',r:['대사 1159']}]},
 {t:'대사 1160',r:['ㅇㅇ','대사 1161'],fx:{SY_RESP:1}},
 {t:'대사 1162',r:['대사 1163','대사 1164'],fx:{S2_DM_IDEA:true}},
 {t:'대사 1165',r:['ㅇㅇ 그래','폰 꺼'],fx:{S2_REST:true}}
]);
N('S2-SY-05','sy','19:05',()=>SVv().S2_BREAKUP?['대사 1166','대사 1167']:['대사 1168','대사 1169'],[
 {t:'대사 1170',r:()=>by({cheat:['대사 1171','대사 1172'],family:['대사 1173','대사 1174'],crop:['대사 1175','대사 1176']}),fx:{S2_HINT:1}},
 {t:'대사 1177',r:()=>by({cheat:['대사 1178','대사 1179'],family:['대사 1180','대사 1181'],crop:['대사 1182','대사 1183']}),fx:{SY_RESP:2,S2_TOLD:true}},
 {t:'대사 1184',r:['응','대사 930'],fx:{SY_TRUST:2}},
 {t:'이제 상관없어',r:['…','대사 1185'],fx:{PLAYER_BOUNDARY:2}}
]);
N('S2-DH-04','dh','21:30',['야','대사 1186'],[
 {t:'대사 1187',r:['그냥','대사 1188'],fx:{DH_BOND:2,DH_FUTURE_OPEN:true}},
 {t:'대사 1189',r:['ㅋㅋ 들킴','대사 1190'],fx:{DH_BOND:3,DH_FUTURE_OPEN:true}},
 {t:'대사 1191',r:['대사 1192','ㅋㅋ'],fx:{DH_BOND:1}},
 {t:'대사 1193',r:['대사 1194'],fx:{DH_BOND:-1}}
]);
N('S2-YJ-04','yj','22:20',['대사 1195','대사 1196'],[
 {t:'대사 1197',r:['대사 1198','대사 1199'],fx:{YJ_BOND:3,YJ_FUTURE_OPEN:true}},
 {t:'대사 1199',r:['…응','좋아'],fx:{YJ_BOND:3,YJ_FUTURE_OPEN:true}},
 {t:'대사 1200',r:['응','대사 1201'],fx:{YJ_BOND:1}},
 {t:'대사 975',r:['대사 1202'],fx:{YJ_BOND:1}}
]);

N('S2-SB-05','sb','15:02',['대사 1203','대사 1204','대사 1205','대사 1206'],[
 {t:'대사 1207',r:['대사 1208','대사 1209'],fx:{S2_GIFT:'wait'}},
 {t:'대사 1210',r:['…진심?','대사 1211'],fx:{S2_GIFT:'give',SY_TRUST:1}},
 {t:'대사 1212',r:['대사 1213','대사 1214'],fx:{S2_GIFT:'doubt'}},
 {t:'대사 1215',r:['ㅇㅋ','대사 1216','대사 1217'],fx:{S2_GIFT:'hide',PLAYER_BOUNDARY:1}}
]);
N('S2-SY-06','sy','15:40',()=>{const b=SVv().S2_BREAKUP;return by({
 cheat:b?['대사 1218','대사 1219','대사 1220','대사 1221','대사 1222']:['대사 1223','대사 1224','대사 1220','대사 1077','대사 1225','대사 1226'],
 family:b?['대사 1227','대사 1228','대사 1229','대사 1230']:['대사 1229','대사 1231','대사 1232','대사 1233','대사 1234'],
 crop:b?['대사 1235',{img:window.S2_IMG.full},'대사 1236','대사 1237']:['대사 1235',{img:window.S2_IMG.full},'대사 1236','대사 1238','대사 1234']});},[
 {t:'대사 1239',r:()=>by({cheat:['…응'],family:['응'],crop:['응']}),fx:{S2_LAST:'calm'}},
 {t:'대사 1240',r:['…','응','대사 1241'],fx:{S2_LAST:'end',S2_BREAKUP:true}},
 {t:'대사 1242',r:()=>by({cheat:['…응','대사 1085','대사 1222'],family:['…응','대사 1243'],crop:['응','대사 1244']}),fx:{S2_LAST:'again'}},
 {t:'대사 1245',r:()=>by({cheat:['…','그래','대사 1246'],family:['대사 1247','대사 1248'],crop:['대사 1249','대사 1250']}),fx:{S2_LAST:'expose'}},
 {t:'대사 1251',r:()=>by({cheat:['…응','대사 1252','대사 1253'],family:['…응','대사 1254','대사 1255'],crop:['응','대사 1256']}),fx:{S2_LAST:'her',S2_DM_HER:true}},

 {t:'대사 1257',r:()=>by({cheat:['…','응','대사 1258','대사 1222'],family:['…','대사 930','대사 1259'],crop:['대사 501','대사 1260']}),fx:{S2_LAST:'birthday'}}
]);
N('S2-DH-05','dh','18:30',['야','대사 1261','대사 1262'],[
 {t:'좋아',r:['ㅋㅋ 진짜?','대사 1263'],fx:{DOHUN_DATE_ACCEPTED:true}},
 {t:'대사 1264',r:['ㅇㅋ','대사 1265'],fx:{DOHUN_MISSED:true}},
 {t:'대사 1266',r:['ㅇㅋ','대사 1267'],fx:{DH_FRIEND_ONLY:true}}
]);
N('S2-YJ-05','yj','19:10',['대사 1268','대사 1269','둘이'],[
 {t:'대사 1270',r:['좋아','대사 1271'],fx:{YOUNGJAE_DATE_ACCEPTED:true}},
 {t:'대사 928',r:['응','대사 1272'],fx:{YOUNGJAE_MISSED:true}},
 {t:'대사 1273',r:['대사 1274','대사 1275'],fx:{YJ_FRIEND_ONLY:true}}
]);

{const ch=STORY_NODES['S2-SY-04'].choices[2];Object.defineProperty(ch,'hide',{configurable:true,enumerable:true,get(){return T()==='cheat';},set(v){}});}

{const ch=STORY_NODES['S2-SY-06'].choices[2];Object.defineProperty(ch,'hide',{configurable:true,enumerable:true,get(){return !!SVv().S2_SELF_END;},set(v){}});}

{const ch=STORY_NODES['S2-SY-06'].choices[2],t0=ch.t;Object.defineProperty(ch,'t',{configurable:true,enumerable:true,get(){return T()==='cheat'?'대사 1276':t0;},set(v){}});}

{const ch=STORY_NODES['S2-SY-06'].choices[5],t0=ch.t,f0=ch.fx;Object.defineProperty(ch,'t',{configurable:true,enumerable:true,get(){return T()==='cheat'?'대사 1277':t0;},set(v){}});
 Object.defineProperty(ch,'fx',{configurable:true,enumerable:true,get(){return T()==='cheat'?{S2_LAST:'end',S2_BREAKUP:true,S2_GIFT_THROWN:true}:f0;},set(v){}});}

const expand=(id,choices)=>choices.forEach((c,i)=>{if(c.m&&!c.more)c.more=c.m;if(!c.fx)c.fx={};if(!c.r)c.r=[];
 if(c.then&&!c.next){const sid=id+'~'+i;STORY_NODES[sid]={conv:STORY_NODES[id].conv,lines:[],small:true,choices:c.then};expand(sid,c.then);c.next=sid;c.delay=1;}});
for(const [id,n] of Object.entries(STORY_NODES))if(!id.includes('~'))expand(id,n.choices);

const READ_ONLY='[읽씹]',READ_LABEL='대사 1278',READ_WAIT=25000;
{const ch1=stChoose;stChoose=function(id,idx){const c=STORY_NODES[id]?.choices?.[idx];if(!c||String(c.t).trim()!==READ_ONLY)return ch1.apply(this,arguments);
 const p0=stPush;stPush=function(conv,who,text,...a){if(who==='me'&&String(text).trim()===READ_ONLY)return;return p0.call(this,conv,who,text,...a);};
 const conv=STORY_NODES[id].conv,log=()=>ST().log?.[conv]||[],n0=log().length;
 try{return ch1.apply(this,arguments);}finally{stPush=p0;

  for(const l of log().slice(n0))if(l.who==='them'){if(l.showAt)l.showAt+=READ_WAIT;if(l.at)l.at+=READ_WAIT;}try{save();}catch(e){}}};}
new MutationObserver(()=>{for(const b of document.querySelectorAll('[data-a="st-choose"]'))if(b.textContent.trim()===READ_ONLY)b.textContent=READ_LABEL;}).observe(document.documentElement,{childList:true,subtree:true});

window.S2_IMG.capture='assets/story2/sy-later-capture.webp';

{const ch0=stChoose;stChoose=function(id,idx){const c=STORY_NODES[id]?.choices?.[idx];if(c&&typeof c.r==='function'){const f=c.r;c.r=f();try{return ch0.apply(this,arguments);}finally{c.r=f;}}return ch0.apply(this,arguments);};}

STORY_D0.push(

 {id:'s2d0-sb',after:['start',60],node:'S2-SB-01'},
 {id:'s2d0-photo',after:['s2d0-sb',5],stage:1},
 {id:'s2d0-dh',after:['S2-SB-01',35],or:['s2d0-sb',120],node:'S2-DH-01'},
 {id:'s2d0-yj',after:['S2-DH-01',40],or:['s2d0-dh',120],node:'S2-YJ-01'},
 {id:'s2d0-sy',after:['S2-YJ-01',45],or:['s2d0-yj',150],node:'S2-SY-01'});
STORY_DAYS[0]={req:['S2-SB-01','S2-SY-01']};
STORY_DAYS[1]={start:'09:50',stage:2,req:['S2-SB-02','S2-SY-02','S2-SY-03'],events:[
 {id:'s2d1-notice',after:['day',10],clock:'10:00',banner:['weverse','TWS','대사 1279']},
 {id:'s2d1-sb',after:['s2d1-notice',20],node:'S2-SB-02'},
 {id:'s2d1-sy',after:['S2-SB-02',40],or:['s2d1-sb',130],node:'S2-SY-02'},
 {id:'s2d1-dh',after:['S2-SY-02',40],or:['s2d1-sy',130],node:'S2-DH-02'},
 {id:'s2d1-yj',after:['S2-DH-02',40],or:['s2d1-dh',130],node:'S2-YJ-02'},
 {id:'s2d1-sy2',after:['S2-YJ-02',50],or:['s2d1-yj',150],node:'S2-SY-03'}]};
STORY_DAYS[2]={start:'10:40',stage:2,req:['S2-SB-03','S2-SY-04'],events:[
 {id:'s2d2-sb',after:['day',20],node:'S2-SB-03'},
 {id:'s2d2-sy',after:['S2-SB-03',45],or:['s2d2-sb',150],node:'S2-SY-04'},
 {id:'s2d2-dh',after:['S2-SY-04',40],or:['s2d2-sy',130],node:'S2-DH-03'},
 {id:'s2d2-yj',after:['S2-DH-03',40],or:['s2d2-dh',130],node:'S2-YJ-03'}]};
STORY_DAYS[3]={start:'11:50',stage:2,req:['S2-SB-04','S2-SY-05'],events:[
 {id:'s2d3-sb',after:['day',20],node:'S2-SB-04'},
 {id:'s2d3-sy',after:['S2-SB-04',45],or:['s2d3-sb',150],node:'S2-SY-05'},
 {id:'s2d3-dh',after:['S2-SY-05',40],or:['s2d3-sy',130],node:'S2-DH-04'},
 {id:'s2d3-yj',after:['S2-DH-04',40],or:['s2d3-dh',130],node:'S2-YJ-04'}]};
STORY_DAYS[4]={start:'14:50',stage:2,req:[],events:[
 {id:'s2d4-sb',after:['day',15],node:'S2-SB-05'},
 {id:'s2d4-sy',after:['S2-SB-05',40],or:['s2d4-sb',150],node:'S2-SY-06'}]};

window.S2_YEAR=2028;window.S1_YEAR=2026;
const S2_START=S2_YEAR+'-11-03';window.TUS_START=S2_START;
stDayDate=function(off){return new Date(S2_YEAR,10,3+(Number(off)||0));};
{const fixStart=()=>{try{const s=ST();if(s&&s.startDate!==S2_START){s.startDate=S2_START;save();}}catch(e){}};fixStart();setTimeout(fixStart,1500);}

Object.assign(END_META,{
 'S2-END-01':['해피','대사 1280','대사 1281','#e3a6b4'],

 'S2-END-02':['해피','대사 1282','대사 1283','#7fb4d9'],
 'S2-END-03':['이별','대사 1284','대사 1285','#8d8d93'],
 'S2-END-04':['이별','폭로','대사 1286','#c46b5a'],
 'S2-END-05':['이별','대사 1287','대사 1288','#7fb6a3'],
 'S2-END-06':['이별','대사 1289','대사 1290','#e3b06b'],
 'S2-END-07':['새드','대사 1291','대사 1292','#6f7d8c'],
 'S2-END-08':['히든','대사 1293','대사 1294','#f0c35a'],
 'S2-END-09':['새드','대사 1295','대사 1296','#6f7d8c']});
for (const [id, meta] of Object.entries(END_META)) END_TITLES[id] = meta[1];
Object.assign(END_SCENES,{
 'S2-END-01':{conv:'sy',lines:['대사 1297','대사 1298','대사 1299']},
 'S2-END-02':{conv:'sy',lines:['대사 1300','대사 1301']},
 'S2-END-03':{conv:'sb',lines:()=>SVv().S2_GIFT_THROWN?['대사 1302','대사 1303','대사 1304']:['대사 1303','대사 1109','대사 1305','대사 1304']},
 'S2-END-04':{conv:'sb',lines:['대사 1306','대사 1307','대사 1308']},
 'S2-END-05':{conv:'dh',lines:['대사 1309','대사 1310']},
 'S2-END-06':{conv:'yj',lines:['대사 1311','대사 1312']},
 'S2-END-07':{conv:'sy',lines:['대사 1100','대사 1313']},
 'S2-END-08':{conv:'sb',lines:()=>['대사 1314',...by({cheat:['대사 1315','대사 1316'],family:['대사 1317','대사 1318'],crop:['대사 1319','대사 1320']})]},
});

{const r0=seRunEnding;seRunEnding=function(){const s=ST(),id=s.endingId,sc=END_SCENES[id];
 if(!sc||SVv().S2_LAST!=='expose'||s.ending)return r0.apply(this,arguments);
 delete END_SCENES[id];try{return r0.apply(this,arguments);}finally{END_SCENES[id]=sc;}};}

seChooseEnding=function(){const sv=SVv(),t=T(),last=sv.S2_LAST||'',broke=(!!sv.S2_BREAKUP&&!['again','birthday'].includes(last))||last==='end';

 if(sv.S2_SELF_END&&t!=='cheat')return 'S2-END-09';
 if(sv.S2_DM_HER)return 'S2-END-08';

 if(sv.S2_X_EXPOSE_AT)return 'S2-END-04';
 if(t==='cheat'&&last==='expose')return 'S2-END-04';
 if((broke||t==='cheat')&&sv.DOHUN_DATE_ACCEPTED)return 'S2-END-05';
 if((broke||t==='cheat')&&sv.YOUNGJAE_DATE_ACCEPTED)return 'S2-END-06';
 if(t==='cheat')return 'S2-END-03';
 if(broke)return 'S2-END-07';
 if(t==='crop')return 'S2-END-02';
 return 'S2-END-01';};

const BOND=22;

seEndingCheck=function(){const s=ST(),sv=SVv();if(s.ending||s.endingAt||s.day!==4)return;const ans=id=>s.nodes[id]?.answeredAt;
 if(!ans('S2-SY-06'))return;

 if(sv.S2_DM_HER&&!(window.S2_HER_DONE?.())&&Date.now()-ans('S2-SY-06')<480000)return;const free=sv.S2_BREAKUP||sv.S2_LAST==='end'||T()==='cheat';
 if(free&&!sv.S2_DM_HER&&sv.S2_LAST!=='expose'&&!sv.S2_SELF_END){
  if(!s.nodes['S2-DH-05']&&sv.DH_FUTURE_OPEN&&Number(sv.DH_BOND)>=BOND){stDeliver('S2-DH-05');return;}
  if(!s.nodes['S2-YJ-05']&&!sv.DOHUN_DATE_ACCEPTED&&sv.YJ_FUTURE_OPEN&&Number(sv.YJ_BOND)>=BOND&&(!s.nodes['S2-DH-05']||ans('S2-DH-05'))){stDeliver('S2-YJ-05');return;}
  if(['S2-DH-05','S2-YJ-05'].some(id=>s.nodes[id]&&!ans(id)))return;}
 s.endingAt=Date.now()+20000;s.endingId=seChooseEnding();save();};

sdDecide=function(){};

{const a0=stApply;stApply=function(){const r=a0.apply(this,arguments);s2Truth();return r;};}

{const c0=stChoose;stChoose=function(id,idx){if(String(id).split('~')[0]==='S2-SY-01'&&!ST().s.S2_TRUTH_LOCKED&&!ST().nodes?.[id]?.answeredAt){const c=STORY_NODES[id]?.choices?.[idx];if(c)s2Lock(c,id);}return c0.apply(this,arguments);};}
{const n0=sdNewDay;sdNewDay=function(){const r=n0.apply(this,arguments);s2Truth();try{save();}catch(e){}return r;};}

const boot=()=>{try{const sv=SVv();s2Truth();
 sv.IG_PROFILE_SEEN=true;sv.B_VISITED=true;sv.B_UNLOCKED=true;ST().fired['d1-call-sy']=ST().fired['d1-call-sy']||1;save();}catch(e){}};
boot();setTimeout(boot,1500);
window.S2_TRUTH=()=>T();
})();
