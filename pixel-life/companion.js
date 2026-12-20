(()=>{
 'use strict';
 const stage=document.getElementById('pixel-life-stage'),rig=document.getElementById('pixel-life-rig'),canvas=document.getElementById('pixel-life-character');
 if(!stage||!canvas)return;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const W=252,H=287,COLS=8;
 const specs={idle:[60,24],walk:[36,24],happy:[26,26],jump:[30,28],blink:[10,22],curious:[32,24],stretch:[26,24]};
 const images=new Map(),loading=new Map(),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const assetRoot=new URL('.',document.currentScript.src);
 const still=()=>reduce.matches||document.documentElement.classList.contains('still');
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const rand=(a,b)=>a+Math.random()*(b-a);
 let state='idle',elapsed=0,delay=2.3,dir=1,x=0,active=false,raf=0,last=0,drawn='',initialized=false,queuedHappy=false,lastTap=-Infinity;
 const maxX=()=>Math.max(0,stage.clientWidth-rig.offsetWidth-8);
 function load(key){
   if(images.has(key))return Promise.resolve(true);
   if(loading.has(key))return loading.get(key);
   const p=new Promise(resolve=>{
     const img=new Image();
     img.onload=()=>{images.set(key,img);resolve(true)};
     img.onerror=()=>resolve(false);
     img.src=new URL(key+'.webp',assetRoot).href;
   });
   loading.set(key,p);return p;
 }
 function put(){rig.style.setProperty('--x',x+'px');rig.style.setProperty('--facing',dir)}
 function draw(){
   const key=images.has(state)?state:'idle',img=images.get(key);if(!img)return;
   const [frames,fps]=specs[key],raw=still()?0:Math.floor(elapsed*fps);
   const i=key==='idle'||key==='walk'?raw%frames:Math.min(raw,frames-1),id=key+':'+i;
   if(id===drawn)return;
   ctx.clearRect(0,0,W,H);
   ctx.drawImage(img,(i%COLS)*W,Math.floor(i/COLS)*H,W,H,0,0,W,H);
   drawn=id;rig.classList.add('ready');
 }
 function setState(next,seconds){
   state=images.has(next)?next:'idle';elapsed=0;
   delay=seconds??(specs[state][0]/specs[state][1]);drawn='';
 }
 function idle(){setState('idle',rand(1.9,4.6))}
 function choose(){
   if(state==='jump'&&queuedHappy){queuedHappy=false;setState('happy');return}
   if(state!=='idle'){idle();return}
   let options=['walk','walk','blink','curious','stretch'].filter(k=>images.has(k));
   const choice=options[Math.floor(Math.random()*options.length)]||'idle';
   if(choice==='walk'){
     if(x<maxX()*.2)dir=1;else if(x>maxX()*.8)dir=-1;
     else if(Math.random()<.35)dir*=-1;
     setState('walk',rand(1.2,2.8));
   }else if(choice==='idle')idle();else setState(choice);
 }
 function frame(now){
   raf=0;if(!active||document.hidden)return;
   const dt=last?Math.min(.05,(now-last)/1000):0;last=now;
   if(still()){
     state='idle';elapsed=0;queuedHappy=false;draw();return;
   }
   elapsed+=dt;
   if(state==='walk'){
     const target=x+dir*38*dt,limit=maxX();
     x=clamp(target,8,Math.max(8,limit));
     if(target<8||target>limit){if(limit>8)dir*=-1;idle()}
     put();
   }
   if(elapsed>=delay)choose();
   draw();raf=requestAnimationFrame(frame);
 }
 function sync(){
   if(raf)cancelAnimationFrame(raf);raf=0;last=0;
   if(active&&!document.hidden)raf=requestAnimationFrame(frame);
 }
 async function activate(){
   if(!initialized){
     initialized=true;x=maxX()/2;put();
     await load('idle');draw();
     if(!still())for(const k of Object.keys(specs))if(k!=='idle')load(k);
   }
   sync();
 }
 function hearts(){
   if(still())return;
   for(let i=0;i<5;i++){
     const h=document.createElement('span');h.className='pet-heart';h.textContent='♥';h.setAttribute('aria-hidden','true');
     h.style.setProperty('--start',(x+rig.offsetWidth/2+rand(-20,20))+'px');
     h.style.setProperty('--drift',rand(-50,50)+'px');h.style.setProperty('--rot',rand(-40,40)+'deg');
     h.style.setProperty('--size',rand(13,23)+'px');h.style.setProperty('--color',['#df6991','#f49dbb','#b33a69'][i%3]);
     stage.append(h);h.addEventListener('animationend',()=>h.remove(),{once:true});setTimeout(()=>h.remove(),1100);
   }
 }
 async function tap(){
   if(!initialized||still()||performance.now()-lastTap<180)return;
   lastTap=performance.now();hearts();
   await Promise.all([load('jump'),load('happy')]);
   if(!active||still())return;
   if(state==='jump'||state==='happy')return;
   queuedHappy=images.has('jump')&&images.has('happy');
   setState(images.has('jump')?'jump':'happy');
   sync();
 }
 canvas.addEventListener('click',tap);
 canvas.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tap()}});
 function resize(){x=initialized?clamp(x,0,maxX()):maxX()/2;put()}
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(stage);
 else addEventListener('resize',resize,{passive:true});
 function preference(){
   if(!still()&&initialized)for(const k of Object.keys(specs))load(k);
   if(still()){stage.querySelectorAll('.pet-heart').forEach(h=>h.remove());idle()}
   sync();
 }
 new MutationObserver(preference).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener?.('change',preference);
 document.addEventListener('visibilitychange',sync);
 if('IntersectionObserver'in window){
   new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active)activate();else sync()},{threshold:.01}).observe(stage);
 }else{active=true;activate()}
})();
