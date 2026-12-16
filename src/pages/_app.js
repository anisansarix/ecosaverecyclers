import { useEffect } from 'react';
import { useRouter } from 'next/router';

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
    }
    boot();
    return () => {
      cancelled = true;
    };
  }, [router.pathname]);

  return <Component {...pageProps} />;
}
