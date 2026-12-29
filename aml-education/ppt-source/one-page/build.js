const P=require('pptxgenjs');const {applyTheme}=require('/mnt/skills/public/pptx/scripts/apply_theme.js');
const THEME={name:'JB Seed',headFontFace:'Malgun Gothic',bodyFontFace:'Malgun Gothic',colors:{dk1:'22304A',lt1:'FFFFFF',dk2:'17386F',lt2:'EAF3FE',accent1:'2F6FC4',accent2:'D8405C',accent3:'F2C230',accent4:'E9F2CB',accent5:'4F7A3A',accent6:'5B6B85',hlink:'2F6FC4',folHlink:'5B6B85'}};
const p=new P();p.defineLayout({name:'A4P',width:8.27,height:11.69});p.layout='A4P';p.theme={headFontFace:THEME.headFontFace,bodyFontFace:THEME.bodyFontFace};
p.title='고객확인 시 실제소유자 확인 안내';p.lang='ko-KR';
const C=p.SchemeColor,NAVY=C.text2,INK=C.text1,WH=C.background1,SKY=C.background2,BLUE=C.accent1,RED=C.accent2,YEL=C.accent3,LIME=C.accent4,GRN=C.accent5,GRY=C.accent6;
const L=0.5,W=7.27,R=L+W;
const IMG={jb:['jb.png',342/397,'손을 흔드는 제이비'],cu:['cu.png',186/217,'정장을 입고 안내하는 제이비'],sd:['sd.png',156/192,'걸어가는 씨드']};
const ph=(name,type,x,y,w,h,o)=>({placeholder:{options:{name,type,x,y,w,h,margin:0,...o},text:''}});

p.defineSlideMaster({title:'ONEPAGE',background:{color:WH},objects:[
 {rect:{x:0,y:0,w:8.27,h:2.02,fill:{color:SKY},line:{type:'none'}}},
 ph('title','title',L,0.56,4.9,0.86,{fontSize:24,bold:true,color:NAVY,align:'left',valign:'middle'}),
 ph('sub','body',L,1.47,4.9,0.45,{fontSize:12,color:INK,align:'left',valign:'top'}),
 ph('src','body',L,11.12,W,0.36,{fontSize:9,color:GRY,align:'left',valign:'top'})]});
p.addSection({title:'안내'});
const s=p.addSlide({masterName:'ONEPAGE',sectionTitle:'안내'});
s.addText('고객확인 시\n실제소유자 확인 안내',{placeholder:'title'});
s.addText('실제소유자는 고객을 최종적으로 지배하거나 통제하는 사람입니다. 최대주주와 다를 수 있습니다.',{placeholder:'sub'});
s.addText('근거: 특정금융정보법 제4조·제5조의2, 시행령 제10조의3·제10조의5, 자금세탁방지 업무규정\n참고: 한국금융연수원 『자금세탁방지』 제4판. 2026년 12월 기준이며, 최신 법령과 은행 내규를 함께 확인하세요.',{placeholder:'src'});
const tx=(t,x,y,w,h,o={})=>s.addText(t,{x,y,w,h,margin:0,isTextBox:true,fontSize:12,color:INK,align:'left',valign:'middle',...o});
s.addText('자금세탁방지 업무지식',{shape:p.ShapeType.roundRect,rectRadius:0.14,x:L,y:0.22,w:1.75,h:0.28,fill:{color:NAVY},color:WH,bold:true,fontSize:11,align:'center',valign:'middle',margin:0,objectName:'주제'});
const im=(k,x,y,h)=>s.addImage({path:IMG[k][0],x,y,w:h*IMG[k][1],h,altText:IMG[k][2],objectName:IMG[k][2]});
im('jb',5.5,0.27,1.66);im('sd',6.95,0.96,0.97);
// 확인 정보
tx('확인할 정보',L,2.2,1.2,0.4,{bold:true,fontSize:14,color:NAVY});
['성명','생년월일','국적'].forEach((x,i)=>s.addText(x,{shape:p.ShapeType.roundRect,rectRadius:0.1,x:L+1.25+i*2.04,y:2.2,w:1.94,h:0.4,fill:{color:LIME},color:NAVY,bold:true,fontSize:14,align:'center',valign:'middle',margin:0,objectName:'확인 정보 '+(i+1)}));
// 본표
const G=[
['확인 시점',[['계좌 신규 개설','금액 무관 (대출 계약, 펀드 가입 등 포함)'],['일회성 거래','전신송금 100만원, 외화표시 외국환거래 미화 1만 달러,\n그 밖의 거래 1,000만원 이상 (7일 합산 포함)']]],
['법인·단체\n확인 순서',[['1단계','25% 이상 지분을 가진 사람'],['2단계','지분이 가장 많은 주주, 임원 등의 과반수를 선임한 주주,\n또는 사실상 지배하는 사람'],['3단계','대표자 (1·2단계에서 확인할 수 없을 때만)']]],
['판단 기준',[['여러 명일 때','지분이 가장 많은 사람을 기준으로 확인'],['주주가 법인일 때','개인이나 상장회사가 나올 때까지 추적']]],
['확인 서류',[['주식회사','주주명부, 주식등변동상황명세서'],['유한회사','사원명부, 출자명세서'],['사단·재단법인','정관, 법인등기부등본, 국세청 공익법인 공시'],['해외법인','해당 국가의 회사등록 사이트']]],
['면제 대상',[['면제 가능','국가·지방자치단체, 공공단체, 사업보고서 제출대상법인,\n다른 금융회사 등 (가상자산사업자, 카지노 등은 제외)'],['주의할 이름','○○조합, ○○유한공사는 이름이 아닌 증빙으로 판단']]],
['확인이\n안 될 때',[['신규 고객','거래 거절, 의심거래보고 검토'],['기존 고객','거래관계 종료, 의심거래보고 검토'],['비밀누설 우려','고객확인 절차를 중단하고 의심거래보고']]]];
const bd=(c,w)=>[{type:'none'},{type:'none'},{type:'solid',pt:w,color:c},{type:'none'}];
const rows=[],H=[];
const hd=x=>({text:x,options:{bold:true,color:WH,fill:{color:BLUE},align:'center',valign:'middle',fontSize:12,margin:[0.02,0.08,0.02,0.08]}});
rows.push([hd('구분'),hd('항목'),hd('확인할 내용')]);H.push(0.3);
G.forEach(([g,it],gi)=>it.forEach(([a,b],i)=>{const last=i===it.length-1,B=last?bd('17386F',1.25):bd('C9D8EC',0.75),step=gi===1;const r=[];
 if(!i)r.push({text:g,options:{rowspan:it.length,bold:true,fontSize:13,color:WH,fill:{color:NAVY},align:'center',valign:'middle',margin:[0.02,0.05,0.02,0.05],border:bd('FFFFFF',1.25)}});
 r.push({text:a,options:{bold:true,fontSize:12,color:step?C.accent2:NAVY,fill:{color:SKY},valign:'middle',margin:[0.02,0.08,0.02,0.12],border:B}},{text:b,options:{fontSize:12,color:INK,bold:step&&!i,valign:'middle',margin:[0.02,0.08,0.02,0.14],border:B}});
 rows.push(r);H.push(b.includes('\n')?0.53:0.345);}));
s.addTable(rows,{x:L,y:2.76,w:W,colW:[1.2,1.55,4.52],rowH:H,objectName:'실제소유자 확인 안내 표'});
const end=2.76+H.reduce((a,b)=>a+b,0);console.log('table end',end);
// 하단 주의
const y=end+0.22,h=10.98-y;
s.addShape(p.ShapeType.roundRect,{x:L,y,w:W,h,rectRadius:0.12,fill:{color:LIME},line:{type:'none'},objectName:'주의 카드'});
im('cu',L+0.2,y+0.12,h-0.24);
const X=L+0.2+(h-0.24)*IMG.cu[1]+0.25;
const li=[['대표자를 바로 입력','1·2단계를 먼저 확인하세요.'],['이름만 보고 면제','면제 유형과 증빙을 대조하세요.'],['전산 입력 누락','확인한 즉시 입력하고 증빙을 보관하세요.']];
tx('자주 지적되는 세 가지',X,y+0.12,L+W-X-0.2,0.28,{bold:true,fontSize:14,color:GRN});
tx(li.flatMap(([a,b],i)=>[{text:a,options:{bold:true,color:C.accent2,paraSpaceAfter:5}},{text:'  '+b,options:{breakLine:i<2,paraSpaceAfter:5}}]),X,y+0.43,L+W-X-0.2,h-0.55,{valign:'middle'});
s.addNotes('설명 순서: 확인할 정보 → 확인 시점 → 3단계 순서 → 판단 기준 → 서류 → 면제 → 확인이 안 될 때.\n질문 예시: "주주가 40%, 30%, 30%라면 누구를 확인할까요?" 답은 40% 주주입니다. 그 주주가 법인이면 그 법인의 주주를 다시 확인합니다.\n의심거래보고 사실은 고객에게 알리면 안 됩니다.\n자세한 사례와 연습 문제는 8쪽 팜플릿을 활용하세요.');
(async()=>{await p.writeFile({fileName:'deck.pptx'});await applyTheme('deck.pptx',THEME);})();
