
import './style.css';

const Terms = () => {
  const themeStyle = {
    '--accent': '#60a5fa',
    '--accent-dim': 'rgba(96,165,250,0.10)',
    '--glow': 'rgba(96,165,250,0.06)'
  };

  return (
    <div className="doc-page" style={themeStyle}>
      <header>
        <div className="header-inner">
          <a className="logo" href="https://sifatul.com/unbroken/terms">Unbroken</a>
          <span className="doc-label">Terms of Use</span>
        </div>
      </header>

      <main>
        <div className="hero">
          <h1>Terms <span>of Use</span></h1>
          <div className="meta">
            <span><strong>Effective Date:</strong> June 5, 2026</span>
            <span><strong>Last Updated:</strong> June 5, 2026</span>
            <span><strong>App:</strong> Unbroken — Habit & Streak Tracker</span>
          </div>
        </div>

        <div className="intro-box" style={{ color: '#bfdbfe' }}>
          Please read these Terms of Use carefully before downloading or using Unbroken. By accessing or using this application, you agree to be bound by these terms. If you do not agree, please do not use the app.
        </div>

        <section>
          <h2><span className="num">01</span> Acceptance of Terms</h2>
          <p>These Terms of Use ("Terms") constitute a legally binding agreement between you ("User") and the developer of Unbroken ("we," "us," or "our") regarding your use of the Unbroken mobile application ("App") available on the Apple App Store.</p>
          <p>By downloading, installing, or using the App, you confirm that you are at least 13 years of age and that you have read, understood, and agree to be bound by these Terms and our <a href="https://sifatul.com/unbroken/privacy">Privacy Policy</a>.</p>
        </section>

        <section>
          <h2><span className="num">02</span> Description of the App</h2>
          <p>Unbroken is a personal habit-breaking and streak-tracking application designed to help users quit bad habits. The App provides tools including:</p>
          <ul>
            <li>Live streak timer and milestone tracking</li>
            <li>Multiple habit management with progress visualization</li>
            <li>Money savings calculator with multi-currency support</li>
            <li>AI-powered habit coaching prompts</li>
            <li>Analytics, calendar view, and PDF behavioral reports</li>
            <li>Shareable streak cards and customizable themes</li>
          </ul>
        </section>

        <section>
          <h2><span className="num">03</span> License to Use</h2>
          <p>Subject to your compliance with these Terms, we grant you a limited, non-exclusive, non-transferable, revocable license to download and use the App on an Apple device that you own or control, solely for your personal, non-commercial purposes.</p>
          <p>You may not copy, modify, reverse engineer, decompile, or sublicense the App layout structure to any third party.</p>
        </section>

        <section>
          <h2><span className="num">04</span> Important Health & Medical Disclaimer</h2>
          <div className="warning-box">
            ⚠️ Unbroken is a personal tracking and motivational tool. It is <strong>not a medical device, clinical treatment, or licensed therapeutic service</strong> of any kind.
          </div>
          <p>The App does not provide medical advice, diagnosis, or treatment. Content within the App — including AI coaching responses — is intended solely for general informational and motivational purposes.</p>
        </section>

        <section>
          <h2><span className="num">05</span> AI Coaching Feature</h2>
          <p>The AI Habit Coaching feature generates responses using an artificial intelligence model. These responses are automatically assembled from your locally stored habit data and are provided for motivational purposes only.</p>
          <ul>
            <li>AI responses do not constitute professional medical advice or verified clinician tracking rules.</li>
            <li>Free users receive access to 10 localized AI configurations; Premium users unlock complete unlimited usage paths.</li>
          </ul>
        </section>

        <section>
          <h2><span className="num">06</span> In-App Purchases & Subscriptions</h2>
          <p>Unbroken offers premium transactional packages processed securely via StoreKit and the Apple App Store environment. Available service tiers consist of:</p>
          <ul>
            <li><strong>Premium Monthly:</strong> Billed at $3.99/month, matching a 3-day free evaluation window.</li>
            <li><strong>Premium Annual:</strong> Billed at $24.99/year, matching a 1-week free evaluation window.</li>
            <li><strong>Lifetime Tier:</strong> Single fixed charge structure at $44.99 with no renewal lifecycle additions.</li>
            <li>Recurring configurations auto-renew unless cancelled inside your local App Store settings framework at least 24 hours prior to active term execution.</li>
          </ul>
          <p>Please refer to our dedicated <a href="https://sifatul.com/unbroken/subscription">Subscription Information page</a> for structural billing particulars.</p>
        </section>

        <section>
          <h2><span className="num">07</span> Disclaimer of Warranties & Liabilities</h2>
          <p>The application assets run purely on an "as is" layout standard without programmatic coverage guarantees. We hold no liability over performance drop conditions or tracking errors caused by downstream system components.</p>
        </section>

        <section>
          <h2><span className="num">08</span> Contact Us</h2>
          <p>For structural questions regarding these legal terms, feel free to notify support at our verified channel:</p>
          <div className="highlight-box">
            <strong>Unbroken App Support</strong><br />
            Email: <a href="mailto:sifat.streaky@gmail.com">sifat.streaky@gmail.com</a><br />
            We aim to address administrative issues inside 2–3 business days.
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Unbroken. All rights reserved.</p>
        <p style={{ marginTop: '8px' }}>
          <a href="https://sifatul.com/unbroken/privacy">Privacy Policy</a>{" · "}
          <a href="https://sifatul.com/unbroken/terms">Terms of Use</a>{" · "}
          <a href="https://sifatul.com/unbroken/subscription">Subscription Info</a>
        </p>
      </footer>
    </div>
  );
};

export default Terms;