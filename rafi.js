(()=>{
 if(self===top&&location.hash==='#phone'&&innerWidth>=760)return;
 const greeting=document.createElement('aside');
 greeting.id='rafi-hello';
 greeting.hidden=true;
 greeting.setAttribute('aria-label','A message from Rafi');
 greeting.innerHTML=`<img src="rafi.webp" alt="Waving red panda hugging a heart"><div role="status"><button type="button" aria-label="Close greeting">×</button><strong>Hello Aarya, this is Rafi!</strong>I love you soo infinitely muuch, forever, and I’m sooo grateful to have you in my life. You’re perfect. <em>Muuuahh ♡</em></div>`;
 document.body.append(greeting);
 const replay=document.querySelector('button.dedication'),close=greeting.querySelector('button');
 let timer,exit,auto=true;
 function hide(){
   auto=false;clearTimeout(timer);
   if(greeting.hidden)return;
   if(greeting.contains(document.activeElement))replay.focus({preventScroll:true});
   greeting.classList.remove('arrived');
   clearTimeout(exit);exit=setTimeout(()=>greeting.hidden=true,350);
 }
 function show(){
   clearTimeout(timer);clearTimeout(exit);auto=false;
   greeting.hidden=false;
   void greeting.offsetWidth;
   greeting.classList.add('arrived');
   timer=setTimeout(()=>{if(!greeting.contains(document.activeElement))hide()},15000);
 }
 replay.onclick=()=>greeting.classList.contains('arrived')?hide():show();
 close.onclick=hide;
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!greeting.hidden)hide()});
 document.addEventListener('click',e=>{if(!greeting.hidden&&!replay.contains(e.target)&&!greeting.contains(e.target))hide()});
 addEventListener('scroll',()=>{if(scrollY>100&&(auto||greeting.classList.contains('arrived')))hide()},{passive:true});
 timer=setTimeout(()=>{if(auto&&scrollY<100&&!document.querySelector('dialog[open]')&&!document.hidden)show()},1500);
})();
