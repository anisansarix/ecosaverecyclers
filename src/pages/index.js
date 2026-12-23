import { useState } from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ActionBar from '../components/ActionBar';
import ProcessCarousel from '../components/ProcessCarousel';
import MachineryCatalogue from '../components/MachineryCatalogue';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://ecosaverecyclers.com';
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Plot+No.+C1B-1020,+Road+No-10,+GIDC+Panoli,+Panoli,+Ankleshwar,+Bharuch,+Gujarat+394115';

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'RecyclingCenter',
      '@id': `${SITE_URL}/#organization`,
      name: 'ECOSAVE RECYCLERS',
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      image: [
        `${SITE_URL}/images/plant-exterior.jpg`,
        `${SITE_URL}/images/plant-line.jpg`,
        `${SITE_URL}/images/machinery-v2/01-doorstep-collection-weighment.jpg`,
        `${SITE_URL}/images/machinery-v2/02-dismantling-tables-suction-hoods.jpg`,
        `${SITE_URL}/images/machinery-v2/03-industrial-ewaste-shredder.jpg`,
        `${SITE_URL}/images/founder.jpg`,
      ],
      description:
        'GPCB & CPCB authorized E-Waste Recycling & Resource Recovery plant (65 MT/Month, CCA Order No. AWH-106289) in Panoli GIDC, Ankleshwar, Gujarat, serving Indian industry with doorstep pickup, calibrated digital weighment, HDD destruction, and four-copy Form-6 manifests.',
      telephone: '+91-99786-88663',
      email: 'ecosaverecyclers@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plot No. C1B-1020, Road No-10, GIDC Panoli, Village: Panoli',
        addressLocality: 'Ankleshwar',
        addressRegion: 'Gujarat',
        postalCode: '394115',
        addressCountry: 'IN',
      },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
      hasMap: MAPS_URL,
      founder: [
        { '@type': 'Person', name: 'Mr. Sanowar Husain' },
        { '@type': 'Person', name: 'Sama Ansari' },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'ECOSAVE RECYCLERS',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
  ],
};

export default function HomePage() {
  const [preparedLinks, setPreparedLinks] = useState(null);

  function syncFieldValidity(el) {
    const errId = el.getAttribute('aria-describedby');
    const errEl = errId ? document.getElementById(errId) : null;
    const valid = el.checkValidity();
    el.setAttribute('aria-invalid', valid ? 'false' : 'true');
    if (errEl) errEl.hidden = valid;
    return valid;
  }

  function handleFieldBlur(e) {
    const el = e.currentTarget;
    if (el.value.trim().length > 0 || el.dataset.touched === '1') {
      el.dataset.touched = '1';
      syncFieldValidity(el);
    }
  }

  function handleFieldInput(e) {
    const el = e.currentTarget;
    if (el.getAttribute('aria-invalid') === 'true' && el.checkValidity()) {
      el.setAttribute('aria-invalid', 'false');
      const errId = el.getAttribute('aria-describedby');
      const errEl = errId ? document.getElementById(errId) : null;
      if (errEl) errEl.hidden = true;
    }
  }

  function handlePickupSubmit(e) {
    const form = e.currentTarget;
    const fields = [...form.elements].filter(
      (el) => el.matches('input, select, textarea') && !/^(hidden|submit|button|reset|image)$/.test(el.type)
    );
    let firstInvalid = null;
    for (const el of fields) {
      el.dataset.touched = '1';
      const ok = syncFieldValidity(el);
      if (!ok && !firstInvalid) firstInvalid = el;
    }
    if (firstInvalid) {
      e.preventDefault();
      setPreparedLinks(null);
      firstInvalid.focus();
      return;
    }

    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const email = String(data.get('email') || '').trim();
    const category = String(data.get('category') || '').trim();
    const details = String(data.get('details') || '').trim();

    const summary = [
      'E-Waste Pickup & Valuation Request',
      `Name & Company: ${name}`,
      `Phone / WhatsApp: ${phone}`,
      `Official Email: ${email}`,
      `Category: ${category}`,
      `Location & Approx. Qty: ${details}`,
    ].join('\n');

    const mailtoUrl = `mailto:ecosaverecyclers@gmail.com?subject=${encodeURIComponent(
      `Pickup Request: ${category} - ${name}`
    )}&body=${encodeURIComponent(summary)}`;
    const whatsappUrl = `https://wa.me/919978688663?text=${encodeURIComponent(summary)}`;

    setPreparedLinks({ mailtoUrl, whatsappUrl });

    const status = form.querySelector('[data-form-status]');
    if (status) {
      status.textContent = 'Pickup details ready. Send via WhatsApp or your email app below.';
    }
  }
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>ECOSAVE RECYCLERS | GPCB Authorized E-Waste &amp; Cable Recycler in Gujarat</title>
        <meta
          name="description"
          content="ECOSAVE RECYCLERS is a GPCB & CPCB authorized E-Waste Recycling & Resource Recovery plant (65 MT/Month) in Panoli GIDC, Ankleshwar, Gujarat. Certified HDD data destruction, EPR compliance, Form-6 manifest & 24–48 hr industrial pickup."
        />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta property="og:title" content="ECOSAVE RECYCLERS | GPCB Authorized E-Waste & Cable Recycler in Gujarat" />
        <meta
          property="og:description"
          content="GPCB & CPCB authorized E-Waste Recycling & Resource Recovery plant (65 MT/Month) at Panoli GIDC, Ankleshwar, Gujarat."
        />
        <meta property="og:image" content={`${SITE_URL}/images/plant-exterior.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </Head>

      <Header />

      <main id="top">
        <section className="hero hero--split" data-enter="" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <p className="hero__kicker">
                  <span className="dot" aria-hidden="true"></span>
                  GPCB CCA AWH-106289 · 65 MT/month capacity
                </p>
                <h1 id="hero-h">E-waste recycling for Indian industry</h1>
                <p className="hero__lead">
                  Doorstep collection in 24 to 48 hours from Panoli GIDC. Calibrated digital weighment, physical hard
                  drive crushing, and four-copy Form-6 manifests.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#pickup">
                    Request a pickup
                    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                      <path className="m-arrow__stem" d="M1 6h8" />
                      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                    </svg>
                  </a>
                  <a className="btn btn--link" href="#services">See our services</a>
                </div>
                <dl className="hero__stats">
                  <div>
                    <dt>Authorized capacity</dt>
                    <dd>780 <span>MTPA</span></dd>
                  </div>
                  <div>
                    <dt>Pickup turnaround</dt>
                    <dd>24–48 <span>hr</span></dd>
                  </div>
                  <div>
                    <dt>Process wastewater</dt>
                    <dd>100% <span>ZLD</span></dd>
                  </div>
                </dl>
              </div>
              <div className="hero__media span-6 start-7">
                <img
                  src="/images/plant-exterior.jpg"
                  alt="ECOSAVE RECYCLERS plant exterior at Panoli GIDC with weighbridge, pickup trucks, and air pollution control towers"
                  width="1275"
                  height="956"
                  style={{ '--ly-pos': '50% 50%' }}
                  fetchPriority="high"
                  data-source="client"
                  data-subject="Panoli GIDC plant exterior"
                />
                <div className="ly-float">
                  <div className="ly-float__row">
                    <span className="ly-live">Unit I · Panoli GIDC</span>
                    <span>100% ZLD</span>
                  </div>
                  <div className="ly-float__title">780 MTPA capacity · 24–48 hr pickup</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section ground-base" id="services" aria-labelledby="services-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="services-h">
                Recycling and recovery services. <span className="muted">Handled under one GPCB permit.</span>
              </h2>
            </div>
            <div className="grid grid--top services-grid">
              <div className="span-6">
                <ul className="rows rows--pills">
                  <li>
                    <span className="rows__name">
                      E-waste collection and logistics
                      <small>Trained crew and safety-equipped vehicles for IT and plant scrap</small>
                    </span>
                    <span className="rows__pill">24–48 hrs</span>
                  </li>
                  <li>
                    <span className="rows__name">
                      Physical HDD destruction
                      <small>In-house mechanical breaker with live witness or video proof</small>
                    </span>
                    <span className="rows__pill">On-site / plant</span>
                  </li>
                  <li>
                    <span className="rows__name">
                      Sorting, dismantling, and shredding
                      <small>Suction-hood tables and 150 kg/hr conveyor-fed shredder</small>
                    </span>
                    <span className="rows__pill">150 kg/hr</span>
                  </li>
                  <li>
                    <span className="rows__name">
                      Copper and aluminum cable recovery
                      <small>Wire stripping, granulation, magnetic, and eddy separation</small>
                    </span>
                    <span className="rows__pill">120 kg/hr</span>
                  </li>
                  <li>
                    <span className="rows__name">
                      EPR &amp; IT refurbishment
                      <small>Schedule-I PIBO targets, electrical e-waste, and asset recovery</small>
                    </span>
                    <span className="rows__pill">780 MTPA</span>
                  </li>
                </ul>
              </div>
              <div className="span-5 start-8">
                <div className="split-photo split-photo--compact">
                  <img
                    src="/images/dismantling-hoods.jpg"
                    alt="Manual dismantling tables fitted with overhead green suction hoods for dust and fume extraction"
                    width="1200"
                    height="900"
                    loading="lazy"
                    data-source="client"
                    data-subject="Dismantling table with suction hoods"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <ProcessCarousel />

        <MachineryCatalogue />

        <section className="section ground-base" id="machinery" aria-labelledby="machinery-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="machinery-h">
                Three processing systems. <span className="muted">Engineered to CPCB guidelines.</span>
              </h2>
            </div>
            <div className="grid systems-grid">
              <article className="card card--open span-4">
                <div className="panel panel--flush panel--top">
                  <img
                    src="/images/magnetic-separator.jpg"
                    alt="Automated magnetic separator for ferrous metal extraction"
                    width="1200"
                    height="675"
                    loading="lazy"
                    data-source="client"
                    data-subject="Magnetic separator"
                  />
                </div>
                <span className="step-num">01</span>
                <h3 className="t-card">E-waste shredder and separators</h3>
                <p className="t-body">
                  Conveyor-fed 150 kg/hr shredder paired with magnetic, density, and eddy current separators at 120
                  kg/hr.
                </p>
              </article>
              <article className="card card--open span-4">
                <div className="panel panel--flush panel--top">
                  <img
                    src="/images/density-separator.jpg"
                    alt="Complete indoor processing line showing shredder, separators, wire stripper, HDD breaker, and CFL recycling station"
                    width="1200"
                    height="600"
                    loading="lazy"
                    data-source="client"
                    data-subject="Integrated recycling line"
                  />
                </div>
                <span className="step-num">02</span>
                <h3 className="t-card">Granulator, CRT, and Dismantling units</h3>
                <p className="t-body">
                  Cable granulator (50–100 kg/hr), CRT cutting unit (10–15 units/hr), and compressor cutter.
                </p>
              </article>
              <article className="card card--open span-4">
                <div className="panel panel--flush panel--top">
                  <img
                    src="/images/cyclone-apcd.jpg"
                    alt="Cyclone separator and multi-bag filter air pollution control system"
                    width="1200"
                    height="675"
                    loading="lazy"
                    data-source="client"
                    data-subject="Cyclone and bag filter APCD"
                  />
                </div>
                <span className="step-num">03</span>
                <h3 className="t-card">Cyclone dust collector (1200–2000 CFM)</h3>
                <p className="t-body">
                  1200–2000 CFM dust collector, cyclone separator, and multi-bag filter operating with 0.00 KLD
                  wastewater.
                </p>
              </article>
            </div>
            <div className="btn-row section-actions">
              <a className="btn btn--secondary" href="#machinery-catalogue">
                Browse all 18 machinery units
                <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path className="m-arrow__stem" d="M1 6h8" />
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="compliance" aria-labelledby="compliance-h">
          <div className="wrap grid grid--top compliance-grid">
            <div className="span-6 compliance-copy">
              <div className="section-head">
                <h2 id="compliance-h">
                  Compliance and AMCs. <span className="muted">11-register audit logs.</span>
                </h2>
              </div>
              <ul className="rows rows--pills">
                <li>
                  <span className="rows__name">
                    GPCB CCA Order No.
                    <small>Reception, dismantling, refurbishing, and recycling up to 20/10/2031</small>
                  </span>
                  <span className="rows__pill">AWH-106289</span>
                </li>
                <li>
                  <span className="rows__name">
                    Form-6 Receiver Auth.
                    <small>Four-copy statutory movement manifests and 11-register plant logs</small>
                  </span>
                  <span className="rows__pill">AWH-106289</span>
                </li>
                <li>
                  <span className="rows__name">
                    GSTIN &amp; Udyam MSME
                    <small>GSTIN 24CHDPA2618C3Z4 · UDYAM-GJ-22-0160368 for ERP/SAP onboarding</small>
                  </span>
                  <span className="rows__pill">Registered</span>
                </li>
                <li>
                  <span className="rows__name">
                    Corporate Rate Contracts
                    <small>Customized 1, 3, and 5-year AMCs plus plant shutdown clearances</small>
                  </span>
                  <span className="rows__pill">1–5 Years</span>
                </li>
              </ul>
            </div>
            <div className="span-5 compliance-media">
              <div className="split-photo split-photo--tall">
                <img
                  src="/images/dust-collector.jpg"
                  alt="Industrial dust collector and blower assembly inside the Panoli GIDC facility"
                  width="900"
                  height="1200"
                  loading="lazy"
                  data-source="client"
                  data-subject="Industrial dust collector"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section ground-base about-section" id="about" aria-labelledby="about-h">
          <img
            className="about-watermark"
            src="/assets/logo-mark.png"
            alt=""
            aria-hidden="true"
            width="738"
            height="606"
            loading="lazy"
          />
          <div className="wrap">
            <div className="grid grid--top about-top">
              <div className="span-6">
                <div className="section-head">
                  <p className="mcat__kicker">About Us · Panoli GIDC, Ankleshwar</p>
                  <h2 id="about-h">
                    About us. <span className="muted">Panoli GIDC plant.</span>
                  </h2>
                </div>
                <div className="about-copy">
                  <p className="t-body">
                    ECOSAVE RECYCLERS is a GPCB and CPCB authorized e-waste and cable recycling plant on
                    Road No. 10, Panoli GIDC, Ankleshwar, Gujarat. We collect, weigh, dismantle, and
                    recover electronic waste for factories, IT offices, and PIBOs across Gujarat under
                    one statutory permit.
                  </p>
                  <p className="t-body">
                    Every consignment follows documented chain-of-custody handling—calibrated digital
                    weighment, suction-hood manual dismantling, mechanical shredding and separation, air
                    pollution control, and four-copy Form-6 manifests ready for regulatory and ESG
                    audits.
                  </p>
                </div>
                <div className="btn-row section-actions">
                  <a className="btn btn--primary" href="#pickup">
                    Request a pickup
                    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                      <path className="m-arrow__stem" d="M1 6h8" />
                      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                    </svg>
                  </a>
                </div>
              </div>
              <div className="span-5 start-8">
                <dl className="about-facts-grid">
                  <div>
                    <dt>Authorized capacity</dt>
                    <dd>65 MT/month (780 MTPA)</dd>
                  </div>
                  <div>
                    <dt>GPCB CCA (to 20/10/2031)</dt>
                    <dd>AWH-106289</dd>
                  </div>
                  <div>
                    <dt>Form-6 receiver auth.</dt>
                    <dd>AWH-106289</dd>
                  </div>
                  <div>
                    <dt>Process wastewater</dt>
                    <dd>0.00 KLD (100% ZLD)</dd>
                  </div>
                </dl>
              </div>
            </div>
            <div className="about-panorama">
              <img
                src="/images/plant-line.jpg"
                alt="Full indoor e-waste recycling line at ECOSAVE RECYCLERS in Panoli GIDC showing shredding, separation, dust collection, and baling"
                width="1400"
                height="700"
                loading="lazy"
                data-source="client"
                data-subject="Panoli GIDC complete recycling line"
              />
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="faq" aria-labelledby="faq-h">
          <div className="wrap grid grid--top faq-grid">
            <div className="span-4">
              <div className="section-head">
                <h2 id="faq-h">Questions</h2>
                <p>Permits, compliance records, hard drive destruction, and pickup turnaround.</p>
              </div>
              <a className="link link--accent" href="#compliance">See compliance records</a>
            </div>
            <div className="span-8 start-5">
              <dl className="faq-cards">
                <div className="faq-card">
                  <dt><h3>GPCB and CPCB authorization</h3></dt>
                  <dd>
                    ECOSAVE RECYCLERS holds GPCB CCA Order No. AWH-106289 (valid to 20/10/2031) for 65 MT/month (780
                    MTPA) at Panoli GIDC, Ankleshwar.
                  </dd>
                </div>
                <div className="faq-card">
                  <dt><h3>Form-6 manifest and audit records</h3></dt>
                  <dd>
                    Every consignment includes a four-copy Form-6 E-Waste Manifest, calibrated digital weighment slips,
                    and inward logs for GPCB, CPCB, ISO 14001, and ESG audits.
                  </dd>
                </div>
                <div className="faq-card">
                  <dt><h3>Mechanical HDD breaker e-waste data safety</h3></dt>
                  <dd>
                    Data-bearing drives are isolated at pickup and physically crushed on-site or at our plant using our
                    HDD Breaker, with live witnessing or time-stamped video proof.
                  </dd>
                </div>
                <div className="faq-card">
                  <dt><h3>EPR targets and e-waste pickup</h3></dt>
                  <dd>
                    We fulfill Schedule-I EPR targets for PIBOs, handle small IT clearances to multi-tonne plant
                    shutdowns, pick up within 24–48 hours, and settle promptly on weighment.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="section ground-base founder-section" id="founder" aria-labelledby="founder-h">
          <div className="wrap grid grid--top founder-grid">
            <div className="span-5 founder-media">
              <div className="founder-portrait">
                <img
                  src="/images/founder.jpg"
                  alt="Mr. Sanowar Husain, Founder of ECOSAVE RECYCLERS, seated in the Panoli GIDC office in front of the company wall emblem"
                  width="1200"
                  height="1000"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="span-6 start-7 founder-copy">
              <div className="section-head">
                <p className="mcat__kicker">Founder&rsquo;s Message</p>
                <h2 id="founder-h">
                  Responsible recycling. <span className="muted">Built on accountability.</span>
                </h2>
              </div>
              <blockquote className="founder-quote">
                <p>
                  When we set up ECOSAVE RECYCLERS in Panoli GIDC, our goal was straightforward: give Gujarat&rsquo;s
                  industries, IT teams, and manufacturers a recycling partner where compliance, safety, and transparent
                  weighment are part of every single pickup.
                </p>
                <p>
                  Electronic waste contains recoverable metals alongside materials that demand careful handling. From
                  calibrated doorstep collection and physical hard drive destruction to dust extraction, emission
                  monitoring, and four-copy Form-6 documentation, our plant is built so every consignment is handled
                  the right way—turning today&rsquo;s waste into tomorrow&rsquo;s resource.
                </p>
              </blockquote>
              <div className="founder-signoff">
                <div className="founder-signoff__person">
                  <p className="founder-signoff__role">Mr. Sanowar Husain</p>
                  <p className="founder-signoff__org">Founder, ECOSAVE RECYCLERS</p>
                </div>
                <div className="founder-signoff__person">
                  <p className="founder-signoff__role">Sama Ansari</p>
                  <p className="founder-signoff__org">Co-Founder, ECOSAVE RECYCLERS</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="pickup" aria-labelledby="pickup-h">
          <div className="wrap grid grid--top pickup-grid">
            <div className="span-5">
              <div className="section-head">
                <h2 id="pickup-h">E-waste pickup and valuation</h2>
                <p className="muted">Panoli GIDC Unit I</p>
              </div>
              <ul className="contact-list">
                <li>
                  <svg className="contact-list__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path
                      d="M4.2 3.5h2.6l1.3 3.4-1.7 1.3a11.5 11.5 0 0 0 5.4 5.4l1.3-1.7 3.4 1.3v2.6a1.5 1.5 0 0 1-1.6 1.5C8.1 17 3 11.9 2.7 5.1A1.5 1.5 0 0 1 4.2 3.5Z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <a className="contact-list__link" href="tel:+919978688663">+91 99786 88663</a>
                </li>
                <li>
                  <svg className="contact-list__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <rect x="2.5" y="4.5" width="15" height="11" rx="1.8" />
                    <path d="M3 5.5l7 5.2 7-5.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <a className="contact-list__link" href="mailto:ecosaverecyclers@gmail.com">ecosaverecyclers@gmail.com</a>
                </li>
                <li className="contact-list__address-item">
                  <svg className="contact-list__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M10 17.2s5.8-4.7 5.8-9.2a5.8 5.8 0 1 0-11.6 0c0 4.5 5.8 9.2 5.8 9.2Z" />
                    <circle cx="10" cy="8" r="2.1" />
                  </svg>
                  <div>
                    <p className="contact-list__label">Plant location</p>
                    <address className="contact-list__address">
                      Plot No. C1B-1020, Road No-10, GIDC Panoli, Village: Panoli, Tal: Ankleshvar,
                      District- Bharuch, Gujarat - 394115
                    </address>
                  </div>
                </li>
              </ul>
              <div className="contact-map">
                <iframe
                  src="https://maps.google.com/maps?q=Plot+No.+C1B-1020,+Road+No-10,+GIDC+Panoli,+Panoli,+Ankleshwar,+Bharuch,+Gujarat+394115&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  title="Google Map showing ECOSAVE RECYCLERS at Plot No. C1B-1020, Road No-10, GIDC Panoli, Bharuch, Gujarat 394115"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
            <div className="span-6 start-7">
              <div className="form-panel">
                <form
                  className="form pickup-form"
                  action="mailto:ecosaverecyclers@gmail.com"
                  method="get"
                  aria-labelledby="pickup-h"
                  data-endpoint=""
                  data-sent="Your pickup request is ready. Our team responds within 24 hours."
                  onSubmit={handlePickupSubmit}
                  noValidate
                >
                  <div className="field field--full">
                    <label htmlFor="f-name">Full name and company</label>
                    <input
                      id="f-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      aria-describedby="f-name-err"
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                    />
                    <p className="field__error" id="f-name-err" hidden>Write your full name and company name.</p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-phone">Phone or WhatsApp number</label>
                    <input
                      id="f-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      aria-describedby="f-phone-err"
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                    />
                    <p className="field__error" id="f-phone-err" hidden>Write a phone or WhatsApp number we can reach.</p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-email">Official email</label>
                    <input
                      id="f-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      required
                      aria-describedby="f-email-err"
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                    />
                    <p className="field__error" id="f-email-err" hidden>
                      Write an email address with an @, like name@company.com.
                    </p>
                  </div>
                  <div className="field field--full">
                    <label htmlFor="f-category">E-waste category and inquiry type</label>
                    <select
                      id="f-category"
                      name="category"
                      defaultValue=""
                      required
                      aria-describedby="f-category-err"
                      onBlur={handleFieldBlur}
                      onChange={handleFieldInput}
                    >
                      <option value="" disabled>Choose a category</option>
                      <option value="IT & Office Electronics (One-Time Lot)">IT &amp; Office Electronics (One-Time Lot)</option>
                      <option value="Industrial Panels & Machinery">Industrial Panels &amp; Machinery</option>
                      <option value="Copper & Electrical Cables">Copper &amp; Electrical Cables</option>
                      <option value="Hard Drives / Data Destruction">Hard Drives / Data Destruction</option>
                      <option value="EPR Partnership (PIBOs)">EPR Partnership (PIBOs)</option>
                      <option value="Annual Rate Contract (AMC)">Annual Rate Contract (AMC)</option>
                    </select>
                    <p className="field__error" id="f-category-err" hidden>Select an e-waste category.</p>
                  </div>
                  <div className="field field--full">
                    <label htmlFor="f-details">City, GIDC estate, and material notes</label>
                    <textarea
                      id="f-details"
                      name="details"
                      rows={4}
                      autoComplete="off"
                      required
                      aria-describedby="f-details-err"
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                    />
                    <p className="field__error" id="f-details-err" hidden>
                      Write your location and approximate weight in Kg or MT.
                    </p>
                  </div>
                  <div className="btn-row field--full">
                    <button className="btn btn--primary" type="submit">Send pickup request</button>
                  </div>
                  <p className="form__hint field--full">
                    Prepares your WhatsApp or email request for our Panoli GIDC desk.
                  </p>
                  <p className="form__status field--full" role="status" data-form-status=""></p>
                  {preparedLinks && (
                    <div className="form__fallback field--full">
                      <p className="form__fallback-note">Choose how to send your request to our Panoli GIDC desk:</p>
                      <a
                        className="btn btn--primary"
                        href={preparedLinks.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Send via WhatsApp
                      </a>
                      <a className="btn btn--secondary" href={preparedLinks.mailtoUrl}>
                        Open Email App
                      </a>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <ActionBar />
    </>
  );
}
