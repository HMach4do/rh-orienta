(function(){
  var ep=(document.querySelector('.tag')||{}).textContent||'';
  var bar=document.createElement('div');bar.className='topbar';
  bar.innerHTML='<div class="topbar-in"><a href="/">‹ RH Orienta</a><span>'+ep.charAt(0)+ep.slice(1).toLowerCase()+'</span></div><div class="progress"></div>';
  document.body.prepend(bar);
  var pr=bar.querySelector('.progress');
  addEventListener('scroll',function(){var h=document.documentElement;pr.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
  var els=document.querySelectorAll('.section,.tile,.steps li,.contact,.plan,.form,.why li');
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  els.forEach(function(el){el.classList.add('reveal');io.observe(el)});
})();