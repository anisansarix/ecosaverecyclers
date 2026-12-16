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
      </Head>

      <Header isSubpage />

      <main id="top">
        <section className="section" aria-labelledby="privacy-h">
          <div className="wrap">
            <div className="section-head">
              <h1 id="privacy-h">Privacy Policy</h1>
              <p>
                ECOSAVE RECYCLERS collects contact and consignment details solely to arrange e-waste pickup,
                valuation, physical HDD destruction, and statutory Form-6 compliance documentation.
              </p>
            </div>
            <div className="measure stack-4">
              <p className="t-body">
                Information submitted through our pickup or EPR inquiry forms—including your name, company name, phone
                or WhatsApp number, official email, location, and estimated e-waste quantity—is used exclusively by our
                Panoli GIDC operations team to respond to your request.
              </p>
              <p className="t-body">
                We do not sell, rent, or share client contact details or asset serial logs with third-party brokers. For
                questions, contact us at{' '}
                <a className="link" href="mailto:ecosaverecyclers@gmail.com">ecosaverecyclers@gmail.com</a> or{' '}
                <a className="link" href="tel:+919978688663">+91 99786 88663</a>.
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
