// Roll each library row number once, without changing its accessible text.
const catalog = document.querySelector('[data-moment="counter-rolls"]');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
if (!motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (motion.matches || !target.offsetWidth) continue;
      const strip = document.createElement('span');
      strip.setAttribute('aria-hidden', 'true');
      strip.className = 'strip';
      const n = Number(target.textContent);
      strip.textContent = [n+2,n+1,n].map(i=>String(i%10).padStart(2,'0')).join('\n');
      target.append(strip);
      const roll = strip.animate([{transform:'translateY(0)'},{transform:'translateY(-66.6667%)'}], {duration:480,easing:'ease-out'});
      roll.onfinish = () => strip.remove();
    }
  });
  catalog.querySelectorAll('.number').forEach(el => observer.observe(el));
}
catalog.dataset.momentMounted = '';
