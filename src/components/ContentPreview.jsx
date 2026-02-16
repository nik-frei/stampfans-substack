import React, { useState } from 'react';
import './ContentPreview.css';

const ContentPreview = ({ userData, substackData, onComplete, onBack }) => {
  const [selectedPost, setSelectedPost] = useState(0);
  const [selectedFormat, setSelectedFormat] = useState(userData.preferredFormat);

  const formatDimensions = {
    postcard: { width: 6, height: 4, name: 'Postcard (4×6")' },
    letter: { width: 8.5, height: 11, name: 'Letter (8.5×11")' },
    zine: { width: 8.5, height: 5.5, name: 'Zine (8.5×5.5" folded)' }
  };

  const currentFormat = formatDimensions[selectedFormat];
  const currentPost = substackData?.recentPosts[selectedPost];

  const renderPreview = () => {
    const aspectRatio = currentFormat.width / currentFormat.height;
    
    return (
      <div className="mail-preview" style={{ aspectRatio: aspectRatio }}>
        <div className="preview-content">
          <div className="preview-header">
            <h3>{substackData.name}</h3>
            <div className="preview-date">{currentPost.date}</div>
          </div>
          
          <div className="preview-body">
            <h2>{currentPost.title}</h2>
            <p className="preview-text">{currentPost.excerpt}</p>
            {selectedFormat === 'letter' && (
              <p className="preview-text">
                This is where your full essay content would continue. Letters give you space for longer-form content, typically 800-1200 words that would be formatted beautifully for reading...
              </p>
            )}
            {selectedFormat === 'zine' && (
              <div className="zine-note">
                <strong>Zine Format:</strong> Multiple pages you can fold and staple. Perfect for illustrated content, photo essays, or longer pieces with section breaks.
              </div>
            )}
          </div>
          
          <div className="preview-footer">
            <div className="footer-note">Physical mail • StampFans.com</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="content-preview">
      <div className="preview-container">
        <button className="back-button" onClick={onBack}>← Back</button>
        
        <div className="preview-header-section">
          <h1>Preview Your Physical Mail</h1>
          <p>See how your Substack content will look when it arrives in your subscribers' mailboxes</p>
        </div>

        <div className="preview-controls">
          <div className="control-group">
            <label>Choose a Post:</label>
            <select value={selectedPost} onChange={(e) => setSelectedPost(parseInt(e.target.value))}>
              {substackData?.recentPosts.map((post, idx) => (
                <option key={idx} value={idx}>{post.title}</option>
              ))}
            </select>
          </div>

          <div className="control-group">
            <label>Choose Format:</label>
            <div className="format-buttons">
              <button
                className={selectedFormat === 'postcard' ? 'active' : ''}
                onClick={() => setSelectedFormat('postcard')}
              >
                Postcard (4×6")
              </button>
              <button
                className={selectedFormat === 'letter' ? 'active' : ''}
                onClick={() => setSelectedFormat('letter')}
              >
                Letter (8.5×11")
              </button>
              <button
                className={selectedFormat === 'zine' ? 'active' : ''}
                onClick={() => setSelectedFormat('zine')}
              >
                Zine (Folded)
              </button>
            </div>
          </div>
        </div>

        <div className="preview-section">
          <div className="preview-wrapper">
            {renderPreview()}
          </div>
          
          <div className="preview-info">
            <h3>About This Format</h3>
            {selectedFormat === 'postcard' && (
              <div className="format-info">
                <p><strong>Best for:</strong> Quick hits, quotes, short observations, or announcements</p>
                <p><strong>Word count:</strong> 100-200 words</p>
                <p><strong>Cost:</strong> Lowest printing and postage</p>
                <p><strong>Impact:</strong> High - postcards get read immediately</p>
              </div>
            )}
            {selectedFormat === 'letter' && (
              <div className="format-info">
                <p><strong>Best for:</strong> Full essays, deep dives, long-form storytelling</p>
                <p><strong>Word count:</strong> 800-1200 words</p>
                <p><strong>Cost:</strong> Medium printing and postage</p>
                <p><strong>Impact:</strong> Premium feel, substantial content</p>
              </div>
            )}
            {selectedFormat === 'zine' && (
              <div className="format-info">
                <p><strong>Best for:</strong> Illustrated pieces, photo essays, multi-section content</p>
                <p><strong>Word count:</strong> 1000-2000 words across multiple pages</p>
                <p><strong>Cost:</strong> Highest (multiple pages)</p>
                <p><strong>Impact:</strong> Most impressive, collectible quality</p>
              </div>
            )}
          </div>
        </div>

        <div className="workflow-section">
          <h2>How You'll Create Your Monthly Issues</h2>
          <div className="workflow-steps">
            <div className="workflow-step">
              <div className="step-icon">📝</div>
              <h4>Write Your Content</h4>
              <p>Write in Substack as usual, or draft directly in our editor</p>
            </div>
            <div className="workflow-step">
              <div className="step-icon">📄</div>
              <h4>Upload or Design</h4>
              <p>Upload a PDF or use our templates to design your mail piece</p>
            </div>
            <div className="workflow-step">
              <div className="step-icon">✅</div>
              <h4>Preview & Approve</h4>
              <p>See exactly how it will look, then approve for printing</p>
            </div>
            <div className="workflow-step">
              <div className="step-icon">📬</div>
              <h4>We Mail It</h4>
              <p>We print, address, stamp, and mail to all your subscribers</p>
            </div>
          </div>
        </div>

        <div className="action-section">
          <div className="action-content">
            <h2>Ready to Launch Your Physical Subscription?</h2>
            <p>You can start collecting subscribers immediately. Send your first issue whenever you're ready.</p>
            <button className="launch-button" onClick={onComplete}>
              Complete Setup & Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentPreview;
