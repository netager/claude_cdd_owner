const P=require('pptxgenjs');const {applyTheme}=require('/mnt/skills/public/pptx/scripts/apply_theme.js');
const THEME={name:'JB Seed',headFontFace:'Malgun Gothic',bodyFontFace:'Malgun Gothic',colors:{dk1:'22304A',lt1:'FFFFFF',dk2:'17386F',lt2:'EAF3FE',accent1:'2F6FC4',accent2:'D8405C',accent3:'F2C230',accent4:'E9F2CB',accent5:'4F7A3A',accent6:'5B6B85',hlink:'2F6FC4',folHlink:'5B6B85'}};
const p=new P();p.defineLayout({name:'A4L',width:11.69,height:8.27});p.layout='A4L';p.theme={headFontFace:THEME.headFontFace,bodyFontFace:THEME.bodyFontFace};
p.title='법인·단체 실제소유자 확인 순서';p.lang='ko-KR';
const C=p.SchemeColor,NAVY=C.text2,INK=C.text1,WH=C.background1,SKY=C.background2,BLUE=C.accent1,RED=C.accent2,YEL=C.accent3,LIME=C.accent4,GRN=C.accent5,GRY=C.accent6;
const L=0.5,W=10.69,R=L+W;
const IMG={jb:['jb.png',342/397,'손을 흔드는 제이비'],cu:['cu.png',186/217,'정장을 입고 안내하는 제이비'],sd:['sd.png',156/192,'걸어가는 씨드']};
const ph=(name,type,x,y,w,h,o)=>({placeholder:{options:{name,type,x,y,w,h,margin:0,...o},text:''}});

p.defineSlideMaster({title:'WATERFALL',background:{color:WH},objects:[
 ph('title','title',L,0.28,9.2,0.5,{fontSize:27,bold:true,color:NAVY,align:'left',valign:'middle'}),
 ph('sub','body',L,0.79,9.2,0.3,{fontSize:14,color:INK,align:'left',valign:'middle'})]});
p.addSection({title:'확인 순서'});
const s=p.addSlide({masterName:'WATERFALL',sectionTitle:'확인 순서'});
s.addText('법인·단체 실제소유자 확인 순서',{placeholder:'title'});
s.addText('면제 대상이 아니면 1단계부터 확인하고, 해당자가 없을 때만 한 단계씩 내려갑니다.',{placeholder:'sub'});
const box=(x,y,w,h,f,nm,o={})=>s.addShape(p.ShapeType.roundRect,{x,y,w,h,rectRadius:0.12,fill:{color:f},line:o.line?{color:o.line,width:1.75}:{type:'none'},objectName:nm});
const tx=(t,x,y,w,h,o={})=>s.addText(t,{x,y,w,h,margin:0,isTextBox:true,fontSize:14,color:INK,align:'left',valign:'middle',...o});
const img=(k,x,y,h)=>s.addImage({path:IMG[k][0],x,y,w:h*IMG[k][1],h,altText:IMG[k][2],objectName:IMG[k][2]});
const SW=6.7,SH=0.98,ST=[
 {x:0.5,y:2.4,f:NAVY,c:WH,t:'25% 이상 지분을 가진 사람',b:'의결권 있는 발행주식 총수(출자총액 포함) 기준'},
 {x:1.7,y:3.7,f:BLUE,c:WH,t:'최대 지분 주주 또는 지배하는 사람',b:'① 지분이 가장 많은 주주  ② 대표자나 임원 등의 과반수를 선임한 주주\n③ ①·②와 명백히 다른 사실상 지배자'},
 {x:2.9,y:5.0,f:SKY,c:NAVY,t:'법인 또는 단체의 대표자',b:'1단계와 2단계를 모두 확인한 뒤에만 선택'}];
ST.forEach((r,i)=>{
 box(r.x,r.y,SW,SH,r.f,`${i+1}단계 카드`);
 s.addText([{text:String(i+1),options:{fontSize:26,bold:true,breakLine:true}},{text:'단계',options:{fontSize:11,bold:true}}],{shape:p.ShapeType.ellipse,x:r.x+0.17,y:r.y+0.07,w:0.84,h:0.84,fill:{color:i<2?YEL:NAVY},color:i<2?NAVY:WH,align:'center',valign:'middle',margin:0,objectName:`${i+1}단계 번호`});
 tx(r.t,r.x+1.27,r.y+0.1,SW-1.4,0.4,{fontSize:19,bold:true,color:r.c});
 tx(r.b,r.x+1.27,r.y+0.49,SW-1.4,0.42,{fontSize:i===1?12:13,color:i<2?WH:INK,valign:'top'});
 // 해당자 있음 → 오른쪽
 s.addShape(p.ShapeType.rightArrow,{x:r.x+SW+0.08,y:r.y+0.32,w:0.36,h:0.34,fill:{color:GRN},line:{type:'none'},objectName:`${i+1}단계 해당 화살표`});
 const px=r.x+SW+0.52,pw=i<2?2.05:11.19-px;
 box(px,r.y+0.09,pw,0.8,LIME,`${i+1}단계 결과`);
 tx(i<2?[{text:'해당자 있음',options:{bold:true,color:GRN,fontSize:15,breakLine:true}},{text:'아래 판단 기준 적용',options:{fontSize:12}}]:[{text:'대표자로',options:{breakLine:true}},{text:'확인'}],px,r.y+0.09,pw,0.8,{align:'center',...(i<2?{}:{bold:true,color:GRN,fontSize:14})});
 if(i<2){const ax=ST[i+1].x+0.43;s.addShape(p.ShapeType.downArrow,{x:ax,y:r.y+SH+0.03,w:0.4,h:0.26,fill:{color:RED},line:{type:'none'},objectName:`${i+2}단계로 내려가는 화살표`});tx('해당자를 확인할 수 없으면',ax+0.55,r.y+SH,3.2,0.32,{fontSize:13,bold:true,color:RED});}
});
img('jb',9.98,0.55,1.4);img('sd',1.35,5.0,0.98);
// 면제 대상 먼저 확인
const ey=1.2,eh=0.86;
box(L,ey,SW,eh,WH,'면제 대상 카드',{line:GRN});
s.addText('먼저\n확인',{shape:p.ShapeType.ellipse,x:L+0.21,y:ey+0.05,w:0.76,h:0.76,fill:{color:GRN},color:WH,bold:true,fontSize:13,align:'center',valign:'middle',margin:0,objectName:'먼저 확인'});
tx('면제 대상 고객인가요?',L+1.27,ey+0.06,SW-1.4,0.3,{fontSize:16,bold:true,color:GRN});
tx('① 국가·지방자치단체  ② 공공단체  ③ 사업보고서 제출대상법인\n④ 다른 금융회사 등 (가상자산사업자, 카지노사업자 등은 제외)',L+1.27,ey+0.37,SW-1.4,0.42,{fontSize:12,valign:'top'});
s.addShape(p.ShapeType.rightArrow,{x:L+SW+0.08,y:ey+0.26,w:0.36,h:0.34,fill:{color:GRN},line:{type:'none'},objectName:'면제 화살표'});
box(L+SW+0.52,ey+0.03,2.05,0.8,LIME,'면제 결과');
tx([{text:'확인 생략 가능',options:{bold:true,color:GRN,fontSize:15,breakLine:true}},{text:'증빙 확인 후 보관',options:{fontSize:12}}],L+SW+0.52,ey+0.03,2.05,0.8,{align:'center'});
s.addShape(p.ShapeType.downArrow,{x:L+0.39,y:ey+eh+0.04,w:0.4,h:0.26,fill:{color:RED},line:{type:'none'},objectName:'1단계로 내려가는 화살표'});
tx('면제 대상이 아니면',L+0.9,ey+eh+0.01,3.2,0.32,{fontSize:13,bold:true,color:RED});
// 판단 기준
const y=6.14,h=1.84;
s.addText('판단\n기준',{shape:p.ShapeType.roundRect,rectRadius:0.12,x:L,y,w:1.0,h,fill:{color:RED},color:WH,bold:true,fontSize:20,align:'center',valign:'middle',margin:0,objectName:'판단 기준'});
const x1=1.65,w1=3.1,x2=4.9,w2=6.29;
box(x1,y,w1,h,WH,'판단 기준 1',{line:RED});box(x2,y,w2,h,WH,'판단 기준 2',{line:RED});
tx('해당자가 여러 명이면',x1+0.2,y+0.09,w1-0.4,0.3,{fontSize:15,bold:true,color:RED});
tx([{text:'지분이 가장 많은 사람',options:{bold:true,color:NAVY}},{text:'을\n기준으로 확인'}],x1+0.2,y+0.41,w1-0.35,0.64,{fontSize:17,valign:'top'});
tx('자금세탁 방지를 위해 필요하면 전부 또는 일부를 확인할 수 있습니다.',x1+0.2,y+1.2,w1-0.4,0.52,{fontSize:12,valign:'top'});
tx('해당 주주가 법인이면',x2+0.2,y+0.09,w2-0.4,0.3,{fontSize:15,bold:true,color:RED});
tx([{text:'법인은 실제소유자가 될 수 없음',options:{bold:true,color:NAVY}},{text:' → 사람까지 추적'}],x2+0.2,y+0.39,w2-0.35,0.34,{fontSize:17});
// 예시 흐름
const fy=y+0.8,fh=0.38;
const pill=(t,x,w,f,c)=>s.addText(t,{shape:p.ShapeType.roundRect,rectRadius:0.08,x,y:fy,w,h:fh,fill:{color:f},color:c,bold:true,fontSize:12,align:'center',valign:'middle',margin:0,objectName:'예시 '+t});
const arr=x=>s.addShape(p.ShapeType.rightArrow,{x,y:fy+0.08,w:0.24,h:0.22,fill:{color:GRN},line:{type:'none'},objectName:'예시 화살표'});
tx('예시',x2+0.2,fy,0.42,fh,{fontSize:12,bold:true,color:GRY});
pill('고객 A사',x2+0.62,0.9,SKY,NAVY);arr(x2+1.56);pill('주주 B법인 60%',x2+1.84,1.45,BLUE,WH);arr(x2+3.33);pill('김하늘 100% = 실제소유자',x2+3.61,2.48,YEL,NAVY);
tx([{text:'상장회사가 나오면',options:{bold:true}},{text:' 추적을 멈추고, 입력 방법은 내규를 따릅니다.',options:{breakLine:true}},{text:'사람을 확인할 수 없으면',options:{bold:true}},{text:' 3단계로 내려가 고객 법인의 대표자를 확인합니다.'}],x2+0.2,y+1.25,w2-0.35,0.52,{fontSize:12,paraSpaceAfter:3});
s.addNotes('읽는 순서: 먼저 면제 대상인지 증빙으로 확인합니다. 면제되면 실제소유자 확인만 생략하고, 법인명과 대표자 등 나머지 고객확인은 그대로 합니다. ○○조합, ○○유한공사처럼 이름만 보고 면제하지 않습니다. 상장회사도 위험이 있으면 은행 기준에 따라 확인합니다.\n면제 대상이 아니면 1단계로 갑니다. 1단계에서 해당자가 있으면 아래 판단 기준으로 가고, 확인할 수 없을 때만 2단계, 3단계로 내려갑니다.\n주주 여러 명 예시: 40%, 30%, 30%라면 40% 주주를 기준으로 확인합니다.\n법인 주주 예시: 고객 A사의 최대주주가 B법인(60%)이고 B법인을 김하늘이 100% 소유하면, 실제소유자는 B법인이 아니라 김하늘입니다(가상 사례). 25% 이상 소유자가 없으면 최대 지분 주주, 임원 등의 과반수를 선임한 주주, 사실상 지배자 순으로 살펴보고, 또 법인이 나오면 반복합니다.\n상장회사에서 추적을 멈춘 경우의 전산 입력 방법은 교재에 없으므로 은행 내규를 확인합니다. 소유구조가 이유 없이 복잡하면 거래 거절과 의심거래보고를 검토합니다.\n한 사람이 직접 지분과 법인을 통한 지분을 함께 가지고 있으면 합산해서 비교합니다.\n참고: 시행령은 법인 주주의 지배자를 "확인할 수 있다"고 규정하고, 교재는 개인이나 상장회사가 나올 때까지 추적하도록 설명합니다.\n근거: 특정금융정보법 시행령 제10조의5 제2항~제5항. 한국금융연수원 『자금세탁방지』 제4판 388~393, 400~401쪽.');
(async()=>{await p.writeFile({fileName:'deck.pptx'});await applyTheme('deck.pptx',THEME);})();
