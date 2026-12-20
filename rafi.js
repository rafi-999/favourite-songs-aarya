(()=>{
 if(self===top&&location.hash==='#phone'&&innerWidth>=760)return;
 const greeting=document.createElement('aside');
 greeting.id='rafi-hello';
 greeting.hidden=true;
 greeting.setAttribute('aria-label','A message from Rafi');
 greeting.innerHTML=`<img src="rafi.webp" alt="Waving red panda hugging a heart"><div role="status"><button type="button" aria-label="Close greeting">×</button><strong>Hello Aarya, this is Rafi!</strong>I love you soo infinitely muuch, forever, and I’m sooo grateful to have you in my life. You’re perfect. <em>Muuuahh ♡</em></div>`;
 const style=document.createElement('style');
 style.textContent=`
 #rafi-hello{top:50%;bottom:auto;transform:translate(-110%,-50%);align-items:center;padding-left:0;gap:9px;width:min(100%,460px)}
 #rafi-hello.arrived{transform:translate(0,-50%)}
 #rafi-hello img{width:36%;margin-left:-10%;transform:rotate(2deg);transition:transform .5s ease-out}
 #rafi-hello.arrived img{transform:rotate(38deg);transition:.72s cubic-bezier(.22,.8,.3,1.18)}
 #rafi-hello div{transform-origin:left center;border-radius:22px;min-width:0}
 #rafi-hello div:before{bottom:calc(50% - 8px)}
 @media(max-width:350px),(max-height:380px){#rafi-hello div{padding:12px;line-height:1.3;font-size:13px}}
 @media(prefers-reduced-motion:reduce){#rafi-hello img,#rafi-hello.arrived img{transition:none}}
 `;
 document.head.append(style);
 document.body.append(greeting);
 const replay=document.querySelector('button.dedication'),close=greeting.querySelector('button');
 let timer,exit,settle,anchor,auto=true;
 function hide(){
   auto=false;clearTimeout(timer);
   if(greeting.hidden)return;
   if(greeting.contains(document.activeElement))replay.focus({preventScroll:true});
   greeting.classList.remove('arrived');
   clearTimeout(exit);exit=setTimeout(()=>greeting.hidden=true,350);
 }
 function show(){
   clearTimeout(timer);clearTimeout(exit);clearTimeout(settle);auto=false;
   anchor=scrollY;
   greeting.hidden=false;
   void greeting.offsetWidth;
   greeting.classList.add('arrived');
   timer=setTimeout(()=>{if(!greeting.contains(document.activeElement))hide()},15000);
 }
 replay.onclick=()=>greeting.classList.contains('arrived')?hide():show();
 close.onclick=hide;
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!greeting.hidden)hide()});
 document.addEventListener('click',e=>{if(!greeting.hidden&&!replay.contains(e.target)&&!greeting.contains(e.target))hide()});
 // Let the first swipe settle before revealing the greeting.
 addEventListener('scroll',()=>{
   if(!auto){
     if(greeting.classList.contains('arrived')&&Math.abs(scrollY-anchor)>110)hide();
     return;
   }
   clearTimeout(settle);
   if(scrollY<125)return;
   settle=setTimeout(()=>{
     if(auto&&scrollY>=125&&!document.hidden&&!document.querySelector('dialog[open],input:focus'))show();
   },180);
 },{passive:true});
})();
