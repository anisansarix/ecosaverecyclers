import { useEffect, useState } from 'react';

const NAV_SECTION_MAP = {
  services: '#services',
  process: '#process',
  'machinery-catalogue': '#machinery',
  machinery: '#machinery',
  compliance: '#compliance',
  about: '#about',
  faq: '#faq',
};

export default function Header({ isSubpage = false }) {
  const prefix = isSubpage ? '/' : '';
  const [activeHref, setActiveHref] = useState('');

  useEffect(() => {
    if (isSubpage || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const sectionIds = Object.keys(NAV_SECTION_MAP);
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio);
          } else {
            visible.delete(entry.target.id);
          }
        }
        if (!visible.size) {
          if (window.scrollY < 240) setActiveHref('');
          return;
        }
        let bestId = '';
        let bestRatio = -1;
        for (const [id, ratio] of visible.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId && NAV_SECTION_MAP[bestId]) {
          setActiveHref(NAV_SECTION_MAP[bestId]);
        }
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    const onScroll = () => {
      if (window.scrollY < 160) setActiveHref('');
    };
    sections.forEach((sec) => observer.observe(sec));
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [isSubpage]);

  const linkClass = (href) => `nav__link${!isSubpage && activeHref === href ? ' is-current' : ''}`;
  const currentAttr = (href) => (!isSubpage && activeHref === href ? 'location' : undefined);

  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href={isSubpage ? '/' : '#top'}>
          <img
            className="brand-mark"
            src="/assets/logo-mark.png"
            alt=""
            width="51"
            height="42"
          />
          <img
            className="brand-logo"
            src="/assets/ECOSAVE%20RECYCLERS.png"
            alt="ECOSAVE RECYCLERS"
            width="208"
            height="33"
          />
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a
              className={linkClass('#services')}
              href={`${prefix}#services`}
              aria-current={currentAttr('#services')}
            >
              Services{' '}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M3 4.5l3 3 3-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            {!isSubpage && (
              <div className="nav__menu">
                <div className="wrap grid">
                  <div className="menu-col span-3">
                    <p className="t-label">Recovery</p>
                    <a href="#services">Recycling and recovery<span>24 to 48 hour doorstep fleet</span></a>
                    <a href="#process">Twelve-step process<span>Pickup to metal recovery</span></a>
                    <a href="#machinery">Three processing systems<span>Shredding, granulating, and APCD</span></a>
                  </div>
                  <div className="menu-col span-3">
                    <p className="t-label">Catalogue and EPR</p>
                    <a href="#machinery-catalogue">Machinery guide<span>18 documented systems and units</span></a>
                    <a href="#compliance">Compliance and AMCs<span>CPCB portal target fulfillment</span></a>
                    <a href="#compliance">Corporate rate contracts<span>1, 3, and 5-year agreements</span></a>
                  </div>
                  <a className="menu-card span-3 start-10" href="#machinery">
                    <div className="panel">
                      <img
                        className="frame__img"
                        src="/images/plant-line.jpg"
                        alt="Indoor mechanical e-waste shredding and air pollution control line"
                        width="1317"
                        height="640"
                        loading="lazy"
                      />
                    </div>
                    <span className="t-card">Panoli GIDC Plant</span>
                    <span className="t-small muted">65 MT/month GPCB authorized line</span>
                  </a>
                </div>
              </div>
            )}
          </div>
          <div className="nav__item">
            <a
              className={linkClass('#process')}
              href={`${prefix}#process`}
              aria-current={currentAttr('#process')}
            >
              Process
            </a>
          </div>
          <div className="nav__item">
            <a
              className={linkClass('#machinery')}
              href={`${prefix}#machinery`}
              aria-current={currentAttr('#machinery')}
            >
              Machinery
            </a>
          </div>
          <div className="nav__item">
            <a
              className={linkClass('#compliance')}
              href={`${prefix}#compliance`}
              aria-current={currentAttr('#compliance')}
            >
              Compliance
            </a>
          </div>
          <div className="nav__item">
            <a
              className={linkClass('#about')}
              href={`${prefix}#about`}
              aria-current={currentAttr('#about')}
            >
              About
            </a>
          </div>
          <div className="nav__item">
            <a
              className={linkClass('#faq')}
              href={`${prefix}#faq`}
              aria-current={currentAttr('#faq')}
            >
              Questions
            </a>
          </div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={`${prefix}#pickup`}>Request a pickup</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
