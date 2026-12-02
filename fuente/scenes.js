var FX=[],NS="http://www.w3.org/2000/svg",uid=0;
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function el(n,a,p){var e=D.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function grad(defs,stops,vert,x1,y1,x2,y2){var id="g"+(++uid),g=el("linearGradient",{id:id,x1:x1||0,y1:y1||0,x2:x2!=null?x2:(vert===false?1:0),y2:y2!=null?y2:(vert===false?0:1)},defs);stops.forEach(function(s){el("stop",{offset:s[0],"stop-color":s[1],"stop-opacity":s[2]==null?1:s[2]},g)});return "url(#"+id+")"}
function rgrad(defs,stops,cx,cy,r){var id="g"+(++uid),g=el("radialGradient",{id:id,cx:cx,cy:cy,r:r,gradientUnits:"userSpaceOnUse"},defs);stops.forEach(function(s){el("stop",{offset:s[0],"stop-color":s[1],"stop-opacity":s[2]==null?1:s[2]},g)});return "url(#"+id+")"}
function ridge(R,W,base,amp,f,step){var ph=[R()*9,R()*9,R()*9],d="M0 "+(base+60);
  for(var x=0;x<=W+step;x+=step){var y=base-amp*(.55*Math.sin(x*f+ph[0])+.3*Math.sin(x*f*2.3+ph[1])+.15*Math.sin(x*f*5.1+ph[2]))-amp*.15*(R()-.5);d+=" L"+x.toFixed(1)+" "+y.toFixed(1)}
  return d+" L"+(W+step)+" 2000 L0 2000 Z"}
function peaks(R,W,base,n,hMin,hMax){var d="M-20 "+base,x=-20,w=(W+40)/n;for(var i=0;i<n;i++){var h=hMin+R()*(hMax-hMin),px=x+w*(.35+R()*.3);d+=" L"+px.toFixed(1)+" "+(base-h).toFixed(1)+" L"+(x+w).toFixed(1)+" "+(base-h*(.15+R()*.35)).toFixed(1);x+=w}return d+" L"+(W+20)+" 2000 L-20 2000 Z"}
function pine(x,y,h){x=+x;y=+y;var w=h*.36,t="";[[0,1],[.3,.78],[.55,.56]].forEach(function(k){var top=y-h*k[1],wb=w*(1-k[0]*.55),yb=y-h*(k[0]*.8);t+="M"+x+" "+top+" L"+(x+wb/2)+" "+(yb)+" L"+(x-wb/2)+" "+(yb)+" Z "});return t+"M"+(x-h*.03)+" "+y+" h"+(h*.06)+" v"+(-h*.12)+" h"+(-h*.06)+" Z"}
function forest(R,W,y,n,hMin,hMax,jit){var d="";for(var i=0;i<n;i++){var x=(i+R()*.9)*(W/n),yy=y+(R()-.5)*jit;d+=pine(x.toFixed(1),yy.toFixed(1),hMin+R()*(hMax-hMin))}return d}
function layer(svg,depth){return el("g",{"data-d":depth},svg)}
function grain(defs){var id="n"+(++uid),f=el("filter",{id:id,x:0,y:0,width:"100%",height:"100%"},defs);el("feTurbulence",{type:"fractalNoise",baseFrequency:".85",numOctaves:"2",stitchTiles:"stitch"},f);el("feColorMatrix",{type:"saturate",values:"0"},f);el("feComponentTransfer",{},f);return id}

var SC={
 winter:function(s,W,Hh,defs,R){
  el("rect",{width:W,height:Hh,fill:grad(defs,[[0,"#B9CADB"],[.42,"#DCD9D2"],[.62,"#F1DDBF"],[.72,"#F6E6C8"]])},s);
  el("circle",{cx:W*.62,cy:Hh*.6,r:W*.55,fill:rgrad(defs,[[0,"#FFF3D6",.95],[.18,"#F8E2B6",.6],[1,"#F3D7A8",0]],W*.62,Hh*.6,W*.55)},s);
  el("circle",{cx:W*.62,cy:Hh*.6,r:W*.06,fill:"#FFF8E8"},s);
  var g=layer(s,.08);el("path",{d:peaks(R,W,Hh*.64,6,Hh*.1,Hh*.22),fill:grad(defs,[[0,"#C7D3DE"],[1,"#AFC0CF"]])},g);
  g=layer(s,.16);el("path",{d:ridge(R,W,Hh*.67,Hh*.04,.012,8),fill:"#9DB0C1"},g);el("path",{d:forest(R,W,Hh*.69,26,Hh*.04,Hh*.07,6),fill:"#8499AB"},g);
  g=layer(s,.28);el("path",{d:ridge(R,W,Hh*.74,Hh*.03,.009,8),fill:"#E8EDF1"},g);el("path",{d:forest(R,W,Hh*.76,16,Hh*.07,Hh*.12,10),fill:"#5B7385"},g);
  g=layer(s,.42);el("path",{d:ridge(R,W,Hh*.83,Hh*.025,.007,8),fill:grad(defs,[[0,"#F4F6F7"],[1,"#DCE4EA"]])},g);
  el("path",{d:forest(R,W*.26,Hh*.9,3,Hh*.2,Hh*.3,20),fill:"#2C4453"},g);
  var fr=el("g",{transform:"translate("+(W*.74)+",0)"},g);el("path",{d:forest(R,W*.26,Hh*.92,3,Hh*.24,Hh*.34,20),fill:"#22394A"},fr);
  g=layer(s,.55);el("path",{d:"M0 "+Hh*.93+" Q"+W*.5+" "+Hh*.88+" "+W+" "+Hh*.94+" L"+W+" "+Hh+" L0 "+Hh+" Z",fill:"#F7F8F8"},g);
  for(var i=0;i<7;i++){var a=-1.05+i*.33;el("path",{d:"M"+W*.62+" "+Hh*.6+" L"+(W*.62+Math.cos(a+Math.PI)*W*1.2)+" "+(Hh*.6+Math.sin(a)*W*.25+W*.9)+" L"+(W*.62+Math.cos(a+Math.PI+.06)*W*1.2)+" "+(Hh*.6+Math.sin(a+.06)*W*.25+W*.9)+" Z",fill:"#FFF6E2",opacity:.07},s)}
 },
 thaw:function(s,W,Hh,defs,R){
  el("rect",{width:W,height:Hh,fill:grad(defs,[[0,"#C5D5E0"],[.5,"#E7E3D6"],[.7,"#EFE4C9"]])},s);
  el("circle",{cx:W*.3,cy:Hh*.36,r:W*.5,fill:rgrad(defs,[[0,"#FFF5DF",.9],[1,"#FFF5DF",0]],W*.3,Hh*.36,W*.5)},s);
  var g=layer(s,.08);var pk=peaks(R,W,Hh*.56,4,Hh*.18,Hh*.32);el("path",{d:pk,fill:grad(defs,[[0,"#F5F6F6"],[.35,"#C9D4DD"],[1,"#8FA3B3"]])},g);
  g=layer(s,.18);el("path",{d:ridge(R,W,Hh*.6,Hh*.05,.011,8),fill:"#7E9585"},g);el("path",{d:forest(R,W,Hh*.62,22,Hh*.04,Hh*.08,6),fill:"#5E7766"},g);
  g=layer(s,.3);el("path",{d:ridge(R,W,Hh*.7,Hh*.04,.008,8),fill:grad(defs,[[0,"#93A982"],[1,"#7C9470"]])},g);
  el("path",{d:"M"+W*.58+" "+Hh*.66+" C"+W*.4+" "+Hh*.74+" "+W*.78+" "+Hh*.82+" "+W*.36+" "+Hh*1.02+" L"+W*.66+" "+Hh*1.02+" C"+W*.98+" "+Hh*.84+" "+W*.52+" "+Hh*.74+" "+W*.6+" "+Hh*.66+" Z",fill:grad(defs,[[0,"#E9EEF0"],[1,"#BFD0DA"]])},g);
  g=layer(s,.45);el("path",{d:ridge(R,W,Hh*.86,Hh*.03,.006,8),fill:"#5D7556"},g);
  el("path",{d:forest(R,W*.3,Hh*.95,3,Hh*.22,Hh*.3,16),fill:"#2E4635"},g);
 },
 valley:function(s,W,Hh,defs,R){
  el("rect",{width:W,height:Hh,fill:grad(defs,[[0,"#D9E2E6"],[.55,"#F2E8D2"],[.7,"#F4DDB5"]])},s);
  el("circle",{cx:W*.7,cy:Hh*.5,r:W*.07,fill:"#FBEFD3"},s);
  el("circle",{cx:W*.7,cy:Hh*.5,r:W*.6,fill:rgrad(defs,[[0,"#FFF2D2",.7],[1,"#FFF2D2",0]],W*.7,Hh*.5,W*.6)},s);
  var cols=["#B9C4B0","#A3B395","#8DA27C","#B7A76A","#7E9467","#A38E4F"];
  for(var i=0;i<6;i++){var g=layer(s,.06+i*.08);el("path",{d:ridge(R,W,Hh*(.56+i*.075),Hh*(.035+i*.006),.006+R()*.004,8),fill:cols[i]},g);
    if(i===2)el("path",{d:forest(R,W,Hh*(.57+i*.075),9,Hh*.03,Hh*.05,4),fill:"#6E8461"},g);}
  var rd=layer(s,.5);el("path",{d:"M"+W*.52+" "+Hh*.6+" C"+W*.2+" "+Hh*.7+" "+W*.9+" "+Hh*.78+" "+W*.3+" "+Hh*1.02,fill:"none",stroke:"#EFE3C4",
    "stroke-width":W*.03,"stroke-linecap":"round",opacity:.95},rd);
  el("path",{d:"M"+W*.52+" "+Hh*.6+" C"+W*.2+" "+Hh*.7+" "+W*.9+" "+Hh*.78+" "+W*.3+" "+Hh*1.02,fill:"none",stroke:"#C8B587","stroke-width":1.2,"stroke-dasharray":"6 10",opacity:.8},rd);
 },
 coast:function(s,W,Hh,defs,R){
  el("rect",{width:W,height:Hh,fill:grad(defs,[[0,"#AFC3D3"],[.45,"#E3D9CF"],[.58,"#F2D9BC"]])},s);
  el("circle",{cx:W*.4,cy:Hh*.57,r:W*.05,fill:"#FBEBD0"},s);
  el("circle",{cx:W*.4,cy:Hh*.57,r:W*.5,fill:rgrad(defs,[[0,"#FFEFD6",.7],[1,"#FFEFD6",0]],W*.4,Hh*.57,W*.5)},s);
  el("rect",{y:Hh*.58,width:W,height:Hh*.42,fill:grad(defs,[[0,"#C9D3D6"],[.4,"#8FA6B2"],[1,"#5C7A8A"]])},s);
  for(var i=0;i<26;i++){var y=Hh*(.6+Math.pow(i/26,1.6)*.38),x=R()*W;el("rect",{x:x,y:y,width:12+R()*60,height:1.2,fill:"#F6EFE2",opacity:.25+R()*.3},s)}
  var g=layer(s,.25);el("path",{d:"M"+W*.55+" "+Hh*.58+" L"+W*.6+" "+Hh*.5+" L"+W*.7+" "+Hh*.47+" L"+W*.82+" "+Hh*.43+" L"+W*.92+" "+Hh*.42+" L"+W*1.02+" "+Hh*.4+" L"+W*1.02+" "+Hh+" L"+W*.62+" "+Hh+" C"+W*.66+" "+Hh*.8+" "+W*.56+" "+Hh*.7+" "+W*.55+" "+Hh*.58+" Z",fill:grad(defs,[[0,"#7C7466"],[1,"#4E4A42"]])},g);
  el("path",{d:"M"+W*.6+" "+Hh*.5+" L"+W*.7+" "+Hh*.47+" L"+W*.82+" "+Hh*.43+" L"+W*.92+" "+Hh*.42+" L"+W*1.02+" "+Hh*.4+" L"+W*1.02+" "+Hh*.44+" L"+W*.6+" "+Hh*.52+" Z",fill:"#7E8E6A"},g);
  var lx=W*.8,ly=Hh*.43,lh=Hh*.13;
  el("path",{d:"M"+(lx-W*.018)+" "+ly+" L"+(lx-W*.012)+" "+(ly-lh)+" L"+(lx+W*.012)+" "+(ly-lh)+" L"+(lx+W*.018)+" "+ly+" Z",fill:"#F4EFE6"},g);
  for(var k=1;k<4;k++)el("rect",{x:lx-W*.018,y:ly-lh*k/4-3,width:W*.036,height:5,fill:"#B0412B"},g);
  el("rect",{x:lx-W*.016,y:ly-lh-W*.03,width:W*.032,height:W*.03,fill:"#FFE7A8"},g);
  el("path",{d:"M"+(lx-W*.02)+" "+(ly-lh-W*.03)+" L"+lx+" "+(ly-lh-W*.055)+" L"+(lx+W*.02)+" "+(ly-lh-W*.03)+" Z",fill:"#2E2B27"},g);
  var bx=lx,by=ly-lh-W*.015,beam=el("g",{},g);
  el("path",{d:"M"+bx+" "+by+" L"+(bx-W*1.1)+" "+(by-W*.16)+" L"+(bx-W*1.1)+" "+(by+W*.1)+" Z",fill:rgrad(defs,[[0,"#FFF3CF",.55],[1,"#FFF3CF",0]],bx,by,W*1.1)},beam);
  if(!RM)el("animateTransform",{attributeName:"transform",type:"rotate",values:"-12 "+bx+" "+by+";14 "+bx+" "+by+";-12 "+bx+" "+by,dur:"9s",repeatCount:"indefinite"},beam);
  el("circle",{cx:bx,cy:by,r:W*.03,fill:rgrad(defs,[[0,"#FFF8DE",1],[1,"#FFF8DE",0]],bx,by,W*.03)},g);
  g=layer(s,.45);el("path",{d:"M-10 "+Hh+" L-10 "+Hh*.82+" C"+W*.12+" "+Hh*.8+" "+W*.2+" "+Hh*.9+" "+W*.34+" "+Hh*1.01+" Z",fill:"#3F3B35"},g);
 },
 night:function(s,W,Hh,defs,R){
  el("rect",{width:W,height:Hh,fill:grad(defs,[[0,"#0F1B2C"],[.5,"#22344A"],[.66,"#4B5A6B"],[.7,"#5E6A72"]])},s);
  el("path",{d:"M0 "+Hh*.28+" C"+W*.3+" "+Hh*.12+" "+W*.6+" "+Hh*.42+" "+W+" "+Hh*.2+" L"+W+" "+Hh*.34+" C"+W*.6+" "+Hh*.52+" "+W*.3+" "+Hh*.24+" 0 "+Hh*.4+" Z",fill:grad(defs,[[0,"#7FD1B9",0],[.5,"#7FD1B9",.22],[1,"#7FD1B9",0]],false)},s);
  var st=el("g",{"class":"stars"},s);
  for(var i=0;i<140;i++){var x=R()*W,y=R()*Hh*.62,r=R()<.9?.6+R()*.8:1.4+R()*.6;el("circle",{cx:x,cy:y,r:r,fill:"#F4F1E8",opacity:(.35+R()*.6).toFixed(2)},st)}
  var three=[[W*.3,Hh*.2],[W*.5,Hh*.16],[W*.7,Hh*.2]];
  three.forEach(function(p,j){el("circle",{cx:p[0],cy:p[1],r:W*.06,fill:rgrad(defs,[[0,"#FBE7B2",.55],[1,"#FBE7B2",0]],p[0],p[1],W*.06)},s);var c=el("circle",{cx:p[0],cy:p[1],r:2.6,fill:"#FFF6DC"},s);
    if(!RM)el("animate",{attributeName:"r",values:"2.2;3.4;2.2",dur:(3+j*.7)+"s",repeatCount:"indefinite"},c)});
  el("path",{d:"M"+three[0][0]+" "+three[0][1]+" Q"+W*.5+" "+Hh*.1+" "+three[2][0]+" "+three[2][1],fill:"none",stroke:"#FBE7B2","stroke-width":.8,opacity:.35},s);
  var g=layer(s,.15);el("path",{d:peaks(R,W,Hh*.66,5,Hh*.08,Hh*.18),fill:"#1A2636"},g);
  g=layer(s,.3);el("path",{d:ridge(R,W,Hh*.7,Hh*.02,.01,8),fill:"#121C29"},g);el("path",{d:forest(R,W,Hh*.705,30,Hh*.03,Hh*.06,4),fill:"#0E1722"},g);
  el("rect",{y:Hh*.7,width:W,height:Hh*.3,fill:grad(defs,[[0,"#2C3B4E"],[1,"#101A27"]])},s);
  three.forEach(function(p){el("rect",{x:p[0]-1,y:Hh*.72,width:2,height:Hh*.2,fill:grad(defs,[[0,"#FBE7B2",.5],[1,"#FBE7B2",0]]),opacity:.8},s)});
  for(var k=0;k<14;k++)el("rect",{x:R()*W,y:Hh*(.73+R()*.25),width:20+R()*50,height:1,fill:"#9FB2C6",opacity:.18},s);
 },
 spring:function(s,W,Hh,defs,R){
  el("rect",{width:W,height:Hh,fill:grad(defs,[[0,"#BFD4E0"],[.45,"#E9E6D6"],[.62,"#F6E3BC"]])},s);
  el("circle",{cx:W*.32,cy:Hh*.5,r:W*.045,fill:"#FFF4DA"},s);
  el("circle",{cx:W*.32,cy:Hh*.5,r:W*.45,fill:rgrad(defs,[[0,"#FFF1CE",.8],[1,"#FFF1CE",0]],W*.32,Hh*.5,W*.45)},s);
  var g=layer(s,.08);el("path",{d:ridge(R,W,Hh*.58,Hh*.05,.006,10),fill:"#B8C7B4"},g);
  g=layer(s,.18);el("path",{d:ridge(R,W,Hh*.64,Hh*.04,.007,10),fill:"#9DB38A"},g);
  g=layer(s,.32);el("path",{d:ridge(R,W,Hh*.72,Hh*.03,.005,10),fill:grad(defs,[[0,"#B9C27A"],[1,"#98A95E"]])},g);
  var tx=W*.74,ty=Hh*.72,tr=Hh*.2;
  el("path",{d:"M"+(tx-6)+" "+ty+" C"+(tx-4)+" "+(ty-tr*.6)+" "+(tx-12)+" "+(ty-tr*.9)+" "+(tx-20)+" "+(ty-tr*1.1)+" M"+(tx+4)+" "+ty+" C"+(tx+6)+" "+(ty-tr*.5)+" "+(tx+16)+" "+(ty-tr*.8)+" "+(tx+26)+" "+(ty-tr*1.05),stroke:"#4C4433","stroke-width":5,fill:"none","stroke-linecap":"round"},g);
  el("rect",{x:tx-7,y:ty-tr*.55,width:14,height:tr*.56,fill:"#4C4433",rx:4},g);
  var cg=el("g",{},g);[[0,-1.2,.6,"#5F7B42"],[-.55,-1.0,.48,"#6B8649"],[.56,-.98,.48,"#67824A"],[-.22,-1.5,.42,"#7A9654"],[.3,-1.44,.4,"#84A05C"],[-.05,-1.75,.26,"#93AE68"]].forEach(function(c){el("circle",{cx:tx+c[0]*tr,cy:ty+c[1]*tr*.9,r:c[2]*tr,fill:c[3]},cg)});
  for(var b=0;b<70;b++){var an=R()*6.283,rr=Math.sqrt(R())*tr*.95;el("circle",{cx:tx+Math.cos(an)*rr*1.05,cy:ty-tr*1.2+Math.sin(an)*rr*.8,r:1.2+R()*1.8,fill:R()<.6?"#F3DCD5":"#FBF3E6",opacity:.9},cg)}
  g=layer(s,.5);el("path",{d:ridge(R,W,Hh*.86,Hh*.02,.004,10),fill:grad(defs,[[0,"#8F9F52"],[1,"#6E7F3E"]])},g);
  for(var i=0;i<60;i++){var x=R()*W,y=Hh*(.82+R()*.17);el("circle",{cx:x,cy:y,r:1+R()*2,fill:R()<.5?"#F5EBD5":"#E9C46A",opacity:.85},g)}
 }
};
function build(box){
  var type=box.dataset.scene,r=box.getBoundingClientRect(),W=600,Hh=Math.round(600*(r.height/Math.max(1,r.width)))||750;
  var svg=el("svg",{"class":"sc",viewBox:"0 0 "+W+" "+Hh,preserveAspectRatio:"xMidYMid slice","aria-hidden":"true"}),defs=el("defs",{},svg);
  var R=rng(type.length*97+13);SC[type](svg,W,Hh,defs,R);
  var gid=grain(defs);el("rect",{width:W,height:Hh,filter:"url(#"+gid+")",opacity:.16,style:"mix-blend-mode:multiply"},svg);
  box.innerHTML="";box.appendChild(svg);box._layers=$$("[data-d]",svg).map(function(g){return [g,+g.dataset.d]});
  if(box.dataset.fx)fx(box,box.dataset.fx);
}
