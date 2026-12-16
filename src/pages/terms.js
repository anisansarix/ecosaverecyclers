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
      </Head>

      <Header isSubpage />

      <main id="top">
        <section className="section" aria-labelledby="terms-h">
          <div className="wrap">
            <div className="section-head">
              <h1 id="terms-h">Terms &amp; Conditions</h1>
              <p>
                All e-waste collection, dismantling, refurbishment, and recycling services are governed by GPCB CCA
                Order No. AWH-106289 and the E-Waste (Management) Rules, 2022.
              </p>
            </div>
            <div className="measure stack-4">
              <p className="t-body">
                Every material category is processed strictly in accordance with applicable statutory requirements,
                Form-6 manifest verification, and calibrated digital weighment at our Panoli GIDC facility (Plot No.
                C1B-1020, Road No. 10, GIDC Panoli, Ankleshwar, Gujarat – 394115).
              </p>
              <p className="t-body">
                Final commercial valuations and Annual Maintenance Contracts (AMCs) are confirmed following physical
                inspection and category-wise weight verification.
              </p>
              <p><a className="link" href="/">Back to home</a></p>
            </div>
          </div>
        </section>
      </main>

      <Footer isSubpage />
    </>
  );
}
