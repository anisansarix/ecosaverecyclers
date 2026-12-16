export default function Header({ isSubpage = false }) {
  const prefix = isSubpage ? '/' : '';

  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href={isSubpage ? '/' : '#top'}>
          <img className="brand-logo" src="/assets/logo-mark.png" alt="" width="44" height="40" />
          ECOSAVE RECYCLERS
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href={`${prefix}#services`}>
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
                    <a href="#services">E-waste pickup<span>24 to 48 hour doorstep fleet</span></a>
                    <a href="#services">Metal and cable recovery<span>Copper, aluminum, and ferrous</span></a>
                    <a href="#services">Lamp and IT refurbishment<span>Mercury-safe CFL and hardware</span></a>
                  </div>
                  <div className="menu-col span-3">
                    <p className="t-label">Security and EPR</p>
                    <a href="#data-security">HDD destruction<span>Mechanical breaker with proof</span></a>
                    <a href="#compliance">EPR for PIBOs<span>CPCB portal target fulfillment</span></a>
                    <a href="#compliance">Corporate AMC<span>1, 3, and 5-year rate contracts</span></a>
                  </div>
                  <a className="menu-card span-3 start-10" href="#machinery">
                    <div className="panel">
                      <img
                        className="frame__img"
                        src="/images/plant-line.jpg"
                        alt="Indoor mechanical e-waste shredding and air pollution control line"
                      />
                    </div>
                    <span className="t-card">Panoli GIDC Plant</span>
                    <span className="t-small muted">65 MT/month GPCB authorized line</span>
                  </a>
                </div>
              </div>
            )}
          </div>
          <div className="nav__item"><a className="nav__link" href={`${prefix}#process`}>Process</a></div>
          <div className="nav__item"><a className="nav__link" href={`${prefix}#machinery`}>Machinery</a></div>
          <div className="nav__item"><a className="nav__link" href={`${prefix}#compliance`}>Compliance</a></div>
          <div className="nav__item"><a className="nav__link" href={`${prefix}#faq`}>Questions</a></div>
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
