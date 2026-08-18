import { useParams, Link } from 'react-router-dom';
import { mockProjects, mockSatelliteObservations, priceHistory, getGrade } from '../data/mockData';
import { ScoreRing, ScoreBar, RiskBadge, FadeIn } from '../components/ui';
import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { FileText, MapPin, Calendar, Building2, Bookmark, MessageSquare, ArrowLeft, Info, AlertTriangle, Satellite } from 'lucide-react';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = mockProjects.find(p => p.id === id);
  const [tab, setTab] = useState('overview');
  if (!project) return <div className="container section"><h2>Project not found</h2><Link to="/marketplace" className="btn btn-secondary" style={{ marginTop: 16 }}>Back to Marketplace</Link></div>;

  const sat = mockSatelliteObservations.find(s => s.projectId === id);
  const related = mockProjects.filter(p => p.id !== id && p.type === project.type).slice(0, 2);
  const grade = getGrade(project.qualityScore);

  return (
    <main style={{ background: 'var(--gray-50)', minHeight: '100vh' }}>
      <div style={{ background: 'var(--white)', borderBottom: '1px solid var(--gray-200)', padding: '20px 0' }}>
        <div className="container">
          <Link to="/marketplace" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: 12 }}><ArrowLeft size={16}/>Back to Marketplace</Link>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <h1 style={{ fontSize: '1.6rem' }}>{project.name}</h1>
                <span className="demo-badge">Sample Project</span>
              </div>
              <div style={{ display: 'flex', gap: 12, color: 'var(--gray-500)', fontSize: '0.85rem', flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={14}/>{project.state}, {project.country}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={14}/>Vintage {project.vintage}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Building2 size={14}/>{project.developer}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary btn-sm"><Bookmark size={14}/>Add to Shortlist</button>
              <button className="btn btn-primary btn-sm"><MessageSquare size={14}/>Contact Seller</button>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '24px 24px' }}>
        <div className="tabs">
          {['overview', 'quality', 'documents', 'satellite'].map(t => (
            <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)} style={{ textTransform: 'capitalize' }}>{t === 'satellite' ? 'Satellite MRV' : t}</button>
          ))}
        </div>

        {tab === 'overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
            <div>
              <FadeIn>
                <div className="card" style={{ marginBottom: 20 }}>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: 12 }}>Project Summary</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', lineHeight: 1.7 }}>{project.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 16 }}>
                    {project.coBenefits.map(c => <span key={c} className="tag tag-green">{c}</span>)}
                  </div>
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <div className="card" style={{ marginBottom: 20 }}>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: 16 }}>Price History (Demo)</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={priceHistory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-100)" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--gray-300)" />
                      <YAxis tick={{ fontSize: 12 }} stroke="var(--gray-300)" domain={['auto', 'auto']} />
                      <Tooltip />
                      <Line type="monotone" dataKey="price" stroke="var(--green-600)" strokeWidth={2} dot={{ fill: 'var(--green-600)', r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                  <p style={{ fontSize: '0.7rem', color: 'var(--gray-400)', marginTop: 8, textAlign: 'center' }}>* Sample price data for demonstration</p>
                </div>
              </FadeIn>
              {project.riskFlags.length > 0 && (
                <FadeIn delay={0.2}>
                  <div className="card" style={{ borderColor: 'var(--amber-100)' }}>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}><AlertTriangle size={16} style={{ color: 'var(--amber-500)' }}/>Risk Flags</h3>
                    {project.riskFlags.map((f, i) => <div key={i} style={{ padding: '8px 12px', background: 'var(--amber-100)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', marginBottom: 6, color: '#92400e' }}>{f}</div>)}
                  </div>
                </FadeIn>
              )}
            </div>
            <div>
              <FadeIn delay={0.1}>
                <div className="card" style={{ textAlign: 'center', marginBottom: 20, padding: 28 }}>
                  <ScoreRing score={project.qualityScore} size={110} stroke={9} />
                  <div style={{ marginTop: 16, fontSize: '0.85rem', fontWeight: 600, color: grade.color }}>CreditLens Quality Score</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, marginTop: 6 }}>
                    <Info size={12} style={{ color: 'var(--gray-400)' }} />
                    <span style={{ fontSize: '0.7rem', color: 'var(--gray-400)' }}>Demo AI-assisted scoring</span>
                  </div>
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="card" style={{ marginBottom: 20 }}>
                  <h4 style={{ fontSize: '0.9rem', marginBottom: 12 }}>Project Details</h4>
                  {[
                    ['Registry', project.registry], ['Methodology', project.methodology], ['Verification', project.verificationBody],
                    ['Total Credits', project.totalCredits.toLocaleString()], ['Issued', project.issuedCredits.toLocaleString()], ['Retired', project.retiredCredits.toLocaleString()],
                    ['Price Range', `$${project.estimatedPrice.min}–$${project.estimatedPrice.max}`], ['Risk', project.riskLabel], ['Listed', project.listedDate],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--gray-100)', fontSize: '0.8rem' }}>
                      <span style={{ color: 'var(--gray-500)' }}>{k}</span>
                      <span style={{ fontWeight: 600 }}>{v}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>
              <FadeIn delay={0.3}>
                <div className="card">
                  <h4 style={{ fontSize: '0.9rem', marginBottom: 12 }}>Buyer Interest</h4>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--green-700)' }}>{project.buyerInterest}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>active inquiries (demo)</div>
                  <button className="btn btn-primary btn-sm w-full" style={{ marginTop: 12 }}>Request Access</button>
                </div>
              </FadeIn>
            </div>
          </div>
        )}

        {tab === 'quality' && (
          <FadeIn>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <div className="card">
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                  <ScoreRing score={project.qualityScore} size={130} stroke={10} />
                  <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)', marginTop: 12 }}>CreditLens Score is a demo representation of AI-assisted carbon credit quality screening.</p>
                </div>
              </div>
              <div className="card">
                <h3 style={{ fontSize: '1.05rem', marginBottom: 20 }}>Score Breakdown</h3>
                {Object.entries(project.breakdown).map(([k, v]) => (
                  <ScoreBar key={k} label={k.charAt(0).toUpperCase() + k.slice(1).replace(/([A-Z])/g, ' $1')} value={v} />
                ))}
              </div>
            </div>
          </FadeIn>
        )}

        {tab === 'documents' && (
          <FadeIn>
            <div className="card">
              <h3 style={{ fontSize: '1.05rem', marginBottom: 16 }}>Project Documents</h3>
              {project.documents.map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: i % 2 ? 'transparent' : 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
                  <FileText size={18} style={{ color: 'var(--green-600)' }} />
                  <span style={{ flex: 1, fontSize: '0.9rem' }}>{d}</span>
                  <span className="demo-badge">Sample</span>
                  <button className="btn btn-ghost btn-sm">View</button>
                </div>
              ))}
            </div>
          </FadeIn>
        )}

        {tab === 'satellite' && (
          <FadeIn>
            {sat ? (
              <div>
                <div className="mrv-map" style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                    <div><h3 style={{ color: 'white' }}>{project.name}</h3><span style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>Last observation: {sat.date}</span></div>
                    <span className="demo-badge pilot">Pilot Demo</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
                    {[['NDVI', sat.ndviScore], ['Confidence', sat.confidence + '%'], ['Cloud Cover', sat.cloudCover + '%'], ['Trend', sat.ndviTrend]].map(([k, v]) => (
                      <div key={k} style={{ background: 'rgba(255,255,255,.06)', padding: '12px 16px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,.08)' }}>
                        <div style={{ fontSize: '0.65rem', color: 'var(--gray-400)' }}>{k}</div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--green-400)', textTransform: 'capitalize' }}>{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="card">
                  <h4 style={{ marginBottom: 8 }}>Observations</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>{sat.observations}</p>
                  <p style={{ fontSize: '0.7rem', color: 'var(--gray-400)', marginTop: 12 }}>* AI-assisted demo output. Not a final verification.</p>
                </div>
              </div>
            ) : (
              <div className="card" style={{ textAlign: 'center', padding: 64 }}>
                <Satellite size={40} style={{ color: 'var(--gray-300)', marginBottom: 12 }} />
                <h3 style={{ color: 'var(--gray-500)' }}>Satellite MRV not available</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--gray-400)', marginTop: 8 }}>This project type does not currently have satellite monitoring coverage.</p>
              </div>
            )}
          </FadeIn>
        )}

        {/* Related Projects */}
        {related.length > 0 && (
          <div style={{ marginTop: 32 }}>
            <h3 style={{ marginBottom: 16 }}>Related Projects</h3>
            <div className="grid grid-2" style={{ gap: 16 }}>
              {related.map(p => (
                <Link key={p.id} to={`/project/${p.id}`} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div><div style={{ fontWeight: 600 }}>{p.name}</div><div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{p.type} · {p.state}</div></div>
                  <ScoreRing score={p.qualityScore} size={48} stroke={4} />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
