(function(){
  // Splash fade out respecting reduced motion
  var splash = document.getElementById('mori-splash');
  if (splash) {
    var prefersReduced = false;
    try { prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e) {}
    var delay = prefersReduced ? 200 : 1100;
    setTimeout(function(){ splash.classList.add('mori-splash--hide'); }, delay);
    setTimeout(function(){ splash.parentNode && splash.parentNode.removeChild(splash); }, delay + 400);
  }
  // Mobile menu toggle
  var burger = document.getElementById('mori-burger');
  var mobile = document.getElementById('mori-mobile');
  if (burger && mobile) {
    burger.addEventListener('click', function(){
      var hidden = mobile.hasAttribute('hidden');
      if (hidden) mobile.removeAttribute('hidden'); else mobile.setAttribute('hidden', '');
    });
  }
})();
