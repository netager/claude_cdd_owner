const P=require('pptxgenjs');const {applyTheme}=require('/mnt/skills/public/pptx/scripts/apply_theme.js');
const THEME={name:'JB Seed',headFontFace:'Malgun Gothic',bodyFontFace:'Malgun Gothic',colors:{dk1:'22304A',lt1:'FFFFFF',dk2:'17386F',lt2:'EAF3FE',accent1:'2F6FC4',accent2:'D8405C',accent3:'F2C230',accent4:'E9F2CB',accent5:'4F7A3A',accent6:'5B6B85',hlink:'2F6FC4',folHlink:'5B6B85'}};
const p=new P();p.defineLayout({name:'A4L',width:11.69,height:8.27});p.layout='A4L';p.theme={headFontFace:THEME.headFontFace,bodyFontFace:THEME.bodyFontFace};
p.title='법인·단체 실제소유자 확인 순서';p.lang='ko-KR';
const C=p.SchemeColor,NAVY=C.text2,INK=C.text1,WH=C.background1,SKY=C.background2,BLUE=C.accent1,RED=C.accent2,YEL=C.accent3,LIME=C.accent4,GRN=C.accent5,GRY=C.accent6;
const L=0.5,W=10.69,R=L+W;
const IMG={jb:['jb.png',342/397,'손을 흔드는 제이비'],cu:['cu.png',186/217,'정장을 입고 안내하는 제이비'],sd:['sd.png',156/192,'걸어가는 씨드']};
const ph=(name,type,x,y,w,h,o)=>({placeholder:{options:{name,type,x,y,w,h,margin:0,...o},text:''}});

p.defineSlideMaster({title:'WATERFALL',background:{color:WH},objects:[
 ph('title','title',L,0.4,8.6,0.6,{fontSize:30,bold:true,color:NAVY,align:'left',valign:'middle'}),
 ph('sub','body',L,1.03,8.6,0.35,{fontSize:15,color:INK,align:'left',valign:'middle'})]});
p.addSection({title:'확인 순서'});
const s=p.addSlide({masterName:'WATERFALL',sectionTitle:'확인 순서'});
s.addText('법인·단체 실제소유자 확인 순서',{placeholder:'title'});
s.addText('1단계부터 확인하고, 해당자가 없을 때만 한 단계씩 내려갑니다.',{placeholder:'sub'});
const box=(x,y,w,h,f,nm,o={})=>s.addShape(p.ShapeType.roundRect,{x,y,w,h,rectRadius:0.12,fill:{color:f},line:o.line?{color:o.line,width:1.75}:{type:'none'},objectName:nm});
const tx=(t,x,y,w,h,o={})=>s.addText(t,{x,y,w,h,margin:0,isTextBox:true,fontSize:14,color:INK,align:'left',valign:'middle',...o});
const img=(k,x,y,h)=>s.addImage({path:IMG[k][0],x,y,w:h*IMG[k][1],h,altText:IMG[k][2],objectName:IMG[k][2]});
const SW=6.0,SH=1.28,ST=[
 {x:0.5,y:1.5,f:NAVY,c:WH,t:'25% 이상 지분을 가진 사람',b:'의결권 있는 발행주식 총수(출자총액 포함) 기준'},
 {x:2.0,y:3.18,f:BLUE,c:WH,t:'최대 지분 주주 또는 지배하는 사람',b:'① 지분이 가장 많은 주주\n② 대표자나 임원 등의 과반수를 선임한 주주\n③ ①·②와 명백히 다른 사실상 지배자'},
 {x:3.5,y:4.86,f:SKY,c:NAVY,t:'법인 또는 단체의 대표자',b:'1단계와 2단계를 모두 확인한 뒤에만 선택'}];
ST.forEach((r,i)=>{
 box(r.x,r.y,SW,SH,r.f,`${i+1}단계 카드`);
 s.addText([{text:String(i+1),options:{fontSize:26,bold:true,breakLine:true}},{text:'단계',options:{fontSize:11,bold:true}}],{shape:p.ShapeType.ellipse,x:r.x+0.17,y:r.y+0.18,w:0.92,h:0.92,fill:{color:i<2?YEL:NAVY},color:i<2?NAVY:WH,align:'center',valign:'middle',margin:0,objectName:`${i+1}단계 번호`});
 tx(r.t,r.x+1.27,r.y+(i===1?0.09:0.24),SW-1.4,0.4,{fontSize:19,bold:true,color:r.c});
 tx(r.b,r.x+1.27,r.y+(i===1?0.49:0.67),SW-1.4,(i===1?0.72:0.4),{fontSize:13,color:i<2?WH:INK,valign:'top'});
 // 해당자 있음 → 오른쪽
 s.addShape(p.ShapeType.rightArrow,{x:r.x+SW+0.08,y:r.y+0.47,w:0.36,h:0.34,fill:{color:GRN},line:{type:'none'},objectName:`${i+1}단계 해당 화살표`});
 const px=r.x+SW+0.52,pw=i<2?2.05:11.19-px;
 box(px,r.y+0.19,pw,0.9,LIME,`${i+1}단계 결과`);
 tx(i<2?[{text:'해당자 있음',options:{bold:true,color:GRN,fontSize:15,breakLine:true}},{text:'아래 판단 기준 적용',options:{fontSize:12}}]:[{text:'대표자로',options:{breakLine:true}},{text:'확인'}],px,r.y+0.19,pw,0.9,{align:'center',...(i<2?{}:{bold:true,color:GRN,fontSize:14})});
 if(i<2){const ax=ST[i+1].x+0.43;s.addShape(p.ShapeType.downArrow,{x:ax,y:r.y+SH+0.03,w:0.4,h:0.34,fill:{color:RED},line:{type:'none'},objectName:`${i+2}단계로 내려가는 화살표`});tx('해당자를 확인할 수 없으면',ax+0.55,r.y+SH,3.2,0.4,{fontSize:13,bold:true,color:RED});}
});
img('jb',9.75,0.3,1.55);img('sd',1.45,4.88,1.22);
// 판단 기준
const y=6.32,h=1.52;
s.addText('판단\n기준',{shape:p.ShapeType.roundRect,rectRadius:0.12,x:L,y,w:1.15,h,fill:{color:RED},color:WH,bold:true,fontSize:20,align:'center',valign:'middle',margin:0,objectName:'판단 기준'});
[['해당자가 여러 명이면','지분이 가장 많은 사람','을 기준으로 확인','자금세탁 방지를 위해 필요하면 전부 또는 일부를 확인할 수 있습니다.'],['해당 주주가 법인이면','개인이나 상장회사가 나올 때까지','추적','그 법인의 주주를 1단계부터 같은 방법으로 다시 확인합니다.']].forEach((r,i)=>{const w=4.645,x=L+1.3+i*(w+0.15)-0.0;
 box(x,y,w-0.05,h,WH,`판단 기준 ${i+1}`,{line:RED});
 tx(r[0],x+0.22,y+0.12,w-0.45,0.36,{fontSize:15,bold:true,color:RED});
 tx([{text:r[1],options:{bold:true,color:NAVY}},{text:(i?' ':'')+r[2]}],x+0.22,y+0.5,w-0.45,0.4,{fontSize:17});
 tx(r[3],x+0.22,y+0.91,w-0.4,0.54,{fontSize:13,valign:'top'});});
s.addNotes('읽는 순서: 1단계에서 해당자가 있으면 아래 판단 기준으로 가고, 확인할 수 없을 때만 2단계, 3단계로 내려갑니다.\n주주 여러 명 예시: 40%, 30%, 30%라면 40% 주주를 기준으로 확인합니다.\n한 사람이 직접 지분과 법인을 통한 지분을 함께 가지고 있으면 합산해서 비교합니다.\n참고: 시행령은 법인 주주의 지배자를 "확인할 수 있다"고 규정하고, 교재는 개인이나 상장회사가 나올 때까지 추적하도록 설명합니다.\n근거: 특정금융정보법 시행령 제10조의5 제2항~제4항. 한국금융연수원 『자금세탁방지』 제4판 388~391쪽.');
(async()=>{await p.writeFile({fileName:'deck.pptx'});await applyTheme('deck.pptx',THEME);})();
