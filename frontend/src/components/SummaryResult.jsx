import React, { useState } from 'react';

const SummaryResult = ({ summary }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="summary-card">
      <div className="summary-header">
        <h3>📌 Generated Key Points</h3>
        <button className="btn-copy" onClick={handleCopy}>
          {copied ? '✅ Copied!' : '📋 Copy Summary'}
        </button>
      </div>
      <div className="summary-body">
        <pre>{summary}</pre>
      </div>
    </div>
  );
};

export default SummaryResult;