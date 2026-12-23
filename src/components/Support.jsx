import Header from './Header';
import Footer from './Footer';

const SUPPORT_EMAIL = 'support@hmnaide.clinic';

// Support page for the HMN Aide iPhone app. Apple needs this link, with real contact details.
export default function Support() {
  return (
    <>
      <Header />
      <main className="contact-page">
        <div className="container">
          <h1 className="section-head">App support.</h1>
          <div className="rule-accent" />
          <p className="contact-intro" style={{ color: '#fff' }}>
            Need help with the HMN Aide app? Email{' '}
            <a className="contact-alt-link" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
          </p>
          <p className="contact-intro" style={{ color: '#fff' }}>
            Can&rsquo;t sign in? Tap &ldquo;Forgot password, or first time here&rdquo; on the sign-in screen. The app is only for
            people Chase coaches.
          </p>
          <p className="contact-intro" style={{ color: '#fff' }}>
            To delete your account, open Settings, then Personal details, then Delete account.
          </p>
          <p className="contact-intro" style={{ color: '#fff' }}>
            <a className="contact-alt-link" href="https://hmn-aide-app.vercel.app/privacy">Privacy policy</a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
