'use client';
import { useEffect } from 'react';

// header, mobile menu, counters, scroll reveal and catalog lightbox
export default function SiteEffects() {
  useEffect(() => {
    const ctl = new AbortController();
    const { signal } = ctl;
    const timers: number[] = [];
    const $ = (id: string) => document.getElementById(id);
    const all = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s));

    const header = $('header'), top = $('backToTop'), sections = all('section[id]'), links = all('.nav-link');
    function onScroll() {
      header?.classList.toggle('scrolled', window.scrollY > 40);
      top?.classList.toggle('visible', window.scrollY > 400);
      let current = '';
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
      links.forEach(l => { const href = l.getAttribute('href'); if (href?.startsWith('#')) l.classList.toggle('active', href === '#' + current); });
    }
    window.addEventListener('scroll', onScroll, { signal });
    onScroll();
    top?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }), { signal });

    const burger = $('hamburger'), menu = $('navLinks');
    const setMenu = (open: boolean) => {
      menu?.classList.toggle('open', open); burger?.classList.toggle('open', open);
      burger?.setAttribute('aria-expanded', String(open));
    };
    burger?.addEventListener('click', () => setMenu(!menu?.classList.contains('open')), { signal });
    links.forEach(l => l.addEventListener('click', () => setMenu(false), { signal }));

    const reveal = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('revealed'); reveal.unobserve(e.target); }
    }), { threshold: 0.12 });
    all('.reveal-up, .reveal-left, .reveal-right').forEach(el => reveal.observe(el));

    const stats = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      stats.unobserve(e.target);
      e.target.querySelectorAll<HTMLElement>('.stat-num[data-target]').forEach(el => {
        const target = Number(el.dataset.target);
        let n = 0;
        const timer = window.setInterval(() => {
          n = Math.min(n + target / 112, target);
          el.textContent = String(Math.floor(n));
          if (n >= target) clearInterval(timer);
        }, 16);
        timers.push(timer);
      });
    }), { threshold: 0.3 });
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) stats.observe(heroStats);

    const box = $('lightbox'), items = all('.catalog-item');
    let index = 0;
    const show = (i: number) => {
      index = (i + items.length) % items.length;
      const source = items[index].querySelector('img')!, img = $('lbImg') as HTMLImageElement;
      img.src = source.src; img.alt = source.alt;
      $('lbTitle')!.textContent = items[index].dataset.title || '';
      box!.classList.add('active'); document.body.style.overflow = 'hidden';
    };
    const close = () => { box?.classList.remove('active'); document.body.style.overflow = ''; };
    if (box) {
      items.forEach((item, i) => {
        item.tabIndex = 0;
        item.addEventListener('click', () => show(i), { signal });
        item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') show(i); }, { signal });
      });
      $('lbClose')!.addEventListener('click', close, { signal });
      $('lbNext')!.addEventListener('click', () => show(index + 1), { signal });
      $('lbPrev')!.addEventListener('click', () => show(index - 1), { signal });
      box.addEventListener('click', e => { if (e.target === box) close(); }, { signal });
      document.addEventListener('keydown', e => {
        if (!box.classList.contains('active')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') show(index + 1);
        if (e.key === 'ArrowLeft') show(index - 1);
      }, { signal });
    }

    return () => { ctl.abort(); reveal.disconnect(); stats.disconnect(); timers.forEach(clearInterval); close(); };
  }, []);
  return null;
}
