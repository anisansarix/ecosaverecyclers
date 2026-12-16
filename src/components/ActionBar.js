import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export default function ActionBar() {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !('IntersectionObserver' in window)) return;

    const hero = document.querySelector('main > :is(.hero, .section--hero)');
    const lead = hero ? hero.querySelector('.btn--primary') || hero.querySelector('.btn') || hero : null;
    const pickupSection = document.getElementById('pickup');
    const footerCta = document.querySelector('footer.closing .btn--primary');

    let pastHero = !lead;
    const visibleTargets = new Set();

    const update = () => {
      const next = pastHero && visibleTargets.size === 0;
      if (!next && barRef.current && barRef.current.contains(document.activeElement)) return;
      setShown(next);
    };

    const observers = [];

    if (lead) {
      const heroIo = new IntersectionObserver((entries) => {
        for (const e of entries) {
          pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
        }
        update();
      });
      heroIo.observe(lead);
      observers.push(heroIo);
    }

    const twinTargets = [pickupSection, footerCta].filter(Boolean);
    if (twinTargets.length) {
      const twinIo = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) visibleTargets.add(e.target);
            else visibleTargets.delete(e.target);
          }
          update();
        },
        { rootMargin: '0px 0px -64px 0px' }
      );
      twinTargets.forEach((t) => twinIo.observe(t));
      observers.push(twinIo);
    }

    update();
    return () => observers.forEach((io) => io.disconnect());
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <nav
      ref={barRef}
      className="actionbar"
      aria-label="Quick actions"
      data-bar={shown ? 'shown' : 'hidden'}
      inert={!shown ? '' : undefined}
    >
      <a className="btn btn--primary" href="#pickup">
        Request a pickup
      </a>
    </nav>,
    document.body
  );
}
