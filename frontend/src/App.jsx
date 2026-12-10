import React, { useState } from 'react';
import Header from './components/Header';
import SummaryResult from './components/SummaryResult';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [length, setLength] = useState('medium');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  const MAX_CHARS = 10000;

  const handleSummarize = async () => {
    if (!text.trim()) {
      setError('Please paste or type some text first!');
      return;
    }
    if (text.length > MAX_CHARS) {
      setError(`Text is too long. Maximum limit is ${MAX_CHARS} characters.`);
      return;
    }

    setError('');
    setLoading(true);
    setSummary('');

    try {
      const response = await fetch(`${API_URL}/api/summarize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, length }),
      });

      const data = await response.json();

      if (response.ok) {
        setSummary(data.summary);
      } else {
        setError(data.error || 'Failed to generate summary. Please try again.');
      }
    } catch (err) {
      setError('Network error: Unable to connect to the server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-wrapper">
      <div className="container">
        <Header />

        <main className="main-card">
          <div className="input-group">
            <div className="label-row">
              <label>Paste your text or article here:</label>
              <span className={`char-count ${text.length > MAX_CHARS ? 'limit-exceeded' : ''}`}>
                {text.length} / {MAX_CHARS}
              </span>
            </div>
            
            <textarea
              rows="8"
              placeholder="Paste article content, essays, or long paragraphs here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            ></textarea>
          </div>

          <div className="controls">
            <div className="length-selector">
              <label>Select Summary Length:</label>
              <select value={length} onChange={(e) => setLength(e.target.value)}>
                <option value="short">Short (2-3 Bullets)</option>
                <option value="medium">Medium (4-5 Bullets)</option>
                <option value="long">Detailed (6-8 Bullets)</option>
              </select>
            </div>

            <button 
              className="btn-summarize" 
              onClick={handleSummarize} 
              disabled={loading || !text.trim()}
            >
              {loading ? '🔄 Summarizing...' : '🚀 Summarize Now'}
            </button>
          </div>

          {error && <div className="error-card">⚠️ {error}</div>}

          {summary && <SummaryResult summary={summary} />}
        </main>
      </div>
    </div>
  );
}

export default App;