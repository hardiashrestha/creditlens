import { Link, Outlet, useLocation } from 'react-router-dom';
import { mockProjects, mockUsers, mockAlerts, mockAdminActions, mockSatelliteObservations } from '../data/mockData';
import { FadeIn, ScoreRing, AnimatedCounter, RiskBadge } from '../components/ui';
import { LayoutDashboard, CheckCircle, FileText, Shield, Satellite, Users, Settings, AlertTriangle, Clock, Eye } from 'lucide-react';
import { useState } from 'react';

function AdminSidebar() {
  const loc = useLocation();
  const links = [
    { to: '/admin', icon: <LayoutDashboard size={18}/>, label: 'Overview', exact: true },
    { to: '/admin/approvals', icon: <CheckCircle size={18}/>, label: 'Approvals' },
    { to: '/admin/listings', icon: <FileText size={18}/>, label: 'Listings' },
    { to: '/admin/scores', icon: <Shield size={18}/>, label: 'Scores' },
    { to: '/admin/mrv', icon: <Satellite size={18}/>, label: 'MRV Alerts' },
    { to: '/admin/users', icon: <Users size={18}/>, label: 'Users' },
    { to: '/admin/settings', icon: <Settings size={18}/>, label: 'Settings' },
  ];
  return (
    <div className="sidebar">
      <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 12, padding: '0 14px' }}>Admin Portal</div>
      {links.map(l => (
        <Link key={l.to} to={l.to} className={`sidebar-link ${l.exact ? loc.pathname === l.to ? 'active' : '' : loc.pathname.startsWith(l.to) ? 'active' : ''}`}>
          {l.icon} {l.label}
        </Link>
      ))}
    </div>
  );
}

export function AdminLayout() {
  return (<><AdminSidebar /><div className="main-with-sidebar"><Outlet /></div></>);
}

export function AdminHome() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 32 }}>
        <div><h1 style={{ fontSize: '1.6rem' }}>Admin Overview</h1><p style={{ color: 'var(--gray-500)', fontSize: '0.9rem' }}>Platform management dashboard.</p></div>
        <span className="demo-badge">Demo Admin</span>
      </div>
      <div className="grid grid-4" style={{ gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Total Projects', value: mockProjects.length, color: 'var(--green-700)', icon: <FileText size={18}/> },
          { label: 'Registered Users', value: mockUsers.length, color: 'var(--green-600)', icon: <Users size={18}/> },
          { label: 'Pending Approvals', value: 2, color: 'var(--amber-500)', icon: <Clock size={18}/> },
          { label: 'MRV Alerts', value: mockSatelliteObservations.filter(s => s.anomalyDetected).length, color: 'var(--red-500)', icon: <AlertTriangle size={18}/> },
        ].map((s, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div className="card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>{s.label}</span>
                <span style={{ color: s.color }}>{s.icon}</span>
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: s.color }}><AnimatedCounter value={s.value} /></div>
            </div>
          </FadeIn>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        <FadeIn>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>Recent Admin Actions</h3>
            {mockAdminActions.map(a => (
              <div key={a.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--gray-100)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{a.action}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{a.date}</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: 2 }}>{a.notes}</div>
              </div>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>Marketplace Analytics (Demo)</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[['Total Volume', '3.2M credits'], ['Avg Score', '79/100'], ['Active Buyers', '18'], ['Growth', '+24% MoM']].map(([k, v]) => (
                <div key={k} style={{ padding: 16, background: 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--gray-500)' }}>{k}</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--green-700)' }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>

      <FadeIn delay={0.2}>
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>Featured Listings Management</h3>
          <div className="grid grid-4" style={{ gap: 12 }}>
            {mockProjects.filter(p => p.featured).map(p => (
              <div key={p.id} style={{ padding: 16, background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{p.name.split('–')[0].trim()}</div>
                  <ScoreRing score={p.qualityScore} size={36} stroke={3} />
                </div>
                <div style={{ marginTop: 8, display: 'flex', gap: 6 }}>
                  <button className="btn btn-ghost btn-sm" style={{ fontSize: '0.7rem' }}>Unfeature</button>
                  <button className="btn btn-ghost btn-sm" style={{ fontSize: '0.7rem' }}>Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}

export function AdminApprovals() {
  const [statuses, setStatuses] = useState({});
  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', marginBottom: 24 }}>Project Approvals</h1>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Project</th><th>Developer</th><th>Score</th><th>Risk</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {mockProjects.map(p => (
              <tr key={p.id}>
                <td><span style={{ fontWeight: 600 }}>{p.name}</span></td>
                <td>{p.developer}</td>
                <td style={{ fontWeight: 700, color: 'var(--green-700)' }}>{p.qualityScore}</td>
                <td><RiskBadge level={p.riskLabel} /></td>
                <td><span className={`tag ${statuses[p.id] === 'approved' ? 'tag-green' : statuses[p.id] === 'rejected' ? 'tag-red' : 'tag-amber'}`}>{statuses[p.id] || 'Active'}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button onClick={() => setStatuses(s => ({...s, [p.id]: 'approved'}))} className="btn btn-primary btn-sm" style={{ fontSize: '0.7rem' }}>Approve</button>
                    <button onClick={() => setStatuses(s => ({...s, [p.id]: 'rejected'}))} className="btn btn-ghost btn-sm" style={{ fontSize: '0.7rem', color: 'var(--red-500)' }}>Reject</button>
                    <button className="btn btn-ghost btn-sm" style={{ fontSize: '0.7rem' }}>Flag</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminListings() {
  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', marginBottom: 24 }}>Listings Moderation</h1>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Project</th><th>Type</th><th>Registry</th><th>Score</th><th>Featured</th><th>Actions</th></tr></thead>
          <tbody>
            {mockProjects.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 600 }}>{p.name}</td><td>{p.type}</td>
                <td><span className="tag">{p.registry}</span></td>
                <td style={{ fontWeight: 700, color: 'var(--green-700)' }}>{p.qualityScore}</td>
                <td>{p.featured ? <span className="tag tag-green">Yes</span> : <span className="tag">No</span>}</td>
                <td><div style={{ display: 'flex', gap: 4 }}><button className="btn btn-ghost btn-sm"><Eye size={14}/></button><button className="btn btn-ghost btn-sm">Edit</button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminScores() {
  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', marginBottom: 24 }}>Quality Scoring Review</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {mockProjects.map(p => (
          <div key={p.id} className="card" style={{ display: 'grid', gridTemplateColumns: '48px 1fr 2fr auto', gap: 20, alignItems: 'center', padding: 20 }}>
            <ScoreRing score={p.qualityScore} size={48} stroke={4} />
            <div><div style={{ fontWeight: 600 }}>{p.name}</div><div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{p.type}</div></div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {Object.entries(p.breakdown).slice(0, 4).map(([k, v]) => (
                <div key={k} style={{ fontSize: '0.7rem' }}><span style={{ color: 'var(--gray-400)' }}>{k}: </span><span style={{ fontWeight: 600 }}>{v}</span></div>
              ))}
            </div>
            <button className="btn btn-secondary btn-sm">Review</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminMRV() {
  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', marginBottom: 24 }}>Satellite MRV Alerts</h1>
      {mockSatelliteObservations.map(s => (
        <div key={s.id} className="card" style={{ padding: 20, marginBottom: 12, borderLeft: s.anomalyDetected ? '3px solid var(--amber-500)' : '3px solid var(--green-500)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ fontWeight: 600 }}>{s.projectName}</div>
            <span className={`tag ${s.anomalyDetected ? 'tag-amber' : 'tag-green'}`}>{s.anomalyDetected ? 'Anomaly' : 'Normal'}</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--gray-600)', marginBottom: 8 }}>{s.observations}</p>
          <div style={{ display: 'flex', gap: 16, fontSize: '0.8rem', color: 'var(--gray-500)' }}>
            <span>NDVI: {s.ndviScore}</span><span>Confidence: {s.confidence}%</span><span>Date: {s.date}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function AdminUsers() {
  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', marginBottom: 24 }}>User Management</h1>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Company</th><th>Actions</th></tr></thead>
          <tbody>
            {mockUsers.map(u => (
              <tr key={u.id}>
                <td style={{ fontWeight: 600 }}>{u.name}</td><td>{u.email}</td>
                <td><span className={`tag ${u.role === 'admin' ? 'tag-blue' : u.role === 'buyer' ? 'tag-green' : 'tag-amber'}`}>{u.role}</span></td>
                <td>{u.company}</td>
                <td><button className="btn btn-ghost btn-sm">Manage</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminSettings() {
  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', marginBottom: 24 }}>Settings</h1>
      <div className="card" style={{ padding: 32, maxWidth: 600 }}>
        <h3 style={{ fontSize: '1rem', marginBottom: 20 }}>Platform Configuration</h3>
        {['Platform Name', 'Support Email', 'Default Score Threshold', 'Featured Projects Limit'].map((label, i) => (
          <div key={i} className="input-group" style={{ marginBottom: 16 }}>
            <label>{label}</label>
            <input className="input" defaultValue={i === 0 ? 'CreditLens' : i === 1 ? 'admin@creditlens.demo' : i === 2 ? '60' : '6'} />
          </div>
        ))}
        <button className="btn btn-primary">Save Settings</button>
        <p style={{ fontSize: '0.7rem', color: 'var(--gray-400)', marginTop: 12 }}>Demo settings – no actual persistence.</p>
      </div>
    </div>
  );
}
