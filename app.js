
const $=s=>document.querySelector(s);
const menu=$('#menu');if(menu){$('#burger').onclick=()=>menu.classList.toggle('open')}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('.bar i').forEach(f=>{new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){f.style.width=f.dataset.w+'%';o.disconnect()}})).observe(f)});
const ring=$('#ring');if(ring){const rz=()=>ring.style.setProperty('--rz',(innerWidth<700?238:345)+'px');rz();addEventListener('resize',rz)}
const form=$('#cform');if(form)form.onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);const msg=['Hi Zain! I want to start a project.','Name: '+d.get('name'),d.get('business')?'Business: '+d.get('business'):'','I need: '+d.get('need'),d.get('message')||''].filter(Boolean).join('\n');open('https://wa.me/923079591547?text='+encodeURIComponent(msg),'_blank')};
// embers
(function(){const c=$('#embers');if(!c)return;const x=c.getContext('2d');let W,H,ps=[];const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight;ps=Array.from({length:innerWidth<700?40:80},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.6,s:Math.random()*.5+.18,dx:(Math.random()-.5)*.3,o:Math.random()*.65+.25}))};rs();addEventListener('resize',rs);(function tick(){x.clearRect(0,0,W,H);ps.forEach(p=>{p.y-=p.s;p.x+=p.dx;if(p.y<-6){p.y=H+6;p.x=Math.random()*W}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle='rgba(255,60,45,'+p.o+')';x.shadowColor='rgba(255,30,45,.9)';x.shadowBlur=12;x.fill()});requestAnimationFrame(tick)})()})();
// 3D phone: smooth lerped scroll rotation + working arrows
(function(){const sec=$('#show3d');if(!sec)return;const ph=$('#phone3d'),img=$('#phoneImg'),nm=$('#phoneName'),wd=$('#showWord');
const slides=[['Chai & Crumb Café','https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=900&auto=format&fit=crop'],['Saffron & Smoke','https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=900&auto=format&fit=crop'],['Velvet Aura Salon','https://images.unsplash.com/photo-1559599101-f09722fb4948?q=80&w=900&auto=format&fit=crop'],['The Pearl Hotel','https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=900&auto=format&fit=crop'],['IronPulse Fitness','https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=900&auto=format&fit=crop'],['Skyline Estates','https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=900&auto=format&fit=crop']];
slides.forEach(s=>{const i=new Image();i.src=s[1]});
let cur=0,arrowRot=0,target=0,shown=0,manual=false;
function setSlide(i){cur=(i+slides.length)%slides.length;img.src=slides[cur][1];nm.textContent=slides[cur][0]}
function go(dir){manual=true;arrowRot+=dir*360;setSlide(cur+dir)}
$('#prevBtn').onclick=()=>go(-1);$('#nextBtn').onclick=()=>go(1);
function frame(){const r=sec.getBoundingClientRect(),total=Math.max(1,sec.offsetHeight-innerHeight);
const p=Math.min(1,Math.max(0,-r.top/total));
if(!manual){target=p*720;const idx=Math.min(slides.length-1,Math.floor(p*slides.length));if(idx!==cur)setSlide(idx)}
else target=arrowRot;
shown+=(target-shown)*0.075; // smooth easing, no jumps
const tilt=Math.sin(shown*Math.PI/360)*8,sc=.94+Math.abs(Math.sin(shown*Math.PI/720))*.1;
ph.style.transform='perspective(1200px) rotateY('+shown+'deg) rotateX('+tilt+'deg) scale('+sc+')';
wd.style.transform='translate(-50%,-50%) translateX('+((p-.5)*-80)+'px)';
requestAnimationFrame(frame)}
requestAnimationFrame(frame)})();
