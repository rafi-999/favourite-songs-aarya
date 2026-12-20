(()=>{
 if(self===top&&location.hash==='#phone'&&innerWidth>=760)return;
 const greeting=document.createElement('aside');
 greeting.id='rafi-hello';
 greeting.hidden=true;
 greeting.setAttribute('aria-label','A message from Rafi');
 greeting.innerHTML=`<img src="rafi.webp" alt="Red panda peeking in from the left"><div role="status"><button type="button" aria-label="Close greeting">×</button><strong>Hello Aarya, this is Rafi!</strong>I love you soo infinitely muuch, forever, and I’m sooo grateful to have you in my life. You’re perfect. <em>Muuuahh ♡</em></div>`;
 const style=document.createElement('style');
 style.textContent=`
 #rafi-hello{position:fixed;left:0;top:50%;top:50dvh;bottom:auto;margin:0;transform:translate(-110%,-50%);align-items:center;padding:0 10px 0 0;gap:0;width:min(100%,540px)}
 #rafi-hello.arrived{transform:translate(0,-50%);transition:transform .66s cubic-bezier(.17,.85,.34,1)}
 #rafi-hello img{position:absolute;top:50%;left:-18%;width:52%;max-width:none;transform:translateY(-46%) rotate(35deg);transition:transform .34s ease;filter:drop-shadow(0 4px 6px #7023382b)}
 #rafi-hello.arrived img{transform:translateY(-46%) rotate(54deg);transition:transform .8s cubic-bezier(.25,.8,.38,1.16)}
 #rafi-hello div{margin-left:41%;transform-origin:left 57%;border-radius:32px;min-width:0;padding:22px 17px 19px;line-height:1.4;box-shadow:none;filter:drop-shadow(0 5px 12px #78284630);border:0;background:#fff9f5;transform:scale(.77)}
 #rafi-hello.arrived div{transform:scale(1);transition:opacity .22s .42s,transform .32s .42s cubic-bezier(.21,.78,.4,1.18)}
 #rafi-hello div:before{top:49%;left:-11%;width:12%;height:30px;transform:none;bottom:auto;border:0;clip-path:polygon(100% 0,0 100%,100% 76%);background:#fff9f5}
 #rafi-hello strong{padding-right:16px}
 #rafi-hello button{right:1px;top:1px}
 @media(max-width:350px),(max-height:380px){#rafi-hello div{margin-left:41%;padding:18px 12px 15px;line-height:1.3;font-size:13px}}
 @media(max-height:380px){#rafi-hello{width:min(100%,450px)}}
 @media(prefers-reduced-motion:reduce){#rafi-hello img,#rafi-hello.arrived img,#rafi-hello.arrived div{transition:none}}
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
