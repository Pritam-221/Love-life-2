document.addEventListener('error',e=>{const t=e.target,s=t.tagName==='IMG'&&t.getAttribute('src');if(s&&s.startsWith('assets/'))t.src=s.slice(7)},true);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=Math.random,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,src=n=>`assets/memory-${String(n).padStart(2,'0')}.jpg`;
let cur=0,timers=[],audio,playing=false;const later=(f,ms)=>timers.push(setTimeout(f,ms));
/* painted garden (no libraries) */
let setSky,tour;
{
let born=performance.now();tour=()=>born=performance.now();
const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)},RX=d=>W*(.68-.33*d+.09*Math.sin(d*6)),RW=d=>5+d*d*W*.2;
const cv=$('#world'),x=cv.getContext('2d');let W,H;
const size=()=>{const k=Math.min(devicePixelRatio,1.5);W=innerWidth;H=innerHeight;cv.width=W*k;cv.height=H*k;x.setTransform(k,0,0,k,0,0)};size();addEventListener('resize',size);
const art=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));return c};
const lin=(g,y0,y1,a,b)=>{const l=g.createLinearGradient(0,y0,0,y1);l.addColorStop(0,a);l.addColorStop(1,b);return l};
const petal=(g,cx,cy,a,len,wid,tip,base)=>{g.save();g.translate(cx,cy);g.rotate(a);g.fillStyle=lin(g,-len,0,tip,base);g.shadowColor='#3008';g.shadowBlur=6;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-wid,-len*.3,-wid*.8,-len,0,-len*.93);g.bezierCurveTo(wid*.8,-len,wid,-len*.3,0,0);g.fill();g.shadowBlur=0;g.strokeStyle='#ffffff45';g.lineWidth=1;for(const s of[-.4,0,.4]){g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(s*wid,-len*.45,s*wid*.6,-len*.8);g.stroke()}g.restore()};
const ring=(g,cx,cy,n,len,wid,a,b,off=0,sq=1)=>{g.save();g.translate(cx,cy);g.scale(1,sq);for(let i=0;i<n;i++)petal(g,0,0,off+i*6.283/n,len*(.9+R()*.2),wid,a,b);g.restore()};
const disc=(g,cx,cy,r,a,b,dot)=>{const q=g.createRadialGradient(cx-r/3,cy-r/3,1,cx,cy,r);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.fillStyle=dot;for(let i=0;i<60;i++){const d=Math.sqrt(i/60)*r*.9,t=i*2.4;g.beginPath();g.arc(cx+Math.cos(t)*d,cy+Math.sin(t)*d,1.6,0,7);g.fill()}};
const plant=(head,top=120)=>art(256,512,g=>{g.lineCap='round';g.strokeStyle=lin(g,top,512,'#5fa34a','#1f4d24');g.lineWidth=8;g.beginPath();g.moveTo(128,512);g.quadraticCurveTo(108,330,128,top);g.stroke();
for(const[y,d]of[[400,-1],[330,1],[250,-1]]){petal(g,120,y,d*1.1,85,28,'#8fd06a','#24562a')}head(g)});
const flowers=[
/* rose */plant(g=>{for(let k=0;k<5;k++)ring(g,128,120,7-(k>2),92-k*17,52-k*9,k%2?'#ff5c7a':'#e0234e','#7a0a28',k*.6,.85);disc(g,128,120,10,'#c4183f','#5a041c','#ff8095')}),
/* daisy */plant(g=>{ring(g,128,120,20,100,17,'#ffffff','#e8d8e8',0,.8);ring(g,128,120,20,84,14,'#fff','#f3e6c8',.16,.8);disc(g,128,120,27,'#ffe15a','#c77d0a','#8a5200')}),
/* sunflower */plant(g=>{ring(g,128,120,18,108,27,'#ffe34d','#e08a00');ring(g,128,120,18,88,23,'#ffd21f','#b86600',.18);disc(g,128,120,42,'#8a4f1d','#2b1205','#d9a441')}),
/* tulip */plant(g=>{for(const a of[-.45,.45,-.17,.17,0])petal(g,128,190,a,135,52,a?'#ff9ad0':'#ffc4e4','#a8176b')},185),
/* lavender */plant(g=>{for(let i=0;i<55;i++){const y=40+i*3.6,w=8+i*.45;petal(g,128+(R()-.5)*w*2,y,(R()-.5)*2,24,10,'#c9a8ff','#5b2fa0')}},60),
/* cherry blossom */plant(g=>{for(const[a,b,s]of[[88,105,1],[166,88,.9],[132,165,.8],[118,58,.65]]){ring(g,a,b,5,56*s,36*s,'#ffe3ee','#f26c9c',R());disc(g,a,b,10*s,'#ffd36a','#d9486f','#fff3b0')}}),
/* blue cosmos */plant(g=>{ring(g,128,120,8,104,42,'#9fd0ff','#3a3fb0',.2,.85);disc(g,128,120,22,'#ffe680','#d28a00','#6b3d00')})];
/* butterflies: monarch, morpho, swallowtail, rose */
const wing=([c1,c2,edge,vein])=>art(256,320,g=>{const up=()=>{g.beginPath();g.moveTo(4,150);g.bezierCurveTo(30,40,170,-12,246,22);g.bezierCurveTo(262,90,190,170,4,165);g.closePath()},low=()=>{g.beginPath();g.moveTo(4,160);g.bezierCurveTo(150,135,232,190,185,252);g.bezierCurveTo(160,285,135,262,128,312);g.bezierCurveTo(105,300,112,275,92,270);g.bezierCurveTo(30,265,6,215,4,170);g.closePath()};
for(const shape of[low,up]){shape();const q=g.createRadialGradient(10,160,5,10,160,250);q.addColorStop(0,edge);q.addColorStop(.28,c2);q.addColorStop(.75,c1);q.addColorStop(1,c2);g.fillStyle=q;g.fill();g.save();shape();g.clip();g.strokeStyle=vein;const top=shape===up;
for(let i=0;i<8;i++){const ex=top?250-i*9:200-i*24,ey=top?15+i*24:190+i*14;g.lineWidth=3;g.beginPath();g.moveTo(6,160);g.quadraticCurveTo(ex*.55,ey*.6+55,ex,ey);g.stroke();g.lineWidth=1;g.beginPath();g.moveTo(ex*.55,(ey+160)/2);g.lineTo(ex*.8,ey+22);g.stroke()}
shape();g.strokeStyle=edge;g.lineWidth=30;g.stroke();g.fillStyle='#fff';const pts=top?[[238,30],[240,55],[232,82],[214,108],[190,128],[215,26]]:[[196,215],[186,240],[166,258],[138,270],[106,262]];for(const[a,b]of pts){g.beginPath();g.ellipse(a,b,5,4,.6,0,7);g.fill()}g.restore()}});
const wings=[['#ff8a12','#ffc247','#180b06','#2a1204'],['#1fa4ff','#7fe6ff','#05113a','#0b2a6b'],['#ffe45c','#fff6b0','#14100a','#2b220c'],['#ff4f9a','#ffb3d6','#3a0728','#6b1247']].map(wing);
const bugs=Array.from({length:18},(_,i)=>({x:i*.618%1,y:.12+i*.377%1*.66,p:R()*9,s:.1+R()*.11,v:.01+i%3*.001,w:wings[i%4]}));
/* meadow */
const tuft=art(128,128,g=>{for(let i=0;i<34;i++){const b=20+R()*88,t=b+(R()-.5)*60,h=30+R()*95;g.fillStyle=lin(g,128-h,128,`hsl(${85+R()*40} 55% ${45+R()*20}%)`,'#173d20');g.beginPath();g.moveTo(b-4,128);g.quadraticCurveTo(b,128-h*.6,t,128-h);g.quadraticCurveTo(b+5,128-h*.6,b+4,128);g.fill()}});
const items=[],river=z=>Math.sin(z*.17)*2.2+z*.09;
for(let i=0;i<760;i++){const g=i<430,z=-3+Math.pow(R(),1.3)*43,x0=(R()-.5)*(14+z*.8);if(Math.abs(x0-river(z))<1.1)continue;items.push({x:x0,z,f:g?tuft:flowers[i%7],h:g?.35+R()*.4:.85+R()*.95,p:R()*9,g})}
const stars=Array.from({length:140},()=>[R(),R()*.5,R()*1.6,R()*9]),dust=Array.from({length:40},()=>[R(),R(),R()*9]),clouds=Array.from({length:6},(_,i)=>[i/6,.05+R()*.2,.7+R()]);
const cloud=art(256,128,g=>{for(let i=0;i<40;i++){const a=45+R()*166,b=55+R()*30,r=18+R()*30,q=g.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,'#fff9');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(a-r,b-r,r*2,r*2)}});
/* valley: cherry trees, pines, lotus, koi */
const tree=art(256,256,g=>{g.strokeStyle='#4a2430';g.lineCap='round';for(const[a,b,w]of[[128,110,16],[70,120,8],[190,105,8]]){g.lineWidth=w;g.beginPath();g.moveTo(128,256);g.quadraticCurveTo(128,180,a,b);g.stroke()}for(let i=0;i<900;i++){const a=R()*6.3,d=Math.sqrt(R());g.fillStyle=`hsl(${335+R()*20} 75% ${62+R()*25-d*5}%)`;g.beginPath();g.arc(128+Math.cos(a)*d*110,95+Math.sin(a)*d*70,3+R()*6,0,7);g.fill()}});
const pine=art(128,256,g=>{for(let i=0;i<9;i++){const y=20+i*24,w=14+i*6;g.fillStyle=`hsl(280 22% ${16+i}%)`;g.beginPath();g.moveTo(64,y-20);g.lineTo(64+w,y+30);g.lineTo(64-w,y+30);g.fill()}});
const lotus=art(256,160,g=>{g.fillStyle='#2f6b3a';g.beginPath();g.ellipse(128,128,120,30,0,0,7);g.fill();for(const[n,len,sp,a,b]of[[7,100,1.35,'#ffd0e0','#d9467f'],[5,85,.8,'#ffe6ee','#f27aa6'],[3,60,.35,'#fff4f6','#ff9dbd']])for(let i=0;i<n;i++)petal(g,128,128,(i/(n-1)-.5)*2*sp,len,30,a,b);disc(g,128,112,12,'#ffe27a','#d99a1b','#8a5a00')});
const leaf=art(64,64,g=>petal(g,32,58,0,54,26,'#fff0f6','#f0568f'));
const swirl=Array.from({length:150},()=>({a:R()*6.2832,r:.3+R()*.85,z:R()*20,s:.5+R(),v:.5+R()}));
for(let i=0;i<260;i++){const z=-4+Math.pow(R(),1.4)*46;items.push({x:river(z)+(R()-.5)*3.2,z,f:lotus,h:.12+R()*.16,p:R()*9,g:false,l:1})}
for(let i=0;i<320;i++){const z=18+R()*38,side=i%2?1:-1;items.push({x:river(z)+side*(7+R()*9+z*.1),z,f:pine,h:2.5+R()*4,p:R()*9,g:false,t:1})}
for(let i=0;i<150;i++){const z=R()*48,side=i%2?1:-1;items.push({x:river(z)+side*(5+R()*16),z,f:i%3?tree:pine,h:2+R()*2,p:R()*9,g:false,t:1})}
for(let i=0;i<90;i++){const z=-4+R()*30;items.push({x:river(z)+(R()-.5)*2.4,z,f:lotus,h:.3+R()*.35,p:R()*9,g:false,l:1})}
const lamps=Array.from({length:22},()=>[R(),R(),.5+R(),R()*9]),koi=Array.from({length:14},()=>[R(),.3+R()*.6,.6+R()*.8,R()*9]);
/* mountains as real 3D faces: [x, z, height, radius] */
const faces=[];for(const[mx,mz,mh,mr]of[[-22,66,13,15],[24,70,15,16],[-9,72,10,12],[5,60,18,13],[40,62,9,14],[-42,60,10,16]]){const P=[mx,mh,mz],b=Array.from({length:9},(_,i)=>{const a=i/9*6.283-1.5708,r=mr*(.8+R()*.4);return[mx+Math.cos(a)*r,0,mz+Math.sin(a)*mr]});
b.forEach((p,i)=>{const q=b[(i+1)%9],lit=Math.round(30+18*Math.cos(i/9*6.283+2)),mix=v=>P.map((c,k)=>c+(v[k]-c)*.3);faces.push({z:(p[2]+q[2])/2,pts:[P,p,q],c:`hsl(300 24% ${lit}%)`},{z:(p[2]+q[2])/2-.1,pts:[P,mix(p),mix(q)],c:`hsl(18 75% ${lit+34}%)`})})}
faces.sort((a,b)=>b.z-a.z);
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),css=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
let goal=['#6b4a93','#e07c8e','#ffc46e'].map(rgb),now=goal.map(c=>[...c]);setSky=p=>goal=p.map(rgb);
const glow=(a,b,r,c)=>{const q=x.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(255,230,180,0)');x.fillStyle=q;x.fillRect(a-r,b-r,r*2,r*2)};
/* camera: drag to look around */
let look=0,last=null;addEventListener('pointerdown',e=>last=(cur===0||cur===5)?e.clientX:null);addEventListener('pointermove',e=>{if(last===null)return;look=Math.max(-.6,Math.min(.6,look-(e.clientX-last)*.004));last=e.clientX});addEventListener('pointerup',()=>last=null);addEventListener('pointercancel',()=>last=null);
(function draw(ms){requestAnimationFrame(draw);const t=calm?0:(ms||0)/1000,T=calm?99:((ms||performance.now())-born)/1000,hz=H*.5,F=H*.6;
const plain=false,lake=!plain&&(cur!==0||T>=12.5),e=cur===0?ease(T/11):1,cx=4*(1-e)+Math.sin(t*.15)*.7,cy=8-5.8*e,cz=27-32*e,yaw=look+Math.sin(t*.11)*.04,cs=Math.cos(yaw),sn=Math.sin(yaw);
const cam=([a,b,c])=>[(a-cx)*cs-(c-cz)*sn,b-cy,(a-cx)*sn+(c-cz)*cs],scr=([a,b,c])=>[W/2+F*a/c,hz-F*b/c];
const poly=(pts,fill)=>{const v=pts.map(cam),o=[];v.forEach((a,i)=>{const b=v[(i+1)%v.length];if(a[2]>.6)o.push(a);if((a[2]>.6)!==(b[2]>.6)){const k=(.6-a[2])/(b[2]-a[2]);o.push(a.map((n,j)=>n+(b[j]-n)*k))}});if(o.length<3)return;x.beginPath();o.forEach((p,i)=>x[i?'lineTo':'moveTo'](...scr(p)));x.closePath();x.fillStyle=x.strokeStyle=fill;x.fill();x.lineWidth=.7;x.stroke()};
now.forEach((c,i)=>c.forEach((v,k)=>c[k]+=(goal[i][k]-v)*.03));const day=Math.max(0,Math.min(1,(now[1][0]+now[1][1]+now[1][2])/500));
const s=x.createLinearGradient(0,0,0,hz);now.forEach((c,i)=>s.addColorStop(i/2,css(c)));x.fillStyle=s;x.fillRect(0,0,W,H);
x.fillStyle='#fff';for(const[a,b,r,p]of stars){x.globalAlpha=(1-day)*(.5+.5*Math.sin(t*2+p));x.fillRect(a*W,b*H,r,r)}
glow(W*.8-yaw*F,H*.17,H*.2,day>.4?'rgba(255,240,200,.95)':'rgba(220,230,255,.8)');x.globalAlpha=.15+day*.7;for(const[a,b,k]of clouds)x.drawImage(cloud,((a+t*.006-yaw*.3+2)%1)*(W+300)-260,b*H,230*k,100*k);
const arc=ease((T-2)/7);x.globalAlpha=plain?0:.75*day*day;x.lineWidth=F*.9/(75-cz);['#ff3b4e','#ff8c1a','#ffe22e','#43d65c','#2fa8ff','#4a55e0','#9a4be0'].forEach((c,i)=>{x.strokeStyle=c;x.beginPath();for(let k=0;k<=50*arc;k++){const a=Math.PI*(1-k/50),r=30-i*.85,p=cam([Math.cos(a)*r,Math.sin(a)*r,75]);x[k?'lineTo':'moveTo'](...scr(p))}x.stroke()});x.globalAlpha=1;
const sx=W*.55-yaw*F;if(!plain)glow(sx,hz-H*.05,H*.16,'rgba(255,225,150,.95)');
x.fillStyle=lake?lin(x,hz,H,css(now[2]),css(now[0])):lin(x,hz,H,'#8a7a55','#173524');x.fillRect(0,hz,W,H-hz);
if(!plain)for(const f of faces)poly(f.pts,f.c);
if(lake){x.globalAlpha=.4;for(const f of faces)poly(f.pts.map(([a,b,c])=>[a,-b,c]),f.c);x.globalAlpha=1;
for(let y=hz;y<H;y+=6){const k=(y-hz)/(H-hz),w=8+k*50;x.fillStyle=`rgba(255,220,150,${.8-k*.6})`;x.fillRect(sx-w/2+Math.sin(y*.3+t*2)*6*k,y,w*(.6+.4*Math.sin(y+t*3)),2.5)}}
/* waterfall, then river */
if(!lake&&!plain){
const fall=[[5,11,53.5],[4.4,7,50],[5.2,3,48],[river(45),0,45]];for(let i=0;i<3;i++){const a=fall[i],b=fall[i+1],w=.35+i*.35;poly([[a[0]-w,a[1],a[2]],[a[0]+w,a[1],a[2]],[b[0]+w+.35,b[1],b[2]],[b[0]-w-.35,b[1],b[2]]],'#cdefff')}
for(let z=45;z>-5;z-=1.5){const n=z-1.5;poly([[river(z)-1.6,0,z],[river(z)+1.6,0,z],[river(n)+1.6,0,n],[river(n)-1.6,0,n]],`hsl(335 45% ${55+Math.sin(z*2+t*4)*6}%)`)}
const drop=(p,r,c)=>{const v=cam(p);if(v[2]>1){const[a,b]=scr(v);glow(a,b,F*r/v[2],c)}};
for(let i=0;i<70;i++){const z=45-((i*.71+t*3)%50);drop([river(z)+Math.sin(i*5)*.6,.02,z],.14,'rgba(255,255,255,.9)')}
for(let i=0;i<24;i++){const k=(i/24+t*.45)%1,j=Math.min(2,k*3|0),u=k*3-j;drop(fall[j].map((n,d)=>n+(fall[j+1][d]-n)*u),.55,'rgba(255,255,255,.85)')}}
for(let i=0;i<9;i++){const yy=hz-H*(.04+i*.04),a=((i*.37+t*.004)%1)*W;const g=x.createLinearGradient(a-W*.5,0,a+W*.5,0);g.addColorStop(0,'#ffb46000');g.addColorStop(.5,`rgba(255,${150+i*8},110,.16)`);g.addColorStop(1,'#ffb46000');x.fillStyle=g;x.fillRect(a-W*.5,yy,W,3+i%3*2)}
/* meadow and butterflies, far to near */
const q=[];for(const o of items){if(plain&&o.l)continue;if(lake&&!o.t&&!o.l&&Math.abs(o.x-river(o.z))<3.5)continue;if(lake&&o.l&&Math.abs(o.x-river(o.z))<.8)continue;const v=cam([o.x,0,o.z]);if(v[2]>1.2&&Math.abs(v[0]/v[2])*F<W*.75)q.push({d:v[2],v,o})}
for(const b of bugs){const v=cam([(b.x-.5)*11+Math.sin(t*b.v*40+b.p)*2,.8+(1-b.y)*3.5+Math.sin(t*1.7+b.p)*.3,2+b.p*1.6+Math.cos(t*.4+b.p)*2]);if(v[2]>1.5)q.push({d:v[2],v,b})}
q.sort((a,b)=>b.d-a.d);
for(const{d,v,o,b}of q){const[px,py]=scr(v);
if(o){const grow=ease((T-1-o.p*.5-o.z*.05)/(o.g?2:4.5)),bloom=ease((T-3-o.p*.6)/4);if(!grow)continue;const h=F*o.h*grow/d,w=o.g?h*1.6:o.l?h*1.6:o.f===tree?h:h/2*(o.t?1:.25+.75*bloom);x.save();x.translate(px,py);x.rotate(Math.sin(t*1.4+o.p)*.06);x.drawImage(o.f,-w/2,-h,w,h);x.restore()}
else{const z=Math.min(110,F*.55/d),f=.18+.82*Math.abs(Math.cos(t*7+b.p));x.save();x.translate(px,py);x.rotate(.25+Math.sin(t+b.p)*.2);for(const n of[-1,1]){x.save();x.scale(n*f,1);x.drawImage(b.w,0,-z*.6,z*.8,z);x.restore()}x.fillStyle='#1c0d12';x.beginPath();x.ellipse(0,0,z*.035,z*.25,0,0,7);x.fill();x.restore()}}
if(day<.97){x.globalCompositeOperation='multiply';x.fillStyle=lin(x,hz-H*.12,hz,'#fff',css([60+195*day,70+185*day,140+115*day]));x.fillRect(0,hz-H*.12,W,H);x.globalCompositeOperation='source-over'}
for(const[a,b,p]of dust)glow(a*W+Math.sin(t*.5+p)*18,((b-t*.012)%1+1)%1*H,4+Math.sin(t*3+p)*2,'rgba(255,235,160,.9)');
for(const[a,b,k,p]of lamps){const px=a*W+Math.sin(t*.4+p)*14,py=(((b-t*.018*k)%1+1)%1)*H,r=5*k;glow(px,py,r*4,'rgba(255,170,70,.55)');x.fillStyle='#ffc56b';x.beginPath();x.moveTo(px-r,py-r*1.3);x.lineTo(px+r,py-r*1.3);x.lineTo(px+r*.7,py+r);x.lineTo(px-r*.7,py+r);x.fill()}
/* 3D dive: a swirling tunnel of water and petals */
if(cur===0&&!calm&&T>8&&T<12.1){const p=Math.min(1,(T-8)/4),go=p*6+p*p*14,f=Math.min(W,H)*.9,wrap=z=>((z%20)+20)%20+.4,
C=z=>[W/2+Math.sin(z*.28+go*.35)*z*W*.006,H*.52+Math.cos(z*.22+go*.3)*z*H*.003],mix=(a,b)=>css(rgb(a).map((v,i)=>v+(rgb(b)[i]-v)*p)),fade=z=>Math.min(1,(20.4-z)/7,(z-.4)*1.5);
const[ex,ey]=C(18),bg=x.createRadialGradient(ex,ey,0,ex,ey,Math.hypot(W,H)*.75);bg.addColorStop(0,mix('#ffd9b0','#bdf5e4'));bg.addColorStop(.22,mix('#b45a86','#2a8c8a'));bg.addColorStop(1,mix('#1c0c30','#04181f'));
x.save();x.globalAlpha=ease(T-8);x.fillStyle=bg;x.fillRect(0,0,W,H);const A=x.globalAlpha;
x.globalCompositeOperation='lighter';
for(let i=0;i<22;i++){const z=wrap(i*20/22-go),[a,b]=C(z),r=f*1.1/z;x.beginPath();for(let k=0;k<=48;k++){const q=k/48*6.2832,w=r*(1+.08*Math.sin(q*5+t*3+i)+.04*Math.sin(q*9-t*4));x[k?'lineTo':'moveTo'](a+Math.cos(q)*w,b+Math.sin(q)*w*1.15)}
x.strokeStyle=`hsl(${330-160*p+(i%3)*14} 90% 72%)`;x.globalAlpha=A*.16*fade(z);x.lineWidth=Math.min(34,f*.07/z);x.stroke();x.globalAlpha=A*.6*fade(z);x.lineWidth=Math.min(4,f*.008/z);x.stroke()}
x.globalCompositeOperation='source-over';
for(const o of swirl.map(o=>({o,z:wrap(o.z-go*1.25)})).sort((a,b)=>b.z-a.z)){const{o:s,z}=o,[a,b]=C(z),q=s.a+go*.18+z*.09,px=a+Math.cos(q)*s.r*f/z,py=b+Math.sin(q)*s.r*f*1.15/z,d=Math.min(110,f*.14*s.s/z);
x.save();x.translate(px,py);x.rotate(q+t*s.v);x.scale(1,.25+.75*Math.abs(Math.cos(t*2.5*s.v+s.a*7)));x.globalAlpha=A*Math.max(0,fade(z));x.drawImage(leaf,-d/2,-d/2,d,d);x.restore()}
x.globalCompositeOperation='lighter';x.globalAlpha=A;glow(ex,ey,f*(.12+p*p*p*1.1),'rgba(190,255,235,.6)');x.restore()}
const u=cur===0&&!calm?Math.max(0,Math.min(1,T-11,14-T)):0;
if(u){x.globalAlpha=u;x.fillStyle=lin(x,0,H,'#8fd6c4','#06262e');x.fillRect(0,0,W,H);x.fillStyle='rgba(220,255,240,.12)';for(let i=0;i<6;i++){const a=i*W/5+Math.sin(t+i)*20;x.beginPath();x.moveTo(a,0);x.lineTo(a+25,0);x.lineTo(a-60,H);x.lineTo(a-130,H);x.fill()}
x.strokeStyle='#14534a';x.lineWidth=4;for(let i=0;i<40;i++){const a=i*W/38;x.beginPath();x.moveTo(a,H);x.quadraticCurveTo(a+Math.sin(t+i)*30,H*.8,a+Math.sin(t*1.3+i)*20,H*(.45+.3*((i*.37)%1)));x.stroke()}
for(const[a,b,k,p]of koi.concat(koi.map(([a,b,k,p])=>[a+.47,(b+.31)%1,k*.6,p+2]))){x.save();x.translate(((a+t*.07*k)%1.2)*W-40,b*H+Math.sin(t+p)*12);x.scale(k,k);x.fillStyle='#fff1e6';x.beginPath();x.ellipse(0,0,24,8,0,0,7);x.fill();const w=Math.sin(t*9+p)*7;x.beginPath();x.moveTo(-20,0);x.quadraticCurveTo(-40,w-14,-48,w);x.quadraticCurveTo(-40,w+14,-20,0);x.fill();x.fillStyle='#f4622a';x.beginPath();x.ellipse(6,-2,11,5,0,0,7);x.fill();x.restore()}
for(const o of swirl){const k=.35+o.s*o.r,px=((o.a/6.2832)*W+Math.sin(t*2+o.z)*8*k+W)%W,py=H-((o.z/20*H+t*70*k)%H),r=5*k*k+1;x.beginPath();x.arc(px,py,r,0,7);x.fillStyle='rgba(200,255,240,.12)';x.fill();x.lineWidth=1;x.strokeStyle='rgba(225,255,248,.6)';x.stroke();x.fillStyle='#fff';x.fillRect(px-r*.45,py-r*.45,r*.3,r*.3)}
x.globalAlpha=1}})();
}
/* portrait made of lights rising from the water */
let raf;function portrait(){const c=$('#fly'),x=c.getContext('2d'),img=$('#real');img.style.opacity=0;c.style.opacity=1;c.width=600;c.height=900;
const m=document.createElement('canvas');m.width=m.height=600;const q=m.getContext('2d'),k=Math.max(560/img.naturalWidth,740/img.naturalHeight),w=img.naturalWidth*k,h=img.naturalHeight*k;
const cut=c=>{c.beginPath();[[215,52],[272,30],[345,42],[408,92],[452,150],[492,240],[504,340],[504,672],[62,672],[112,570],[162,500],[236,452],[236,415],[192,382],[160,315],[153,265],[170,212],[168,188],[180,128],[196,85]].forEach(([a,b],i)=>c[i?'lineTo':'moveTo']((600-w)/2+a/504*w,b/672*h));c.closePath();c.clip()};q.save();cut(q);q.drawImage(img,(600-w)/2,0,w,h);q.restore();q.globalCompositeOperation='source-atop';q.fillStyle='rgba(255,140,60,.14)';q.fillRect(0,0,600,600);
q.globalCompositeOperation='destination-in';const V=q.createRadialGradient(300,290,150,300,290,310);V.addColorStop(0,'#000');V.addColorStop(.6,'#000e');V.addColorStop(1,'#0000');q.fillStyle=V;q.fillRect(0,0,600,600);
const words=document.createElement('canvas');words.width=words.height=600;const g=words.getContext('2d'),LOVE=['Love','प्यार','ପ୍ରେମ','প্রেম','காதல்','ప్రేమ','ಪ್ರೀತಿ','സ്നേഹം','પ્રેમ','ਪਿਆਰ','Amour','Amor','Amore','Liebe','愛','爱','사랑','حب','عشق','Любовь','Αγάπη','ความรัก','אהבה','Aşk','Cinta','Upendo'];
g.font='900 18px sans-serif';g.textBaseline='top';for(let y=0,n=0;y<600;y+=18)for(let px=-R()*30;px<600;){const w=LOVE[n++*7%LOVE.length];g.fillText(w,px,y);px+=g.measureText(w).width+6}
const full=document.createElement('canvas');full.width=full.height=600;const fx=full.getContext('2d');fx.drawImage(words,0,0);fx.drawImage(words,.7,0);fx.drawImage(words,0,.7);
q.globalCompositeOperation='destination-in';q.drawImage(full,0,0);q.globalCompositeOperation='lighter';q.globalAlpha=.85;q.drawImage(m,0,0);q.globalAlpha=1;q.globalCompositeOperation='destination-over';q.globalAlpha=.16;q.save();cut(q);q.drawImage(img,(600-w)/2,0,w,h);q.restore();q.globalAlpha=1;q.globalCompositeOperation='destination-in';q.fillStyle=V;q.fillRect(0,0,600,600);
const P=[];for(let y=0;y<600;y+=12)for(let i=0;i<600;i+=12)if(Math.hypot(i-300,y-290)<290)P.push({x:i,y,d:R(),p:R()*9,s:R()*600});
const ease=v=>1-Math.pow(1-Math.max(0,Math.min(1,v)),3),t0=performance.now();cancelAnimationFrame(raf);
let loved=false;img.style.transition='none';img.style.clipPath='';img.style.zIndex=1;img.style.borderRadius='28px';
const heart=k=>'polygon('+Array.from({length:60},(_,i)=>{const a=i/60*6.2832,hx=16*Math.sin(a)**3,hy=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a);return`${50+hx*k}% ${42-hy*k*.667}%`}).join()+')';
const hearts=()=>{const b=$('#frame').getBoundingClientRect();for(let i=0;i<24;i++){const e=document.createElement('i'),z=14+R()*22,dx=(R()-.5)*160;e.textContent='♥';e.style.cssText=`position:fixed;z-index:6;pointer-events:none;font-style:normal;font-size:${z}px;color:hsl(${335+R()*20} 100% ${65+R()*18}%);left:${b.left+R()*b.width}px;top:${b.top+b.height*(.45+R()*.5)}px`;document.body.append(e);
e.animate([{transform:'scale(0)',opacity:0},{opacity:1,offset:.2},{transform:`translate(${dx}px,${-120-R()*220}px) scale(1.3) rotate(${dx/4}deg)`,opacity:0}],{duration:1800+R()*1400,delay:R()*700,fill:'backwards',easing:'ease-out'}).onfinish=()=>e.remove()}};
(function f(now){const t=(now-t0)/1000+(calm?9:0);x.clearRect(0,0,600,900);const solid=ease((t-5)/2);
const scene=()=>{const B=x.createRadialGradient(300,290,60,300,290,300);B.addColorStop(0,'rgba(10,3,20,.96)');B.addColorStop(.7,'rgba(10,3,20,.85)');B.addColorStop(1,'rgba(18,6,30,0)');x.globalAlpha=Math.min(1,t/2);x.fillStyle=B;x.fillRect(0,0,600,600);x.globalAlpha=solid;x.drawImage(m,0,0);for(const p of P){const e=ease((t-.5-p.d*2.5)/2.5);if(!e||solid===1)continue;const px=p.s+(p.x-p.s)*e+Math.sin(t*3+p.p)*(1-e)*40,py=600+(p.y-600)*e;x.globalAlpha=(1-solid)*Math.min(1,e*3);x.drawImage(m,p.x,p.y,12,12,px,py,11,11);x.fillStyle=`rgba(255,200,110,${1-e*.9})`;x.beginPath();x.arc(px+6,py+6,3.5,0,7);x.fill()}x.globalAlpha=1};
scene();
const r=document.createElement('canvas');r.width=600;r.height=600;r.getContext('2d').drawImage(c,0,0,600,600,0,0,600,600);
for(let y=0;y<300;y+=4){x.globalAlpha=.45*(1-y/300);x.drawImage(r,0,596-y,600,4,Math.sin(y*.12+t*2.4)*(2+y*.04),600+y,600,4)}x.globalAlpha=1;
for(let i=0;i<3;i++){const u=(t-7-i*.5)/2.5;if(u>0&&u<1){x.strokeStyle=`rgba(255,225,180,${1-u})`;x.lineWidth=2;x.beginPath();x.ellipse(300,690,u*260,u*55,0,0,7);x.stroke()}}
for(let i=0;i<26;i++){const u=(t*.07+i*.137)%1;x.fillStyle=`rgba(255,215,130,${(1-u)*.9})`;x.beginPath();x.arc((i*97)%600+Math.sin(t+i)*14,650-u*640,2+i%3,0,7);x.fill()}
const v=Math.max(0,Math.min(1,(t-10)/2.6));
if(v){if(!loved){loved=true;if(!calm){hearts();$('#frame').animate([{transform:'scale(1)'},{transform:'scale(1.05)'},{transform:'scale(.99)'},{transform:'scale(1)'}],{duration:900,delay:1800})}}
img.style.opacity=1;img.style.clipPath=v<1&&!calm?heart(.4+v*v*12):''}
if((cur===1&&v<1)||t<9)raf=requestAnimationFrame(f)})(t0)}
/* cubes */
const faces=['rotateY(0deg)','rotateY(90deg)','rotateY(180deg)','rotateY(-90deg)','rotateX(90deg)','rotateX(-90deg)'];
$$('.cube').forEach(c=>{let x=-15,y=25,vx=0,vy=0,z=1,down=null;const st=c.parentNode;
faces.forEach((f,i)=>{const m=new Image();m.loading='lazy';m.alt='Gelhu';m.src=src(+c.dataset.from+i);m.style.transform=f+' translateZ(calc(var(--s) / 2))';c.append(m)});
st.onpointerdown=e=>{down=e;vx=vy=0;st.setPointerCapture(e.pointerId)};
st.onpointermove=e=>{if(!down)return;vy=(e.clientX-down.clientX)*.5;vx=-(e.clientY-down.clientY)*.5;x+=vx;y+=vy;down=e};
st.onpointerup=st.onpointercancel=()=>down=null;st.ondblclick=()=>z=z>1?1:1.3;
st.onwheel=e=>{e.preventDefault();z=Math.min(1.4,Math.max(.7,z-e.deltaY*.001))};
(function spin(){if(!down){x+=vx;y+=vy;vx*=.93;vy*=.93;if(!calm)y+=.12}c.style.transform=`scale(${z}) rotateX(${x}deg) rotateY(${y}deg)`;requestAnimationFrame(spin)})()});
/* counter */
const start=new Date(2025,1,4),addM=n=>{const d=new Date(2025,1+n,4);return d};
function count(){const now=new Date();let m=(now.getFullYear()-2025)*12+now.getMonth()-1;if(addM(m)>now)m--;
const a=addM(m),today=new Date(now.getFullYear(),now.getMonth(),now.getDate()),days=Math.round((today-a)/864e5);
const v=[Math.floor(m/12),m%12,days,now.getHours(),now.getMinutes(),now.getSeconds()];
$('#count').innerHTML=['Years','Months','Days','Hours','Minutes','Seconds'].map((n,i)=>`<div><b>${v[i]}</b>${n}</div>`).join('')}
count();setInterval(count,1000);
$('#line').innerHTML=[['4 February 2025','Our story began'],['16 May 2025','Your head on my shoulder',13],['17 May 2025','I proposed to you, with chocolates 🍫'],['24 May 2025','That look of yours',14],['16 June 2025','Holding on close',15],['19 August 2025','Just us',16],['23 July 2026','Still smiling together',17],['Today','Still choosing you']].map(([d,t,i])=>`<li><b>${d}</b><br>${t}${i?`<img loading="lazy" src="${src(i)}" alt="Us">`:''}</li>`).join('');
/* letter and music */
const LETTER=`My Dearest Gelhu,

If someone asked me for the most beautiful thing that ever happened to me, I wouldn't need a second. I would simply say your name.

I still remember the beginning of our story. I never knew one ordinary moment could open into something so extraordinary. Since 4 February 2025, you have quietly found your way into every beautiful thought, every little dream, and every future I imagine.

I don't know how to explain what happens inside me when you smile. Your happiness has become something I treasure more than my own comfort. Sometimes I wish I could pause time, just to stay in those little moments with you.

I love the way you rest your head on my shoulder. I love holding your hand in crowded places, because even in a world full of people, I want you to feel you are never alone. I love surprising you with roses, not because flowers can say everything, but because every month I want to remind you that you are still my favourite person.

I don't promise you a life without difficulties. I promise I want to face them beside you. I want to be the shoulder you lean on, the one who listens when the world feels too loud, and the one who celebrates even your smallest victories.

One day, I dream of building a beautiful home with you. Not just walls and windows, but a place filled with your laughter, your favourite things, your dreams, and little pieces of you in every corner.

I want to see you reach everything your heart desires, to protect your smile, and to remind you how special you are, especially on the days you forget.

And if I could live a thousand lives, I would still hope that somehow, somewhere, I would find you in every one of them.

I want to love you through ordinary mornings, difficult evenings, silly arguments, sudden surprises, and every little chapter still waiting for us.

You are the person with whom I want to make memories I haven't even imagined yet.

I may never find words strong enough. But I hope every rose, every effort, every hug, and every moment beside you tells you what my words cannot.

If my heart had a home, it would always be wherever you are.

Forever choosing you,
Your Love ❤️`;
function tune(){const A=audio,ch=[[261,329,392,494],[220,261,329,392],[174,220,261,329],[196,247,294,392]];let n=0;setInterval(()=>{if(!playing)return;const o=A.createOscillator(),g=A.createGain(),t=A.currentTime;o.frequency.value=ch[(n>>3)%4][[0,1,2,3,2,1,2,1][n%8]];n++;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+2);o.connect(g).connect(A.destination);o.start(t);o.stop(t+2)},420)}
function music(on){if(!audio){audio=new(window.AudioContext||window.webkitAudioContext)();tune()}audio.resume();playing=on;$('#music').textContent=on?'Music on':'Music off'}
$('#music').onclick=()=>music(!playing);
let typer;$('#open').onclick=()=>{music(true);$('#env').classList.add('go');$('#open').hidden=true;later(()=>{const l=$('#letter');l.hidden=false;let i=0;const done=()=>$('#s5 .next').hidden=false;if(calm){l.textContent=LETTER;return done()}typer=setInterval(()=>{l.textContent=LETTER.slice(0,i+=2);if(i>=LETTER.length){clearInterval(typer);done()}},60);l.onclick=()=>i=LETTER.length},calm?100:2900)};
/* scenes */
const skies=[['#6b4a93','#e07c8e','#ffc46e'],['#2e1c55','#8a4683','#f29a78'],['#24164a','#6d3a78','#d97c86'],['#140d33','#3f2663','#9a5378'],['#0f0a28','#2d1c4f','#6d3f6c'],['#5a3a82','#e8808a','#ffd07a']];
function burst(){if(calm)return;for(let i=0;i<32;i++){const e=document.createElement('i'),a=R()*6.3,d=Math.max(innerWidth,innerHeight)*(.3+R()*.6),z=10+R()*26;e.className='petal';e.style.cssText=`width:${z}px;height:${z*1.3}px`;document.body.append(e);
e.animate([{transform:'translate(0,0) scale(.2) rotate(0)',opacity:0},{opacity:1,offset:.25},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(1.8) rotate(${R()*720}deg)`,opacity:0}],{duration:1800+R()*900,easing:'cubic-bezier(.33,0,.2,1)'}).onfinish=()=>e.remove()}}
function show(n){stopFx();if(n!==cur){burst();const w=$('#world'),o=document.createElement('canvas');o.width=w.width;o.height=w.height;o.getContext('2d').drawImage(w,0,0);o.className='ghost';w.after(o);if(o.animate)o.animate([{opacity:1},{opacity:0}],{duration:1600,easing:'ease-in-out'}).onfinish=()=>o.remove();else o.remove()}timers.forEach(clearTimeout);timers=[];clearInterval(typer);cur=n;$$('section').forEach((s,i)=>{s.classList.toggle('on',i===n);s.classList.toggle('past',i<n);if(i===n)s.scrollTop=0});setSky(skies[n]);$('#skip').hidden=n>1;
if(n===0)tour();if(n===1)portrait();
if(n===4){$('#env').className='';$('#open').hidden=false;$('#letter').hidden=true;$('#s5 .next').hidden=true}
if(n===5)$$('#wish>*').forEach((e,i)=>{e.classList.remove('on');later(()=>e.classList.add('on'),calm?0:800+i*2200)})}
$$('.next').forEach(b=>b.onclick=()=>show(cur+1));$('#skip').onclick=()=>show(2);$('#replay').onclick=()=>show(0);
const ready=()=>{$('#bar').value=100;$('#enter').hidden=false};
$('#real').onload=ready;$('#real').onerror=ready;$('#real').src='assets/her-main-photo.jpg';
$('#enter').onclick=()=>{$('#load').hidden=true;$('#music').hidden=false;show(0)};


/* the two boxes */
let fxRaf,fxEnd;
function stopFx(){cancelAnimationFrame(fxRaf);if(fxEnd)fxEnd();fxEnd=null}
function fx(box,dur,draw){stopFx();const c=document.createElement('canvas'),x=c.getContext('2d'),W=innerWidth,H=innerHeight,k=Math.min(devicePixelRatio,1.5),faces=[...box.querySelectorAll('img')],was=faces.map(f=>f.style.transform);
c.width=W*k;c.height=H*k;x.scale(k,k);c.id='fx';
faces.forEach((f,i)=>f.style.transform=was[i].replace('/ 2)','* 1.05)'));
fxEnd=()=>{c.remove();faces.forEach((f,i)=>f.style.transform=was[i])};
later(()=>{document.body.append(c);const t0=performance.now();(function f(){const t=(performance.now()-t0)/1000;x.clearRect(0,0,W,H);draw(x,t,W,H);if(t<dur)fxRaf=requestAnimationFrame(f);else stopFx()})()},calm?0:700)}
const sprite=(text,font,color,w,h)=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const g=c.getContext('2d');g.scale(2,2);g.font=font;g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ff2f6e';g.shadowBlur=14;g.fillStyle=color;g.fillText(text,w/2,h/2);return c};
const hs=['#ff3d6e','#ff7aa8','#ffc2d6'].map(c=>sprite('♥','48px serif',c,64,64)),ws=['#fff','#ffd9a0'].map(c=>sprite('I love you',"600 26px 'Dancing Script',cursive",c,140,48));
/* box 1: hearts and words fill the screen, then a storm takes them */
$('#box1').onclick=()=>{const cols=Math.ceil(innerWidth/50),rows=Math.ceil(innerHeight/46),P=[];
for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)P.push({x:(c+.2+R()*.6)*innerWidth/cols,y:(r+.2+R()*.6)*innerHeight/rows,d:(1-r/rows)*1.6+R()*.5,z:.7+R()*.7,a:R()-.5,p:R()*9,w:(r*cols+c)%4===0});
P.sort((a,b)=>a.z-b.z);
fx($('.stage .cube'),6.4,(x,t,W,H)=>{x.fillStyle=`rgba(45,6,35,${Math.min(.8,t*.4,(6.4-t)*.6)})`;x.fillRect(0,0,W,H);
for(const p of P){const u=Math.max(0,Math.min(1,(t-p.d)/1.3));if(!u)continue;const s=Math.max(0,t-4.4-(p.x/W)*.35),q=s*s;
const px=p.x+q*W*.9*p.z+Math.sin(q*5+p.p)*s*90,py=-80+(p.y+80)*(1-(1-u)**3)-q*H*.25*p.z+Math.cos(q*6+p.p)*s*110,img=p.w?ws[(p.p|0)%2]:hs[(p.p|0)%3],w=img.width/2*p.z,h=img.height/2*p.z;
x.save();x.translate(px,py);x.rotate(p.a*.6+s*s*7*p.a);x.scale(Math.cos((1-u)*5+s*8*p.a),1);x.drawImage(img,-w/2,-h/2,w,h);x.restore()}
if(t>4.4){x.strokeStyle='#ffffff55';x.lineWidth=2;for(let i=0;i<30;i++){const a=((i*137+t*1900)%(W+300))-200,b=(i*89)%H;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+70,b-25,a+160,b-10);x.stroke()}}})};
/* box 2: love meter that climbs until it bursts */
$('#box2').onclick=()=>{const B=Array.from({length:220},(_,i)=>({a:R()*6.283,v:.25+R(),z:R()*2.4-.6,i,p:R()*9})),BOOM=5.5;
fx($('.rose .cube'),9.5,(x,t,W,H)=>{const S=Math.min(W*.8,H*.5)/34,cy=H*.44;x.globalAlpha=Math.max(0,Math.min(1,t*2.5,(9.5-t)*1.5));
const bg=x.createRadialGradient(W/2,cy,0,W/2,cy,H*.8);bg.addColorStop(0,'#5a0f3c');bg.addColorStop(1,'#12031c');x.fillStyle=bg;x.fillRect(0,0,W,H);x.textAlign='center';x.fillStyle='#fff';
if(t<BOOM){const u=t/BOOM,val=u<.5?Math.round(u*200):Math.round(100*Math.pow(1000,(u-.5)*2)),sh=u*u*u*12,beat=1+Math.max(0,Math.sin(t*(5+t*3)))*.07*(1+u);
x.save();x.translate(W/2+(R()-.5)*sh,cy+(R()-.5)*sh);x.scale(S*beat,S*beat);const path=()=>{x.beginPath();for(let i=0;i<=60;i++){const a=i/60*6.283;x.lineTo(16*Math.sin(a)**3,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))-2)}x.closePath()};
path();x.shadowColor='#ff4f86';x.shadowBlur=30+u*60;x.fillStyle='#ffffff18';x.fill();x.save();path();x.clip();const lv=16-Math.min(1,u*2)*30,g=x.createLinearGradient(-16,0,16,0);g.addColorStop(0,'#a0083f');g.addColorStop(.35,'#ff5c8a');g.addColorStop(1,'#8d0636');x.fillStyle=g;x.beginPath();x.moveTo(-18,20);for(let a=-18;a<=18;a++)x.lineTo(a,lv+Math.sin(a*.35+t*6)*1.1);x.lineTo(18,20);x.fill();
x.fillStyle='#ffffff40';x.beginPath();x.ellipse(-8,-9,3,5,.7,0,7);x.fill();x.restore();path();x.lineWidth=.5;x.strokeStyle='#ffd9e6';x.stroke();
if(u>.65){x.strokeStyle='#fff';x.lineWidth=.25;for(let i=0;i<(u-.65)*30;i++){const a=i*2.4;x.beginPath();x.moveTo(0,0);for(let j=1;j<5;j++)x.lineTo(Math.cos(a+Math.sin(i+j*3)*.3)*j*3.4,Math.sin(a+Math.sin(i+j*3)*.3)*j*3.4);x.stroke()}}x.restore();
x.font="600 46px 'Cormorant Garamond',serif";x.fillText(val.toLocaleString()+'%',W/2,cy+S*22);x.font="24px 'Dancing Script',cursive";x.fillText('My love for you',W/2,cy-S*19)}
else{const s=t-BOOM,go=1-Math.exp(-s*1.8);for(const p of B){const k=1+p.z*go,d=go*p.v*Math.max(W,H)*.6*Math.max(.2,k),img=p.i%7?hs[p.i%3]:ws[p.i%2],w=img.width/2*.7*Math.max(.15,k),h=img.height/2*.7*Math.max(.15,k);x.save();x.translate(W/2+Math.cos(p.a)*d,cy+Math.sin(p.a)*d+s*s*14);x.rotate(s*(p.p-4)*.5);x.drawImage(img,-w/2,-h/2,w,h);x.restore()}
if(s<.6){x.fillStyle=`rgba(255,235,240,${1-s/.6})`;x.fillRect(0,0,W,H)}
if(s>.9){x.globalAlpha*=Math.min(1,s-.9);x.fillStyle='#fff';x.shadowColor='#000';x.shadowBlur=12;x.font="600 34px 'Dancing Script',cursive";x.fillText('It broke the meter.',W/2,cy);x.fillText('My love has no limit ❤️',W/2,cy+48);x.shadowBlur=0}}
x.globalAlpha=1})};
