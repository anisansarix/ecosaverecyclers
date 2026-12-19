import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function PrivacyPage() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>Privacy Policy | ECOSAVE RECYCLERS</title>
        <meta name="description" content="Privacy Policy for ECOSAVE RECYCLERS, Panoli GIDC, Ankleshwar, Gujarat." />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Privacy Policy | ECOSAVE RECYCLERS" />
        <meta
          property="og:description"
          content="How ECOSAVE RECYCLERS handles pickup, valuation, and Form-6 compliance data at Panoli GIDC."
        />
        <meta property="og:image" content="/images/plant-exterior.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <Header isSubpage />

      <main id="top">
        <section className="section" aria-labelledby="privacy-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h1 id="privacy-h">Privacy policy for e-waste recycling</h1>
                <p>
                  ECOSAVE RECYCLERS (Panoli GIDC, Ankleshwar, Gujarat) collects contact and consignment details solely
                  to arrange e-waste pickup, valuation, HDD destruction, and Form-6 documentation.
                </p>
              </div>
              <div className="btn-row">
                <a className="btn btn--secondary" href="/">Back to home</a>
              </div>
            </div>
            <div className="span-6 start-7">
              <div className="measure stack-4">
                <p className="t-body">
                  Information submitted through our pickup or EPR inquiry forms—including your name, company name,
                  phone or WhatsApp number, official email, location, and scrap weight—is used exclusively by our
                  Panoli GIDC operations team to respond to your request.
                </p>
                <p className="t-body">
                  We do not sell, rent, or share client contact details or asset serial logs with third-party brokers.
                  For questions, write to{' '}
                  <a className="link" href="mailto:ecosaverecyclers@gmail.com">ecosaverecyclers@gmail.com</a> or call{' '}
                  <a className="link" href="tel:+919978688663">+91 99786 88663</a>.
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
