'use client';

import { useState } from 'react';

interface AnalysisResult {
  power: { title: string; content: string; };
  tactical: { title: string; content: string; };
  script: { title: string; content: string; };
  risk: { title: string; content: string; };
  confidence: { percent: number; factors: string; };
}

const demoScenarios = {
  'saas-renewal': { scenario: "I'm negotiating a SaaS contract renewal with a client who wants a 30% price reduction. They account for 15% of our revenue but have been a reliable partner for 3 years." },
  'salary-negotiation': { scenario: "I'm about to negotiate my salary with my current employer. I've been with the company for 4 years, consistently exceeded targets, and recently led a project that saved the company $200K." },
  'vendor-contract': { scenario: "We're negotiating a 3-year contract with a critical software vendor who powers our core platform. They just announced a 40% price increase." },
  'partnership-deal': { scenario: "I'm negotiating a strategic partnership with a larger company that could significantly accelerate our growth. They want 30% equity in exchange for distribution access." }
};

export default function Home() {
  const [scenario, setScenario] = useState('');
  const [charCount, setCharCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');

  const handleDemo = (key: string) => {
    const demo = demoScenarios[key as keyof typeof demoScenarios];
    if (demo) {
      setScenario(demo.scenario);
      setCharCount(demo.scenario.length);
    }
  };

  const handleAnalyze = async () => {
    if (scenario.length < 20) {
      setError('Please enter at least 20 characters');
      return;
    }
    setError('');
    setLoading(true);
    setResults(null);
    try {
      const response = await fetch('/api/negotiation/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        setError(data.message || 'Analysis failed. Please try again.');
        setLoading(false);
        return;
      }
      
      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ minHeight: '100vh', background: '#0a0a0f', color: 'white', padding: '2rem' }}>
      {/* Header */}
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{ 
          width: '64px', height: '64px', 
          background: 'linear-gradient(to bottom right, #ff6b35, #f7c59f)',
          borderRadius: '16px', margin: '0 auto 1rem',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2rem'
        }}>
          N
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
          AI Negotiation Strategist
        </h1>
        <p style={{ color: '#a1a1aa', fontSize: '1.125rem' }}>Master the Art of Strategic Influence</p>
      </header>

      {/* Input Section */}
      <section style={{ 
        background: '#12121a', borderRadius: '1rem', padding: '2rem', 
        marginBottom: '3rem', border: '1px solid #27272a' 
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <label style={{ fontWeight: 600, fontSize: '1.125rem' }}>Your Negotiation Scenario</label>
          <span style={{ color: charCount > 1800 ? '#ef4444' : '#a1a1aa', fontSize: '0.875rem' }}>
            {charCount} / 2000
          </span>
        </div>
        
        <textarea
          value={scenario}
          onChange={(e) => { setScenario(e.target.value); setCharCount(e.target.value.length); }}
          placeholder="Describe your negotiation scenario..."
          style={{ 
            width: '100%', minHeight: '150px', background: '#0a0a0f', 
            border: '2px solid #27272a', borderRadius: '1rem', padding: '1.25rem',
            color: 'white', fontSize: '1rem', resize: 'vertical'
          }}
          maxLength={2000}
        />

        {/* Demo Buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1rem' }}>
          {Object.keys(demoScenarios).map((key) => (
            <button
              key={key}
              onClick={() => handleDemo(key)}
              style={{
                padding: '0.5rem 1rem', border: '1px solid #27272a', borderRadius: '0.5rem',
                color: '#a1a1aa', background: 'transparent', cursor: 'pointer',
                fontSize: '0.875rem', textTransform: 'capitalize'
              }}
            >
              {key.replace('-', ' ')}
            </button>
          ))}
        </div>

        {error && (
          <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '0.5rem', color: '#f87171', fontSize: '0.875rem' }}>
            {error}
          </div>
        )}

        <button
          onClick={handleAnalyze}
          disabled={loading}
          style={{
            width: '100%', marginTop: '1.5rem', padding: '1rem',
            background: 'linear-gradient(to right, #ff6b35, #ff8c5a)',
            borderRadius: '0.75rem', color: 'white', fontWeight: 600, fontSize: '1.125rem',
            cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.6 : 1,
            border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem'
          }}
        >
          {loading ? 'Analyzing...' : 'Analyze Scenario'}
        </button>
      </section>

      {/* Loading State */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: '#a1a1aa' }}>Analyzing your scenario...</p>
        </div>
      )}

      {/* Results - Grid Layout */}
      {results && !loading && (
        <section style={{ paddingBottom: '3rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Strategic Analysis Complete</h2>
            <p style={{ color: '#a1a1aa' }}>Your personalized negotiation strategy is ready</p>
          </div>

          {/* Results Grid - 2 columns */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            
            {/* Power Dynamics */}
            <div style={{ background: '#12121a', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #27272a', borderLeft: '4px solid #ff6b35' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>{results.power.title}</h3>
              <div style={{ color: '#a1a1aa', lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: results.power.content }} />
            </div>

            {/* Tactical Approach */}
            <div style={{ background: '#12121a', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #27272a', borderLeft: '4px solid #2dd4bf' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>{results.tactical.title}</h3>
              <div style={{ color: '#a1a1aa', lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: results.tactical.content }} />
            </div>

            {/* Script Suggestions */}
            <div style={{ background: '#12121a', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #27272a', borderLeft: '4px solid #f7c59f' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>{results.script.title}</h3>
              <div style={{ color: '#a1a1aa', lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: results.script.content }} />
            </div>

            {/* Risk Warning */}
            <div style={{ background: '#12121a', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #27272a', borderLeft: '4px solid #fbbf24' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>{results.risk.title}</h3>
              <div style={{ color: '#a1a1aa', lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: results.risk.content }} />
            </div>

            {/* Confidence Level - Full Width */}
            <div style={{ background: '#12121a', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #27272a', borderLeft: '4px solid #ff6b35', gridColumn: '1 / -1' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Confidence Level</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: '#a1a1aa' }}>Success Probability</span>
                <span style={{ fontSize: '1.875rem', fontWeight: 700, color: '#ff6b35' }}>{results.confidence.percent}%</span>
              </div>
              <div style={{ height: '12px', background: '#0a0a0f', borderRadius: '9999px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${results.confidence.percent}%`, background: 'linear-gradient(to right, #ff6b35, #2dd4bf)', borderRadius: '9999px' }} />
              </div>
              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #27272a', color: '#a1a1aa', lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: results.confidence.factors }} />
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '2rem', color: '#a1a1aa', fontSize: '0.875rem', borderTop: '1px solid #27272a' }}>
        <p>AI Negotiation Strategist 2024</p>
      </footer>
    </main>
  );
}
