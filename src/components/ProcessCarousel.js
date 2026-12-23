import { useEffect, useState } from 'react';

const PROCESS_STEPS = [
  {
    range: '01–03',
    title: 'Collection, weighment, and sorting',
    description:
      'Doorstep industrial pickup within 48 hours, verified on our 1–2 ton digital scale and weighbridge, then sorted by scrap category.',
    image: '/images/indoor-process.jpg',
    alt: 'Complete indoor e-waste recycling line at ECOSAVE RECYCLERS',
    subject: 'Indoor recycling line',
  },
  {
    range: '04–06',
    title: 'Dismantling and shredding',
    description:
      'Controlled manual disassembly on suction-hood tables separates PCBs, cables, and HDDs before 150 kg/hr mechanical shredding.',
    image: '/images/feeding-conveyor.jpg',
    alt: 'Inclined orange feeding conveyor leading into the primary shredder',
    subject: 'Feeding conveyor system',
  },
  {
    range: '07–09',
    title: 'Recycling via magnetic, density, and eddy separation',
    description:
      'Automated magnetic, specific-gravity, and eddy current separators extract ferrous and non-ferrous metals at 120 kg/hr.',
    image: '/images/eddy-separator.jpg',
    alt: 'Eddy current separator for non-ferrous copper and aluminum recovery',
    subject: 'Eddy current separator',
  },
  {
    range: '10–12',
    title: 'Quality check, baling, and dispatch',
    description:
      'Recovered metals undergo purity inspection, hydraulic press compaction at 1–2 ton/day, and authorized downstream dispatch.',
    image: '/images/plant-diagram.jpg',
    alt: 'Isometric diagram of the seven zones inside ECOSAVE RECYCLERS Panoli GIDC plant',
    subject: 'Plant process layout diagram',
  },
];

const AUTO_INTERVAL_MS = 5000;

export default function ProcessCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isRunning = !isPaused && !isHovered && !reducedMotion;

  useEffect(() => {
    if (!isRunning) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  function goTo(index) {
    setActiveIndex((index + PROCESS_STEPS.length) % PROCESS_STEPS.length);
  }

  return (
    <section
      className="section pcar ground-inverse"
      id="process"
      aria-labelledby="process-h"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="wrap">
        <div className="pcar__top">
          <div className="pcar__head">
            <h2 id="process-h">Twelve steps from pickup to recycling &amp; recovery</h2>
            <p>
              Every consignment is weighed, dismantled under suction hoods, recycled and separated by metal grade,
              and documented with Form-6 manifests.
            </p>
          </div>
          <div className="pcar__controls" aria-label="Process carousel controls">
            <button
              type="button"
              className="pcar__ctrl"
              aria-label="Previous step"
              onClick={() => goTo(activeIndex - 1)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M10 3.5L5.5 8 10 12.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className="pcar__ctrl"
              aria-label={isPaused ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
              aria-pressed={isPaused}
              onClick={() => setIsPaused((prev) => !prev)}
            >
              {isPaused ? (
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M3.5 2.5l8 4.5-8 4.5z" fill="currentColor" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <rect x="3" y="2.5" width="3" height="9" rx="0.6" fill="currentColor" />
                  <rect x="8" y="2.5" width="3" height="9" rx="0.6" fill="currentColor" />
                </svg>
              )}
            </button>
            <button
              type="button"
              className="pcar__ctrl"
              aria-label="Next step"
              onClick={() => goTo(activeIndex + 1)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M6 3.5L10.5 8 6 12.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="pcar__grid">
          <ol className="pcar__steps" aria-label="Recycling process stages">
            {PROCESS_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={step.range} className={`pcar__step ${isActive ? 'is-active' : ''}`}>
                  <button
                    type="button"
                    className="pcar__step-btn"
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => goTo(index)}
                  >
                    <span className="pcar__step-num">{step.range}</span>
                    <span className="pcar__step-title">{step.title}</span>
                    <span className="pcar__step-desc">{step.description}</span>
                    <span className="pcar__bar" aria-hidden="true">
                      <span
                        className={`pcar__bar-fill ${isActive && isRunning ? 'is-animating' : ''}`}
                        key={`${step.range}-${isActive ? activeIndex : 'idle'}-${isRunning}`}
                        style={{
                          transform: isActive ? undefined : 'scaleX(0)',
                          animationDuration: `${AUTO_INTERVAL_MS}ms`,
                        }}
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="pcar__stage" aria-live="polite">
            {PROCESS_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <figure
                  key={step.range}
                  className={`pcar__slide ${isActive ? 'is-active' : ''}`}
                  aria-hidden={!isActive}
                >
                  <img
                    src={step.image}
                    alt={step.alt}
                    width="1344"
                    height="756"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    data-source="client"
                    data-subject={step.subject}
                  />
                </figure>
              );
            })}
            <span className="pcar__counter" aria-hidden="true">
              {String(activeIndex + 1).padStart(2, '0')} / {String(PROCESS_STEPS.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
