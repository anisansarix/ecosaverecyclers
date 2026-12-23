import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { Analytics } from '@vercel/analytics/next';

export default function App({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    async function boot() {
      const loadScript = (src) =>
        new Promise((resolve) => {
          if (document.querySelector(`script[src="${src}"]`)) {
            resolve();
            return;
          }
          const s = document.createElement('script');
          s.type = 'module';
          s.src = src;
          s.onload = () => resolve();
          s.onerror = () => resolve();
          document.body.appendChild(s);
        });

      await loadScript('/assets/system.js');
      if (cancelled) return;
      await loadScript('/assets/motion/motion.js');
      if (cancelled) return;
      await loadScript('/assets/layout/layout.js');
      if (cancelled) return;

      // Re-align hash navigation after dynamic moments (e.g. photo-chapters) expand document height
      const hash = window.location.hash;
      if (hash && hash.length > 1) {
        const alignHash = () => {
          const target = document.getElementById(hash.slice(1));
          if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' });
        };
        if (document.documentElement.dataset.ready === '1') {
          requestAnimationFrame(alignHash);
        } else {
          const obs = new MutationObserver(() => {
            if (document.documentElement.dataset.ready === '1') {
              obs.disconnect();
              requestAnimationFrame(alignHash);
            }
          });
          obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-ready'] });
        }
      }
    }
    boot();
    return () => {
      cancelled = true;
    };
  }, [router.pathname]);

  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}
