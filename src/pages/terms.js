import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function TermsPage() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>Terms &amp; Conditions | ECOSAVE RECYCLERS</title>
        <meta name="description" content="Terms and Conditions for ECOSAVE RECYCLERS, Panoli GIDC, Ankleshwar, Gujarat." />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Terms & Conditions | ECOSAVE RECYCLERS" />
        <meta
          property="og:description"
          content="Terms governing e-waste collection, dismantling, refurbishment, and recycling under GPCB CCA AWH-106289."
        />
        <meta property="og:image" content="/images/plant-exterior.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <Header isSubpage />

      <main id="top">
        <section className="section" aria-labelledby="terms-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h1 id="terms-h">Terms for e-waste recycling services</h1>
                <p>
                  All e-waste collection, dismantling, refurbishment, and recycling services are governed by GPCB CCA
                  Order No. AWH-106289 and the E-Waste (Management) Rules, 2022.
                </p>
              </div>
              <div className="btn-row">
                <a className="btn btn--secondary" href="/">Back to home</a>
              </div>
            </div>
            <div className="span-6 start-7">
              <div className="measure stack-4">
                <p className="t-body">
                  Every material category is processed strictly in accordance with applicable statutory requirements,
                  Form-6 manifest verification, and calibrated digital weighment at our facility on Road No. 10, Panoli
                  GIDC, Ankleshwar, Gujarat.
                </p>
                <p className="t-body">
                  Final commercial valuations and Annual Maintenance Contracts (AMCs) are confirmed following physical
                  inspection and category-wise weight verification.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer isSubpage />
    </>
  );
}
