import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en" data-type="service" data-radius="soft" data-buttons="solid" data-motion="">
      <Head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#1b5e20" />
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
            --p-bg: #ffffff; --p-surface: #f4f7f5; --p-ink: #0d253f; --p-muted: #45586b;
            --p-accent: #1b5e20; --p-accent-ink: #ffffff; --p-action: #1b5e20; --p-action-ink: #ffffff;
            --p-inv-bg: #0d253f; --p-inv-surface: #162f4b; --p-inv-ink: #ffffff; --p-inv-muted: #b8c4d1;
            --p-inv-accent: #7ad382; --p-inv-accent-ink: #0d253f; --p-inv-action: #ffffff; --p-inv-action-ink: #0d253f;
            --accent-soft: #e6f2e8;
            --body-ink: #27394c;
            --font-display: "Host Grotesk", system-ui, sans-serif;
            --font-text: "Host Grotesk", system-ui, sans-serif;
            --display-weight: 400;
            --display-tracking: -0.035em;
            --display-tracking-xl: -0.04em;
            --ly-scale: 0.82;
            --r-btn: 6px;
          }
          #__next { display: contents; }
          .nav__logo { white-space: nowrap; max-width: 100%; display: inline-flex; align-items: center; gap: 8px; }
          .nav__logo .brand-mark { height: 42px; width: auto; display: block; object-fit: contain; flex-shrink: 0; }
          .nav__logo .brand-logo { height: 33px; width: auto; max-width: 100%; display: block; object-fit: contain; flex-shrink: 0; }
          .nav__link { position: relative; transition: color var(--dur) var(--ease); }
          .nav__link.is-current { color: var(--ink); font-weight: 500; }
          .nav__link.is-current::after { content: ""; position: absolute; left: 10px; right: 10px; bottom: 0; height: 2px; background: var(--accent); border-radius: 2px; }
          .btn--link { background: none; border-color: transparent; padding-inline: 0; color: var(--ink); font-weight: 500; }
          .btn--link:hover { color: var(--accent); }
          .link--accent { color: var(--accent); text-decoration-color: color-mix(in oklab, var(--accent) 40%, transparent); }
          .link--accent:hover { color: #134617; text-decoration-color: currentColor; }
          .section-actions { margin-top: var(--s-6); }
          main h3 { font-size: 19px; line-height: 1.3; font-weight: 600; }

          /* Footer brand mark & closing CTA */
          .footer__brand { gap: 12px; align-items: center; }
          .footer__mark { width: 42px; height: 42px; border-radius: 999px; background: #ffffff; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16); }
          .footer__mark img { width: 30px; height: auto; display: block; object-fit: contain; }
          .footer__wordmark { font-family: var(--font-display); font-size: 16px; font-weight: 600; letter-spacing: 0.04em; color: #ffffff; }
          footer.closing .closing__cta.close--type { display: flex; flex-direction: column; align-items: flex-start; gap: var(--s-5); padding-bottom: var(--s-7); border-bottom: 1px solid rgba(255, 255, 255, 0.14); }
          footer.closing .closing__cta .section-head { margin-bottom: 0; }
          footer.closing .closing__cta .section-head p { color: var(--muted); }
          footer.closing .closing__cta .btn--xl { font-size: var(--t-body); height: 48px; padding: 0 var(--s-5); flex: none; width: auto; }
          footer.closing .closing__links { padding-top: var(--s-7); }
          footer.closing .footer__legal { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--s-4); }
          .footer__legal-links { display: inline-flex; align-items: center; gap: var(--s-5); }
          .footer__legal-links a { color: var(--muted); transition: color var(--dur) var(--ease); }
          .footer__legal-links a:hover { color: #ffffff; }
          @media (min-width: 768px) {
            footer.closing .closing__cta.close--type { flex-direction: row; align-items: center; justify-content: space-between; }
            footer.closing .closing__cta.close--type > .btn--xl:not(.btn--wide) { align-self: center; width: auto; min-width: max-content; }
          }

          /* Hero stats strip */
          .hero__text { display: flex; flex-direction: column; }
          .hero__stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--s-4); margin: var(--s-6) 0 0; padding-top: var(--s-5); border-top: 1px solid var(--line); }
          .hero__stats > div { display: flex; flex-direction: column; gap: 4px; }
          .hero__stats dt { font-size: 12px; color: var(--muted); line-height: 1.35; }
          .hero__stats dd { margin: 0; font-family: var(--font-display); font-size: clamp(22px, 1vw + 16px, 28px); font-weight: 500; letter-spacing: -0.02em; color: var(--ink); font-variant-numeric: tabular-nums; line-height: 1.1; }
          .hero__stats dd span { font-size: 13px; font-weight: 400; color: var(--muted); letter-spacing: 0; margin-left: 2px; }

          /* Rows with soft green pill badges (Services & Compliance) */
          .rows--pills { border-top: 1px solid var(--line); }
          .rows--pills li { display: flex; align-items: center; justify-content: space-between; gap: var(--s-4); padding: 18px 0; border-bottom: 1px solid var(--line); }
          .rows .rows__name { display: block; font-weight: 500; color: var(--ink); min-width: 0; }
          .rows .rows__name small { display: block; font-weight: 400; color: var(--muted); font-size: var(--t-small); margin-top: 2px; line-height: 1.45; }
          .rows__pill { flex-shrink: 0; display: inline-flex; align-items: center; padding: 5px 11px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); font-family: var(--font-mono); font-size: 12px; font-weight: 500; letter-spacing: 0.01em; white-space: nowrap; font-variant-numeric: tabular-nums; }

          /* Split photos */
          .split-photo { position: relative; overflow: hidden; border-radius: var(--r-lg); height: min(460px, var(--ly-fit)); background: var(--surface); }
          .split-photo--compact { height: auto; aspect-ratio: 4 / 3; }
          .split-photo--tall { height: auto; aspect-ratio: 4 / 5; max-height: 520px; width: 100%; }
          .split-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }

          /* Compliance flipped split (text-first in DOM, image left on desktop) */
          @media (min-width: 1024px) {
            .compliance-grid { align-items: center; }
            .compliance-media { grid-column: 1 / span 5; grid-row: 1; }
            .compliance-copy { grid-column: 7 / -1; grid-row: 1; }
            .services-grid { align-items: center; }
          }

          /* Three processing systems (image on top, text below) */
          #machinery .systems-grid { align-items: stretch; row-gap: var(--s-6); }
          #machinery .card--open { gap: var(--s-2); justify-content: flex-start; }
          #machinery .panel--top { flex: none; height: 224px; min-height: 224px; max-height: 224px; width: 100%; margin: 0 0 var(--s-3); border-radius: var(--r-md); overflow: hidden; border: 1px solid var(--line); }
          #machinery .panel--top img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 320ms var(--ease); }
          #machinery .card--open:hover .panel--top img { transform: scale(1.03); }
          #machinery .step-num { display: block; width: auto; height: auto; border: 0; border-radius: 0; background: none; padding: 0; font-family: var(--font-mono); font-size: 12px; font-weight: 600; color: var(--accent); letter-spacing: 0.04em; font-variant-numeric: tabular-nums; }
          #machinery .card--open > .t-card { font-size: 19px; font-weight: 600; }
          #machinery .card--open > .t-body { color: var(--body-ink); font-size: 15px; line-height: 1.55; }

          /* About Us (two-row layout: top copy + 2x2 bordered stats card, bottom panoramic photo) */
          .about-section { position: relative; overflow: hidden; }
          .about-section > .wrap { position: relative; z-index: 1; }
          .about-watermark { position: absolute; right: -64px; top: -24px; width: min(38vw, 460px); height: auto; opacity: 0.045; pointer-events: none; user-select: none; z-index: 0; }
          .about-top { align-items: start; }
          .about-copy { display: flex; flex-direction: column; gap: var(--s-4); }
          .about-copy p { color: var(--body-ink); line-height: 1.6; max-width: 58ch; }
          .about-facts-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin: 0; border: 1px solid var(--line); border-radius: var(--r-md); overflow: hidden; background: #ffffff; align-self: start; }
          .about-facts-grid > div { display: flex; flex-direction: column; gap: 6px; padding: var(--s-5); background: #ffffff; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
          .about-facts-grid > div:nth-child(2n) { border-right: 0; }
          .about-facts-grid > div:nth-last-child(-n+2) { border-bottom: 0; }
          .about-facts-grid dt { font-size: 13px; color: var(--muted); }
          .about-facts-grid dd { margin: 0; font-size: 16px; font-weight: 600; color: var(--ink); font-variant-numeric: tabular-nums; line-height: 1.3; }
          .about-panorama { margin-top: var(--s-7); border-radius: var(--r-lg); overflow: hidden; background: var(--surface); aspect-ratio: 21 / 9; max-height: 440px; width: 100%; border: 1px solid var(--line); }
          .about-panorama img { width: 100%; height: 100%; object-fit: cover; display: block; }

          /* FAQ 2x2 white cards */
          .faq-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--s-4); margin: 0; }
          .faq-card { background: #ffffff; border: 1px solid var(--line); border-radius: var(--r-md); padding: var(--s-5); display: flex; flex-direction: column; gap: var(--s-2); transition: border-color var(--dur) var(--ease); }
          .faq-card:hover { border-color: rgba(13, 37, 63, 0.24); }
          .faq-card dt h3 { font-family: var(--font-text); font-size: 19px; font-weight: 600; line-height: 1.3; color: var(--ink); margin: 0; }
          .faq-card dd { margin: 0; font-size: 14px; line-height: 1.55; color: var(--body-ink); }

          /* Contact / Pickup (clean contact list left + form panel right) */
          .contact-list { display: flex; flex-direction: column; gap: var(--s-2); margin: 0; padding: 0; list-style: none; }
          .contact-list li { display: flex; align-items: center; gap: 12px; }
          .contact-list li.contact-list__address-item { align-items: flex-start; margin-top: var(--s-2); }
          .contact-list__icon { width: 20px; height: 20px; color: var(--accent); flex-shrink: 0; }
          .contact-list__address-item .contact-list__icon { margin-top: 3px; }
          .contact-list__link { display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 500; color: var(--ink); transition: color var(--dur) var(--ease); }
          .contact-list__link:hover { color: var(--accent); text-decoration: underline; text-underline-offset: 4px; }
          .contact-list__label { font-size: 13px; color: var(--muted); margin: 0 0 2px; }
          .contact-list__address { font-style: normal; font-size: 15px; line-height: 1.55; color: var(--body-ink); max-width: 40ch; }
          .contact-map { margin-top: var(--s-5); border: 1px solid var(--line); border-radius: var(--r-md); overflow: hidden; background: var(--surface); height: 220px; width: 100%; }
          .contact-map iframe { width: 100%; height: 100%; border: 0; display: block; }

          /* Founder's Message */
          .founder-grid { align-items: center; }
          .founder-portrait { position: relative; border-radius: var(--r-lg); overflow: hidden; background: var(--surface); border: 1px solid var(--line); aspect-ratio: 6 / 5; width: 100%; }
          .founder-portrait img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 28%; display: block; }
          .founder-copy .section-head { margin-bottom: var(--s-5); }
          .founder-quote { margin: 0; padding: 0; border: 0; display: flex; flex-direction: column; gap: var(--s-4); }
          .founder-quote p { font-size: 16px; line-height: 1.65; color: var(--body-ink); max-width: 58ch; }
          .founder-signoff { margin-top: var(--s-6); padding-top: var(--s-4); border-top: 1px solid var(--line); display: flex; flex-direction: column; gap: var(--s-3); }
          .founder-signoff__person { display: flex; flex-direction: column; gap: 2px; }
          .founder-signoff__role { font-size: 16px; font-weight: 600; color: var(--ink); margin: 0; }
          .founder-signoff__org { font-size: 14px; color: var(--muted); margin: 0; }

          #pickup .form-panel { background: #ffffff; padding: var(--s-6); border-radius: var(--r-lg); border: 1px solid var(--line); }
          #pickup .pickup-form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--s-4); }
          #pickup .field--full { grid-column: 1 / -1; }
          #pickup input, #pickup select { height: 46px; padding: 0 14px; }
          #pickup select { appearance: none; padding-right: 40px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16' fill='none' stroke='%230d253f' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; background-size: 16px 16px; cursor: pointer; }
          #pickup input, #pickup select, #pickup textarea { background-color: #ffffff; border: 1px solid var(--line-strong); border-radius: var(--r-sm); font-size: max(1rem, 1em); color: var(--ink); }
          #pickup input:focus-visible, #pickup select:focus-visible, #pickup textarea:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
          #pickup [aria-invalid="true"] { border-color: #b42318; }
          #pickup textarea { width: 100%; min-height: 120px; resize: vertical; line-height: 1.5; padding: 12px 14px; font-family: inherit; }
          #pickup .form__hint { margin: 0; font-size: 13px; color: var(--body-ink); line-height: 1.45; }
          #pickup .form__status { margin: 0; font-size: 14px; color: var(--accent); font-weight: 500; }
          .form__fallback { margin-top: var(--s-2); padding-top: var(--s-4); border-top: 1px solid var(--line); display: flex; flex-wrap: wrap; gap: var(--s-3); align-items: center; }
          .form__fallback-note { width: 100%; font-size: var(--t-small); color: var(--body-ink); margin: 0; }

          /* Machinery Catalogue (light surface, green active pill, sage numbered tile) */
          main > section.mcat { height: auto; min-height: 0; }
          main > section.mcat > .wrap { height: auto; }
          .mcat__header { display: flex; flex-direction: column; gap: var(--s-4); padding-bottom: var(--s-4); }
          .mcat__intro { max-width: 820px; }
          .mcat__kicker { font-family: var(--font-mono); font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent); margin-bottom: var(--s-3); }
          .mcat__toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--s-3); }
          .mcat__filters { display: flex; flex-wrap: nowrap; gap: 8px; overflow-x: auto; scrollbar-width: none; scroll-snap-type: inline proximity; max-width: 100%; padding-block: 2px; }
          .mcat__filters::-webkit-scrollbar { display: none; }
          .mcat__filter { flex: none; scroll-snap-align: start; position: relative; display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 8px 14px; border: 1px solid var(--line-strong); border-radius: 999px; background: #ffffff; color: var(--ink); font-size: var(--t-small); font-weight: 500; cursor: pointer; white-space: nowrap; transition: background var(--dur) var(--ease), color var(--dur) var(--ease), border-color var(--dur) var(--ease); }
          .mcat__filter span { font-family: var(--font-mono); font-size: 12px; opacity: 0.78; font-variant-numeric: tabular-nums; }
          .mcat__filter:focus-visible, .mcat__card-btn:focus-visible, .mcat-dialog__close:focus-visible, .mcat__expand-all:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
          .mcat__filter:hover { border-color: var(--ink); }
          .mcat__filter[aria-selected="true"], .mcat__filter.is-active { background: var(--accent); border-color: var(--accent); color: #ffffff; font-weight: 600; }
          .mcat__filter[aria-selected="true"] span, .mcat__filter.is-active span { opacity: 0.92; }
          .mcat__expand-all { padding: 8px 0; border: 0; background: none; color: var(--accent); font-size: var(--t-small); font-weight: 500; text-decoration: underline; text-underline-offset: 4px; text-decoration-color: color-mix(in oklab, var(--accent) 40%, transparent); cursor: pointer; white-space: nowrap; transition: text-decoration-color var(--dur) var(--ease), color var(--dur) var(--ease); }
          .mcat__expand-all:hover { color: #134617; text-decoration-color: currentColor; }
          .mcat__groups { display: flex; flex-direction: column; gap: var(--s-7); margin-top: var(--s-5); }
          .mcat__group { display: flex; flex-direction: column; gap: var(--s-5); scroll-margin-top: calc(var(--nav) + 24px); }
          .mcat__group + .mcat__group { padding-top: var(--s-6); }
          .mcat__group-head { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--s-5); align-items: end; }
          .mcat__range { display: inline-block; font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--accent); margin-bottom: var(--s-1); }
          .mcat__group-title { font-size: 19px; font-weight: 600; letter-spacing: -0.015em; line-height: 1.25; color: var(--ink); }
          .mcat__group-summary { color: var(--body-ink); font-size: var(--t-small); line-height: 1.5; max-width: 58ch; justify-self: end; }
          .mcat__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--card-gap); align-items: stretch; }
          .mcat__grid--two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .mcat__more { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-4); margin-top: var(--s-2); padding-top: var(--s-3); }
          .mcat__more .btn { max-width: 100%; }
          .mcat__more-note { font-family: var(--font-mono); font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }
          .mcat__card { display: flex; min-width: 0; }
          .mcat__card-btn { width: 100%; display: flex; flex-direction: column; text-align: left; padding: 0; border: 1px solid var(--line); border-radius: var(--r-md); background: #ffffff; overflow: hidden; cursor: pointer; transition: border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease), transform var(--dur) var(--ease); }
          .mcat__card-btn:hover { border-color: rgba(13, 37, 63, 0.28); box-shadow: 0 10px 28px rgba(13, 37, 63, 0.07); transform: translateY(-2px); }
          .mcat__card-btn:hover .mcat__media img { transform: scale(1.03); }
          .mcat__card-btn:hover .mcat__zoom { color: var(--accent); }
          .mcat__media { position: relative; aspect-ratio: 4 / 3; width: 100%; background: #efefef; overflow: hidden; border-bottom: 1px solid var(--line); }
          .mcat__media img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 320ms var(--ease); }
          .mcat__media--numbered { background: var(--accent-soft); }
          .mcat__tile { width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 6px; padding: 24px 24px; background-color: var(--accent-soft); background-image: linear-gradient(to right, rgba(27, 94, 32, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(27, 94, 32, 0.06) 1px, transparent 1px); background-size: 32px 32px; }
          .mcat__tile--lg { min-height: 320px; padding: 36px; align-items: center; }
          .mcat__tile-cat { font-family: var(--font-mono); font-size: 11px; font-weight: 600; letter-spacing: 0.07em; text-transform: uppercase; color: var(--accent); }
          .mcat__tile-num { font-family: var(--font-display); font-size: clamp(56px, 3.5vw + 28px, 76px); font-weight: 500; line-height: 0.92; letter-spacing: -0.04em; color: color-mix(in oklab, var(--accent) 42%, transparent); font-variant-numeric: tabular-nums; }
          .mcat__body { display: flex; flex-direction: column; flex: 1 1 auto; padding: 16px 18px 20px; gap: 6px; }
          .mcat__meta { display: flex; align-items: center; justify-content: space-between; margin-bottom: 2px; }
          .mcat__num { font-family: var(--font-mono); font-size: 12px; font-weight: 600; letter-spacing: 0.04em; color: var(--accent); font-variant-numeric: tabular-nums; }
          .mcat__zoom { font-size: 12px; font-weight: 500; color: var(--muted); transition: color var(--dur) var(--ease); }
          .mcat__name { font-family: var(--font-text); font-size: 16px; font-weight: 600; line-height: 1.3; letter-spacing: -0.01em; color: var(--ink); margin: 0; }
          .mcat__desc { font-size: 14px; line-height: 1.5; color: var(--body-ink); margin: 0; }
          .mcat__badge { align-self: flex-start; margin-top: auto; padding: 4px 10px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); font-family: var(--font-mono); font-size: 11px; font-weight: 600; letter-spacing: 0.02em; white-space: nowrap; }

          /* Process Automatic Carousel (dark navy band) */
          main > section.pcar { height: auto; min-height: 0; }
          main > section.pcar > .wrap { height: auto; }
          .pcar__top { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: var(--s-5); margin-bottom: var(--s-6); }
          .pcar__head { max-width: 680px; }
          .pcar__head p { margin-top: var(--s-3); color: var(--muted); font-size: var(--t-lead); line-height: 1.5; max-width: 58ch; }
          .pcar__controls { display: inline-flex; align-items: center; gap: 8px; flex-shrink: 0; }
          .pcar__ctrl { width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid rgba(255, 255, 255, 0.22); border-radius: 999px; background: rgba(255, 255, 255, 0.06); color: #ffffff; cursor: pointer; transition: background var(--dur) var(--ease), border-color var(--dur) var(--ease); }
          .pcar__ctrl:hover { background: rgba(255, 255, 255, 0.14); border-color: rgba(255, 255, 255, 0.45); }
          .pcar__ctrl:focus-visible, .pcar__step-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
          .pcar__grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: var(--s-6); align-items: start; }
          .pcar__steps { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; border-top: 1px solid rgba(255, 255, 255, 0.14); }
          .pcar__step { border-bottom: 1px solid rgba(255, 255, 255, 0.14); }
          .pcar__step-btn { position: relative; width: 100%; display: grid; grid-template-columns: 52px minmax(0, 1fr); column-gap: 12px; row-gap: 4px; align-items: baseline; text-align: left; padding: 18px 0 20px; border: 0; background: none; cursor: pointer; color: rgba(255, 255, 255, 0.72); transition: color var(--dur) var(--ease); }
          .pcar__step-btn:hover { color: #ffffff; }
          .pcar__step.is-active .pcar__step-btn { color: #ffffff; }
          .pcar__step-num { font-family: var(--font-mono); font-size: 12px; font-weight: 600; letter-spacing: 0.04em; color: rgba(255, 255, 255, 0.56); font-variant-numeric: tabular-nums; transition: color var(--dur) var(--ease); }
          .pcar__step.is-active .pcar__step-num { color: var(--accent); }
          .pcar__step-title { font-size: 17px; font-weight: 500; line-height: 1.3; letter-spacing: -0.01em; color: inherit; }
          .pcar__step-desc { grid-column: 2; font-size: 14px; line-height: 1.5; color: var(--muted); max-width: 48ch; display: none; margin-top: 4px; }
          .pcar__step.is-active .pcar__step-desc { display: block; }
          .pcar__bar { position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: transparent; overflow: hidden; }
          .pcar__bar-fill { display: block; width: 100%; height: 100%; background: var(--accent); transform-origin: left center; transform: scaleX(1); }
          .pcar__bar-fill.is-animating { animation-name: pcarProgress; animation-timing-function: linear; animation-fill-mode: forwards; }
          @keyframes pcarProgress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
          .pcar__stage { position: relative; border-radius: var(--r-lg); overflow: hidden; background: var(--surface); aspect-ratio: 16 / 10; min-height: 360px; max-height: 480px; width: 100%; border: 1px solid rgba(255, 255, 255, 0.1); }
          .pcar__slide { position: absolute; inset: 0; margin: 0; opacity: 0; transition: opacity 450ms var(--ease); pointer-events: none; }
          .pcar__slide.is-active { opacity: 1; pointer-events: auto; }
          .pcar__slide img { width: 100%; height: 100%; object-fit: cover; display: block; }
          .pcar__counter { position: absolute; right: 16px; bottom: 16px; padding: 6px 10px; border-radius: 999px; background: rgba(13, 37, 63, 0.78); color: #ffffff; font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.04em; font-variant-numeric: tabular-nums; backdrop-filter: blur(6px); border: 1px solid rgba(255, 255, 255, 0.18); }

          /* Lightbox Dialog */
          .mcat-dialog { width: min(960px, calc(100vw - 32px)); max-height: calc(100vh - 32px); padding: 0; border: 1px solid var(--line-strong); border-radius: var(--r-lg); background: #ffffff; color: var(--ink); box-shadow: 0 28px 80px rgba(13, 37, 63, 0.28); overflow: hidden; }
          .mcat-dialog:modal { overscroll-behavior: contain; }
          .mcat-dialog::backdrop { background: rgba(13, 37, 63, 0.62); backdrop-filter: blur(4px); overflow: hidden; overscroll-behavior: contain; }
          .mcat-dialog__panel { display: flex; flex-direction: column; max-height: calc(100vh - 32px); overflow: hidden; }
          .mcat-dialog__scroll { flex: 1 1 auto; overflow-y: auto; overscroll-behavior: contain; }
          .mcat-dialog__top { flex: none; display: flex; align-items: center; justify-content: space-between; gap: var(--s-4); padding: 14px 20px; border-bottom: 1px solid var(--line); background: #ffffff; }
          .mcat-dialog__crumbs { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
          .mcat-dialog__cat { font-size: var(--t-small); color: var(--muted); }
          .mcat-dialog__close { width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--line-strong); border-radius: 999px; background: #ffffff; color: var(--ink); cursor: pointer; transition: background var(--dur) var(--ease), border-color var(--dur) var(--ease); }
          .mcat-dialog__close:hover { background: var(--surface); border-color: var(--ink); }
          .mcat-dialog__media { background: #efefef; display: flex; align-items: center; justify-content: center; max-height: min(52vh, 480px); overflow: hidden; }
          .mcat-dialog__media--numbered { background: var(--accent-soft); align-items: stretch; justify-content: stretch; }
          .mcat-dialog__media img { width: 100%; height: auto; max-height: min(52vh, 480px); object-fit: contain; display: block; }
          .mcat-dialog__details { padding: 20px 24px 24px; display: flex; flex-direction: column; gap: 12px; background: #ffffff; border-top: 1px solid var(--line); }
          .mcat-dialog__title-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
          .mcat-dialog__title-row h3 { font-size: 20px; font-weight: 600; margin: 0; color: var(--ink); }
          .mcat-dialog__detail-line { font-size: 14px; line-height: 1.55; color: var(--body-ink); margin: 0; }
          .mcat-dialog__detail-line strong { color: var(--ink); font-weight: 600; }
          .mcat-dialog__block { display: flex; flex-direction: column; gap: 6px; }
          .mcat-dialog__subhead { font-size: 13px; font-weight: 600; color: var(--ink); letter-spacing: 0.01em; margin: 0; }
          .mcat-dialog__list { margin: 0; padding-left: 18px; list-style: disc; display: flex; flex-direction: column; gap: 4px; font-size: 14px; line-height: 1.5; color: var(--body-ink); }
          .mcat-stack-wrap { overflow-x: auto; border: 1px solid var(--line); border-radius: var(--r-sm); }
          .mcat-stack-table { width: 100%; border-collapse: collapse; font-size: 13px; text-align: left; }
          .mcat-stack-table th, .mcat-stack-table td { padding: 9px 12px; border-bottom: 1px solid var(--line); }
          .mcat-stack-table thead th { background: var(--surface); font-weight: 600; color: var(--ink); }
          .mcat-stack-table tbody tr:last-child td { border-bottom: 0; }
          .mcat-dialog__footer { flex: none; display: flex; align-items: center; justify-content: flex-end; gap: var(--s-5); padding: 14px 24px; border-top: 1px solid var(--line); background: #ffffff; }
          .mcat-dialog__nav { display: flex; gap: 8px; flex-shrink: 0; }

          @media (prefers-reduced-motion: reduce) {
            .mcat__card-btn, .mcat__media img, .mcat__filter, .mcat__zoom, .nav__link, .pcar__slide, .pcar__ctrl, .pcar__step-btn, #machinery .panel--top img { transition: none; }
            .pcar__bar-fill.is-animating { animation: none; transform: scaleX(1); }
            .mcat__card-btn:hover, .mcat__card-btn:hover .mcat__media img, #machinery .card--open:hover .panel--top img { transform: none; }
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
              min-height: 0;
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
            .faq-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: var(--s-5); }
            .about-facts-grid { margin-top: var(--s-5); }
            .about-watermark { width: min(65vw, 320px); right: -56px; top: 16px; opacity: 0.04; }
            .about-panorama { aspect-ratio: 16 / 9; }
            .founder-portrait { margin-bottom: var(--s-5); }
            .split-photo, .split-photo--tall { height: auto; aspect-ratio: 4 / 3; max-height: none; margin-top: var(--s-5); }
            .mcat__filter { min-height: 44px; }
            .mcat__group-head { grid-template-columns: minmax(0, 1fr); align-items: start; gap: var(--s-2); }
            .mcat__group-summary { justify-self: start; }
            .nav__logo .brand-mark { height: 36px; }
            .nav__logo .brand-logo { height: 26px; }
            .hero__stats { margin-top: var(--s-5); }
            #pickup .form-panel { margin-top: var(--s-5); }
          }
          @media (max-width: 639px) {
            .nav:not(.is-open) .nav__actions { display: none; }
            .nav--centre .nav__bar { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
            .nav:not(.is-open) .nav__toggle { margin-left: auto; margin-right: -12px; width: 44px; height: 44px; }
            .nav__logo { gap: 6px; min-width: 0; }
            .nav__logo .brand-mark { height: 30px; }
            .nav__logo .brand-logo { height: 20px; max-width: 170px; }
            .btn-row > .btn--link { justify-content: flex-start; padding-inline: 0; }
            .hero__media { min-height: 220px; }
            .hero__stats { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--s-2); padding-top: var(--s-4); margin-top: var(--s-5); }
            .hero__stats dt { font-size: 11px; }
            .hero__stats dd { font-size: 20px; }
            .hero__stats dd span { display: block; margin-left: 0; font-size: 11px; }
            .rows--pills li { flex-direction: column; align-items: flex-start; gap: 8px; padding: 16px 0; }
            .mcat__card-btn:hover { transform: none; }
            .mcat__more .btn { white-space: normal; height: auto; min-height: 44px; padding: 10px 18px; text-align: center; line-height: 1.3; }
            #machinery .panel--top { height: 200px; min-height: 200px; max-height: 200px; }
            #pickup .form-panel { padding: var(--s-5); }
            #pickup .pickup-form { grid-template-columns: minmax(0, 1fr); }
            .mcat__grid, .mcat__grid--two, .faq-cards { grid-template-columns: minmax(0, 1fr); }
            .mcat__expand-all { min-height: 44px; }
            .about-facts-grid { grid-template-columns: minmax(0, 1fr); }
            .about-facts-grid > div { border-right: 0; }
            .about-facts-grid > div:nth-last-child(2) { border-bottom: 1px solid var(--line); }
            .mcat-dialog__footer { flex-direction: column; align-items: stretch; }
            .mcat-dialog__nav { justify-content: space-between; }
            .mcat-dialog__nav .btn { flex: 1; justify-content: center; }
            .pcar__step-btn { grid-template-columns: 44px minmax(0, 1fr); }
            footer.closing .closing__cta .btn--xl { width: 100%; }
            footer.closing .footer__legal { flex-direction: column; align-items: flex-start; gap: var(--s-3); }
            main > :is(section, .section):not(.hero, .section--hero), footer.closing { min-height: 0; }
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
