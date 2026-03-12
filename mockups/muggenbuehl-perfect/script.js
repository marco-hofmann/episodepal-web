const header=document.querySelector('.header');
const menuBtn=document.querySelector('.menu-btn');
const menu=document.querySelector('.menu');
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>16));
if(menuBtn&&menu){menuBtn.addEventListener('click',()=>{const e=menuBtn.getAttribute('aria-expanded')==='true';menuBtn.setAttribute('aria-expanded',String(!e));menu.classList.toggle('open');});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}));}
const io=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target);}}),{threshold:.16});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));