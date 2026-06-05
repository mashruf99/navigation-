
import './style.css';

const Privacy = () => {
  const themeStyle = {
    '--accent': '#4ade80',
    '--accent-dim': 'rgba(74,222,128,0.12)',
    '--glow': 'rgba(74,222,128,0.07)'
  };

  return (
    <div className="doc-page" style={{ ...themeStyle, border: 'none'}}>
      <header>
        <div className="header-inner">
          <a className="logo" href="https://sifatul.com/unbroken/privacy">Unbroken</a>
          <span className="doc-label">Privacy Policy</span>
        </div>
      </header>

      <main>
        <div className="hero">
          <h1>Privacy <span>Policy</span></h1>
          <div className="meta">
            <span><strong>Effective Date:</strong> June 5, 2026</span>
            <span><strong>Last Updated:</strong> June 5, 2026</span>
            <span><strong>App:</strong> Unbroken — Habit & Streak Tracker</span>
          </div>
        </div>

        <div className="intro-box" style={{ color: '#b8f5d0' }}>
          Your privacy is foundational to Unbroken. This app was built on a simple principle: your personal journey belongs to you alone. We have no accounts, no servers holding your data, and no interest in your habits beyond helping you break them.
        </div>

        <section>
          <h2><span className="num">01</span> Information We Collect</h2>
          <p>Unbroken is designed to operate entirely on your device. <strong>We do not collect, transmit, or store any personal information on our servers.</strong></p>
          <p>All data you enter — including habit names, streak start dates, relapse logs, notes, and settings — is stored exclusively on your device using Apple's on-device storage and, if you enable it, synced privately through your personal iCloud account.</p>
        </section>

        <section>
          <h2><span className="num">02</span> iCloud Sync</h2>
          <p>If you have iCloud enabled on your device, Unbroken uses Apple's CloudKit framework to sync your data securely across your personal Apple devices under your own Apple ID authority framework.</p>
        </section>

        <section>
          <h2><span className="num">03</span> AI Habit Coaching</h2>
          <p>Unbroken includes an AI coaching feature. When you use this feature, an obfuscated text package containing context (habit configuration status, streaks) is transferred directly to our processing model infrastructure.</p>
          <ul>
            <li>No absolute identity data points (such as name, registration metrics, or email accounts) are attached.</li>
            <li>No data payload components are persisted on server infrastructure arrays.</li>
          </ul>
        </section>

        <section>
          <h2><span className="num">04</span> In-App Purchases & Subscriptions</h2>
          <p>All premium purchase lifecycles ($3.99 Monthly, $24.99 Yearly, and $44.99 Lifetime packages) execute under Apple App Store receipt routing. We never access, capture, or manage your personal financial indices or credit card metrics.</p>
        </section>

        <section>
          <h2><span className="num">05</span> Analytics & Advertising</h2>
          <p><strong>We do not run third-party tracker files, user analytics packages, or marketing ad engines inside the application.</strong> Your habit milestones and logging metrics remain completely secure and non-monetized.</p>
        </section>

        <section>
          <h2><span className="num">06</span> Contact & Privacy Queries</h2>
          <p>If you have questions about how on-device user data configurations operate, drop us a line directly:</p>
          <div className="highlight-box">
            <strong>Unbroken App Support</strong><br />
            Email: <a href="mailto:sifat.streaky@gmail.com">sifat.streaky@gmail.com</a><br />
            We resolve all operational privacy feedback items within 2–3 business days.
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

export default Privacy;