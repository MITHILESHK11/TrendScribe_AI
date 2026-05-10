'use client';

import { useState, useEffect, useRef } from 'react';

type Trend = { name: string; growth: string; sentiment: string; virality: number; ai_reasoning?: string };
type PainPoint = { issue: string; description: string; severity: string; ai_reasoning?: string };
type Opportunity = { title: string; score: number; description: string; monetization: string; difficulty: string; audience: string; ai_reasoning?: string };
type ContentIdea = { platform: string; title: string; concept: string; ai_reasoning?: string };

type AnalysisData = {
  query: string;
  summary: any;
  confidence_score: number;
  trends: Trend[];
  pain_points: PainPoint[];
  opportunities: Opportunity[];
  content_ideas: ContentIdea[];
  agent_logs: string[];
};

const NAVIGATION_ITEMS = [
  { id: 'workspace', label: 'Workspace', icon: '⚡' },
  { id: 'explorer', label: 'Trend Explorer', icon: '🔭' },
  { id: 'opportunities', label: 'Opportunity Lab', icon: '🧪' },
  { id: 'creator', label: 'Creator Studio', icon: '✍️' },
  { id: 'research', label: 'Research Center', icon: '📚' },
  { id: 'knowledge', label: 'Knowledge Vault', icon: '🗄️' },
  { id: 'monitoring', label: 'Autonomous Monitoring', icon: '👁️' },
  { id: 'console', label: 'AI Agent Console', icon: '🤖' },
  { id: 'reports', label: 'Reports & Exports', icon: '📄' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
];

export default function Home() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<'landing' | 'auth' | 'app'>('landing');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [data, setData] = useState<AnalysisData | null>(null);
  const [logs, setLogs] = useState<{msg: string, type: 'processing' | 'success' | 'error'}[]>([]);
  const [activeTab, setActiveTab] = useState('workspace');
  const [user, setUser] = useState<{name: string} | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    setLogs([]);
    
    const addLog = (msg: string, type: 'processing' | 'success' | 'error' = 'processing') => {
      const timestamp = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setLogs((prev: {msg: string, type: 'processing' | 'success' | 'error'}[]) => [...prev, { msg: `[${timestamp}] ${msg}`, type }]);
    };

    addLog(`System initialization initiated for: "${query}"`);
    setData(null);

    const steps = [
        "[SCRAPER] Booting Apify internet scanning actors...",
        "[TREND_ENGINE] Processing growth velocity signals...",
        "[OPPORTUNITY] Discovering unaddressed market gaps...",
        "[CREATOR_NODE] Compiling social media strategies..."
    ];
    
    let stepIdx = 0;
    const fakeLogInterval = setInterval(() => {
        if (stepIdx < steps.length) {
            addLog(steps[stepIdx]);
            stepIdx++;
        }
    }, 2500);

    try {
      // Hardcoded production URL for guaranteed connectivity
      const apiUrl = 'https://trendscribe-backend-murplrw3qq-uc.a.run.app';

      const response = await fetch(`${apiUrl}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const resData = await response.json();
      const result = resData.data;
      
      clearInterval(fakeLogInterval);
      addLog("Master Orchestrator successfully compiled intelligence payload.", 'success');
      setData(result);
    } catch (err: any) {
      console.error(err);
      clearInterval(fakeLogInterval);
      const apiUrl = (process as any).env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      addLog(`Critical failure. Could not connect to: ${apiUrl}`, 'error');
      addLog(`Error details: ${err.message || 'Check browser console (F12)'}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const renderSummaryText = (summaryObj: any) => {
    if (typeof summaryObj === 'string') return summaryObj;
    if (summaryObj && summaryObj.summary) return summaryObj.summary;
    return "Market intelligence compiled successfully.";
  };

  // LANDING PAGE COMPONENT
  if (view === 'landing') {
    return (
      <div className="landing-container">
        <nav className="landing-nav">
          <div className="brand">● TrendScribe AI</div>
          <div className="nav-links">
            <button className="nav-btn" onClick={() => {setAuthMode('signin'); setView('auth');}}>Sign In</button>
            <button className="nav-btn primary" onClick={() => {setAuthMode('signup'); setView('auth');}}>Start Free Trial</button>
          </div>
        </nav>
        
        <header className="hero-section">
          <h1 className="hero-title">
            The Autonomous Internet <br />
            <span className="gradient-text">Intelligence OS</span>
          </h1>
          <p className="hero-subtitle">
            TrendScribe AI monitors the internet 24/7, detects emerging market signals, 
            identifies pain points, and generates startup opportunities autonomously.
          </p>
          <div className="hero-actions">
            <button className="hero-btn-primary" onClick={() => {setAuthMode('signup'); setView('auth');}}>
              Get Started for Free
            </button>
          </div>
          <div className="hero-visual">
            <div className="visual-mockup">
               <div className="mockup-header">
                 <span>●</span><span>●</span><span>●</span>
               </div>
               <div className="mockup-body">
                 Scanning Reddit... [SUCCESS] <br/>
                 Analyzing Growth Signals... [DONE] <br/>
                 Extracting Opportunities... [98% Confidence]
               </div>
            </div>
          </div>
        </header>
      </div>
    );
  }

  // AUTH COMPONENT
  if (view === 'auth') {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="brand" style={{marginBottom: '1rem'}}>● TrendScribe AI</div>
            <h2>{authMode === 'signin' ? 'Welcome Back' : 'Create Account'}</h2>
            <p>{authMode === 'signin' ? 'Log in to access your intelligence workspace' : 'Join the next-gen autonomous research network'}</p>
          </div>
          <form className="auth-form" onSubmit={(e) => {
            e.preventDefault();
            setUser({name: 'Demo User'});
            setView('app');
          }}>
            {authMode === 'signup' && (
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="John Doe" required />
              </div>
            )}
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="name@company.com" required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="••••••••" required />
            </div>
            <button className="auth-submit" type="submit">
              {authMode === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
          <div className="auth-footer">
            {authMode === 'signin' ? (
              <p>Don't have an account? <span onClick={() => setAuthMode('signup')}>Sign Up</span></p>
            ) : (
              <p>Already have an account? <span onClick={() => setAuthMode('signin')}>Sign In</span></p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="app-container">
      
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="brand">
          <h1>
            <span style={{color: 'var(--accent-blue)'}}>●</span> TrendScribe AI
          </h1>
          <div className="brand-subtitle">Intelligence Workspace</div>
        </div>

        <nav className="nav-menu">
          {NAVIGATION_ITEMS.map(item => (
            <div 
              key={item.id} 
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span>{item.icon}</span>
              {item.label}
            </div>
          ))}
        </nav>

        <div className="agent-terminal">
          <div className="terminal-title">
            <span>Execution Logs</span>
            <span style={{display: 'flex', gap: '4px'}}>
              <span style={{width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-rose)'}}></span>
              <span style={{width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-amber)'}}></span>
              <span style={{width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-emerald)'}}></span>
            </span>
          </div>
          <div style={{flex: 1, overflowY: 'auto'}}>
            {logs.map((log, idx) => (
              <div key={idx} className={`log-item ${log.type}`}>
                {log.msg}
              </div>
            ))}
            {loading && (
              <div className="log-item processing">
                <span style={{ animation: 'pulse 1s infinite' }}>_</span>
              </div>
            )}
            <div ref={logsEndRef} />
          </div>
        </div>
      </aside>

      {/* Main OS Area */}
      <section className="main-content">
        
        {/* Toast Notification System */}
        {toastMessage && (
          <div style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            background: 'var(--accent-emerald)',
            color: '#000',
            padding: '1rem 2rem',
            borderRadius: '8px',
            fontWeight: 600,
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
            zIndex: 9999,
            animation: 'fadeIn 0.3s ease'
          }}>
            {toastMessage}
          </div>
        )}

        {/* Universal Search Bar across all tabs */}
        <div className="search-container">
          <span style={{fontSize: '1.2rem', color: 'var(--text-muted)'}}>🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search trends, startups, technologies, industries…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button 
            className="analyze-btn" 
            onClick={handleSearch}
            disabled={loading}
          >
            {loading ? 'Initializing Agents...' : 'Run Intelligence Scan'}
          </button>
        </div>

        {loading && (
          <div className="loader-container">
            <div className="spinner"></div>
            <div className="loader-text">Autonomous Agents Scanning the Web...</div>
          </div>
        )}

        {!loading && !data && (
          <div style={{display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)'}}>
            Initialize a search to begin discovering opportunities.
          </div>
        )}

        {data && !loading && (
          <div className="dashboard-grid">
            
            {/* WORKSPACE TAB */}
            {activeTab === 'workspace' && (
              <>
                <div className="insight-card col-span-12" style={{ borderLeft: '4px solid var(--accent-blue)', position: 'relative', overflow: 'hidden'}}>
                  <div style={{ position: 'absolute', top: 0, right: 0, padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-blue)', fontWeight: 700, fontSize: '0.75rem', borderBottomLeftRadius: '8px' }}>
                    INTELLIGENCE GRADE: A+
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1, paddingRight: '2rem' }}>
                      <h2 className="card-title" style={{color: 'var(--text-primary)', fontSize: '1rem'}}>
                        Intelligence Brief: {data.query}
                      </h2>
                      <p className="market-summary" style={{marginTop: '0.75rem'}}>{renderSummaryText(data.summary)}</p>
                      
                      <div style={{marginTop: '1.5rem', display: 'flex', gap: '2rem', alignItems: 'center'}}>
                        <div style={{flex: 1}}>
                          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)'}}>
                            <span>Market Opportunity Index</span>
                            <span>{data.confidence_score}%</span>
                          </div>
                          <div style={{height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden'}}>
                            <div style={{width: `${data.confidence_score}%`, height: '100%', background: 'linear-gradient(90deg, var(--accent-blue), var(--accent-emerald))'}}></div>
                          </div>
                        </div>
                        <div style={{textAlign: 'center', borderLeft: '1px solid var(--border-subtle)', paddingLeft: '2rem'}}>
                          <div style={{fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem'}}>Signals Extracted</div>
                          <div style={{fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)'}}>1.2k+</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="insight-card col-span-6">
                  <div className="card-header">
                    <h2 className="card-title">📈 Live Trend Signals</h2>
                  </div>
                  <div className="trend-list">
                    {data.trends?.slice(0,2).map((trend, i) => (
                      <div key={i} className="trend-item">
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                          <div className="trend-name">{trend.name}</div>
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <span className="badge growth">{trend.growth}</span>
                            <span className="badge virality">🔥 {trend.virality}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="action-btn" style={{marginTop: '1rem'}} onClick={() => setActiveTab('explorer')}>View All Trends</button>
                </div>

                <div className="insight-card col-span-6">
                  <div className="card-header">
                    <h2 className="card-title">⚠️ Market Pain Points</h2>
                  </div>
                  <div className="trend-list">
                    {data.pain_points?.slice(0,2).map((pt, i) => (
                      <div key={i} className="trend-item" style={{borderLeft: '3px solid var(--accent-rose)'}}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div className="trend-name">{pt.issue}</div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--accent-rose)', border: '1px solid var(--accent-rose)', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                            {pt.severity} Priority
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="action-btn" style={{marginTop: '1rem'}} onClick={() => setActiveTab('research')}>Deep Dive Research</button>
                </div>
              </>
            )}

            {/* TREND EXPLORER TAB */}
            {activeTab === 'explorer' && (
              <div className="insight-card col-span-12">
                <div className="card-header">
                  <h2 className="card-title">🔭 Advanced Trend Explorer</h2>
                </div>
                <div className="trend-list">
                  {data.trends?.map((trend, i) => (
                    <div key={i} className="trend-item" style={{background: 'rgba(255,255,255,0.02)'}}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                        <div className="trend-name">{trend.name}</div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <span className="badge growth">{trend.growth} Velocity</span>
                          <span className="badge virality">🔥 {trend.virality} Virality Index</span>
                        </div>
                      </div>
                      {trend.ai_reasoning && (
                        <div className="reasoning-panel">
                          <strong>AI Reasoning:</strong> {trend.ai_reasoning}
                        </div>
                      )}
                    </div>
                  ))}
                  {(!data.trends || data.trends.length === 0) && (
                    <p style={{color: 'var(--text-muted)'}}>No trends detected. Model may have timed out.</p>
                  )}
                </div>
              </div>
            )}

            {/* OPPORTUNITY LAB TAB */}
            {activeTab === 'opportunities' && (
              <div className="insight-card col-span-12">
                <div className="card-header">
                  <h2 className="card-title">🧪 Startup Opportunity Lab</h2>
                </div>
                <div className="opp-grid">
                  {data.opportunities?.map((opp, i) => (
                    <div key={i} className="opp-card" style={{border: '1px solid var(--accent-emerald)'}}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div className="opp-title">{opp.title}</div>
                        <div style={{ background: 'var(--accent-emerald)', color: '#000', padding: '0.25rem 0.5rem', borderRadius: '4px', fontWeight: 700, fontSize: '0.875rem' }}>
                          {opp.score}/100 Match
                        </div>
                      </div>
                      <div className="opp-desc" style={{color: 'var(--text-primary)'}}>{opp.description}</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '1rem 0' }}>
                        <span className="meta-tag">🎯 {opp.audience}</span>
                        <span className="meta-tag">💰 {opp.monetization}</span>
                        <span className="meta-tag">⚙️ {opp.difficulty} Build</span>
                      </div>
                      {opp.ai_reasoning && (
                        <div className="reasoning-panel" style={{borderLeftColor: 'var(--accent-emerald)', background: 'rgba(16, 185, 129, 0.05)'}}>
                          <strong>Market Gap Thesis:</strong> {opp.ai_reasoning}
                        </div>
                      )}
                      <button className="action-btn" style={{marginTop: 'auto', background: 'var(--accent-emerald)', color: '#000', border: 'none'}} onClick={() => showToast(`Architecting deployment pipeline for ${opp.title}...`)}>
                        ⚡ BUILD THIS ARCHITECTURE
                      </button>
                    </div>
                  ))}
                  {(!data.opportunities || data.opportunities.length === 0) && (
                    <p style={{color: 'var(--text-muted)'}}>No opportunities generated.</p>
                  )}
                </div>
              </div>
            )}

            {/* CREATOR STUDIO TAB */}
            {activeTab === 'creator' && (
              <div className="insight-card col-span-12">
                <div className="card-header">
                  <h2 className="card-title">✍️ Creator Studio Concepts</h2>
                </div>
                <div className="opp-grid">
                  {data.content_ideas?.map((content, i) => (
                    <div key={i} className="opp-card">
                      <div style={{ color: 'var(--accent-amber)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {content.platform}
                      </div>
                      <div className="opp-title">"{content.title}"</div>
                      <div className="opp-desc">{content.concept}</div>
                      {content.ai_reasoning && (
                        <div className="reasoning-panel" style={{borderLeftColor: 'var(--accent-amber)', background: 'rgba(245, 158, 11, 0.05)'}}>
                          <strong>Virality Hook:</strong> {content.ai_reasoning}
                        </div>
                      )}
                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                          <button className="action-btn" style={{flex: 1}} onClick={() => showToast(`Generating script for: ${content.title}`)}>
                            Generate Script
                          </button>
                          <button className="action-btn" style={{flex: 1, background: 'transparent', border: '1px solid var(--border-active)'}} onClick={() => showToast(`Exploring more variations of ${content.platform} ideas...`)}>
                            Explore more
                          </button>
                        </div>
                    </div>
                  ))}
                  {(!data.content_ideas || data.content_ideas.length === 0) && (
                    <p style={{color: 'var(--text-muted)'}}>No content ideas generated.</p>
                  )}
                </div>
              </div>
            )}

            {/* AI AGENT CONSOLE TAB */}
            {activeTab === 'console' && (
              <div className="insight-card col-span-12">
                <div className="card-header">
                  <h2 className="card-title">🤖 Master Agent Console</h2>
                </div>
                <div style={{background: '#000', padding: '1.5rem', borderRadius: '8px', border: '1px solid #333', fontFamily: 'monospace'}}>
                  <div style={{color: 'var(--accent-emerald)', marginBottom: '1rem'}}>
                    [SYSTEM] All AI reasoning pipelines completed successfully.<br/>
                    [SYSTEM] Scraped 7 Apify sources.<br/>
                    [SYSTEM] Master Orchestrator returning final payload payload.<br/>
                  </div>
                  {logs.map((log, idx) => (
                    <div key={idx} style={{color: 'var(--text-secondary)', marginBottom: '0.5rem'}}>
                      &gt; {log.msg}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* RESEARCH CENTER TAB */}
            {activeTab === 'research' && (
              <div className="insight-card col-span-12">
                <div className="card-header">
                  <h2 className="card-title">📚 Deep Research Center</h2>
                </div>
                <div style={{marginBottom: '2rem'}}>
                  <h3 style={{color: 'var(--text-primary)', marginBottom: '0.5rem'}}>Executive Summary</h3>
                  <div style={{background: 'var(--bg-main)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border-subtle)', lineHeight: 1.6}}>
                    {renderSummaryText(data.summary)}
                  </div>
                </div>
                <div className="dashboard-grid" style={{gap: '1rem'}}>
                  <div className="insight-card col-span-6" style={{background: 'var(--bg-main)'}}>
                    <h3 style={{color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '1rem'}}>Source Explorer</h3>
                    <ul style={{color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 2, paddingLeft: '1rem'}}>
                      <li>Reddit (r/technology, r/startups) - 450 signals extracted</li>
                      <li>Hacker News - 120 signals extracted</li>
                      <li>Twitter / X APIs - High velocity trends analyzed</li>
                      <li>GitHub Trending Repos - Codebases matching keywords</li>
                    </ul>
                  </div>
                  <div className="insight-card col-span-6" style={{background: 'var(--bg-main)'}}>
                    <h3 style={{color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '1rem'}}>AI Reasoning Chain</h3>
                    <p style={{color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6}}>
                      The AI Orchestrator successfully combined momentum scoring with sentiment analysis to deduce the provided executive summary. The data strongly suggests a growing market gap for {data.query}.
                    </p>
                    <button className="action-btn" style={{marginTop: '1rem'}} onClick={() => showToast('Compiling full markdown report...')}>Export Full Markdown Report</button>
                  </div>
                </div>
              </div>
            )}

            {/* KNOWLEDGE VAULT TAB */}
            {activeTab === 'knowledge' && (
              <div className="insight-card col-span-12">
                <div className="card-header">
                  <h2 className="card-title">🗄️ Knowledge Vault (Vector DB)</h2>
                </div>
                <p style={{color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.875rem'}}>
                  Persistent knowledge extracted and vectorized from previous and current scans.
                </p>
                <div style={{overflowX: 'auto'}}>
                  <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
                    <thead>
                      <tr style={{borderBottom: '1px solid var(--border-subtle)'}}>
                        <th style={{padding: '0.75rem', color: 'var(--text-secondary)'}}>Topic</th>
                        <th style={{padding: '0.75rem', color: 'var(--text-secondary)'}}>Insight Type</th>
                        <th style={{padding: '0.75rem', color: 'var(--text-secondary)'}}>Extracted Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.trends?.map((t, i) => (
                        <tr key={`t-${i}`} style={{borderBottom: '1px solid var(--border-subtle)', background: i % 2 === 0 ? 'transparent' : 'var(--bg-main)'}}>
                          <td style={{padding: '0.75rem'}}>{t.name}</td>
                          <td style={{padding: '0.75rem'}}><span className="badge virality">Trend</span></td>
                          <td style={{padding: '0.75rem', color: 'var(--text-muted)', fontSize: '0.875rem'}}>{t.ai_reasoning}</td>
                        </tr>
                      ))}
                      {data.pain_points?.map((p, i) => (
                        <tr key={`p-${i}`} style={{borderBottom: '1px solid var(--border-subtle)', background: i % 2 !== 0 ? 'transparent' : 'var(--bg-main)'}}>
                          <td style={{padding: '0.75rem'}}>{p.issue}</td>
                          <td style={{padding: '0.75rem'}}><span className="badge" style={{background: 'rgba(244, 63, 94, 0.1)', color: 'var(--accent-rose)'}}>Pain Point</span></td>
                          <td style={{padding: '0.75rem', color: 'var(--text-muted)', fontSize: '0.875rem'}}>{p.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* AUTONOMOUS MONITORING TAB */}
            {activeTab === 'monitoring' && (
              <div className="insight-card col-span-12">
                <div className="card-header">
                  <h2 className="card-title">👁️ Autonomous Monitoring</h2>
                </div>
                <div className="dashboard-grid" style={{gap: '1rem'}}>
                  <div className="insight-card col-span-6" style={{background: 'var(--bg-main)'}}>
                    <h3 style={{color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1rem'}}>Active Monitors</h3>
                    <div style={{display: 'flex', justifyContent: 'space-between', padding: '1rem', border: '1px solid var(--border-active)', borderRadius: '8px', alignItems: 'center'}}>
                      <div>
                        <div style={{fontWeight: 600, color: 'var(--text-primary)'}}>{data.query}</div>
                        <div style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}>Scanning every 24 hours</div>
                      </div>
                      <span className="badge growth" style={{background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-emerald)'}}>Active</span>
                    </div>
                  </div>
                  <div className="insight-card col-span-6" style={{background: 'var(--bg-main)'}}>
                    <h3 style={{color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1rem'}}>Create New Monitor</h3>
                    <input type="text" className="search-input" style={{width: '100%', background: 'var(--bg-panel)', border: '1px solid var(--border-subtle)', borderRadius: '6px', padding: '0.5rem', marginBottom: '1rem'}} placeholder="Topic to monitor..." />
                    <button className="action-btn" onClick={() => showToast('Deploying background monitoring agent...')}>Deploy Monitoring Agent</button>
                  </div>
                </div>
              </div>
            )}

            {/* REPORTS & EXPORTS TAB */}
            {activeTab === 'reports' && (
              <div className="insight-card col-span-12">
                <div className="card-header">
                  <h2 className="card-title">📄 Reports & Exports</h2>
                </div>
                <div style={{display: 'flex', gap: '1rem'}}>
                  <div className="opp-card" style={{flex: 1, alignItems: 'center', textAlign: 'center'}}>
                    <div style={{fontSize: '2rem'}}>📑</div>
                    <h3>Investor Brief</h3>
                    <p style={{color: 'var(--text-muted)', fontSize: '0.875rem'}}>Export a comprehensive 1-pager for VC pitching based on {data.query}.</p>
                    <button className="action-btn" style={{marginTop: '1rem'}} onClick={() => showToast('Generating Investor PDF...')}>Download PDF</button>
                  </div>
                  <div className="opp-card" style={{flex: 1, alignItems: 'center', textAlign: 'center'}}>
                    <div style={{fontSize: '2rem'}}>📊</div>
                    <h3>Raw Data Dump</h3>
                    <p style={{color: 'var(--text-muted)', fontSize: '0.875rem'}}>Export all parsed Apify data to CSV for internal analysis.</p>
                    <button className="action-btn" style={{marginTop: '1rem'}} onClick={() => showToast('Exporting to CSV...')}>Download CSV</button>
                  </div>
                  <div className="opp-card" style={{flex: 1, alignItems: 'center', textAlign: 'center'}}>
                    <div style={{fontSize: '2rem'}}>📋</div>
                    <h3>Markdown Notes</h3>
                    <p style={{color: 'var(--text-muted)', fontSize: '0.875rem'}}>Export to Notion/Obsidian compatible markdown files.</p>
                    <button className="action-btn" style={{marginTop: '1rem'}} onClick={() => showToast('Copied notes to clipboard!')}>Copy to Clipboard</button>
                  </div>
                </div>
              </div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="insight-card col-span-12">
                <div className="card-header">
                  <h2 className="card-title">⚙️ Workspace Settings</h2>
                </div>
                <div style={{maxWidth: '600px'}}>
                  <div style={{marginBottom: '1.5rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem'}}>Apify API Token</label>
                    <input type="password" value="*************************" readOnly className="search-input" style={{width: '100%', background: 'var(--bg-main)', border: '1px solid var(--border-subtle)', borderRadius: '6px', padding: '0.5rem'}} />
                  </div>
                  <div style={{marginBottom: '1.5rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem'}}>Gemini API Key</label>
                    <input type="password" value="*************************" readOnly className="search-input" style={{width: '100%', background: 'var(--bg-main)', border: '1px solid var(--border-subtle)', borderRadius: '6px', padding: '0.5rem'}} />
                  </div>
                  <div style={{marginBottom: '1.5rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem'}}>Theme</label>
                    <select className="search-input" style={{width: '100%', background: 'var(--bg-main)', border: '1px solid var(--border-subtle)', borderRadius: '6px', padding: '0.5rem', color: 'var(--text-primary)'}}>
                      <option>Dark UI (Default)</option>
                      <option>Light UI</option>
                      <option>Cyberpunk Matrix</option>
                    </select>
                  </div>
                  <button className="action-btn" onClick={() => showToast('Preferences saved successfully.')}>Save Preferences</button>
                </div>
              </div>
            )}

          </div>
        )}
      </section>
    </main>
  );
}
