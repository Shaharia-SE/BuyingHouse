'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
/** Fades sections in as they scroll into view (adds the `in` class to `.reveal`). */
export default function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    const items = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
