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
// preview form
$('[data-preview]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.querySelector('.note').classList.add('on')}));
}
