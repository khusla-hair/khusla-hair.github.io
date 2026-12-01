(function(){
  var grid=document.querySelectorAll('.grid i');grid.forEach(function(e,i){e.style.setProperty('--d',i)});
  var els=document.querySelectorAll('.rv,.cloud,.card');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
  els.forEach(function(e){io.observe(e)});
})();

(function(){var lb=document.getElementById('lb');if(!lb)return;var im=lb.querySelector('img');
document.querySelectorAll('.reviews img,.gal img').forEach(function(i){i.addEventListener('click',function(){im.src=i.src;lb.classList.add('on')})});
lb.addEventListener('click',function(){lb.classList.remove('on')});})();

(function(){var b=document.querySelector('.bottle');if(!b)return;var sl=b.querySelectorAll('img'),d=b.querySelectorAll('.dots b'),k=0,t;
function go(n){sl[k].classList.remove('on');d[k].classList.remove('on');k=(n+sl.length)%sl.length;sl[k].classList.add('on');d[k].classList.add('on')}
function auto(){clearInterval(t);t=setInterval(function(){go(k+1)},3800)}
d.forEach(function(x,i){x.addEventListener('click',function(){go(i);auto()})});
var sx=null;b.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
b.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>30){go(k+(dx<0?1:-1));auto()}sx=null});
b.addEventListener('click',function(){go(k+1);auto()});auto();})();

(function(){var i=document.getElementById('intro');if(!i)return;
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){i.remove();return}
var de=document.documentElement;de.style.overflow='hidden';
function done(){de.style.overflow='';setTimeout(function(){i.remove()},700)}
function skip(){if(i.classList.contains('out'))return;i.classList.add('out');var l=document.querySelector('.logo'),t=document.querySelector('.hero-t');if(l)l.style.animationDelay='.1s';if(t)t.style.animationDelay='.3s';de.style.overflow='';setTimeout(function(){i.remove()},500)}
i.addEventListener('click',skip);i.querySelector('.in-skip').addEventListener('click',function(e){e.stopPropagation();skip()});
setTimeout(done,2800);})();
