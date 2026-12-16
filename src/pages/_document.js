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
          }
          .nav__logo { white-space: nowrap; }
          .nav__logo .brand-logo { height: 40px; width: auto; display: block; object-fit: contain; flex-shrink: 0; }
          .footer .nav__logo .brand-logo { height: 64px; width: auto; background: #ffffff; padding: 6px 12px; border-radius: var(--r-sm); }
          #faq { height: auto; min-height: 0; padding-bottom: var(--s-9); }
          main h3 { font-size: var(--t-card); line-height: 1.3; font-weight: 500; }
          dl.faq { margin: 0; }
          .rows .rows__name small { display: block; font-weight: 400; color: var(--muted); font-size: var(--t-small); }
          .split-photo { position: relative; overflow: hidden; border-radius: var(--r-lg); height: min(500px, var(--ly-fit)); background: var(--surface); }
          .split-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
          #machinery .panel { --p-h: 260px; }
          #machinery .panel img { width: 100%; height: 100%; object-fit: cover; display: block; }
          #pickup .form-panel { background: var(--surface); padding: var(--s-6); border-radius: var(--r-lg); margin-top: var(--s-5); }
          .form__fallback { margin-top: var(--s-4); padding-top: var(--s-4); border-top: 1px solid var(--line); display: flex; flex-wrap: wrap; gap: var(--s-3); align-items: center; }
          .form__fallback-note { width: 100%; font-size: var(--t-small); color: var(--muted); margin: 0; }
          @media (min-width: 1280px) {
            main > :is(section, .section):not(.hero, .section--hero, [data-moment]),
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
          @media (min-width: 640px) and (max-width: 1023px) {
            #services, #data-security, #machinery, #compliance, #faq, #pickup { --h: 2; }
            .split-photo { height: auto; aspect-ratio: 4 / 3; margin-top: var(--s-6); }
          }
          @media (max-width: 639px) {
            main > :is(section, .section):not(.hero, .section--hero),
            footer.closing {
              min-height: 0;
            }
            .nav:not(.is-open) .nav__actions { display: none; }
            .nav:not(.is-open) .nav__toggle { margin-left: auto; }
            .nav__logo { font-size: 15px; gap: 6px; }
            .nav__logo .brand-logo { height: 30px; }
            .hero__media { min-height: 200px; }
            .split-photo { height: auto; aspect-ratio: 16 / 10; margin-top: var(--s-5); }
            #machinery .panel { --p-h: 160px; }
            #pickup .form-panel { padding: var(--s-5); margin-top: var(--s-4); }
          }
        `}</style>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);`,
          }}
        />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/photo-chapters/moment.js" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
