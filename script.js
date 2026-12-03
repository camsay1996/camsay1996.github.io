(function(){
  var $=function(q){return document.querySelector(q)},s=$('#scroller');
  function hills(el,n,lo,hi,seed,fill,stripe){
    var W=n*100,h=function(i){return lo+(hi-lo)*(.5+.5*Math.sin(i*1.7+seed)*Math.cos(i*.6+seed*2))},d='M0 100L0 '+(100-h(0));
    for(var i=1;i<=n;i++)d+='Q'+((i-.5)*100)+' '+(100-h(i)-10)+' '+(i*100)+' '+(100-h(i));
    d+='L'+W+' 100Z';
    el.innerHTML='<svg viewBox="0 0 '+W+' 100" preserveAspectRatio="none" width="100%" height="100%"><path d="'+d+'" style="fill:var('+fill+')"/>'+(stripe?'<path d="'+d+'" fill="url(#st)"/>':'')+'</svg>';
  }
  hills($('#far'),8,45,80,1,'--f1');
  hills($('#mid'),12,40,85,3,'--m1',1);
  hills($('#fg'),48,52,80,7,'--g',1);
  // trees + plants
  document.querySelectorAll('.tree').forEach(function(t){t.innerHTML='<svg viewBox="0 0 60 130"><rect x="27" y="76" width="6" height="54" fill="#8a6a3a"/><ellipse cx="30" cy="46" rx="22" ry="42" style="fill:var(--tree)"/><ellipse cx="38" cy="46" rx="9" ry="36" fill="rgba(255,255,255,.14)"/></svg>'});
  var leaf='';[-60,-35,-10,15,40,65].forEach(function(a,i){leaf+='<ellipse cx="50" cy="40" rx="9" ry="34" transform="rotate('+a+' 50 100) translate(0 '+(i%2*8)+')" fill="'+(i%2?'#1c5a63':'#15405a')+'"/>'});
  document.querySelectorAll('.plant').forEach(function(p){p.innerHTML='<svg viewBox="0 0 100 100">'+leaf+'</svg>'});
  // clouds drifting sideways
  var c='',spd=[110,150,90,170,130,100],top=[6,16,26,11,32,20];
  for(var i=0;i<6;i++)c+='<div class="cloud" style="top:'+top[i]+'vh;--sc:'+(.7+i%3*.35)+';animation-duration:'+spd[i]+'s;animation-delay:-'+(i*27)+'s"></div>';
  $('#clouds').innerHTML=c;
  // input
  s.addEventListener('wheel',function(e){if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();s.scrollLeft+=e.deltaY}},{passive:false});
  addEventListener('keydown',function(e){var k=e.key,st=innerWidth*.6;
    if(k==='ArrowRight'||k==='PageDown'||k===' '){s.scrollBy({left:st,behavior:'smooth'});e.preventDefault()}
    if(k==='ArrowLeft'||k==='PageUp'){s.scrollBy({left:-st,behavior:'smooth'});e.preventDefault()}});
  function upd(){var x=s.scrollLeft,m=s.scrollWidth-s.clientWidth||1;
    $('#far').style.transform='translateX('+(-x*.12)+'px)';
    $('#mid').style.transform='translateX('+(-x*.3)+'px)';
    $('#bar i').style.width=(x/m*100)+'%'}
  s.addEventListener('scroll',upd);upd();
  var r=document.documentElement,dk=matchMedia('(prefers-color-scheme: dark)').matches;
  $('#theme').onclick=function(){dk=!dk;r.setAttribute('data-theme',dk?'dark':'light')};
})();
