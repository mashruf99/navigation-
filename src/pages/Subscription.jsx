
import './style.css';

const Subscription = () => {
  const themeStyle = {
    '--accent': '#a78bfa',
    '--accent-dim': 'rgba(167,139,250,0.10)',
    '--glow': 'rgba(167,139,250,0.07)'
  };

  return (
    <div className="doc-page" style={{ ...themeStyle, border: 'none'}}>
      <header>
        <div className="header-inner">
          <a className="logo" href="https://sifatul.com/unbroken/subscription">Unbroken</a>
          <span className="doc-label">Subscription Info</span>
        </div>
      </header>

      <main>
        <div className="hero">
          <h1>Subscription <span>Information</span></h1>
          <div className="meta">
            <span><strong>Effective Date:</strong> June 5, 2026</span>
            <span><strong>App:</strong> Unbroken — Habit & Streak Tracker</span>
          </div>
        </div>

        <div className="intro-box" style={{ color: '#ddd6fe' }}>
          Unbroken is free to download with generous built-in limits. Premium unlocks the full experience — unlimited habits, AI coaching, reports, themes, and more. All payments are handled securely through Apple. No ads, ever.
        </div>

        <div className="plans-grid">
          <div className="plan-card">
            <span className="plan-badge">Free Forever</span>
            <div className="plan-name">Free Tier</div>
            <div className="plan-price">$0</div>
            <div className="plan-period">No payment required</div>
            <div className="plan-note">Track up to 2 habits. Try 10 AI coaching prompts. Access 3 themes. Generate 3 PDF reports. Core features included.</div>
          </div>
          <div className="plan-card">
            <span className="plan-badge">Monthly</span>
            <div className="plan-name">Premium Monthly</div>
            <div className="plan-price" style={{ fontSize: '1.8rem' }}>$3.99</div>
            <div className="plan-period">Billed monthly · 3 days free trial</div>
            <div className="plan-note">Full Premium access. Includes a 3-day free trial for new users. Cancel anytime via App Store.</div>
          </div>
          <div className="plan-card featured">
            <span className="plan-badge">Yearly</span>
            <div className="plan-name">Premium Annual</div>
            <div className="plan-price" style={{ fontSize: '1.8rem' }}>$24.99</div>
            <div className="plan-period">Billed annually · 1 week free trial</div>
            <div className="plan-note">Full Premium access. Includes a 1-week free trial for new users. Best value over structural savings.</div>
          </div>
          <div className="plan-card">
            <span className="plan-badge">One-Time</span>
            <div className="plan-name">Lifetime</div>
            <div className="plan-price" style={{ fontSize: '1.8rem' }}>$44.99</div>
            <div className="plan-period">Pay once · Never expires</div>
            <div className="plan-note">Permanent Premium access. No recurring charges. Complete premium lifecycle coverage tied to your Apple ID.</div>
          </div>
        </div>

        <section>
          <h2><span className="num">→</span> Free vs Premium — What's Included</h2>
          <table className="compare-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th className="col-free">Free</th>
                <th className="col-premium">Premium</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Habit tracking</td><td><span className="limited">Up to 2</span></td><td><span className="yes">✓</span> Unlimited</td></tr>
              <tr><td>Live streak timer</td><td><span className="yes">✓</span></td><td><span className="yes">✓</span></td></tr>
              <tr><td>Milestones & trophies (21 milestones, 7 trophies)</td><td><span className="yes">✓</span></td><td><span className="yes">✓</span></td></tr>
              <tr><td>At a Glance — side-by-side streak view</td><td><span className="yes">✓</span></td><td><span class="yes">✓</span></td></tr>
              <tr><td>Money savings tracker</td><td><span className="limited">Limited</span></td><td><span className="yes">✓</span> Full access</td></tr>
              <tr><td>Insights & analytics (charts, stats)</td><td><span className="limited">Limited</span></td><td><span className="yes">✓</span> Full access</td></tr>
              <tr><td>AI habit coaching prompts</td><td><span className="limited">10 uses</span></td><td><span className="yes">✓</span> Unlimited</td></tr>
              <tr><td>Calendar view (full year)</td><td><span className="yes">✓</span></td><td><span className="yes">✓</span></td></tr>
              <tr><td>Calendar export (PNG / PDF)</td><td><span className="no">✗</span></td><td><span className="yes">✓</span> Unlimited</td></tr>
              <tr><td>PDF behavioral reports</td><td><span className="limited">3 reports</span></td><td><span className="yes">✓</span> Unlimited</td></tr>
              <tr><td>Share streak cards</td><td><span className="yes">✓</span></td><td><span className="yes">✓</span></td></tr>
              <tr><td>Color themes (16 total)</td><td><span className="limited">3 themes</span></td><td><span className="yes">✓</span> All 16</td></tr>
              <tr><td>Light & dark mode</td><td><span className="yes">✓</span></td><td><span className="yes">✓</span></td></tr>
              <tr><td>Multi-language support</td><td><span className="yes">✓</span></td><td><span className="yes">✓</span></td></tr>
              <tr><td>iCloud sync & 100% private</td><td><span className="yes">✓</span></td><td><span className="yes">✓</span></td></tr>
              <tr><td>Ads</td><td><span className="yes">✓</span> Never</td><td><span className="yes">✓</span> Never</td></tr>
              <tr><td>Free trial available</td><td>—</td><td><span className="yes">✓</span> Yes (Monthly/Yearly)</td></tr>
            </tbody>
          </table>
        </section>

        <section>
          <h2><span className="num">01</span> Free Trial</h2>
          <p>Unbroken Premium offers a trial period for new subscribers to test all premium layout structures risk-free:</p>
          <ul>
            <li><strong>Yearly Plan:</strong> Includes a 1-week free trial period.</li>
            <li><strong>Monthly Plan:</strong> Includes a 3-day free trial period.</li>
            <li>You will not be charged during the trial configuration. If you do not cancel before the specified time window ends, Apple automatically processes standard payment terms.</li>
            <li>You can clear or cancel your free trial at any phase prior to termination inside your iCloud Account configurations.</li>
          </ul>
        </section>

        <section>
          <h2><span className="num">02</span> Billing & Auto-Renewal</h2>
          <p>All Premium recurring subscriptions (Monthly and Annual) auto-renew seamlessly at the conclusion of your system term window unless cancelled 24 hours prior to expiration.</p>
          <ul>
            <li>Payment is authorized directly via your local Apple ID account configuration.</li>
            <li>Charges apply within 24 hours preceding active lifecycle termination.</li>
            <li>Pricing models for regional configurations are listed clearly inside the local App Store framework.</li>
          </ul>
          <div className="apple-note">
            <span className="icon">🍎</span>
            <span>Apple handles all payment processing. We never see, store, or have access to your payment details. All billing is governed by your Apple ID and <a href="https://www.apple.com/legal/internet-services/itunes/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>Apple's Terms of Service</a>.</span>
          </div>
        </section>

        <section>
          <h2><span className="num">03</span> How to Cancel</h2>
          <p>You can adjust, clear, or completely cancel active subscription layouts directly within iOS:</p>
          <ul>
            <li>Open <strong>Settings</strong> on your iPhone</li>
            <li>Tap your <strong>Apple ID</strong> profile context at the top</li>
            <li>Tap <strong>Subscriptions</strong></li>
            <li>Select <strong>Unbroken</strong> and choose cancel operations</li>
          </ul>
        </section>

        <section>
          <h2><span className="num">04</span> Refunds</h2>
          <p>All monetization frameworks fall under Apple App Store jurisdiction. <strong>We do not process refunds directly.</strong> To request a standard financial claim, manage your receipt options directly via <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a>.</p>
        </section>

        <section>
          <h2><span className="num">05</span> Lifetime Purchase</h2>
          <p>The Lifetime plan is a static $44.99 tier purchase option. It unlocks lifetime feature availability linked natively to your unique Apple ID metadata footprint.</p>
          <ul>
            <li>No recurring service metrics or future fee additions.</li>
            <li>Restore operations are accessible inside <strong>Settings → Restore Purchases</strong> within the main app panel.</li>
          </ul>
        </section>

        <section>
          <h2><span className="num">06</span> Contact & Support</h2>
          <p>For account support, configuration questions, or assistance with premium assets, please contact us directly:</p>
          <div className="highlight-box">
            <strong>Unbroken App Support</strong><br />
            Email: <a href="mailto:sifat.streaky@gmail.com">sifat.streaky@gmail.com</a><br />
            We actively reply to user queries within 2–3 business days.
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

export default Subscription;