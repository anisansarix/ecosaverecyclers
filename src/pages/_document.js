import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en" data-type="service" data-radius="soft" data-buttons="block" data-motion="">
      <Head>
        <link rel="icon" href="/assets/logo-mark.png" type="image/png" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="service" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <style>{`
          :root {
            --p-bg: #ffffff; --p-surface: #f4f7f5; --p-ink: #0d253f; --p-muted: #607184;
            --p-accent: #1b5e20; --p-accent-ink: #ffffff; --p-action: #1b5e20; --p-action-ink: #ffffff;
            --p-inv-bg: #0d253f; --p-inv-surface: #1c324b; --p-inv-ink: #ffffff; --p-inv-muted: #9ba5b2;
            --p-inv-accent: #ffffff; --p-inv-accent-ink: #0d253f; --p-inv-action: #ffffff; --p-inv-action-ink: #0d253f;
            --font-display: "Host Grotesk", system-ui, sans-serif;
            --font-text: "Host Grotesk", system-ui, sans-serif;
            --display-weight: 400;
            --display-tracking: -0.035em;
            --display-tracking-xl: -0.04em;
            --ly-scale: 0.82;
          }
          #__next { display: contents; }
          .nav__logo { white-space: nowrap; max-width: 100%; display: inline-flex; align-items: center; gap: 8px; }
          .nav__logo .brand-mark { height: 42px; width: auto; display: block; object-fit: contain; flex-shrink: 0; }
          .nav__logo .brand-logo { height: 33px; width: auto; max-width: 100%; display: block; object-fit: contain; flex-shrink: 0; }
          .footer .nav__logo .brand-logo { height: 64px; width: auto; background: #ffffff; padding: 6px 12px; border-radius: var(--r-sm); }
          .nav__link { position: relative; transition: color var(--dur) var(--ease); }
          .nav__link.is-current { color: var(--ink); font-weight: 500; }
          .nav__link.is-current::after { content: ""; position: absolute; left: 10px; right: 10px; bottom: 0; height: 2px; background: var(--accent); border-radius: 2px; }
          .btn-row > .btn--secondary:first-child { padding-inline-start: 0; border-inline-start-width: 0; }
          main h3 { font-size: var(--t-card); line-height: 1.3; font-weight: 500; }
          dl.faq { margin: 0; }
          .rows .rows__name small { display: block; font-weight: 400; color: var(--muted); font-size: var(--t-small); }
          .split-photo { position: relative; overflow: hidden; border-radius: var(--r-lg); height: min(500px, var(--ly-fit)); background: var(--surface); }
          .split-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
          #machinery .panel { --p-h: 260px; }
          #machinery .panel img { width: 100%; height: 100%; object-fit: cover; display: block; }
          #pickup .form-panel { background: var(--surface); padding: var(--s-6); border-radius: var(--r-lg); margin-top: var(--s-5); }
          #pickup .field--full { grid-column: 1 / -1; }
          #pickup textarea { width: 100%; min-height: 124px; resize: vertical; line-height: 1.5; padding: 12px 14px; font-family: inherit; font-size: var(--t-body); }
          .map-card { display: flex; flex-direction: column; border: 1px solid var(--line); border-radius: var(--r-lg); overflow: hidden; background: var(--surface); height: 100%; }
          .map-card__frame { position: relative; width: 100%; flex: 1 1 380px; min-height: 360px; background: #e8ecef; }
          .map-card__frame iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
          .map-card__meta { padding: var(--s-5) var(--s-6); display: flex; flex-direction: column; gap: 6px; border-top: 1px solid var(--line); background: #ffffff; }
          .map-card__label { font-family: var(--font-mono); font-size: 12px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: var(--accent); margin: 0; }
          .map-card__address { font-style: normal; font-size: 15px; line-height: 1.55; color: var(--ink); max-width: 56ch; }
          html[data-buttons="block"] .map-card__link { align-self: flex-start; padding-inline-start: 0; border-inline-start-width: 0; margin-top: 4px; }
          .form__fallback { margin-top: var(--s-4); padding-top: var(--s-4); border-top: 1px solid var(--line); display: flex; flex-wrap: wrap; gap: var(--s-3); align-items: center; }
          .form__fallback-note { width: 100%; font-size: var(--t-small); color: var(--muted); margin: 0; }

          /* Machinery Catalogue Infographic (compact tabbed & collapsible) */
          main > section.mcat { height: auto; min-height: 0; }
          main > section.mcat > .wrap { height: auto; }
          .mcat__header { display: flex; flex-direction: column; gap: var(--s-4); padding-bottom: var(--s-5); border-bottom: 1px solid var(--line); }
          .mcat__intro { max-width: 820px; }
          .mcat__kicker { font-family: var(--font-mono); font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent); margin-bottom: var(--s-3); }
          .mcat__toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--s-3); }
          .mcat__filters { display: flex; flex-wrap: wrap; gap: 8px; }
          .mcat__filter { display: inline-flex; align-items: center; gap: 8px; padding: 9px 14px; border: 1px solid var(--line-strong); border-radius: 999px; background: var(--surface); color: var(--ink); font-size: var(--t-small); font-weight: 500; cursor: pointer; transition: background var(--dur) var(--ease), color var(--dur) var(--ease), border-color var(--dur) var(--ease); }
          .mcat__filter span { font-family: var(--font-mono); font-size: 12px; opacity: 0.72; font-variant-numeric: tabular-nums; }
          .mcat__filter:focus-visible, .mcat__card-btn:focus-visible, .mcat-dialog__close:focus-visible, .mcat__expand-all:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
          .mcat__filter:hover { border-color: var(--ink); }
          .mcat__filter.is-active { background: var(--ink); border-color: var(--ink); color: #ffffff; }
          .mcat__filter.is-active span { opacity: 0.85; }
          .mcat__expand-all { padding: 8px 0; border: 0; background: none; color: var(--ink); font-size: var(--t-small); font-weight: 500; text-decoration: underline; text-underline-offset: 4px; text-decoration-color: var(--line-strong); cursor: pointer; white-space: nowrap; transition: text-decoration-color var(--dur) var(--ease), color var(--dur) var(--ease); }
          .mcat__expand-all:hover { color: var(--accent); text-decoration-color: currentColor; }
          .mcat__groups { display: flex; flex-direction: column; gap: var(--s-7); margin-top: var(--s-5); }
          .mcat__group { display: flex; flex-direction: column; gap: var(--s-4); scroll-margin-top: calc(var(--nav) + 24px); }
          .mcat__group + .mcat__group { padding-top: var(--s-6); border-top: 1px solid var(--line); }
          .mcat__group-head { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--s-5); align-items: end; }
          .mcat__range { display: inline-block; font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--accent); margin-bottom: var(--s-1); }
          .mcat__group-title { font-size: clamp(22px, 1vw + 16px, 28px); font-weight: 500; letter-spacing: -0.025em; line-height: 1.15; color: var(--ink); }
          .mcat__group-summary { color: var(--muted); font-size: var(--t-small); line-height: 1.5; max-width: 58ch; justify-self: end; }
          .mcat__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--card-gap); align-items: stretch; }
          .mcat__grid--two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .mcat__more { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-4); margin-top: var(--s-2); padding-top: var(--s-4); border-top: 1px solid var(--line); }
          .mcat__more-note { font-family: var(--font-mono); font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }

          /* Process Automatic Carousel */
          main > section.pcar { height: auto; min-height: 0; }
          main > section.pcar > .wrap { height: auto; }
          .pcar__top { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: var(--s-5); margin-bottom: var(--s-6); }
          .pcar__head { max-width: 680px; }
          .pcar__head p { margin-top: var(--s-3); color: var(--muted); font-size: var(--t-lead); line-height: 1.5; max-width: 58ch; }
          .pcar__controls { display: inline-flex; align-items: center; gap: 8px; flex-shrink: 0; }
          .pcar__ctrl { width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--line-strong); border-radius: 999px; background: #ffffff; color: var(--ink); cursor: pointer; transition: background var(--dur) var(--ease), border-color var(--dur) var(--ease), color var(--dur) var(--ease); }
          .pcar__ctrl:hover { background: var(--surface); border-color: var(--ink); }
          .pcar__ctrl:focus-visible, .pcar__step-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
          .pcar__grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: var(--s-6); align-items: stretch; }
          .pcar__steps { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
          .pcar__step { border-bottom: 1px solid var(--line); }
          .pcar__step-btn { position: relative; width: 100%; display: flex; flex-direction: column; align-items: flex-start; text-align: left; padding: 18px 4px 20px; border: 0; background: none; cursor: pointer; gap: 4px; color: var(--muted); transition: color var(--dur) var(--ease); }
          .pcar__step-btn:hover { color: var(--ink); }
          .pcar__step.is-active .pcar__step-btn { color: var(--ink); }
          .pcar__step-num { font-family: var(--font-mono); font-size: 12px; font-weight: 600; letter-spacing: 0.06em; color: var(--muted); font-variant-numeric: tabular-nums; transition: color var(--dur) var(--ease); }
          .pcar__step.is-active .pcar__step-num { color: var(--accent); }
          .pcar__step-title { font-size: 18px; font-weight: 500; line-height: 1.3; letter-spacing: -0.01em; color: inherit; }
          .pcar__step-desc { font-size: 14px; line-height: 1.5; color: var(--muted); max-width: 50ch; display: none; margin-top: 4px; }
          .pcar__step.is-active .pcar__step-desc { display: block; }
          .pcar__bar { position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: transparent; overflow: hidden; }
          .pcar__bar-fill { display: block; width: 100%; height: 100%; background: var(--accent); transform-origin: left center; transform: scaleX(1); }
          .pcar__bar-fill.is-animating { animation-name: pcarProgress; animation-timing-function: linear; animation-fill-mode: forwards; }
          @keyframes pcarProgress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
          .pcar__stage { position: relative; border-radius: var(--r-lg); overflow: hidden; background: var(--surface); aspect-ratio: 16 / 10; min-height: 360px; max-height: 500px; width: 100%; }
          .pcar__slide { position: absolute; inset: 0; margin: 0; opacity: 0; transition: opacity 450ms var(--ease); pointer-events: none; }
          .pcar__slide.is-active { opacity: 1; pointer-events: auto; }
          .pcar__slide img { width: 100%; height: 100%; object-fit: cover; display: block; }
          .pcar__counter { position: absolute; right: 16px; bottom: 16px; padding: 6px 10px; border-radius: 999px; background: rgba(13, 37, 63, 0.72); color: #ffffff; font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.04em; font-variant-numeric: tabular-nums; backdrop-filter: blur(6px); }

          /* About Us + low-opacity brand watermark */
          .about-section { position: relative; overflow: hidden; }
          .about-watermark { position: absolute; right: -48px; bottom: -56px; width: min(44vw, 540px); height: auto; opacity: 0.055; pointer-events: none; user-select: none; z-index: 0; }
          .about-copy { display: flex; flex-direction: column; gap: var(--s-4); color: var(--ink); }
          .about-copy p { color: var(--muted); line-height: 1.6; max-width: 58ch; }
          .about-facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--s-4) var(--s-5); margin: var(--s-6) 0 0; padding-top: var(--s-5); border-top: 1px solid var(--line); }
          .about-facts > div { display: flex; flex-direction: column; gap: 4px; }
          .about-facts dt { font-size: 13px; color: var(--muted); }
          .about-facts dd { margin: 0; font-size: 15px; font-weight: 500; color: var(--ink); font-variant-numeric: tabular-nums; }
          .mcat__card { display: flex; min-width: 0; }
          .mcat__card-btn { width: 100%; display: flex; flex-direction: column; text-align: left; padding: 0; border: 1px solid var(--line); border-radius: var(--r-md); background: #ffffff; overflow: hidden; cursor: pointer; transition: border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease), transform var(--dur) var(--ease); }
          .mcat__card-btn:hover { border-color: rgba(13, 37, 63, 0.28); box-shadow: 0 10px 28px rgba(13, 37, 63, 0.07); transform: translateY(-2px); }
          .mcat__card-btn:hover .mcat__media img { transform: scale(1.03); }
          .mcat__card-btn:hover .mcat__zoom { opacity: 1; color: var(--accent); }
          .mcat__media { position: relative; aspect-ratio: 4 / 3; width: 100%; background: #efefef; overflow: hidden; border-bottom: 1px solid var(--line); }
          .mcat__media img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 320ms var(--ease); }
          .mcat__media--placeholder { display: flex; align-items: center; justify-content: center; background: linear-gradient(180deg, #f2f3f4 0%, #e7eaec 100%); }
          .mcat__placeholder { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; color: rgba(13, 37, 63, 0.42); padding: 24px; text-align: center; }
          .mcat__placeholder--lg { min-height: 320px; }
          .mcat__placeholder-label { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase; color: rgba(13, 37, 63, 0.52); }
          .mcat__body { display: flex; flex-direction: column; flex: 1 1 auto; padding: 16px 18px 20px; gap: 6px; }
          .mcat__meta { display: flex; align-items: center; justify-content: space-between; margin-bottom: 2px; }
          .mcat__num { font-family: var(--font-mono); font-size: 12px; font-weight: 600; letter-spacing: 0.04em; color: var(--accent); font-variant-numeric: tabular-nums; }
          .mcat__zoom { font-size: 12px; font-weight: 500; color: var(--muted); opacity: 0; transition: opacity var(--dur) var(--ease), color var(--dur) var(--ease); }
          .mcat__name { font-family: var(--font-text); font-size: 16px; font-weight: 600; line-height: 1.3; letter-spacing: -0.01em; color: var(--ink); margin: 0; }
          .mcat__desc { font-size: 14px; line-height: 1.5; color: var(--muted); margin: 0; }

          /* Lightbox Dialog */
          .mcat-dialog { width: min(960px, calc(100vw - 32px)); max-height: calc(100vh - 32px); padding: 0; border: 1px solid var(--line-strong); border-radius: var(--r-lg); background: #ffffff; color: var(--ink); box-shadow: 0 28px 80px rgba(13, 37, 63, 0.28); overflow: hidden; }
          .mcat-dialog::backdrop { background: rgba(13, 37, 63, 0.62); backdrop-filter: blur(4px); }
          .mcat-dialog__panel { display: flex; flex-direction: column; max-height: calc(100vh - 32px); }
          .mcat-dialog__top { display: flex; align-items: center; justify-content: space-between; gap: var(--s-4); padding: 14px 20px; border-bottom: 1px solid var(--line); background: #ffffff; }
          .mcat-dialog__crumbs { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
          .mcat-dialog__cat { font-size: var(--t-small); color: var(--muted); }
          .mcat-dialog__close { width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--line-strong); border-radius: 999px; background: #ffffff; color: var(--ink); cursor: pointer; transition: background var(--dur) var(--ease), border-color var(--dur) var(--ease); }
          .mcat-dialog__close:hover { background: var(--surface); border-color: var(--ink); }
          .mcat-dialog__media { background: #efefef; display: flex; align-items: center; justify-content: center; max-height: min(64vh, 640px); overflow: hidden; }
          .mcat-dialog__media img { width: 100%; height: auto; max-height: min(64vh, 640px); object-fit: contain; display: block; }
          .mcat-dialog__footer { display: flex; align-items: center; justify-content: space-between; gap: var(--s-5); padding: 20px 24px; border-top: 1px solid var(--line); background: #ffffff; }
          .mcat-dialog__copy { max-width: 60ch; }
          .mcat-dialog__copy h3 { font-size: 20px; font-weight: 600; margin: 0 0 4px; color: var(--ink); }
          .mcat-dialog__copy p { font-size: 15px; line-height: 1.5; color: var(--muted); margin: 0; }
          .mcat-dialog__nav { display: flex; gap: 8px; flex-shrink: 0; }

          @media (prefers-reduced-motion: reduce) {
            .mcat__card-btn, .mcat__media img, .mcat__filter, .mcat__zoom, .nav__link, .pcar__slide, .pcar__ctrl, .pcar__step-btn { transition: none; }
            .pcar__bar-fill.is-animating { animation: none; transform: scaleX(1); }
            .mcat__card-btn:hover { transform: none; }
            .mcat__card-btn:hover .mcat__media img { transform: none; }
          }
          @media (min-width: 1024px) {
            .nav--centre .nav__bar { grid-template-columns: auto minmax(0, 1fr) auto; gap: 24px; }
          }
          @media (min-width: 1024px) and (max-width: 1279px) {
            .nav--centre .nav__bar { gap: 16px; }
            .nav__logo .brand-mark { height: 32px; }
            .nav__logo .brand-logo { height: 23px; }
            .nav__links .nav__link { padding-inline: 10px; font-size: 14px; }
          }
          @media (min-width: 1280px) {
            main > :is(section, .section):not(.hero, .section--hero, [data-moment], .mcat, .pcar),
            footer.closing {
              height: auto;
              min-height: calc(var(--h, 1) * 100vh);
              min-height: calc(var(--h, 1) * 100svh);
            }
            main > :is(section, .section):not(.hero, .section--hero, [data-moment]) > :is(.wrap, .container),
            footer.closing > .wrap {
              height: auto;
            }
          }
          @media (max-width: 1023px) {
            .mcat__grid, .mcat__grid--two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .pcar__grid { grid-template-columns: minmax(0, 1fr); gap: var(--s-5); }
            .pcar__stage { order: -1; min-height: 0; max-height: none; aspect-ratio: 16 / 10; }
            .about-watermark { width: min(72vw, 380px); right: -64px; bottom: -32px; opacity: 0.05; }
            .mcat__filter { min-height: 44px; }
            .mcat__group-head { grid-template-columns: minmax(0, 1fr); align-items: start; gap: var(--s-2); }
            .mcat__group-summary { justify-self: start; }
            .nav__logo .brand-mark { height: 36px; }
            .nav__logo .brand-logo { height: 26px; }
          }
          @media (min-width: 640px) and (max-width: 1023px) {
            #services, #machinery, #compliance, #about, #faq, #pickup { --h: 2; }
            .split-photo { height: auto; aspect-ratio: 4 / 3; margin-top: var(--s-6); }
          }
          @media (max-width: 639px) {
            #machinery, #pickup { --hm: 2; }
            .nav:not(.is-open) .nav__actions { display: none; }
            .nav--centre .nav__bar { display: flex; justify-content: space-between; }
            .nav:not(.is-open) .nav__toggle { margin-left: auto; }
            .nav__logo { gap: 6px; }
            .nav__logo .brand-mark { height: 32px; }
            .nav__logo .brand-logo { height: 22px; }
            .map-card__frame { min-height: 280px; }
            .map-card__meta { padding: var(--s-4) var(--s-5); }
            .hero__media { min-height: 210px; }
            .split-photo { height: auto; aspect-ratio: 4 / 3; margin-top: var(--s-5); }
            .mcat__card-btn:hover { transform: none; }
            #machinery .panel { --p-h: 220px; }
            #pickup .form-panel { padding: var(--s-5); margin-top: var(--s-4); }
            .mcat__grid, .mcat__grid--two { grid-template-columns: minmax(0, 1fr); }
            .mcat__expand-all { min-height: 44px; }
            .about-facts { grid-template-columns: minmax(0, 1fr); }
            .mcat__zoom { opacity: 1; }
            .mcat-dialog__footer { flex-direction: column; align-items: stretch; }
            .mcat-dialog__nav { justify-content: space-between; }
            .mcat-dialog__nav .btn { flex: 1; justify-content: center; }
          }
        `}</style>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);`,
          }}
        />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
