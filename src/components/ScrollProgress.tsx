import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    let max = 1;
    const measure = () => {
      max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };
    const update = () => {
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, window.scrollY / max)})`;
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(() => {
      measure();
      update();
    });
    observer.observe(document.body);
    measure();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 z-[60] h-[2px] w-full bg-paper/10">
      <div
        ref={bar}
        className="h-full origin-left bg-gradient-to-r from-copper to-mint will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
