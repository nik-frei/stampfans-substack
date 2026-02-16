import React, { useState } from 'react';
import './OnboardingForm.css';

const OnboardingForm = ({ onComplete, onBack, onSubstackFetch }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    substackUrl: '',
    description: '',
    preferredFormat: 'postcard',
    monthlyPrice: 15
  });
  
  const [loading, setLoading] = useState(false);
  const [substackPreview, setSubstackPreview] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const fetchSubstackInfo = async () => {
    setLoading(true);
    
    try {
      // Extract subdomain from URL
      let substackUrl = formData.substackUrl.trim();
      if (!substackUrl.startsWith('http')) {
        substackUrl = 'https://' + substackUrl;
      }
      
      // Substack RSS feed is at /feed
      const rssUrl = substackUrl.endsWith('/') ? substackUrl + 'feed' : substackUrl + '/feed';
      
      // Use RSS2JSON service to parse the feed (free, no API key needed)
      const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
      
      const response = await fetch(apiUrl);
      const data = await response.json();
      
      if (data.status === 'ok' && data.items) {
        const substackData = {
          name: data.feed.title || formData.name || 'Your Newsletter',
          description: data.feed.description || formData.description || 'A thoughtful newsletter',
          subscriberCount: null, // Can't get this from RSS
          recentPosts: data.items.slice(0, 3).map(item => ({
            title: item.title,
            excerpt: item.description ? 
              item.description.replace(/<[^>]*>/g, '').substring(0, 200) + '...' : 
              'Click to read more...',
            date: new Date(item.pubDate).toISOString().split('T')[0],
            link: item.link
          }))
        };
        
        setSubstackPreview(substackData);
        onSubstackFetch(substackData);
      } else {
        throw new Error('Could not fetch Substack feed');
      }
    } catch (error) {
      console.error('Error fetching Substack:', error);
      alert('Could not fetch your Substack. Please check the URL and try again. Make sure it\'s a valid Substack URL like: yourname.substack.com');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onComplete({
      ...formData,
      substackPreview
    });
  };

  return (
    <div className="onboarding-form">
      <div className="form-container">
        <button className="back-button" onClick={onBack}>← Back</button>
        
        <div className="form-header">
          <h1>Set Up Your StampFans Account</h1>
          <p>Connect your Substack and configure your physical subscription</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <h2>About You</h2>
            
            <div className="form-field">
              <label>Your Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Jane Doe"
                required
              />
            </div>

            <div className="form-field">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="jane@example.com"
                required
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Your Substack</h2>
            
            <div className="form-field">
              <label>Substack URL *</label>
              <input
                type="url"
                name="substackUrl"
                value={formData.substackUrl}
                onChange={handleInputChange}
                placeholder="https://yourname.substack.com"
                required
              />
              <span className="field-hint">We'll fetch your branding and recent posts</span>
            </div>

            <div className="form-field">
              <label>Newsletter Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="A brief description of what you write about..."
                rows="3"
              />
            </div>

            {!substackPreview && (
              <button 
                type="button" 
                className="fetch-button"
                onClick={fetchSubstackInfo}
                disabled={!formData.substackUrl || loading}
              >
                {loading ? 'Fetching...' : 'Preview Your Substack Content'}
              </button>
            )}

            {substackPreview && (
              <div className="substack-preview">
                <h3>✓ Connected: {substackPreview.name}</h3>
                <p>{substackPreview.description}</p>
                <div className="preview-stats">
                  {substackPreview.subscriberCount && <span>~{substackPreview.subscriberCount} subscribers</span>}
                  <span>{substackPreview.recentPosts.length} recent posts found</span>
                </div>
                <div className="recent-posts">
                  <h4>Recent Posts We'll Show You How to Convert:</h4>
                  {substackPreview.recentPosts.map((post, idx) => (
                    <div key={idx} className="post-preview">
                      <strong>{post.title}</strong>
                      <p>{post.excerpt}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="form-section">
            <h2>Your Physical Subscription</h2>
            
            <div className="form-field">
              <label>Preferred Format *</label>
              <select
                name="preferredFormat"
                value={formData.preferredFormat}
                onChange={handleInputChange}
                required
              >
                <option value="postcard">Postcard (4×6") - Quick & punchy</option>
                <option value="letter">Letter (8.5×11") - Full essays</option>
                <option value="zine">Zine (Multiple pages) - Magazine style</option>
              </select>
              <span className="field-hint">You can change this later and mix formats</span>
            </div>

            <div className="form-field">
              <label>Monthly Price *</label>
              <select
                name="monthlyPrice"
                value={formData.monthlyPrice}
                onChange={handleInputChange}
                required
              >
                <option value="10">$10/month</option>
                <option value="15">$15/month (Recommended)</option>
                <option value="20">$20/month</option>
                <option value="25">$25/month</option>
                <option value="30">$30/month</option>
              </select>
              <span className="field-hint">You keep 70% after printing and postage</span>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-button" disabled={!substackPreview}>
              {substackPreview ? 'Continue to Preview' : 'Fetch Your Substack First'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OnboardingForm;
