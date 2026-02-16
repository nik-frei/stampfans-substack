import React, { useState } from 'react';
import './Dashboard.css';

const Dashboard = ({ userData, substackData }) => {
  const [activeTab, setActiveTab] = useState('overview');
  
  // Mock data for dashboard
  const stats = {
    subscribers: 23,
    monthlyRevenue: 241.50,
    nextMailDate: '2025-03-01',
    conversionRate: 1.9
  };

  const recentSubscribers = [
    { name: 'Alex M.', email: 'alex@example.com', date: '2025-02-14', status: 'active' },
    { name: 'Sarah K.', email: 'sarah@example.com', date: '2025-02-12', status: 'active' },
    { name: 'John D.', email: 'john@example.com', date: '2025-02-10', status: 'active' },
    { name: 'Emma R.', email: 'emma@example.com', date: '2025-02-08', status: 'active' },
    { name: 'Michael B.', email: 'michael@example.com', date: '2025-02-05', status: 'active' }
  ];

  const renderOverview = () => (
    <div className="overview-content">
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{stats.subscribers}</div>
          <div className="stat-label">Active Subscribers</div>
          <div className="stat-change">+5 this week</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-value">${stats.monthlyRevenue}</div>
          <div className="stat-label">Monthly Revenue (70%)</div>
          <div className="stat-change">${(stats.monthlyRevenue * 12).toFixed(2)}/year</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-value">{stats.conversionRate}%</div>
          <div className="stat-label">Substack → StampFans</div>
          <div className="stat-change">vs 5% average</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📬</div>
          <div className="stat-value">{stats.nextMailDate}</div>
          <div className="stat-label">Next Mail Date</div>
          <div className="stat-change">14 days away</div>
        </div>
      </div>

      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="action-button primary">
            <span className="button-icon">📄</span>
            Upload This Month's Issue
          </button>
          <button className="action-button">
            <span className="button-icon">👁️</span>
            Preview Mail Layout
          </button>
          <button className="action-button">
            <span className="button-icon">🎨</span>
            Use Template Designer
          </button>
          <button className="action-button">
            <span className="button-icon">📊</span>
            View Analytics
          </button>
        </div>
      </div>

      <div className="embed-section">
        <h3>Share Your Subscription</h3>
        <p>Add this to your Substack sidebar or posts:</p>
        <div className="embed-code">
          <code>
            {`<a href="https://stampfans.com/${userData.name.toLowerCase().replace(/\s+/g, '-')}">
  Get physical mail from ${userData.name}
</a>`}
          </code>
          <button className="copy-button">Copy</button>
        </div>
        <div className="preview-link">
          <strong>Your subscription page:</strong> stampfans.com/{userData.name.toLowerCase().replace(/\s+/g, '-')}
        </div>
      </div>
    </div>
  );

  const renderSubscribers = () => (
    <div className="subscribers-content">
      <div className="section-header">
        <h3>Your Subscribers</h3>
        <button className="export-button">Export List</button>
      </div>

      <div className="subscribers-table">
        <div className="table-header">
          <div>Name</div>
          <div>Email</div>
          <div>Subscribed</div>
          <div>Status</div>
        </div>
        {recentSubscribers.map((sub, idx) => (
          <div key={idx} className="table-row">
            <div>{sub.name}</div>
            <div>{sub.email}</div>
            <div>{sub.date}</div>
            <div>
              <span className="status-badge active">{sub.status}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="growth-chart">
        <h4>Subscriber Growth</h4>
        <div className="chart-placeholder">
          <div className="chart-bars">
            {[5, 8, 12, 15, 18, 23].map((val, idx) => (
              <div key={idx} className="chart-bar" style={{ height: `${(val / 23) * 100}%` }}>
                <span>{val}</span>
              </div>
            ))}
          </div>
          <div className="chart-labels">
            <span>Jan</span>
            <span>Feb</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => (
    <div className="content-mgmt">
      <div className="section-header">
        <h3>Past Issues</h3>
        <button className="upload-button primary">+ Upload New Issue</button>
      </div>

      <div className="issues-grid">
        <div className="issue-card upcoming">
          <div className="issue-status">Scheduled</div>
          <div className="issue-date">March 2025</div>
          <div className="issue-title">No issue scheduled yet</div>
          <button className="issue-action">Upload Content</button>
        </div>

        <div className="issue-card sent">
          <div className="issue-status">Sent</div>
          <div className="issue-date">February 2025</div>
          <div className="issue-title">Welcome Issue</div>
          <div className="issue-stats">Sent to 18 subscribers</div>
          <button className="issue-action secondary">View Details</button>
        </div>
      </div>

      <div className="format-settings">
        <h4>Default Format Settings</h4>
        <div className="settings-form">
          <label>
            Preferred Format
            <select defaultValue={userData.preferredFormat}>
              <option value="postcard">Postcard (4×6")</option>
              <option value="letter">Letter (8.5×11")</option>
              <option value="zine">Zine (Folded)</option>
            </select>
          </label>
          <label>
            Mailing Schedule
            <select defaultValue="monthly">
              <option value="monthly">Monthly (1st of each month)</option>
              <option value="biweekly">Bi-weekly</option>
              <option value="custom">Custom dates</option>
            </select>
          </label>
          <button className="save-button">Save Settings</button>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="settings-content">
      <h3>Account Settings</h3>
      
      <div className="settings-section">
        <h4>Profile Information</h4>
        <div className="settings-form">
          <label>
            Name
            <input type="text" defaultValue={userData.name} />
          </label>
          <label>
            Email
            <input type="email" defaultValue={userData.email} />
          </label>
          <label>
            Substack URL
            <input type="url" defaultValue={userData.substackUrl} />
          </label>
        </div>
      </div>

      <div className="settings-section">
        <h4>Pricing</h4>
        <div className="settings-form">
          <label>
            Monthly Subscription Price
            <select defaultValue={userData.monthlyPrice}>
              <option value="10">$10/month</option>
              <option value="15">$15/month</option>
              <option value="20">$20/month</option>
              <option value="25">$25/month</option>
              <option value="30">$30/month</option>
            </select>
          </label>
          <div className="pricing-info">
            You keep 70% (${(userData.monthlyPrice * 0.7).toFixed(2)}) per subscriber
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h4>Payment Settings</h4>
        <button className="stripe-button">Connect Stripe Account</button>
        <p className="settings-note">Payments will be deposited to your Stripe account monthly</p>
      </div>

      <button className="save-button">Save All Changes</button>
    </div>
  );

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <header className="dashboard-header">
          <div className="header-content">
            <div className="header-left">
              <h1>{substackData.name}</h1>
              <p>StampFans Dashboard</p>
            </div>
            <div className="header-right">
              <span className="status-indicator">● Live</span>
            </div>
          </div>
        </header>

        <div className="dashboard-tabs">
          <button 
            className={activeTab === 'overview' ? 'active' : ''}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={activeTab === 'subscribers' ? 'active' : ''}
            onClick={() => setActiveTab('subscribers')}
          >
            Subscribers
          </button>
          <button 
            className={activeTab === 'content' ? 'active' : ''}
            onClick={() => setActiveTab('content')}
          >
            Content
          </button>
          <button 
            className={activeTab === 'settings' ? 'active' : ''}
            onClick={() => setActiveTab('settings')}
          >
            Settings
          </button>
        </div>

        <div className="dashboard-content">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'subscribers' && renderSubscribers()}
          {activeTab === 'content' && renderContent()}
          {activeTab === 'settings' && renderSettings()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
