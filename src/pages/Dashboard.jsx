import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockProjects, mockAlerts, mockWatchlist, scoreTimeline, mockMarketStats } from '../data/mockData';
import { ScoreRing, AnimatedCounter, FadeIn, RiskBadge, ScoreBar } from '../components/ui';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { LayoutDashboard, Search, Bookmark, GitCompare, TrendingUp, Briefcase, Bell, ChevronRight } from 'lucide-react';

function DashboardSidebar() {
  const loc = useLocation();
  const links = [
    { to: '/dashboard', icon: <LayoutDashboard size={18}/>, label: 'Overview', exact: true },
    { to: '/dashboard/marketplace', icon: <Search size={18}/>, label: 'Marketplace' },
    { to: '/dashboard/watchlist', icon: <Bookmark size={18}/>, label: 'Watchlist' },
    { to: '/dashboard/compare', icon: <GitCompare size={18}/>, label: 'Compare' },
    { to: '/dashboard/portfolio', icon: <Briefcase size={18}/>, label: 'Portfolio' },
  ];
  return (
    <div className="sidebar">
      <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 12, padding: '0 14px' }}>Buyer Portal</div>
      {links.map(l => (
        <Link key={l.to} to={l.to} className={`sidebar-link ${l.exact ? (loc.pathname === l.to ? 'active' : '') : loc.pathname.startsWith(l.to) ? 'active' : ''}`}>
          {l.icon} {l.label}
        </Link>
      ))}
    </div>
  );
}

export function DashboardLayout() {
  return (<><DashboardSidebar /><div className="main-with-sidebar"><Outlet /></div></>);
}

export function DashboardHome() {
  const { user } = useAuth();
  const watchlistProjects = mockProjects.filter(p => mockWatchlist.includes(p.id));
  const unreadAlerts = mockAlerts.filter(a => !a.read);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div><h1 style={{ fontSize: '1.6rem' }}>Welcome back, {user?.name?.split(' ')[0] || 'User'}</h1>
          <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem' }}>Here's your carbon market overview.</p></div>
        <span className="demo-badge">Demo Dashboard</span>
      </div>

      {/* Stats */}
      <div className="grid grid-4" style={{ gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Credits Screened', value: mockMarketStats.totalCreditsScreened, color: 'var(--green-700)' },
          { label: 'Watchlist', value: mockWatchlist.length, color: 'var(--green-600)' },
          { label: 'Alerts', value: unreadAlerts.length, color: 'var(--amber-500)' },
          { label: 'Avg Score', value: mockMarketStats.avgQualityScore, color: 'var(--green-700)' },
        ].map((s, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div className="card" style={{ padding: 20 }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)', marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: s.color }}><AnimatedCounter value={s.value} /></div>
            </div>
          </FadeIn>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 24 }}>
        {/* Score Trends */}
        <FadeIn>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>Quality Score Trends (Demo)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={scoreTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-100)" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="var(--gray-300)" />
                <YAxis tick={{ fontSize: 11 }} stroke="var(--gray-300)" domain={[60, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="avg" stroke="var(--green-600)" strokeWidth={2} name="Avg Score" dot={{ r: 3 }} />
                <Line type="monotone" dataKey="high" stroke="var(--green-300)" strokeWidth={2} name="Top Score" strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </FadeIn>

        {/* Alerts */}
        <FadeIn delay={0.1}>
          <div className="card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <h3 style={{ fontSize: '1rem' }}>Recent Alerts</h3>
              <span className="tag tag-amber">{unreadAlerts.length} new</span>
            </div>
            {mockAlerts.slice(0, 4).map(a => (
              <div key={a.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--gray-100)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <Bell size={14} style={{ color: a.severity === 'critical' ? 'var(--red-500)' : a.severity === 'warning' ? 'var(--amber-500)' : 'var(--green-500)', marginTop: 2, flexShrink: 0 }} />
                <div><div style={{ fontSize: '0.8rem', lineHeight: 1.4 }}>{a.message}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--gray-400)', marginTop: 2 }}>{a.date}</div></div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Watchlist */}
      <FadeIn delay={0.2}>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: '1rem' }}>Your Watchlist</h3>
            <Link to="/dashboard/watchlist" className="btn btn-ghost btn-sm">View All <ChevronRight size={14}/></Link>
          </div>
          <div className="grid grid-4" style={{ gap: 12 }}>
            {watchlistProjects.map(p => (
              <Link key={p.id} to={`/project/${p.id}`} className="card" style={{ padding: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{p.name.split('–')[0].trim()}</div>
                  <ScoreRing score={p.qualityScore} size={40} stroke={4} />
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)', marginTop: 8 }}>{p.type}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                  <span className="price-range" style={{ fontSize: '0.8rem' }}>${p.estimatedPrice.min}–${p.estimatedPrice.max}</span>
                  <RiskBadge level={p.riskLabel} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}

export function DashboardWatchlist() {
  const watchlistProjects = mockProjects.filter(p => mockWatchlist.includes(p.id));
  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', marginBottom: 24 }}>Watchlist</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {watchlistProjects.map(p => (
          <Link key={p.id} to={`/project/${p.id}`} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 20 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <ScoreRing score={p.qualityScore} size={48} stroke={4} />
              <div><div style={{ fontWeight: 600 }}>{p.name}</div><div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{p.type} · {p.state}</div></div>
            </div>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <span className="price-range">${p.estimatedPrice.min}–${p.estimatedPrice.max}</span>
              <RiskBadge level={p.riskLabel} />
              <ChevronRight size={16} style={{ color: 'var(--gray-400)' }} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function DashboardCompare() {
  const [selected, setSelected] = useState(['p1', 'p2', 'p6']);
  const projects = mockProjects.filter(p => selected.includes(p.id));
  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', marginBottom: 24 }}>Compare Credits</h1>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Attribute</th>{projects.map(p => <th key={p.id}>{p.name.split('–')[0].trim()}</th>)}</tr></thead>
          <tbody>
            {[
              ['Quality Score', p => <span style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--green-700)' }}>{p.qualityScore}</span>],
              ['Grade', p => { const g = getGrade(p.qualityScore); return <span style={{ padding: '2px 10px', borderRadius: 12, background: g.bg, color: g.color, fontWeight: 700, fontSize: '0.8rem' }}>{g.label}</span>; }],
              ['Risk', p => <RiskBadge level={p.riskLabel} />],
              ['Price Range', p => `$${p.estimatedPrice.min}–$${p.estimatedPrice.max}`],
              ['Type', p => p.type],
              ['Registry', p => p.registry],
              ['Methodology', p => p.methodology],
              ['State', p => p.state],
              ['Vintage', p => p.vintage],
              ['Co-Benefits', p => p.coBenefits.slice(0, 3).join(', ')],
              ['Verification', p => p.verificationBody],
              ['Satellite MRV', p => p.satelliteMRV ? '✓ Available' : '—'],
              ['Additionality', p => p.breakdown.additionality],
              ['Permanence', p => p.breakdown.permanence],
              ['Transparency', p => p.breakdown.transparency],
            ].map(([label, render]) => (
              <tr key={label}><td style={{ fontWeight: 500, color: 'var(--gray-600)' }}>{label}</td>
                {projects.map(p => <td key={p.id}>{typeof render === 'function' ? render(p) : render}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function getGrade(score) {
  if (score >= 90) return { label: 'AAA', color: '#0d6b3d', bg: '#e6f5ed' };
  if (score >= 80) return { label: 'AA', color: '#1a8a52', bg: '#edf7f1' };
  if (score >= 70) return { label: 'A', color: '#2d9d5e', bg: '#f0f9f3' };
  if (score >= 60) return { label: 'BBB', color: '#7aab5e', bg: '#f5f9f0' };
  return { label: 'BB', color: '#b8a33e', bg: '#faf6e6' };
}

export function DashboardPortfolio() {
  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', marginBottom: 24 }}>Portfolio</h1>
      <div className="grid grid-3" style={{ gap: 16, marginBottom: 24 }}>
        <div className="card card-green" style={{ padding: 24 }}>
          <div className="text-muted" style={{ fontSize: '0.8rem' }}>Shortlisted Credits</div>
          <div style={{ fontSize: '2rem', fontWeight: 800 }}>4</div>
        </div>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>Active Inquiries</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--green-700)' }}>2</div>
        </div>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>Bookmarked Comparisons</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--green-700)' }}>1</div>
        </div>
      </div>
      <div className="card" style={{ padding: 24 }}>
        <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>Purchase Intent Status (Demo)</h3>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Project</th><th>Status</th><th>Volume</th><th>Date</th></tr></thead>
            <tbody>
              <tr><td>Rice Methane Reduction – Punjab</td><td><span className="tag tag-green">In Progress</span></td><td>5,000 credits</td><td>Apr 20, 2025</td></tr>
              <tr><td>Mangrove Restoration – Gujarat</td><td><span className="tag tag-amber">Pending Review</span></td><td>2,000 credits</td><td>Apr 22, 2025</td></tr>
              <tr><td>Agroforestry – Maharashtra</td><td><span className="tag">Completed</span></td><td>3,000 credits</td><td>Mar 15, 2025</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
