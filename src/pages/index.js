import { useState } from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ActionBar from '../components/ActionBar';

export default function HomePage() {
  const [preparedLinks, setPreparedLinks] = useState(null);

  function handlePickupSubmit(e) {
    const form = e.currentTarget;
    const fields = [...form.elements].filter(
      (el) => el.matches('input, select, textarea') && !/^(hidden|submit|button|reset|image)$/.test(el.type)
    );
    if (fields.some((el) => !el.checkValidity())) {
      setPreparedLinks(null);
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
        <meta property="og:type" content="website" />
        <meta property="og:title" content="ECOSAVE RECYCLERS | GPCB Authorized E-Waste & Cable Recycler in Gujarat" />
        <meta
          property="og:description"
          content="GPCB & CPCB authorized E-Waste Recycling & Resource Recovery plant (65 MT/Month) at Panoli GIDC, Ankleshwar, Gujarat."
        />
        <meta property="og:image" content="/images/plant-exterior.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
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
                <h1 id="hero-h">E-waste recycling for Gujarat industry</h1>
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
                  <a className="btn btn--secondary" href="#services">See our services</a>
                </div>
              </div>
              <div className="hero__media span-6 start-7">
                <img
                  src="/images/plant-exterior.jpg"
                  alt="ECOSAVE RECYCLERS plant exterior at Panoli GIDC with weighbridge, pickup trucks, and air pollution control towers"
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

        <section className="section ground-surface" id="services" aria-labelledby="services-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="services-h">
                  Recycling and recovery services. <span className="muted">Handled under one GPCB permit.</span>
                </h2>
              </div>
              <ul className="rows">
                <li>
                  <span className="rows__name">
                    E-waste collection and logistics
                    <small>Trained crew and safety-equipped vehicles for IT and plant scrap</small>
                  </span>
                  <span className="rows__value">24–48 hrs</span>
                </li>
                <li>
                  <span className="rows__name">
                    Physical HDD destruction
                    <small>In-house mechanical breaker with live witness or video proof</small>
                  </span>
                  <span className="rows__value">On-site / plant</span>
                </li>
                <li>
                  <span className="rows__name">
                    Sorting, dismantling, and shredding
                    <small>Suction-hood tables and 150 kg/hr conveyor-fed shredder</small>
                  </span>
                  <span className="rows__value">150 kg/hr</span>
                </li>
                <li>
                  <span className="rows__name">
                    Copper and aluminum cable recovery
                    <small>Wire stripping, granulation, magnetic, and eddy separation</small>
                  </span>
                  <span className="rows__value">120 kg/hr</span>
                </li>
                <li>
                  <span className="rows__name">
                    EPR, CFL, and IT refurbishment
                    <small>Schedule-I PIBO targets, mercury lamp unit, and asset recovery</small>
                  </span>
                  <span className="rows__value">780 MTPA</span>
                </li>
              </ul>
            </div>
            <div className="span-6 start-7">
              <div className="split-photo">
                <img
                  src="/images/dismantling-hoods.jpg"
                  alt="Manual dismantling tables fitted with overhead green suction hoods for dust and fume extraction"
                  loading="lazy"
                  data-source="client"
                  data-subject="Dismantling table with suction hoods"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="process" data-moment="photo-chapters" aria-labelledby="process-h">
          <div className="wrap mo-ph">
            <div className="mo-ph__head">
              <h2 id="process-h">Twelve steps from pickup to recovery</h2>
              <p>
                Every consignment is weighed, dismantled under suction hoods, separated by metal grade, and documented
                with Form-6 manifests.
              </p>
            </div>
            <ol className="mo-ph__list">
              <li className="mo-ph__ch">
                <figure className="mo-ph__pic">
                  <img
                    src="/images/indoor-process.jpg"
                    alt="Complete indoor e-waste recycling line at ECOSAVE RECYCLERS"
                    width="1344"
                    height="756"
                    data-source="client"
                    data-subject="Indoor recycling line"
                  />
                </figure>
                <h3>01–03 · Collection, weighment, and sorting</h3>
                <p>
                  Doorstep industrial pickup within 48 hours, verified on our 1–2 ton digital scale and weighbridge, then
                  sorted by scrap category.
                </p>
              </li>
              <li className="mo-ph__ch">
                <figure className="mo-ph__pic">
                  <img
                    src="/images/feeding-conveyor.jpg"
                    alt="Inclined orange feeding conveyor leading into the primary shredder"
                    width="1344"
                    height="756"
                    data-source="client"
                    data-subject="Feeding conveyor system"
                  />
                </figure>
                <h3>04–06 · Dismantling and shredding</h3>
                <p>
                  Controlled manual disassembly on suction-hood tables separates PCBs, cables, and HDDs before 150
                  kg/hr mechanical shredding.
                </p>
              </li>
              <li className="mo-ph__ch">
                <figure className="mo-ph__pic">
                  <img
                    src="/images/eddy-separator.jpg"
                    alt="Eddy current separator for non-ferrous copper and aluminum recovery"
                    width="1344"
                    height="756"
                    data-source="client"
                    data-subject="Eddy current separator"
                  />
                </figure>
                <h3>07–09 · Magnetic, density, and eddy separation</h3>
                <p>
                  Automated magnetic, specific-gravity, and eddy current separators extract ferrous and non-ferrous
                  metals at 120 kg/hr.
                </p>
              </li>
              <li className="mo-ph__ch">
                <figure className="mo-ph__pic">
                  <img
                    src="/images/plant-diagram.jpg"
                    alt="Isometric diagram of the seven zones inside ECOSAVE RECYCLERS Panoli GIDC plant"
                    width="1344"
                    height="756"
                    data-source="client"
                    data-subject="Plant process layout diagram"
                  />
                </figure>
                <h3>10–12 · Quality check, baling, and dispatch</h3>
                <p>
                  Recovered metals undergo purity inspection, hydraulic press compaction at 1–2 ton/day, and authorized
                  downstream dispatch.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="section ground-surface" id="data-security" aria-labelledby="security-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="security-h">
                  Physical hard drive destruction. <span className="muted">Zero-breach chain of custody.</span>
                </h2>
              </div>
              <ul className="rows">
                <li>
                  <span className="rows__name">
                    01 · Secure isolation at source
                    <small>HDDs and SSDs separated under supervisor oversight</small>
                  </span>
                  <span className="rows__value">On-site</span>
                </li>
                <li>
                  <span className="rows__name">
                    02 · Serial number logging
                    <small>Every storage drive recorded before transit</small>
                  </span>
                  <span className="rows__value">100% logged</span>
                </li>
                <li>
                  <span className="rows__name">
                    03 · Tamper-safe reverse logistics
                    <small>Locked, GPS-tracked transport to Panoli GIDC</small>
                  </span>
                  <span className="rows__value">Direct</span>
                </li>
                <li>
                  <span className="rows__name">
                    04 · Mechanical HDD crushing
                    <small>Drives punctured and shattered in our HDD Breaker</small>
                  </span>
                  <span className="rows__value">In-house</span>
                </li>
                <li>
                  <span className="rows__name">
                    05 · Witnessed video proof
                    <small>Live witnessing or time-stamped video audit records</small>
                  </span>
                  <span className="rows__value">Audit-ready</span>
                </li>
              </ul>
            </div>
            <div className="span-6 start-7">
              <div className="split-photo">
                <img
                  src="/images/hdd-breaker.jpg"
                  alt="Heavy-duty in-house mechanical Hard Disk Drive Breaker with safety enclosure"
                  loading="lazy"
                  data-source="client"
                  data-subject="Hard Disk Drive Breaker"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="machinery" aria-labelledby="machinery-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="machinery-h">
                Three processing systems at Panoli GIDC. <span className="muted">Engineered to CPCB guidelines.</span>
              </h2>
            </div>
            <div className="grid">
              <article className="card card--open span-4">
                <span className="step-num">01</span>
                <h3 className="t-card">E-waste shredder and separators</h3>
                <p className="t-body">
                  Conveyor-fed 150 kg/hr shredder paired with magnetic, density, and eddy current separators at 120
                  kg/hr.
                </p>
                <div className="panel panel--flush">
                  <img
                    src="/images/magnetic-separator.jpg"
                    alt="Automated magnetic separator for ferrous metal extraction"
                    loading="lazy"
                    data-source="client"
                    data-subject="Magnetic separator"
                  />
                </div>
              </article>
              <article className="card card--open span-4">
                <span className="step-num">02</span>
                <h3 className="t-card">Granulator, CRT, and CFL units</h3>
                <p className="t-body">
                  Cable granulator (50–100 kg/hr), CRT cutting unit (10–15 units/hr), compressor cutter, and CFL lamp
                  unit.
                </p>
                <div className="panel panel--flush">
                  <img
                    src="/images/density-separator.jpg"
                    alt="Density separator unit for specific-gravity material sorting"
                    loading="lazy"
                    data-source="client"
                    data-subject="Density separator"
                  />
                </div>
              </article>
              <article className="card card--open span-4">
                <span className="step-num">03</span>
                <h3 className="t-card">Cyclone and bag filter dust control</h3>
                <p className="t-body">
                  1200–2000 CFM dust collector, cyclone separator, and multi-bag filter operating with 0.00 KLD
                  wastewater.
                </p>
                <div className="panel panel--flush">
                  <img
                    src="/images/cyclone-apcd.jpg"
                    alt="Cyclone separator and multi-bag filter air pollution control system"
                    loading="lazy"
                    data-source="client"
                    data-subject="Cyclone and bag filter APCD"
                  />
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="compliance" aria-labelledby="compliance-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="compliance-h">
                  Statutory compliance and corporate AMCs. <span className="muted">11-register audit tracking.</span>
                </h2>
              </div>
              <ul className="rows">
                <li>
                  <span className="rows__name">
                    GPCB CCA Order No.
                    <small>Reception, dismantling, refurbishing, and recycling up to 20/10/2031</small>
                  </span>
                  <span className="rows__value">AWH-106289</span>
                </li>
                <li>
                  <span className="rows__name">
                    Form-6 Receiver Auth.
                    <small>Four-copy statutory movement manifests and 11-register plant logs</small>
                  </span>
                  <span className="rows__value">AWH-141565</span>
                </li>
                <li>
                  <span className="rows__name">
                    GSTIN &amp; Udyam MSME
                    <small>GSTIN 24CHDPA2618C3Z4 · UDYAM-GJ-22-0160368 for ERP/SAP onboarding</small>
                  </span>
                  <span className="rows__value">Registered</span>
                </li>
                <li>
                  <span className="rows__name">
                    Corporate Rate Contracts
                    <small>Customized 1, 3, and 5-year AMCs plus plant shutdown clearances</small>
                  </span>
                  <span className="rows__value">1–5 Years</span>
                </li>
              </ul>
            </div>
            <div className="span-6 start-7">
              <div className="split-photo">
                <img
                  src="/images/dust-collector.jpg"
                  alt="Industrial dust collector and blower assembly inside the Panoli GIDC facility"
                  loading="lazy"
                  data-source="client"
                  data-subject="Industrial dust collector"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="faq" aria-labelledby="faq-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="faq-h">Questions</h2>
                <p>Permits, compliance records, hard drive destruction, and pickup turnaround.</p>
              </div>
              <a className="link" href="#pickup">Request a pickup</a>
            </div>
            <div className="span-6 start-7">
              <dl className="faq">
                <div className="faq__item">
                  <dt><h3>GPCB and CPCB authorization</h3></dt>
                  <dd>
                    ECOSAVE RECYCLERS holds GPCB CCA Order No. AWH-106289 (valid to 20/10/2031) for 65 MT/month (780
                    MTPA) at Panoli GIDC, Ankleshwar.
                  </dd>
                </div>
                <div className="faq__item">
                  <dt><h3>Form-6 manifest and audit records</h3></dt>
                  <dd>
                    Every consignment includes a four-copy Form-6 E-Waste Manifest, calibrated digital weighment slips,
                    and inward logs for GPCB, CPCB, ISO 14001, and ESG audits.
                  </dd>
                </div>
                <div className="faq__item">
                  <dt><h3>Mechanical HDD breaker data safety</h3></dt>
                  <dd>
                    Data-bearing drives are isolated at pickup and physically crushed on-site or at our plant using our
                    HDD Breaker, with live witnessing or time-stamped video proof.
                  </dd>
                </div>
                <div className="faq__item">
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

        <section className="section ground-surface" id="pickup" aria-labelledby="pickup-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="pickup-h">E-waste pickup and valuation</h2>
                <p>
                  Panoli GIDC Unit I · <a className="link" href="tel:+919978688663">+91 99786 88663</a> ·{' '}
                  <a className="link" href="mailto:ecosaverecyclers@gmail.com">ecosaverecyclers@gmail.com</a>
                </p>
              </div>
              <div className="form-panel">
                <form
                  className="form"
                  action="mailto:ecosaverecyclers@gmail.com"
                  method="get"
                  data-endpoint=""
                  data-sent="Your pickup request is ready. Our team responds within 24 hours."
                  onSubmit={handlePickupSubmit}
                  noValidate
                >
                  <div className="field">
                    <label htmlFor="f-name">Full name and company</label>
                    <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                    <p className="field__error" id="f-name-err" hidden>Write your full name and company name.</p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-phone">Phone or WhatsApp number</label>
                    <input id="f-phone" name="phone" type="tel" autoComplete="tel" required aria-describedby="f-phone-err" />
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
                      required
                      aria-describedby="f-email-err"
                    />
                    <p className="field__error" id="f-email-err" hidden>
                      Write an email address with an @, like name@company.com.
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-category">E-waste category and inquiry type</label>
                    <select id="f-category" name="category" required aria-describedby="f-category-err">
                      <option value="IT & Office Electronics (One-Time Lot)">IT &amp; Office Electronics (One-Time Lot)</option>
                      <option value="Industrial Panels & Machinery">Industrial Panels &amp; Machinery</option>
                      <option value="Copper & Electrical Cables">Copper &amp; Electrical Cables</option>
                      <option value="Hard Drives / Data Destruction">Hard Drives / Data Destruction</option>
                      <option value="EPR Partnership (PIBOs)">EPR Partnership (PIBOs)</option>
                      <option value="Annual Rate Contract (AMC)">Annual Rate Contract (AMC)</option>
                    </select>
                    <p className="field__error" id="f-category-err" hidden>Select an e-waste category.</p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-details">City / GIDC location and approx. quantity (Kg / MT)</label>
                    <input id="f-details" name="details" type="text" autoComplete="off" required aria-describedby="f-details-err" />
                    <p className="field__error" id="f-details-err" hidden>
                      Write your location and approximate quantity in Kg or MT.
                    </p>
                  </div>
                  <div className="btn-row">
                    <button className="btn btn--primary" type="submit">Request a pickup</button>
                  </div>
                  <p className="form__status" role="status" data-form-status=""></p>
                  {preparedLinks && (
                    <div className="form__fallback">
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
            <div className="span-6 start-7">
              <div className="split-photo">
                <img
                  src="/images/shredder-unit.jpg"
                  alt="Industrial e-waste shredder with overhead green suction hood"
                  loading="lazy"
                  data-source="client"
                  data-subject="Industrial e-waste shredder"
                />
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
