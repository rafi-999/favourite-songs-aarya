(()=>{
const stage=document.getElementById('pixel-life-stage'),rig=document.getElementById('pixel-life-rig'),canvas=document.getElementById('pixel-life-character'),c=canvas.getContext('2d');
const root=new URL('.',document.currentScript.src),images={},reduce=matchMedia('(prefers-reduced-motion: reduce)');
stage.style.cssText='height:auto;aspect-ratio:340/180;width:min(100%,380px)';
rig.style.cssText='inset:0;width:100%;height:100%;aspect-ratio:auto;transform:none';
canvas.width=1020;canvas.height=540;
canvas.style.cssText='transform:none;position:relative;background:linear-gradient(transparent,transparent)';
canvas.setAttribute('aria-label','Rafi and Aarya • Tap for a kiss, double tap for a kiss back, tap beside them for another gift');
const style=document.createElement('style');style.textContent='#pixel-life-rig:before,#pixel-life-stage:before{display:none}';document.head.append(style);
const {sin,cos,PI}=Math,TAU=2*PI,clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,x)=>a+(b-a)*x;
const ink='#401d20',fur='#f1823d',dark='#663127',milk='#fff2dc',pink='#ea477d';
function group(x,y,r,s,fn){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);fn();c.restore()}
function paint(p,f,l=ink,w=1.65){if(f){c.fillStyle=f;c.fill(p)}if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke(p)}}
function path(d,...a){paint(new Path2D(d),...a)}
function oval(x,y,w,h,...a){const p=new Path2D();p.ellipse(x,y,w,h,0,0,TAU);paint(p,...a)}
function heart(x,y,s,r=0){
 group(x,y,r,s,()=>{path('M0 7 C-20 -5 -6 -14 0 -6 C6 -14 20 -5 0 7','#ff729c','#c63669',1.4);oval(-4,-5,1.6,1,'white',null)})
}
function bloom(x,y,r){
 group(x,y,r,1,()=>{
 path('M0 7 Q-2 -8 0 -24',null,'#356b47',2.6);
 path('M0 -5 Q-10 -5 -10 -15 Q-1 -14 0 -5 M0 -10 Q2 -18 9 -17 Q8 -10 0 -10','#83b765','#356b47',1);
 group(0,-25,-r*.45,1,()=>{
 for(let i=0;i<7;i++)group(0,0,TAU*i/7,1,()=>oval(0,-5.4,3.7,5,'#ff97b3','#983250',1));
 oval(0,0,4,4,'#ffdb6e','#983250',1);oval(-1,-1,1.4,1,'#fff5be',null)
 })})
}
function head(happy,blink,k){
 for(let d of [-1,1])group(d*(24-6*k)+5*k,-20-2*k,d*.28+.17*k,1-(d>0?.38:0)*k,()=>{
 path('M-13 6 Q-8 -13 0 -15 Q9 -16 12 7Z',milk,ink,2);
 path('M-8 3 Q0 -20 8 3Z','#bc5940',null)})
 path('M-36 0 C-36 -36 35 -38 36 0 L39 6 L35 6 L37 11 Q26 27 0 26 Q-26 27 -37 11 L-35 6 L-39 6Z',fur,ink,2);
 for(let d of [-1,1]){
 // Turn the face as a unit. The far eye disappears behind the bridge of the nose.
 const far=d>0,side=far?1-k*.94:1;
 c.save();c.translate(21*k,0);c.scale(d*side,1);
 c.globalAlpha=far?1-k:1;
 path('M5 14 Q18 11 30 -8 Q31 2 36 8 Q23 25 6 23Z',milk,null);
 path('M9 -9 Q13 -22 23 -12 Q21 -8 9 -9',milk,null);
 oval(23,10,5,2.7,'#ff9c97',null);
 if(happy||blink)group(-3*k,-3*k,0,1,()=>path('M8 4 Q14 -4 19 4',null,ink,2.5));
 else{oval(14,2,4.9,6.1,'#30151c',null);oval(12.6,0,1.9,2,'white',null);oval(15.6,4,1,1,'white',null)}
 c.restore()}
 const purse=clamp((k-.39)/.23);
 group(28*k,-3*k,0,1,()=>{
 oval(0,13,13,10,milk,k>.01?'rgba(64,29,32,'+clamp((k-.77)*4)+')':null,1.5);
 oval(-3*k,13,13,10,milk,null);
 oval(6*k,8,4,2.7,ink,null);
 // Keep the mouth attached to the muzzle through the turn.
 const p=purse;
 c.beginPath();c.moveTo(-5+12*p,13);
 c.quadraticCurveTo(13*p,16-3*p,5+5*p,13+2*p);
 c.quadraticCurveTo(13*p,24-7*p,-5+12*p,13+4*p);
 c.fillStyle=pink;c.fill();c.strokeStyle=ink;c.lineWidth=1.4;c.stroke();
 })
}
let present=0,returning=false,firstTap=-10;
function chooseGift(){
 try{
   const bag=JSON.parse(localStorage.getItem('arq-gift-bag')||'[]');
   const choices=Array.isArray(bag)&&bag.length&&bag.every(i=>[0,1,2,3].includes(i))?bag:[0,1,2,3];
   const last=Number(localStorage.getItem('arq-last-gift')??-1);
   const options=choices.length===4?choices.filter(i=>i!==last):choices;
   present=options[Math.floor(Math.random()*options.length)];
   localStorage.setItem('arq-last-gift',String(present));
   localStorage.setItem('arq-gift-bag',JSON.stringify(choices.filter(i=>i!==present)));
 }catch{present=(present+1+Math.floor(Math.random()*3))%4}
}
function gift(x,y,r,lap){
 if(!present)return bloom(x,y,r);
 group(x,y,r*.28,1-.22*lap,()=>{
 if(present===1){
   // Plush with a pink romper, stitched hem and matching bow.
   for(const d of [-1,1]){
     oval(8*d,2,5,4,'white','#4f2431',1.3);
     oval(10*d,-6,4,5,'white','#4f2431',1.3)
   }
   oval(0,-5,9,9,'#ff87b3','#4f2431',1.3);
   heart(0,-5,.34);
   c.drawImage(images.idle,30,27,194,137,-18,-34,36,25.4);
 }else if(present===2){
   const red='#dd233a';
   oval(0,-18,16,4,'#91242d',ink,1.4);
   for(const [a,b,h] of [[-10,-23,.6],[7,-24,-.45],[-2,-20,.15]]){
     group(a,b,h,1,()=>{
       oval(0,-7,2.6,4,milk,ink,1);
       path('M-3 -6Q-7 -6 -6 -1Q-11 6 -3 8Q5 12 7 4Q9 -2 3 -4Z','#ef9537','#803817',1.4);
       for(let j=0;j<4;j++)oval(j*2-4,j%2*3,1,1,'#ffce69',null)
     })
   }
   path('M-16 -18Q0 -14 16 -18L12 5Q0 9 -12 5Z','#fff8e7',ink,1.4);
   for(const d of [-1,1])group(0,0,0,1,()=>{c.scale(d,1);path('M9 -16L15 -17L11.5 5L7 6Z',red,null)});
   c.fillStyle='#401723';c.font='italic 900 9px serif';c.textAlign='center';c.fillText('KFC',0,-3,19)
 }else{
   path('M-17 -16L-4 6H4L17 -16L0 -23Z','#ffe2b0','#9b4959',1.25);
   path('M-16 -15L3 1L16 -15L1 -10Z','#fff8e8',null);
   for(const d of [-1,1])group(0,0,0,1,()=>{c.scale(d,1);path('M2 -12Q9 -35 19 -27Q17 -16 2 -12','#6fac76','#356b47',1.1)});
   for(const [a,b,f] of [[-9,-24,'#f24979'],[0,-30,'#ffabc7'],[10,-23,'#ff648d'],[-3,-20,'#ff819b'],[5,-17,'#fff2ce']]){
     group(a,b,a,1,()=>{
       for(let j=0;j<5;j++)group(0,0,j*TAU/5,1,()=>oval(0,3.5,3,3.2,f,'#a6385b',.85));
       oval(0,0,2.5,2.5,'#ffcb52','#bc6636',.8)
     })
   }
   path('M0 -2Q-12 -10 -8 -1Q-6 3 0 -2Q11 4 8 -5Q7 -8 0 -2','#ff6496','#97294a',1)
 }
 })
}
let kissAt=-100,queued=false;
function draw(t){
 c.setTransform(3,0,0,3,0,0);c.clearRect(0,0,340,180);c.lineJoin=c.lineCap='round';
 const ease=(a,b)=>{let u=clamp((t-a)/(b-a));return u*u*(3-2*u)},arc=(a,b)=>sin(PI*clamp((t-a)/(b-a)));
 const u=t-kissAt,beat=(a,b)=>ease(kissAt+a,kissAt+b);
 const reach=beat(.18,.96)-beat(1.37,2.32),back=returning?reach:0,kiss=reach-back,blush=beat(.86,1.34)-beat(2.22,3.2);
 const turn=returning?0:beat(.05,.85)-beat(1.48,2.46),snuggle=beat(.67,1.05)-beat(1.49,2.13);
 const tuck=beat(.06,.83)-beat(1.62,2.5);
 const listen=(ease(10.3,11.25)-ease(16.5,17.6))*(1-tuck);
 const sway=.085*sin((t-10.3)*PI*1.56)*listen;
 const rest=ease(17,19.35),nest=rest*(1-tuck);
 const walk=clamp((t-.18)/2.72),dist=1-(1-walk)**1.18,phase=dist*TAU*4.5,steps=1-ease(2.52,2.9);
 const offer=ease(3.12,4.24),take=ease(3.68,4.27),give=ease(4.45,5.25),join=ease(6.45,7.52);
 const sit=ease(7.62,8.41),seat=ease(7.76,8.56),cuddle=ease(8.25,9.12),breath=sin(t*2.35);
 const leanOffer=arc(3.1,5.5),px=6*rest-58+182*dist+3*join+4*leanOffer,py=164-Math.abs(sin(phase))*3*steps-arc(6.45,7.52)*4-arc(5.12,5.86)*12;
 const hopTime=clamp((t-5.19)/.60),hop=4*hopTime*(1-hopTime);
 const dip=3*arc(4.88,5.19)**2+3*arc(5.79,6.13)**2;
 const kx=232-5*rest-9*(ease(.87,1.35)+ease(1.35,1.83))-3*join-3*leanOffer,ky=164-13*hop;
 
 const crouch=14*sit+1.3*arc(8.17,8.65),lower=15*seat+1.3*arc(8.29,8.8),lean=arc(2.84,4.92),tilt=.14*lean+.095*cuddle;
 const drop=(lower+dip+.48*breath)/.45;
 const shoulderX=px+17+7*kiss,shoulderY=py-39+crouch;
 const shift=present?23:14,kHandX=kx+shift*rest+((present?23:17)-shift*rest)*tuck-22-14*take+8*give,kHandY=ky+8*rest+2*tuck-37+lower-4*take+3*give+dip+.48*breath-2*hop;
 const handX=6*kiss+mix(px+27+21*offer,px+23-12*sit,give),handY=py-38+crouch-6*offer+9*give-2*sit+sin(phase)*2*steps;
 const grip=ease(4.07,4.5);
 const fx=mix(handX+2,kHandX-1,grip),fy=mix(handY,kHandY,grip)-arc(4.04,4.52)*2;
 for(const x of [px,kx])oval(x,164,30,4,'#84385426',null);
 // The tail follows the hips with a delayed swing.
 group(px-14,py-15+6*sit,-.24-.17*sit+.13*sin(t*3)*(1-.75*sit)+steps*.11*cos(phase),1,()=>{
 const d=new Path2D('M0 0 Q-53 0 -48 -34 Q-46 -49 -35 -38 Q-24 -16 0 -19Z');
 paint(d,fur);c.save();c.clip(d);
 path('M-44 -19 L-26 -30 M-34 -7 L-19 -21 M-17 -1 L-10 -21',null,'#a44324',7);c.restore();paint(d,null,ink)
 });
 group(px,py,.13*kiss,1,()=>{
 if(kiss>0)oval(3,-34,18*kiss,13*kiss,fur,null);
 oval(0,-29+sit*10,24+sit*2,26-sit*6,fur);
 oval(1,-25+sit*9,15,17-sit*4,milk,null);
 for(const d of [-1,1]){
 const step=d*sin(phase)*steps,lift=Math.max(0,d*cos(phase))*steps;
 group(d*(11+sit*7)+step*7,-7-lift*6-sit,step*.26+d*.32*sit,1,()=>{
 oval(0,-3+sit,9+sit,10+sit,dark);
 if(sit<1){c.globalAlpha=1-sit;oval(1,1,9,5.5,dark,ink,1.4);c.globalAlpha=1}
 if(sit>0){
 oval(0,1,5*sit,4*sit,'#ef9c89',null);
 for(const p of [-1,0,1])oval(4.5*p,-6+Math.abs(p)*1.5,1.55*sit,1.8*sit,'#ffc6af',null)
 }
 })}
 group(-18+5*sit,-35+crouch-4*sit,-.34-.6*sit+.3*steps*cos(phase),1,()=>oval(0,5,7,12-3*sit,dark))
 });
 function arm(x,y,u,v,color,w,border){
 c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w+3;c.strokeStyle=border;c.stroke();c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
 arm(shoulderX,shoulderY,handX,handY,dark,11,ink);
 const pandaFace=()=>group(px+2+lean*5+cuddle*6+kiss*(14-11*rest)-2*arc(kissAt,kissAt+.43)**2-3*back,py-70+crouch+breath*.9+lean*3+2*kiss+nest*1.5,tilt+sway+.035*sin(phase)*steps+.025*breath-.17*kiss+.055*nest,1,()=>head(t>4.53&&t<6.4||t>8.6,sin(t*3.16)>.992,turn));
 if(!cuddle||returning)pandaFace();
 // Articulated cutouts from the uploaded PixelLife artwork. All joints in source pixels.
 const stepA=ease(.87,1.35),stepB=ease(1.35,1.83);
 const tip=sway-.23*nest+(returning?-.31:.16)*snuggle-.14*arc(1.76,3.56)**2-.065*leanOffer-.075*cuddle+.013*breath;
 const blinkTime=t>8.8?(t-8.8)%4.65:t-.36;
 const blink=clamp(Math.min(blinkTime/.105,(.32-blinkTime)/.11));
 const joy=ease(5,5.18)-ease(5.84,6.04);
 const eye=Math.round(4*Math.max(rest,listen,beat(.7,.91)-beat(1.68,2.04),blink,joy,arc(7.85,8.42)));
 const sprite=images.idle;
 function piece(mask){
 c.save();c.clip(new Path2D(mask));c.drawImage(sprite,0,0,252,287,0,0,252,287);c.restore()
 }
 group(kx,ky,0,.45,()=>{
 // Each shoe stays planted until its own step. The knees tuck behind the skirt.
 for(const d of [-1,1]){
 const progress=d<0?stepA:stepB,lift=sin(PI*progress);
 const dx=18*((stepA+stepB)/2-progress)/.45+3*leanOffer/.45;
 const footX=d*(21+14*seat)+dx,footY=-16+2*seat-10*lift-5*hop;
 arm(d*19,-55+drop*.66,footX,footY-7,'#fff',32,'#110d10');
 group(footX,footY,d*(.57*seat+.14*lift+.12*hop),1,()=>{
 c.drawImage(sprite,d<0?82:126,236,44,37,-22,-21,44,37)
 })
 }
 if(seat>.4)oval(0,-17,29,(seat-.4)*19,'#27212b','#141015',2*(seat-.4));
 });
 const topY=ky+lower+dip+.48*breath-1.6*sin(PI*(stepA+stepB))**2;
 const rightX=kx+22+hop*8,rightY=topY-37-12*hop-3*arc(1.8,3.35);
 arm(kx+18,topY-43,rightX,rightY,'#fff',11,'#100c0e');
 oval(rightX,rightY,6.45,6.45,'#fff','#100c0e',1.6);
 arm(kx-18,topY-43,kHandX,kHandY,'#fff',10,'#100c0e');
 group(kx,topY,0,.45,()=>{
 c.translate(-126,-273);
 path('M81 164 L101 151 H150 L171 164 L150 170 H100Z','#ffc1d5','#130f12',3);
 piece('M85 160 L108 164 H144 L166 160 L184 170 L160 186 L162 195 L185 217 L159 226 Q126 234 93 226 L68 216 L90 195 L91 185 L71 170 Z');
 // Pivot at the collar. Only the eyes change frame during a blink.
 group(126-(19-15*rest)*back,159+7*back,tip,1,()=>{
 c.translate(-126,-159);
 piece('M0 0 H252 V166 H190 V149 Q172 160 152 163 Q126 168 100 163 Q80 160 62 149 V166 H0Z');
 if(eye&&images.blink!==sprite){
 for(const x of [88,161])c.drawImage(images.blink,eye*252+x-10,110,20,20,x-10,110,20,20)
 }
 if(blush>0)for(const x of [75,175]){
 c.save();c.globalAlpha=blush*.77;oval(x,138,13,5.6,'#ff87a5',null);
 for(let i=-1;i<=1;i++)arm(x+5*i,136,x+5*i-2,140,'#ef547a',1,'#ff98b1');
 c.restore()
 }
 })
 });
 if(cuddle&&!returning)pandaFace();
 if(back>0){
   const cheek=px+33-3*back;
   c.save();c.globalAlpha=back;
   oval(cheek-5,121,5.4,2.6,'#ff7a84',null);
   heart(cheek,116,.44*back,-.32);c.restore()
 }
 const lap=Math.max(tuck,rest),presentOffset=present===2?-2+5*lap:present===1?1+4*lap:present===3?3+2*lap:0;
 gift(fx+(present===2?10*(1-2*grip)+20*lap:0),fy+presentOffset,.22*steps*sin(phase)+.29*offer-.64*grip+.06*sin(t*3)+1.36*rest+(1.57-1.36*rest)*tuck,lap);
 oval(handX-2,handY+1,6.7,6.4,dark,ink,1.5);
 oval(kHandX,kHandY,6.7,6.6,'white','#130f12',1.9);
 for(let j=0;j<6;j++){
 let u=clamp((t-4.6-j*.14)/1.55);if(u>0&&u<1)heart(172+(j%2?1:-1)*(10+j*4)*u,102-79*u,.56*sin(PI*u),.2*sin(j))
 }
 if(u>.94&&u<2.8)for(let i=0;i<3;i++){
 const q=clamp((u-.94-i*.16)/1.48);
 if(q>0&&q<1)heart((returning?157:183)-5*rest+(i-1)*23*q,83-66*q,(i===1?.9:.54)*sin(q*PI),.25*(i-1))
 }
 // One pair of wired earbuds, shared between the two characters.
 if(listen>.001){
   c.save();c.globalAlpha=listen;
   const left=px-30, right=kx+33,ly=105-30*sway,ry=93+32*sway;
   const cable='M'+left+' '+ly+' Q'+(left-9)+' 157 115 165 Q157 177 170 150 Q212 184 241 152 Q'+(right+14)+' 135 '+right+' '+ry;
   path(cable,null,'#864060',3.2);path(cable,null,'#fff3fb',1.8);
   for(const [x,y,d] of [[left,ly,-1],[right,ry,1]])group(x,y,d*.23,1,()=>{
     oval(0,5,2.5,7,'#fff7fb','#87364e',1.2);
     oval(0,0,6.5,5.5,'#fff7fb','#87364e',1.35);heart(0,.6,.37)
   });
   group(170,150,.08*sway,1,()=>{
     path('M-7 -12H7Q10 -12 10 -9V10Q10 13 7 13H-7Q-10 13 -10 10V-9Q-10 -12 -7 -12','#ff94b1','#6f2949',1.4);
     path('M-6 -8H6V0H-6Z','#fff3da','#914359',.8);
     oval(0,6,4,4,'#fff9f1',null);oval(0,6,1.8,1.8,'#fa7299',null)
   });
   for(let j=0;j<4;j++){
     const phase=((t-10)*.46+j*.25)%1,d=j%2?1:-1;
     c.save();c.globalAlpha=listen*sin(PI*phase);
     group(170+d*(92+20*phase),102-69*phase,.22*d+.16*sin(t*4+j),.8+phase*.4,()=>{
       path('M0 0V-13L8 -15V-10L0 -8',j%2?'#ff86b2':'#b487ff','#72244a',1.35);
       oval(-3,0,3.8,2.7,j%2?'#ff86b2':'#b487ff','#72244a',1.25)
     });c.restore()
   }
   c.restore()
 }
 if(t>8.15)heart(170,56-25*ease(8.15,9.24)+2*sin(t*2.5),ease(8.15,8.82)*(1+.06*sin(t*5)));
}
// Playback
let chosen=false;
let time=0,last=0,frame=0,visible=false,ready=false,restarting=false;
const still=()=>reduce.matches||document.documentElement.classList.contains('still');
function tick(now){
 time+=last?Math.min(.06,(now-last)/1000):0;
 last=now;if(queued&&time>=9.2&&time-firstTap>=.32){kissAt=time;queued=false}draw(time);frame=requestAnimationFrame(tick);
}
function sync(){
 cancelAnimationFrame(frame);last=0;
 if(!ready||!visible||document.hidden||restarting)return;
 if(!chosen){chooseGift();chosen=true}
 if(still())draw(10);else frame=requestAnimationFrame(tick);
 rig.classList.add('ready');
}
function load(name){
 return new Promise(resolve=>{
 const img=new Image();
 img.onload=()=>{images[name]=img;resolve()};
 img.onerror=()=>resolve();
 img.src=new URL(name+'.webp',root);
 });
}
const preload=new IntersectionObserver(async entries=>{
 if(!entries.some(e=>e.isIntersecting))return;
 preload.disconnect();
 const names=['idle','blink'];
 await Promise.all(names.map(load));
 if(!images.idle)return;
 for(const name of names)if(!images[name])images[name]=images.idle;
 ready=true;sync();
},{rootMargin:'400px'});
preload.observe(stage);
new IntersectionObserver(entries=>{
 visible=entries.at(-1).intersectionRatio>=.55;sync();
},{threshold:[0,.55]}).observe(stage);
document.addEventListener('visibilitychange',sync);
reduce.addEventListener('change',sync);
new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
function tap(e){
 if(!ready||still()||restarting)return;
 const rect=canvas.getBoundingClientRect(),x=e.detail?e.clientX-rect.left:rect.width/2;
 for(let i=-2;i<=2;i++){
 const h=document.createElement('span');h.className='pet-heart';h.textContent='♥';h.setAttribute('aria-hidden','true');
 h.style.cssText='--start:'+(x+i*6-7)+'px;--drift:'+i*16+'px;--rot:'+i*12+'deg;--color:'+(i%2?'#f681aa':'#d44272')+';--size:'+(18-Math.abs(i)*3)+'px;animation-delay:'+Math.abs(i)*.06+'s';
 stage.append(h);setTimeout(()=>h.remove(),1100);
 }
 if(!e.detail||x>rect.width*.19&&x<rect.width*.81){
   if(queued&&time-firstTap<=.32){returning=true;firstTap=-10}
   else if(time-kissAt>3.2){queued=true;returning=false;firstTap=time}
   return
 }
 if(time>=9.2){
 restarting=true;rig.classList.remove('ready');sync();
 setTimeout(()=>{time=0;chooseGift();returning=false;firstTap=-10;kissAt=-100;queued=false;restarting=false;sync()},270);
 }
}
canvas.addEventListener('click',tap);
canvas.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)canvas.click()}});
})();

// On the 24th in Switzerland, 24 petals drift into a heart above the CD.
(()=>{
 const disc=document.querySelector('.album-stage');
 if(!disc||!disc.animate)return;
 const day=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Zurich',day:'numeric',month:'numeric',year:'numeric'});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let played='',shown=false,layer,timer;
 const clear=()=>{clearTimeout(timer);layer?.remove();layer=null};
 function checkDate(){
   const date=day.format(new Date());
   if(reduced.matches||document.documentElement.classList.contains('still')||document.hidden||!shown||!date.startsWith('24/')){
     clear();return
   }
   if(played===date)return;
   played=date;
   layer=document.createElement('div');
   layer.setAttribute('aria-hidden','true');
   layer.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:12;overflow:visible';
   disc.append(layer);
   const w=disc.clientWidth,h=disc.clientHeight,r=Math.min(w,h)/37;
   // Sample along the perimeter so petals also have space at the two cusps.
   const points=[];let length=0;
   for(let j=0;j<=240;j++){
     const a=j*Math.PI/120,x=16*Math.sin(a)**3*r,y=(-13*Math.cos(a)+5*Math.cos(2*a)+2*Math.cos(3*a)+Math.cos(4*a)-1)*r;
     if(j)length+=Math.hypot(x-points[j-1].x,y-points[j-1].y);
     points.push({x,y,length});
   }
   for(let i=0;i<24;i++){
     const p=document.createElement('i'),a=i*Math.PI/12,swirl=Math.sin(7*a);
     const {x,y}=points.find(p=>p.length>=length*i/24);
     const hue=['#ed477b','#fa7994','#d6265e','#ff96b4'][i%4];
     p.style.cssText='position:absolute;top:50%;left:50%;width:20px;height:17px;margin:-9px -10px;border-radius:80% 22% 75% 32%;background:radial-gradient(ellipse at 85% 15%,#ffe5eb,'+hue+' 66%,#aa194d);box-shadow:inset 1px 1px 2px #fff9,0 2px 4px #ae315743';
     layer.append(p);
     const pose=(u,v,d,k)=>'translate3d('+u+'px,'+v+'px,0) rotate('+d+'deg) scale('+k+')';
     const rot=i*15-45;
     p.animate([
       {transform:pose(w*.45*swirl,-h*.72,rot-210,.3),opacity:0},
       {transform:pose(x+42*swirl,y-h*.19,rot-65,.9),opacity:1,offset:.23},
       {transform:pose(x,y,rot,1),opacity:1,offset:.39},
       {transform:pose(x*1.07,y*1.07,rot+9,1.13),opacity:1,offset:.49},
       {transform:pose(x,y,rot,1),opacity:1,offset:.61},
       {transform:pose(x+40*swirl,y+h*.34,rot+105,.88),opacity:.92,offset:.81},
       {transform:pose(x-25*swirl,h*.85,rot+244,.45),opacity:0}
     ],{duration:4850,delay:250+220*(1+swirl),fill:'both',easing:'ease-in-out'})
   }
   timer=setTimeout(clear,5700)
 }
 new IntersectionObserver(entries=>{shown=entries.at(-1).intersectionRatio>.34;checkDate()},{threshold:[0,.35]}).observe(disc);
 document.addEventListener('visibilitychange',checkDate);
 new MutationObserver(checkDate).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 reduced.addEventListener('change',checkDate);
 setInterval(()=>{if(shown&&!document.hidden)checkDate()},60000)
})();
