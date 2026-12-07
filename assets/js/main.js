(function(){
 var d=document,root=d.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 var menu=d.getElementById('menu'),nav=d.getElementById('nav');
 function setMenu(o){nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.setAttribute('aria-label',o?'Close menu':'Open menu')}
 menu.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
 nav.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
 d.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});

 var bar=d.querySelector('.bar'),pg=d.querySelector('.progress'),fl=d.querySelector('.floaters'),tick=false;
 function onScroll(){var y=window.scrollY,h=root.scrollHeight-innerHeight;
  if(pg)pg.style.transform='scaleX('+(h>0?Math.min(y/h,1):0)+')';
  bar.classList.toggle('scrolled',y>20);
  if(!reduce&&fl&&y<1000)fl.style.transform='translateY('+(y*.14)+'px)';tick=false}
 addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

 if(!reduce&&'IntersectionObserver' in window){
  root.classList.add('js');
  var groups=['.head > *','.tile','.steps li','.feat div','.logo-panel','.care h2','.about h2','.about .cols > *','.cinfo p','#quote','.svc-block > *','.pillar','.prose','.cta-band .wrap > *'];
  var scale=['.tile','.logo-panel','#quote'];
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
   if(!e.isIntersecting)return;var el=e.target;el.classList.add('in');io.unobserve(el);
   if(el.tagName==='OL')return;
   setTimeout(function(){el.classList.remove('rv','sc','in')},1800)})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  groups.forEach(function(s){d.querySelectorAll(s).forEach(function(el,i){
   el.classList.add('rv');if(scale.indexOf(s)>-1)el.classList.add('sc');
   el.style.setProperty('--d',((i%4)*.13)+'s');io.observe(el)})});
  var st=d.querySelector('.steps');if(st)io.observe(st);
 }

 var form=d.getElementById('quote');
 if(form)form.addEventListener('submit',function(e){
  e.preventDefault();
  var v=function(k){return form.elements[k].value};
  var body=['Name: '+v('name'),'Organization: '+v('org'),'Email: '+v('email'),'Phone: '+v('phone'),'Item type: '+v('type'),'Timeframe: '+v('urgency'),'',v('message')].join('\n');
  location.href='mailto:info@mednexusllc.com?subject='+encodeURIComponent('Quote request from '+v('name'))+'&body='+encodeURIComponent(body);
  d.getElementById('sent').style.display='block';
 });
})();
