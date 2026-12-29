const P=require('pptxgenjs');const {applyTheme}=require('/mnt/skills/public/pptx/scripts/apply_theme.js');
const THEME={name:'JB Seed',headFontFace:'Malgun Gothic',bodyFontFace:'Malgun Gothic',colors:{dk1:'22304A',lt1:'FFFFFF',dk2:'17386F',lt2:'EAF3FE',accent1:'2F6FC4',accent2:'D8405C',accent3:'F2C230',accent4:'E9F2CB',accent5:'4F7A3A',accent6:'5B6B85',hlink:'2F6FC4',folHlink:'5B6B85'}};
const p=new P();p.defineLayout({name:'A4P',width:8.27,height:11.69});p.layout='A4P';p.theme={headFontFace:THEME.headFontFace,bodyFontFace:THEME.bodyFontFace};
p.title='고객확인 시 실제소유자 확인 안내';p.lang='ko-KR';
const C=p.SchemeColor,NAVY=C.text2,INK=C.text1,WH=C.background1,SKY=C.background2,BLUE=C.accent1,RED=C.accent2,YEL=C.accent3,LIME=C.accent4,GRN=C.accent5,GRY=C.accent6;
const L=0.6,W=7.07,R=L+W;
const IMG={jb:['jb.png',342/397,'손을 흔드는 제이비'],cu:['cu.png',186/217,'정장을 입고 안내하는 제이비'],sd:['sd.png',156/192,'걸어가는 씨드']};
const ph=(name,type,x,y,w,h,o)=>({placeholder:{options:{name,type,x,y,w,h,margin:0,...o},text:''}});
p.defineSlideMaster({title:'COVER',background:{color:SKY},objects:[ph('title','title',L,1.75,W,2.0,{fontSize:42,bold:true,color:NAVY,align:'left',valign:'top'}),ph('sub','body',L,3.6,W,0.9,{fontSize:18,color:INK,align:'left',valign:'top'})]});
p.defineSlideMaster({title:'CONTENT',background:{color:WH},objects:[
 ph('label','body',L,0.6,5,0.32,{fontSize:13,bold:true,color:BLUE,align:'left',valign:'middle'}),
 ph('title','title',L,0.95,W,0.65,{fontSize:28,bold:true,color:NAVY,align:'left',valign:'middle'}),
 ph('lead','body',L,1.65,W,0.62,{fontSize:14,color:INK,align:'left',valign:'top'}),
 {text:{text:'고객확인 시 실제소유자 확인 안내',options:{x:L,y:11.12,w:5,h:0.25,fontSize:10,color:GRY,margin:0}}}],
 slideNumber:{x:R-0.6,y:11.15,w:0.6,h:0.25,fontSize:10,color:GRY,align:'right',margin:0}});
let s,n=0;const nm=t=>`${t} ${++n}`;
const box=(x,y,w,h,fill,o={})=>s.addShape(p.ShapeType.roundRect,{x,y,w,h,rectRadius:o.r??0.12,fill:{color:fill},line:o.line?{color:o.line,width:o.lw??1.25}:{type:'none'},objectName:nm('카드')});
const t=(txt,x,y,w,h,o={})=>s.addText(txt,{x,y,w,h,margin:0,isTextBox:true,fontSize:14,color:INK,valign:'top',align:'left',objectName:nm('글'),...o});
const img=(k,x,y,h)=>{const[f,r,a]=IMG[k];s.addImage({path:f,x,y,w:h*r,h,altText:a,objectName:nm('마스코트')});};
const chip=(txt,x,y,d,fill,col=WH,fs=16)=>s.addText(txt,{shape:p.ShapeType.ellipse,x,y,w:d,h:d,fill:{color:fill},color:col,bold:true,fontSize:fs,align:'center',valign:'middle',margin:0,objectName:nm('번호')});
const head=(txt,y,x=L)=>t(txt,x,y,W,0.35,{fontSize:18,bold:true,color:NAVY,valign:'middle'});
// 마스코트 말풍선
const tip=(k,y,h,title,body,fill=LIME)=>{const ih=h*(k==='sd'?0.86:1),iw=ih*IMG[k][1];img(k,L+(1.35-iw)/2,y+(h-ih),ih);
 tail(L+1.42,y+h/2-0.12,270,fill);box(L+1.6,y,W-1.6,h,fill,{r:0.18});
 t([{text:title,options:{bold:true,color:fill===LIME?GRN:NAVY,fontSize:15,breakLine:true}},{text:body,options:{fontSize:14}}],L+1.85,y+0.1,W-2.1,h-0.2,{valign:'middle'});};
const tail=(x,y,rot,f)=>s.addShape(p.ShapeType.triangle,{x:x-0.03,y,w:0.3,h:0.24,rotate:rot,fill:{color:f},line:{type:'none'},objectName:nm('말풍선 꼬리')});
const add=(m,sec,o)=>{s=p.addSlide({masterName:m,sectionTitle:sec});for(const k in o)s.addText(o[k],{placeholder:k});};
const cell=(x,o={})=>({text:x,options:{fontSize:13,color:INK,valign:'middle',margin:[0.04,0.1,0.04,0.1],border:[{type:'none'},{type:'none'},{type:'solid',pt:0.75,color:'C9D8EC'},{type:'none'}],...o}});
const hc=x=>cell(x,{bold:true,color:WH,fill:{color:NAVY}});

// 1 표지
p.addSection({title:'표지'});add('COVER','표지',{title:'고객확인 시\n실제소유자 확인 안내',sub:'법인 뒤에 있는 진짜 주인을 찾는 방법을\n제이비와 씨드가 단계별로 안내합니다.'});
s.addText('자금세탁방지 업무지식',{shape:p.ShapeType.roundRect,rectRadius:0.2,x:L,y:1.0,w:2.6,h:0.42,fill:{color:NAVY},color:WH,bold:true,fontSize:14,align:'center',valign:'middle',margin:0,objectName:'주제'});
s.addShape(p.ShapeType.ellipse,{x:0.75,y:8.75,w:6.8,h:0.95,fill:{color:LIME},line:{type:'none'},objectName:'바닥'});
img('jb',1.2,5.25,3.95);img('sd',5.2,7.35,1.9);
t('임직원 교육자료',L,10.45,4,0.3,{bold:true,color:NAVY});t('2026년 12월 기준',L,10.77,4,0.28,{fontSize:12,color:GRY});
s.addNotes('이 팜플릿은 법인·단체 고객의 실제소유자 확인을 다룹니다. 교육 시작 전에 "우리 거래처의 진짜 주인을 어떻게 확인했나요?"라고 물어보세요.');

// 2 개념
p.addSection({title:'본문'});
add('CONTENT','본문',{label:'01  개념과 시점',title:"실제소유자는 '사람'입니다",lead:'고객을 최종적으로 지배하거나 통제하는 자연인을 말합니다.'});
box(L,2.45,3.4,1.75,SKY);t('최대주주',L+0.25,2.65,2.9,0.35,{fontSize:18,bold:true,color:GRY});t('지분이 가장 많은 주주입니다. 개인일 수도, 다른 법인일 수도 있습니다.',L+0.25,3.08,2.9,1.05);
box(L+3.67,2.45,3.4,1.75,NAVY);t('실제소유자',L+3.92,2.65,2.9,0.35,{fontSize:18,bold:true,color:YEL});t('소유구조의 끝에서 고객을 지배하거나 통제하는 개인입니다. 법인은 될 수 없습니다.',L+3.92,3.08,2.9,1.05,{color:WH});
head('확인할 정보 세 가지',4.55);
['성명','생년월일','국적'].forEach((x,i)=>{const X=L+i*2.42;box(X,5.0,2.23,0.72,WH,{line:BLUE});chip(String(i+1),X+0.18,5.16,0.4,BLUE,WH,14);t(x,X+0.7,5.0,1.45,0.72,{fontSize:17,bold:true,color:NAVY,valign:'middle'});});
head('언제 확인하나요?',6.02);
s.addTable([[hc('거래'),hc('기준')],[cell('계좌 신규 개설',{bold:true}),cell('금액 무관 (대출 계약, 펀드 가입 등 포함)')],[cell('일회성 전신송금',{bold:true}),cell('100만원 또는 그에 상당하는 외화 이상')],[cell('일회성 외화표시 외국환거래',{bold:true}),cell('미화 1만 달러 상당액 이상')],[cell('그 밖의 일회성 거래',{bold:true}),cell('1,000만원 이상')]],{x:L,y:6.45,w:W,colW:[2.6,4.47],rowH:0.38,objectName:'확인 시점 표'});
t('일회성 거래: 계좌에 의하지 않은 거래. 동일인 명의로 7일간 합산한 금액이 1,000만원 또는 미화 1만 달러 상당액 이상인 경우도 포함합니다.',L,8.47,W,0.5,{fontSize:11,color:GRY});
tip('sd',9.25,1.5,'개인 고객은요?','보통 계좌 명의인을 실제소유자로 봅니다. 실제소유자가 따로 있다고 밝히거나 남을 대신한 거래로 의심되면 확인하세요.');
s.addNotes('강조점: 최대주주와 실제소유자는 다른 개념입니다. 개인 고객의 실제소유자가 따로 있으면 실지명의를 확인하고 외국인이면 국적도 확인합니다.\n근거: 특정금융정보법 제5조의2, 시행령 제10조의3·제10조의5. 교재 342~345, 371, 387~390쪽.');

// 3 3단계
add('CONTENT','본문',{label:'02  확인 순서',title:'법인은 3단계로 확인합니다',lead:'앞 단계에서 해당하는 사람을 확인할 수 없을 때만 다음 단계로 넘어갑니다.'});
const st=(y,h,no,f,ti,bo,dark)=>{box(L,y,W,h,f);chip(no,L+0.25,y+(h-0.8)/2,0.8,dark?YEL:NAVY,dark?NAVY:WH,26);t(ti,L+1.35,y+0.16,W-1.6,0.38,{fontSize:19,bold:true,color:dark?WH:NAVY,valign:'middle'});t(bo,L+1.35,y+0.6,W-1.6,h-0.72,{color:dark?WH:INK});};
const ar=(y,x)=>{s.addShape(p.ShapeType.downArrow,{x:L+0.45,y:y+0.06,w:0.4,h:0.34,fill:{color:RED},line:{type:'none'},objectName:nm('화살표')});t(x,L+1.35,y,W-1.6,0.46,{fontSize:13,bold:true,color:RED,valign:'middle'});};
st(2.35,1.3,'1',NAVY,'25% 이상 지분을 가진 사람','의결권 있는 발행주식 총수(출자총액 포함)의 25% 이상을 소유한 사람입니다.',true);
ar(3.65,'확인할 수 없으면');
st(4.11,1.75,'2',SKY,'다음 중 하나에 해당하는 사람',[{text:'지분이 가장 많은 주주 등',options:{bullet:{indent:14},breakLine:true,paraSpaceAfter:3}},{text:'대표자나 임원 등의 과반수를 선임한 주주 등',options:{bullet:{indent:14},breakLine:true,paraSpaceAfter:3}},{text:'위 두 경우와 명백히 다른, 사실상 지배하는 사람',options:{bullet:{indent:14}}}]);
ar(5.86,'확인할 수 없으면');
st(6.32,1.15,'3',SKY,'법인 또는 단체의 대표자','1단계와 2단계를 모두 거친 뒤에만 선택합니다.');
box(L,7.8,W,1.32,WH,{line:BLUE});t('25% 이상 소유자가 여러 명이라면?',L+0.25,7.94,W-0.5,0.35,{fontSize:16,bold:true,color:NAVY,valign:'middle'});
t([{text:'지분이 가장 많은 사람',options:{bold:true}},{text:'을 기준으로 확인합니다. 자금세탁 방지를 위해 필요하면 전부 또는 일부를 확인할 수 있습니다.'}],L+0.25,8.36,W-0.5,0.68);
tip('jb',9.45,1.45,'대표자를 바로 입력하지 마세요','앞 단계를 건너뛰고 대표자를 실제소유자로 처리하면 적절하게 확인한 것으로 볼 수 없습니다.');
s.addNotes('질문 예시: "주주가 40%, 30%, 30%라면 누구를 확인할까요?" 답은 40% 주주입니다(유권해석 67번 취지). 필요하면 세 명 모두 확인할 수 있습니다.\n근거: 시행령 제10조의5 제2항, 제4항. 교재 388~391, 444쪽.');

// 4 추적
add('CONTENT','본문',{label:'03  주주가 법인일 때',title:'개인이 나올 때까지 추적합니다',lead:'법인 주주의 주주를 다시 확인하며, 개인이나 상장회사까지 올라갑니다.'});
head('연습 사례: 한빛상사(주)의 실제소유자는?',2.45);
box(L,2.95,W,3.5,SKY);
const nd=(a,b,x,y,w,f,c)=>{box(x,y,w,0.68,f,{r:0.08});t([{text:a,options:{bold:true,fontSize:14,breakLine:true}},{text:b,options:{fontSize:12}}],x,y,w,0.68,{align:'center',valign:'middle',color:c});};
const ln=(x1,y1,x2,y2,arrow)=>s.addShape(p.ShapeType.line,{x:Math.min(x1,x2),y:Math.min(y1,y2),w:Math.abs(x2-x1),h:Math.abs(y2-y1),line:{color:BLUE,width:1.75,...(arrow?{endArrowType:'triangle'}:{})},objectName:nm('연결선')});
// 연결선: 개인·법인 주주 → 고객
const c1=1.65,c2=3.9,c3=6.2;
ln(c1,4.95,c1,5.3);ln(c2,4.95,c2,5.3);ln(c3,4.95,c3,5.3);ln(c1,5.3,c3,5.3);ln(c2,5.3,c2,5.6,true);
ln(c2,3.83,c2,4.27,true);ln(5.58,3.83,5.58,4.05);ln(6.82,3.83,6.82,4.05);ln(5.58,4.05,6.82,4.05);ln(c3,4.05,c3,4.27,true);
nd('이바다','100%',c2-0.6,3.15,1.2,YEL,NAVY);nd('김하늘','50%',5.05,3.15,1.06,WH,INK);nd('이바다','50%',6.29,3.15,1.06,YEL,NAVY);
nd('김하늘','30%',c1-0.75,4.27,1.5,WH,INK);nd('가온(주)','40%',c2-0.75,4.27,1.5,BLUE,WH);nd('누리(주)','30%',c3-0.75,4.27,1.5,BLUE,WH);
nd('한빛상사(주)','우리 고객',c2-1.1,5.6,2.2,NAVY,WH);
const cc=(x,o)=>cell(x,{align:'center',...o});
s.addTable([[hc('사람'),{...hc('직접 지분')},hc('가온(주)를 통한 지분'),hc('누리(주)를 통한 지분'),hc('합계')].map(c=>({text:c.text,options:{...c.options,align:'center'}})),
[cc('김하늘',{bold:true}),cc('30%'),cc('0%'),cc('30% × 50% = 15%'),cc('45%',{bold:true})],
[cc('이바다',{bold:true}),cc('0%'),cc('40% × 100% = 40%'),cc('30% × 50% = 15%'),cc('55%',{bold:true,color:RED,fontSize:17})]],{x:L,y:6.75,w:W,colW:[0.95,1.05,2.1,2.0,0.97],rowH:0.42,objectName:'지분 계산 표'});
box(L,8.3,W,0.72,NAVY);t([{text:'정답은 이바다',options:{bold:true,color:YEL}},{text:'  직접 주주인 김하늘에서 멈추면 이바다를 놓칩니다.'}],L+0.25,8.3,W-0.5,0.72,{fontSize:15,color:WH,valign:'middle'});
tip('sd',9.3,1.55,'구조가 너무 복잡하다면','서로 출자해 개인이 보이지 않으면 실제로 통제하는 사람을 찾습니다. 뚜렷한 이유 없이 복잡하면 소유구조확인서를 요청하세요.');
s.addNotes('사례의 회사와 인물은 모두 가상입니다. 계산을 교육생이 직접 해 보게 한 뒤 표를 공개하면 좋습니다.\n참고: 시행령 제10조의5 제3항은 법인 주주의 지배자를 "확인할 수 있다"고 규정하며, 교재는 개인이나 상장회사가 나올 때까지 추적하도록 설명합니다. 교재 389~394쪽.');

// 5 서류
add('CONTENT','본문',{label:'04  확인 서류',title:'유형에 맞는 서류로 검증합니다',lead:'고객의 설명만 듣지 말고, 믿을 수 있고 독립적인 자료로 확인합니다.'});
const D=[['주식회사','주주명부, 주식등변동상황명세서'],['외부감사 대상 법인','감사보고서'],['유한회사','사원명부, 출자명세서'],['합명·합자회사','정관(사원명부)'],['사단·재단법인','정관, 법인등기부등본, 국세청 공익법인 공시'],['투자조합','정관, 등록원부, 출자자명세서'],['종교단체','회칙 또는 정관'],['특수목적법인(SPC)','출자자명부, 지배 법인의 유형별 서류'],['해외법인','해당 국가의 회사등록 사이트'],['상장회사·금융회사','한국거래소, 금융감독원 조회'],['공공단체','알리오 등 공공기관 공시 사이트']];
s.addTable([[hc('고객 유형'),hc('확인 서류 또는 조회처')],...D.map((r,i)=>r.map((x,j)=>cell(x,{bold:!j,fill:{color:i%2?SKY:WH}})))],{x:L,y:2.35,w:W,colW:[2.35,4.72],rowH:0.385,objectName:'확인 서류 표'});
head('서류를 볼 때 주의할 점',7.25);
[['주주명부','고객이 직접 내므로 사실과 다를 수 있습니다. 주식등변동상황명세서와 대조하세요.'],['신용정보회사 자료','활용할 수 있지만 최신 정보가 아닐 수 있습니다. 언제 기준의 정보인지 확인하세요.'],['법인등기부등본','임원은 알 수 있지만 주주는 나오지 않습니다. 지분은 다른 서류로 확인하세요.']].forEach((r,i)=>{const X=L+i*2.42;box(X,7.7,2.23,1.8,SKY);t(r[0],X+0.17,7.82,1.9,0.32,{fontSize:15,bold:true,color:NAVY,valign:'middle'});t(r[1],X+0.17,8.2,1.92,1.4,{fontSize:13});});
tip('cu',9.88,1.1,'주주 정보에 꼭 있어야 할 것','성명, 생년월일, 국적이 모두 있는지 확인하세요.',SKY);
s.addNotes('주식등변동상황명세서는 주주 변동이 있을 때 국세청에 제출하는 서류입니다. 교재는 고객의 세무사를 통해 받는 방법을 가장 객관적인 방법으로 소개합니다.\n근거: 업무규정 제41조. 교재 394~400쪽.');

// 6 면제
add('CONTENT','본문',{label:'05  면제 대상',title:'이름만 보고 면제하지 않습니다',lead:'정해진 유형만 면제할 수 있습니다. 증빙으로 확인하고 보관하세요.'});
head('확인을 면제할 수 있는 고객',2.45);
[['국가·지방자치단체','중앙행정기관, 광역·기초 지방자치단체'],['공공단체','공공기관, 정부출연연구기관, 지방공사·공단 등'],['다른 금융회사 등','가상자산사업자, 카지노사업자 등은 면제 제외'],['사업보고서 제출대상법인','자본시장법에 따라 공시하는 상장회사 등']].forEach((r,i)=>{const X=L+(i%2)*3.67,Y=2.95+Math.floor(i/2)*1.42;box(X,Y,3.4,1.24,SKY);chip(String(i+1),X+0.18,Y+0.17,0.42,BLUE,WH,15);t(r[0],X+0.72,Y+0.17,2.6,0.42,{fontSize:16,bold:true,color:NAVY,valign:'middle'});t(r[1],X+0.72,Y+0.62,2.55,0.56,{fontSize:13});});
head('자주 혼동하는 고객',5.95);
[['○○조합\n○○유한공사','이름 때문에 공공단체로 오해하기 쉽습니다. 알리오 등에서 확인되지 않고 설립 근거법도 불분명하면 면제하지 않습니다.'],['아파트 관리사무소','입주자대표회의 정관으로 의사결정권자를 확인합니다. 회계감사 결과는 K-apt에서 볼 수 있습니다.'],['비영리단체','설립목적을 먼저 확인합니다. 사단은 의사결정권자를, 재단은 출연인과 수혜자 등을 확인합니다.']].forEach((r,i)=>{const Y=6.42+i*0.98;box(L,Y,W,0.86,WH,{line:RED});t(r[0],L+0.2,Y,1.85,0.86,{fontSize:14,bold:true,color:RED,valign:'middle'});t(r[1],L+2.15,Y,W-2.35,0.86,{fontSize:13,valign:'middle'});});
tip('sd',9.5,1.4,'상장회사도 무조건 생략하지는 않아요','허위공시나 횡령·배임 같은 위험이 있는지 살펴보고, 은행이 정한 기준에 따라 판단하세요.');
s.addNotes('실제 지적 사례: 법인명으로 유추해 면제 처리한 경우. 교육생이 담당하는 거래처 중 혼동될 만한 이름이 있는지 이야기해 보세요.\n근거: 시행령 제10조의5 제5항. 교재 396~397, 400~401쪽.');

// 7 확인 불가·지적
add('CONTENT','본문',{label:'06  대응과 지적 사례',title:'확인이 안 되면 거래를 멈춥니다',lead:'고객이 자료를 내지 않거나 소유자를 확인할 수 없을 때는 상황에 맞게 조치합니다.'});
[['신규 고객','거래를 거절하고 의심거래보고 여부를 검토합니다.',NAVY],['기존 고객','거래관계를 종료하고 의심거래보고 여부를 검토합니다.',NAVY],['비밀누설 우려','고객확인을 계속하면 의심 사실이 드러날 수 있을 때는 절차를 중단하고 의심거래보고를 합니다.',RED]].forEach((r,i)=>{const X=L+i*2.42;box(X,2.4,2.23,2.05,r[2]);t(r[0],X+0.18,2.54,1.9,0.38,{fontSize:17,bold:true,color:r[2]===RED?WH:YEL,valign:'middle'});t(r[1],X+0.18,3.0,1.9,1.5,{color:WH});});
head('감독당국이 실제로 지적한 사례',4.85);
s.addTable([[hc('이렇게 처리해서 지적됐습니다'),hc('이렇게 처리하세요')],
['주주 서류를 받지 않고 대표자를 실제소유자로 입력','1·2단계를 먼저 확인하고 증빙을 보관'],
['면제 대상이 아닌 법인을 면제로 처리','면제 유형과 증빙을 대조'],
['주주명부와 실제소유자가 다른 것을 알고도 추가 확인을 소홀히 함','거래목적과 자금원천을 추가로 확인'],
['실제소유자를 확인하고도 전산에 입력하지 않음','확인한 즉시 전산에 입력'],
['실제소유자를 요주의인물 명단과 대조하지 않을 우려가 있음','대리인·실제소유자·대표자를 모두 대조']].map((r,i)=>i?r.map((x,j)=>cell(x,j?{bold:true,color:GRN,fill:{color:LIME}}:{})):r),{x:L,y:5.3,w:W,colW:[3.75,3.32],rowH:[0.4,0.58,0.58,0.58,0.58,0.58],objectName:'지적 사례 표'});
tip('cu',9.05,1.55,'의심거래보고 사실은 비밀입니다','보고하려 하거나 보고한 사실을 고객에게 알리면 안 됩니다. "의심거래로 보고됩니다"라는 안내도 하지 마세요.',SKY);
s.addNotes('법은 고객확인을 할 수 없으면 신규 거래를 거절하고 기존 거래를 종료하도록 정하고, 의심거래보고 여부를 검토하도록 합니다. 은행의 보고 경로는 내규에 따라 안내하세요.\n근거: 특정금융정보법 제4조 제6항, 제5조의2 제4항·제5항. 교재 386, 432, 437~438쪽.');

// 8 체크리스트
p.addSection({title:'점검'});
add('CONTENT','점검',{label:'07  체크리스트',title:'거래 전에 일곱 가지를 점검하세요',lead:'법인·단체 고객을 확인할 때마다 이 순서대로 표시해 보세요.'});
['면제 대상인지 증빙으로 확인했다','유형에 맞는 주주·출자자 서류를 받았다','25% 이상 지분을 가진 사람부터 확인했다','법인 주주는 개인이나 상장회사까지 추적했다','성명, 생년월일, 국적을 모두 확인했다','실제소유자를 요주의인물 명단과 대조했다','확인 결과를 전산에 입력하고 증빙을 보관했다'].forEach((x,i)=>{const Y=2.4+i*0.66;box(L,Y,W,0.56,i%2?WH:SKY,i%2?{line:SKY}:{});s.addShape(p.ShapeType.rect,{x:L+0.22,y:Y+0.14,w:0.28,h:0.28,fill:{color:WH},line:{color:BLUE,width:1.75},objectName:nm('체크칸')});t(x,L+0.75,Y,W-0.95,0.56,{fontSize:16,valign:'middle'});});
tail(L+4.05,7.9,90,LIME);box(L,7.3,4.1,1.45,LIME,{r:0.18});
t([{text:'하나라도 비어 있다면',options:{bold:true,color:GRN,fontSize:16,breakLine:true}},{text:'거래를 진행하기 전에 다시 확인하고, 자금세탁방지 담당자와 상의하세요.'}],L+0.25,7.4,3.6,1.25,{valign:'middle'});
img('jb',4.95,7.2,1.9);img('sd',6.72,8.05,1.05);
box(L,9.35,W,1.5,SKY);
t([{text:'근거와 출처',options:{bold:true,color:NAVY,fontSize:12,breakLine:true}},{text:'특정금융정보법 제4조, 제5조의2 / 같은 법 시행령 제10조의3, 제10조의5',options:{breakLine:true}},{text:'자금세탁방지 업무규정 제22조, 제23조, 제41조',options:{breakLine:true}},{text:'한국금융연수원, 『자금세탁방지』 제4판(임안나 저)',options:{breakLine:true}},{text:'2026년 12월 기준입니다. 사용 전에 최신 법령과 은행 내규를 확인하세요.'}],L+0.25,9.43,W-0.5,1.34,{fontSize:11,valign:'middle'});
s.addNotes('마무리: 실제 거래 한 건을 골라 체크리스트를 함께 채워 보세요.\n고객확인 관련 시행령 개정 내용(적정한 확인 의무, 강화된 고객확인 판단 기준)은 공포 6개월 후 시행 예정이므로, 2027년 2월 이후에 사용할 때는 최신 법령을 다시 확인하세요.');
(async()=>{await p.writeFile({fileName:'deck.pptx'});await applyTheme('deck.pptx',THEME);})();
