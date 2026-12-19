export default function Footer({ isSubpage = false }) {
  const prefix = isSubpage ? '/' : '';

  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Book a 24–48 hour industrial pickup</h2>
            <p>Direct-plant valuation, calibrated digital weighment, and four-copy Form-6 documentation.</p>
          </div>
          <a className="btn btn--primary btn--xl" href={`${prefix}#pickup`}>
            Request a pickup
            <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
              <path className="m-arrow__stem" d="M1 6h8" />
              <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
            </svg>
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo footer__brand" href={isSubpage ? '/' : '#top'}>
                <span className="footer__mark" aria-hidden="true">
                  <img src="/assets/logo-mark.png" alt="" width="32" height="26" />
                </span>
                <span className="footer__wordmark">ECOSAVE RECYCLERS</span>
              </a>
              <p className="footer__lede">
                Waste Today. Resource Tomorrow. GPCB &amp; CPCB authorized e-waste and cable recycling plant at Panoli GIDC.
              </p>
            </div>
            <div className="span-2 footer__col">
              <h3>Services</h3>
              <ul>
                <li><a href={`${prefix}#services`}>E-waste pickup</a></li>
                <li><a href={`${prefix}#machinery-catalogue`}>Machinery guide</a></li>
                <li><a href={`${prefix}#compliance`}>EPR compliance</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Facility</h3>
              <ul>
                <li><a href={`${prefix}#about`}>About us</a></li>
                <li><a href={`${prefix}#process`}>12-step process</a></li>
                <li><a href={`${prefix}#machinery`}>Plant machinery</a></li>
                <li><a href={`${prefix}#compliance`}>11-register system</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Credentials</h3>
              <ul>
                <li>CCA: AWH-106289</li>
                <li>Form-6: AWH-141565</li>
                <li>Udyam: GJ-22-0160368</li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Contact</h3>
              <ul>
                <li><a href="tel:+919978688663">+91 99786 88663</a></li>
                <li><a href="mailto:ecosaverecyclers@gmail.com">Email plant</a></li>
                <li><a href={`${prefix}#pickup`}>Pickup form</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 ECOSAVE RECYCLERS. All Rights Reserved.</span>
            <div className="footer__legal-links">
              <a href="/privacy/">Privacy</a>
              <a href="/terms/">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
