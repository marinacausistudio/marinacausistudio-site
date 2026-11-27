(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var views=[].slice.call(document.querySelectorAll('.view')), names=views.map(function(v){return v.dataset.view});
  var cur='gallery', first=true, setA=document.querySelector('.set');
  var setB=setA.cloneNode(true); setB.setAttribute('aria-hidden','true'); setB.setAttribute('inert','');
  setB.querySelectorAll('img').forEach(function(i){i.alt=''}); setA.parentNode.appendChild(setB);
  function toast(m){var t=document.getElementById('toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){t.hidden=true},2400)}

  /* infinite gallery: the second set is a copy; when the first has scrolled past, jump back by its height */
  function onScroll(){
    if(cur!=='gallery') return;
    document.body.classList.toggle('scrolled', scrollY>40);
    var T=setA.offsetHeight;
    if(T>innerHeight && scrollY>=T) scrollTo(0, scrollY-T);
  }
  addEventListener('scroll',onScroll,{passive:true});

  function show(){
    var h=location.hash.slice(1); if(h==='home'||h==='') h='gallery'; if(h==='collection') h='journey'; if(names.indexOf(h)<0) h='gallery';
    cur=h;
    views.forEach(function(v){v.hidden=v.dataset.view!==h});
    document.body.classList.toggle('on-gallery', h==='gallery');
    document.querySelectorAll('[data-nav]').forEach(function(a){a.dataset.nav===h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
    if(!first){ scrollTo(0,0); var t=views[names.indexOf(h)].querySelector('h1'); t&&t.focus({preventScroll:true}); }
    first=false;
  }
  addEventListener('hashchange',show);

  document.getElementById('open-first').addEventListener('click',function(){var b=document.querySelector('.ix-head');if(b.getAttribute('aria-expanded')!=='true')b.click();b.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});b.focus({preventScroll:true})});
  /* collection index: rows open in place */
  document.querySelectorAll('.ix-head').forEach(function(b){
    b.addEventListener('click',function(){
      var open=b.getAttribute('aria-expanded')==='true', row=b.closest('.ix-row');
      b.setAttribute('aria-expanded',!open); row.classList.toggle('open',!open);
      document.getElementById(b.getAttribute('aria-controls')).hidden=open;
    });
  });

  document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.copy;try{navigator.clipboard.writeText(v).then(function(){toast('Copied')},function(){toast(v)})}catch(e){toast(v)}})});
  document.querySelectorAll('[data-legal]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();toast('Legal pages come in the next phase.')})});


  show();
})();
