{
const D=document,R=D.documentElement,$=(s,e=D)=>[...e.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
R.classList.add('js');
// mobile menu
const b=D.querySelector('.burger');
if(b)b.onclick=()=>{const o=R.classList.toggle('navopen');b.setAttribute('aria-expanded',o)};
// gentle reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$('.rv').forEach(e=>{e.style.setProperty('--i',[...e.parentNode.children].filter(x=>x.classList.contains('rv')).indexOf(e)%4);io.observe(e)});
// play videos only while they are on screen
const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&!still)v.play().catch(()=>{});else v.pause()}));
$('video').forEach(v=>vo.observe(v));
// solid header after scroll
const h=()=>R.classList.toggle('scrolled',scrollY>40);h();addEventListener('scroll',h,{passive:true});
// carousels
$('[data-car]').forEach(c=>{const s=c.querySelector('.snap');const [p,n]=$('.arr button',c);const go=d=>s.scrollBy({left:d*s.children[0].getBoundingClientRect().width,behavior:still?'auto':'smooth'});
if(p){p.onclick=()=>go(-1);n.onclick=()=>go(1)}s.tabIndex=0;s.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}})});
// lists that switch a picture (hover, focus or tap)
$('[data-sw]').forEach(w=>{const r=$('[data-row]',w),p=$('[data-pic]',w);const on=i=>{r.forEach((x,j)=>{x.classList.toggle('on',i===j);if(x.hasAttribute('aria-selected'))x.setAttribute('aria-selected',i===j)});p.forEach((x,j)=>x.classList.toggle('on',i===j))};
r.forEach((x,i)=>{for(const e of w.dataset.sw.split(' '))x.addEventListener(e,()=>on(i))});on(0)});
// words that light up while scrolling
$('.lit').forEach(e=>{e.innerHTML=e.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const s=$('span',e);const f=()=>{const r=e.getBoundingClientRect(),t=(innerHeight*.86-r.top)/(r.height+innerHeight*.35);s.forEach((x,i)=>x.classList.toggle('on',still||i/s.length<t))};f();addEventListener('scroll',f,{passive:true})});
// foggy glass the visitor can wipe clean
$('canvas.fog').forEach(c=>{if(still){c.remove();return}
const x=c.getContext('2d');let W,H,auto=0,last=null,used=false,raf;
const fog=a=>{x.globalCompositeOperation='source-over';x.globalAlpha=a;const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#e9f4f3');g.addColorStop(.5,'#cfe3e2');g.addColorStop(1,'#eaf5f4');x.fillStyle=g;x.fillRect(0,0,W,H);x.globalAlpha=1};
const drops=()=>{for(let i=0;i<W*H/2600;i++){const a=Math.random()*W,b=Math.random()*H,r=Math.random()**3*7+1;x.fillStyle=Math.random()<.5?'#ffffff88':'#9fc2c266';x.beginPath();x.ellipse(a,b,r,r*1.25,0,0,7);x.fill()}};
const size=()=>{W=c.width=c.clientWidth;H=c.height=c.clientHeight;fog(.94);drops();auto=0;last=null};
const wipe=(a,b,w)=>{x.globalCompositeOperation='destination-out';x.lineCap='round';x.lineJoin='round';for(const [k,o] of [[1,.5],[.8,1]]){x.globalAlpha=o;x.lineWidth=w*k;x.beginPath();x.moveTo(last?last[0]:a,last?last[1]:b);x.lineTo(a,b);x.stroke()}x.globalAlpha=1;last=[a,b]};
// opening move: one long squeegee path, then the visitor takes over
const path=t=>{const n=4,k=Math.min(t*n,n-.0001),r=Math.floor(k),f=k-r,e=f*f*(3-2*f);return[W*(r%2?1.05-1.1*e:-.05+1.1*e),H*(.14+.24*(r+ (f>.9?(f-.9)*10:0)))]};
const run=()=>{if(used)return;auto+=1/210;if(auto>=1){last=null;return}const p=path(auto);wipe(p[0],p[1],H*.36);raf=requestAnimationFrame(run)};
size();const start=new IntersectionObserver(e=>{if(e[0].isIntersecting){start.disconnect();setTimeout(run,500)}});start.observe(c);
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;cancelAnimationFrame(raf);size();run()}});
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();if(auto<1&&!used)return;if(!used){used=true;last=null}wipe(e.clientX-r.left,e.clientY-r.top,Math.max(70,W*.09))});c.addEventListener('pointerleave',()=>last=null);
const re=D.getElementById('refog');if(re)re.onclick=()=>{cancelAnimationFrame(raf);used=true;auto=1;last=null;fog(.94);drops()};
});
}
