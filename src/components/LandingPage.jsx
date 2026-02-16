import React, { useState } from 'react';
import './LandingPage.css';

const LandingPage = ({ onGetStarted }) => {
  const [subscribers, setSubscribers] = useState(100);
  const [pricePoint, setPricePoint] = useState(15);
  
  const conversionRate = 0.05; // 5% of Substack subscribers convert
  const creatorCut = 0.70; // 70% goes to creator
  
  const potentialSubscribers = Math.floor(subscribers * conversionRate);
  const monthlyRevenue = Math.floor(potentialSubscribers * pricePoint * creatorCut);
  const annualRevenue = monthlyRevenue * 12;

  return (
    <div className="landing-page">
      <nav className="navbar">
        <div className="nav-content">
          <div className="logo">StampFans</div>
          <button className="nav-cta" onClick={onGetStarted}>Get Started</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Turn Your Substack Into Physical Mail</h1>
          <p className="hero-subtitle">
            Add a premium tier to your newsletter. Send postcards, letters, or zines to paying subscribers. 
            Keep 70% of revenue while we handle printing and mailing.
          </p>
          <button className="cta-button" onClick={onGetStarted}>
            Start Your Physical Subscription
          </button>
          <p className="hero-note">Join 1,000+ creators already on StampFans</p>
        </div>
      </section>

      <section className="calculator-section">
        <div className="calculator-content">
          <h2>Calculate Your Potential Revenue</h2>
          <div className="calculator">
            <div className="input-group">
              <label>
                Your Current Substack Subscribers
                <input 
                  type="number" 
                  value={subscribers}
                  onChange={(e) => setSubscribers(parseInt(e.target.value) || 0)}
                  min="0"
                />
              </label>
              
              <label>
                Monthly Price Point
                <select 
                  value={pricePoint}
                  onChange={(e) => setPricePoint(parseInt(e.target.value))}
                >
                  <option value="10">$10/month</option>
                  <option value="15">$15/month</option>
                  <option value="20">$20/month</option>
                  <option value="25">$25/month</option>
                  <option value="30">$30/month</option>
                </select>
              </label>
            </div>

            <div className="results">
              <div className="result-card">
                <div className="result-value">{potentialSubscribers}</div>
                <div className="result-label">Estimated StampFans Subscribers</div>
                <div className="result-note">~5% conversion from your Substack</div>
              </div>
              
              <div className="result-card highlight">
                <div className="result-value">${monthlyRevenue.toLocaleString()}</div>
                <div className="result-label">Monthly Revenue (You Keep 70%)</div>
                <div className="result-note">${annualRevenue.toLocaleString()}/year potential</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="how-content">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Connect Your Substack</h3>
              <p>Import your branding and content. We'll show you how your posts look as physical mail.</p>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <h3>Choose Your Format</h3>
              <p>Send postcards (4×6"), letters (8.5×11"), or zines. Upload PDFs or create directly in our editor.</p>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <h3>We Handle Everything</h3>
              <p>We print, address, stamp, and mail. You just upload content once a month. Get paid via Stripe.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="testimonials-content">
          <h2>What Creators Say</h2>
          <div className="testimonial-grid">
            <div className="testimonial">
              <p>"I added StampFans as a premium tier and now make an extra $800/month. My subscribers love getting something they can hold."</p>
              <div className="author">— Sarah K., Culture Newsletter</div>
            </div>
            
            <div className="testimonial">
              <p>"Physical mail creates a different kind of connection. My StampFans subscribers are my most engaged readers."</p>
              <div className="author">— Marcus T., Tech Commentary</div>
            </div>
            
            <div className="testimonial">
              <p>"Setup took 20 minutes. Now I repurpose my best Substack posts into monthly postcards. Easiest money I make."</p>
              <div className="author">— Jenny R., Book Reviews</div>
            </div>
          </div>
        </div>
      </section>

      <section className="pricing">
        <div className="pricing-content">
          <h2>Simple, Transparent Pricing</h2>
          <div className="pricing-box">
            <div className="price-detail">
              <div className="price-label">You Keep</div>
              <div className="price-value">70%</div>
            </div>
            <div className="price-detail">
              <div className="price-label">We Take (covers printing, postage, platform)</div>
              <div className="price-value">30%</div>
            </div>
          </div>
          <p className="pricing-note">
            No setup fees. No monthly minimums. You only pay when you have subscribers.
          </p>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start?</h2>
          <p>Set up your physical subscription in under 10 minutes</p>
          <button className="cta-button" onClick={onGetStarted}>
            Get Started Now
          </button>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">StampFans</div>
          <div className="footer-links">
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
            <a href="#terms">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
