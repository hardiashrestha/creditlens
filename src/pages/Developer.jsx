import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockProjects, mockInquiries } from '../data/mockData';
import { FadeIn, ScoreRing, AnimatedCounter } from '../components/ui';
import { LayoutDashboard, FileText, Inbox, Upload, CheckCircle, Clock, Settings } from 'lucide-react';

function DevSidebar() {
  const loc = useLocation();
  const links = [
    { to: '/developer', icon: <LayoutDashboard size={18}/>, label: 'Overview', exact: true },
    { to: '/developer/listings', icon: <FileText size={18}/>, label: 'My Listings' },
    { to: '/developer/inbox', icon: <Inbox size={18}/>, label: 'Buyer Inbox' },
    { to: '/developer/upload', icon: <Upload size={18}/>, label: 'New Project' },
  ];
  return (
    <div className="sidebar">
      <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 12, padding: '0 14px' }}>Developer Portal</div>
      {links.map(l => (
        <Link key={l.to} to={l.to} className={`sidebar-link ${l.exact ? (loc.pathname === l.to ? 'active' : '') : loc.pathname.startsWith(l.to) ? 'active' : ''}`}>
          {l.icon} {l.label}
        </Link>
      ))}
    </div>
  );
}

export function DeveloperLayout() {
  return (<><DevSidebar /><div className="main-with-sidebar"><Outlet /></div></>);
}

export function DeveloperHome() {
  const { user } = useAuth();
  const myProjects = mockProjects.filter(p => p.developer === user?.company || true).slice(0, 4);
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: '1.6rem' }}>Developer Dashboard</h1>
        <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem' }}>Manage your carbon project listings.</p>
      </div>
      <div className="grid grid-4" style={{ gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Active Listings', value: 3, icon: <CheckCircle size={18}/> },
          { label: 'Pending Review', value: 1, icon: <Clock size={18}/> },
          { label: 'Buyer Inquiries', value: 4, icon: <Inbox size={18}/> },
          { label: 'Avg Quality Score', value: 85, icon: <Settings size={18}/> },
        ].map((s, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div className="card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>{s.label}</span>
                <span style={{ color: 'var(--green-600)' }}>{s.icon}</span>
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--green-700)' }}><AnimatedCounter value={s.value} /></div>
            </div>
          </FadeIn>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        <FadeIn>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>Your Projects</h3>
            {myProjects.map(p => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--gray-100)' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <ScoreRing score={p.qualityScore} size={40} stroke={3} />
                  <div><div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{p.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>{p.type}</div></div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span className="tag tag-green">Active</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{p.buyerInterest} inquiries</span>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="card" style={{ padding: 24, marginBottom: 20 }}>
            <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>Quality Feedback</h3>
            <div style={{ textAlign: 'center', marginBottom: 16 }}><ScoreRing score={85} size={80} stroke={7} /></div>
            <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', textAlign: 'center' }}>Average listing health score across your projects.</p>
          </div>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: '1rem', marginBottom: 12 }}>Document Checklist</h3>
            {['Project Design Document', 'Validation Report', 'Monitoring Report', 'Verification Statement', 'Stakeholder Consultation'].map((d, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', fontSize: '0.85rem' }}>
                <CheckCircle size={14} style={{ color: i < 3 ? 'var(--green-500)' : 'var(--gray-300)' }} />
                <span style={{ color: i < 3 ? 'var(--gray-700)' : 'var(--gray-400)' }}>{d}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

export function DeveloperListings() {
  const projects = mockProjects.slice(0, 4);
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.4rem' }}>My Listings</h1>
        <Link to="/developer/upload" className="btn btn-primary btn-sm"><Upload size={14}/> New Project</Link>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Project</th><th>Status</th><th>Score</th><th>Inquiries</th><th>Listed</th><th></th></tr></thead>
          <tbody>
            {projects.map(p => (
              <tr key={p.id}>
                <td><span style={{ fontWeight: 600 }}>{p.name}</span><br/><span style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>{p.type}</span></td>
                <td><span className="tag tag-green">Active</span></td>
                <td style={{ fontWeight: 700, color: 'var(--green-700)' }}>{p.qualityScore}</td>
                <td>{p.buyerInterest}</td>
                <td style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>{p.listedDate}</td>
                <td><Link to={`/project/${p.id}`} className="btn btn-ghost btn-sm">View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function DeveloperInbox() {
  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', marginBottom: 24 }}>Buyer Inbox</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {mockInquiries.map(inq => {
          const p = mockProjects.find(p => p.id === inq.projectId);
          return (
            <div key={inq.id} className="card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ fontWeight: 600 }}>{p?.name || 'Project'}</div>
                <span className={`tag ${inq.status === 'pending' ? 'tag-amber' : inq.status === 'responded' ? 'tag-green' : ''}`}>{inq.status}</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', marginBottom: 8 }}>{inq.message}</p>
              <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{inq.date}</div>
              {inq.status === 'pending' && (
                <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                  <button className="btn btn-primary btn-sm">Respond</button>
                  <button className="btn btn-ghost btn-sm">Dismiss</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DeveloperUpload() {
  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', marginBottom: 24 }}>Create New Listing</h1>
      <div className="card" style={{ padding: 32, maxWidth: 700 }}>
        <form onSubmit={e => e.preventDefault()}>
          {[
            ['Project Name', 'text', 'Enter project name'],
            ['Project Type', 'select', null],
            ['State / Region', 'text', 'e.g. Maharashtra'],
            ['Registry', 'select', null],
            ['Methodology', 'text', 'e.g. VM0006'],
            ['Vintage Year', 'text', 'e.g. 2024'],
            ['Total Credits', 'number', 'Estimated total credits'],
            ['Description', 'textarea', 'Describe your project...'],
          ].map(([label, type, placeholder], i) => (
            <div key={i} className="input-group" style={{ marginBottom: 20 }}>
              <label>{label}</label>
              {type === 'textarea' ? <textarea className="input" rows={4} placeholder={placeholder} /> :
               type === 'select' ? <select className="input select"><option>Select...</option></select> :
               <input className="input" type={type} placeholder={placeholder} />}
            </div>
          ))}
          <div style={{ display: 'flex', gap: 12 }}>
            <button type="submit" className="btn btn-primary">Submit for Review</button>
            <button type="button" className="btn btn-secondary">Save Draft</button>
          </div>
        </form>
        <p style={{ fontSize: '0.7rem', color: 'var(--gray-400)', marginTop: 16 }}>Demo form – no actual submission.</p>
      </div>
    </div>
  );
}
