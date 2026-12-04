(() => {
  'use strict';

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !document.querySelector('.hero')) return;

  const thisScript = document.currentScript;
  const loadScript = path => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL(path, thisScript.src).href;
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });

  const animate = async () => {
    try {
      await loadScript('../vendor/gsap.min.js');
    } catch {
      return;
    }
    const gsap = window.gsap;
    if (!gsap || motion.matches) return;

    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const intro = gsap.timeline({ defaults: { ease: 'power2.out' } });
      intro.from('.hero h1 > *', { y: 12, opacity: 0.45, stagger: .095, duration: .65 });
      intro.from('.portrait-frame', { opacity: .65, clipPath: 'inset(0 0 4% 0)', duration: .72 }, 0);
      intro.from('.portrait-line', { opacity: .2, x: 6, duration: .65 }, .1);
      intro.from('.hero-botanical', { opacity: .15, rotation: 9, duration: .85 }, .14);

      if ('IntersectionObserver' in window) {
        const formatter = new Intl.NumberFormat('pt-BR');
        const observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const node = entry.target;
            if (node.hasAttribute('data-count')) {
              const end = Number(node.dataset.count);
              const digits = Number(node.dataset.decimals || 0);
              const visible = node.textContent;
              const count = { value: end * .72 };
              gsap.to(count, {
                value: end,
                duration: .55,
                ease: 'power2.out',
                onUpdate: () => {
                  node.textContent = digits ? count.value.toFixed(digits).replace('.', ',') : formatter.format(Math.round(count.value));
                },
                onComplete: () => { node.textContent = visible; }
              });
            } else {
              gsap.from(node, { y: 12, opacity: .68, duration: .62, ease: 'power2.out' });
            }
            observer.unobserve(node);
          }
        }, { threshold: .18 });
        document.querySelectorAll('[data-reveal], [data-count]').forEach(node => observer.observe(node));
        return () => observer.disconnect();
      }
    });

    try {
      await loadScript('../vendor/ScrollTrigger.min.js');
    } catch {
      return;
    }
    if (!window.ScrollTrigger) return;
    gsap.registerPlugin(window.ScrollTrigger);
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference) and (min-width: 761px)', () => {
      gsap.to('.hero-botanical', {
        y: 28,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.from('.phase-options a', {
        y: 9,
        opacity: .65,
        stagger: .12,
        duration: .55,
        scrollTrigger: { trigger: '.phase-options', start: 'top 88%', once: true }
      });
    });
  };

  if (document.readyState === 'complete') animate();
  else window.addEventListener('load', animate, { once: true });
})();
