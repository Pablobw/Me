import { useEffect } from 'react';
import Lenis from 'lenis';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Technologies from './components/Technologies';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import 'lenis/dist/lenis.css';

export default function App() {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(max-width: 767px), (pointer: coarse)').matches) return;
    const scopes = document.querySelectorAll<HTMLElement>('.anim-scope');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.target.classList.toggle('is-offscreen', !entry.isIntersecting));
      },
      { rootMargin: '200px 0px' },
    );
    scopes.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let tilted: HTMLElement | null = null;
    const resetTilt = () => {
      if (!tilted) return;
      tilted.style.removeProperty('--rx');
      tilted.style.removeProperty('--ry');
      tilted = null;
    };

    const onMove = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      const spot = target.closest<HTMLElement>('.spot');
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${event.clientX - r.left}px`);
        spot.style.setProperty('--my', `${event.clientY - r.top}px`);
      }

      const inner = target.closest<HTMLElement>('.tilt')?.querySelector<HTMLElement>('.tilt-inner') ?? null;
      if (inner !== tilted) resetTilt();
      if (!inner) return;
      const r = inner.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - 0.5;
      const y = (event.clientY - r.top) / r.height - 0.5;
      inner.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
      inner.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
      tilted = inner;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', resetTilt);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', resetTilt);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const smooth = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)').matches;
    if (!smooth) return;

    const lenis = new Lenis({
      duration: 0.55,
      smoothWheel: true,
      wheelMultiplier: 1.2,
      touchMultiplier: 1.1,
    });

    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target as HTMLElement);
    };

    document.addEventListener('click', onClick);

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      document.removeEventListener('click', onClick);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Technologies />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
