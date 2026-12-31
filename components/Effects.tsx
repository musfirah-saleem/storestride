'use client';
import { useEffect } from 'react';

// All the lively bits: scroll reveals, card tilt, hero parallax,
// a scroll progress bar and a small pointer ring that follows the mouse.
// Nothing here changes the layout or colours, it only adds motion.
export default function Effects() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cleanups: Array<() => void> = [];

    // Scroll progress bar + header shadow + back-to-top button
    const bar = document.getElementById('fx-progress');
    const header = document.querySelector('header.site');
    const topBtn = document.getElementById('fx-top');
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar) bar.style.transform = `scaleX(${p})`;
      header?.classList.toggle('fx-scrolled', window.scrollY > 24);
      topBtn?.classList.toggle('show', window.scrollY > 700);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener('scroll', onScroll));
    const goTop = () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    topBtn?.addEventListener('click', goTop);
    cleanups.push(() => topBtn?.removeEventListener('click', goTop));

    if (reduced) return () => cleanups.forEach((fn) => fn());

    // Scroll reveal: things rise in, staggered, as you reach them
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.card, .step, .eyebrow, h2, .lead, .faq details, .survey-box, .form, .compare, .hero-stats .stat, .float-badge'
      )
    );
    targets.forEach((el) => {
      el.classList.add('fx');
      const siblings = el.parentElement
        ? Array.from(el.parentElement.children).filter((c) => c.classList.contains('fx'))
        : [];
      const idx = Math.max(0, siblings.indexOf(el));
      el.style.transitionDelay = `${Math.min(idx, 6) * 90}ms`;
    });
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.classList.add('in');
            obs.unobserve(el);
            // Clear the stagger delay afterwards so hover/tilt stay snappy
            setTimeout(() => { el.style.transitionDelay = '0ms'; }, 1100);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    requestAnimationFrame(() => targets.forEach((el) => obs.observe(el)));
    cleanups.push(() => obs.disconnect());

    if (!finePointer) return () => cleanups.forEach((fn) => fn());

    // Cards tilt gently toward the mouse
    document.querySelectorAll<HTMLElement>('.card, .step').forEach((card) => {
      const move = (ev: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - 0.5;
        const y = (ev.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-6px)`;
      };
      const leave = () => { card.style.transform = ''; };
      card.addEventListener('mousemove', move);
      card.addEventListener('mouseleave', leave);
      cleanups.push(() => {
        card.removeEventListener('mousemove', move);
        card.removeEventListener('mouseleave', leave);
      });
    });

    // Hero parallax: photo tilts, glass cards drift at different depths
    const hero = document.querySelector<HTMLElement>('.hero-light');
    const visual = document.querySelector<HTMLElement>('.hero-visual');
    const floaters = Array.from(document.querySelectorAll<HTMLElement>('.float-card'));
    if (hero && visual) {
      const move = (ev: MouseEvent) => {
        const r = hero.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - 0.5;
        const y = (ev.clientY - r.top) / r.height - 0.5;
        visual.style.transform = `perspective(1100px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg)`;
        floaters.forEach((f, i) => {
          const depth = [26, -20, 16][i % 3];
          f.style.setProperty('--px', `${(x * depth).toFixed(1)}px`);
          f.style.setProperty('--py', `${(y * depth).toFixed(1)}px`);
        });
      };
      const leave = () => {
        visual.style.transform = '';
        floaters.forEach((f) => {
          f.style.setProperty('--px', '0px');
          f.style.setProperty('--py', '0px');
        });
      };
      hero.addEventListener('mousemove', move);
      hero.addEventListener('mouseleave', leave);
      cleanups.push(() => {
        hero.removeEventListener('mousemove', move);
        hero.removeEventListener('mouseleave', leave);
      });
    }

    // Small pointer ring that follows the cursor (no blur, nothing
    // covered up). It grows a little over links and buttons.
    const pointer = document.getElementById('fx-pointer');
    if (pointer && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
      let tx = -100, ty = -100, px = -100, py = -100, raf = 0;
      const onMove = (ev: MouseEvent) => {
        tx = ev.clientX; ty = ev.clientY;
        pointer.style.opacity = '1';
        const t = ev.target as HTMLElement | null;
        pointer.classList.toggle('fx-pointer-big', !!t?.closest('a,button,summary,input,select,textarea,label'));
      };
      const onLeave = () => { pointer.style.opacity = '0'; };
      const loop = () => {
        px += (tx - px) * 0.35;
        py += (ty - py) * 0.35;
        pointer.style.transform = `translate(${px}px, ${py}px) translate(-50%,-50%)`;
        raf = requestAnimationFrame(loop);
      };
      window.addEventListener('mousemove', onMove, { passive: true });
      document.documentElement.addEventListener('mouseleave', onLeave);
      raf = requestAnimationFrame(loop);
      cleanups.push(() => {
        window.removeEventListener('mousemove', onMove);
        document.documentElement.removeEventListener('mouseleave', onLeave);
        cancelAnimationFrame(raf);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <div id="fx-progress" aria-hidden="true" />
      <div id="fx-pointer" aria-hidden="true" />
      <button id="fx-top" type="button" aria-label="Back to top">↑</button>
    </>
  );
}
