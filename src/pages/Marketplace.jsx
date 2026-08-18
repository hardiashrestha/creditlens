import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { mockProjects, projectTypes, registries, riskLabels } from '../data/mockData';
import { ScoreRing, RiskBadge, SectionHeader, FadeIn } from '../components/ui';
import { Search, SlidersHorizontal, Grid3X3, List, ArrowUpDown } from 'lucide-react';

export default function Marketplace() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [registryFilter, setRegistryFilter] = useState('');
  const [riskFilter, setRiskFilter] = useState('');
  const [scoreRange, setScoreRange] = useState([0, 100]);
  const [sortBy, setSortBy] = useState('score');
  const [view, setView] = useState('grid');

  const filtered = useMemo(() => {
    let result = mockProjects.filter(p => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.type.toLowerCase().includes(search.toLowerCase())) return false;
      if (typeFilter && p.type !== typeFilter) return false;
      if (registryFilter && p.registry !== registryFilter) return false;
      if (riskFilter && p.riskLabel !== riskFilter) return false;
      if (p.qualityScore < scoreRange[0] || p.qualityScore > scoreRange[1]) return false;
      return true;
    });
    result.sort((a, b) => sortBy === 'score' ? b.qualityScore - a.qualityScore : sortBy === 'price' ? a.estimatedPrice.min - b.estimatedPrice.min : a.name.localeCompare(b.name));
    return result;
  }, [search, typeFilter, registryFilter, riskFilter, scoreRange, sortBy]);

  return (
    <main style={{ background: 'var(--gray-50)', minHeight: '100vh' }}>
      <section style={{ background: 'var(--white)', borderBottom: '1px solid var(--gray-200)', padding: '40px 0 32px' }}>
        <div className="container">
          <SectionHeader tag="Marketplace" title="Discover carbon credits" subtitle="Search, filter, and compare carbon credits with transparent quality data and AI-powered scoring." />
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: '1 1 300px' }}>
              <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
              <input className="input" placeholder="Search projects, types, regions..." value={search} onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: 40, width: '100%' }} />
            </div>
            <select className="input select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)} style={{ minWidth: 180 }}>
              <option value="">All Project Types</option>
              {projectTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <select className="input select" value={registryFilter} onChange={e => setRegistryFilter(e.target.value)} style={{ minWidth: 160 }}>
              <option value="">All Registries</option>
              {registries.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            <select className="input select" value={riskFilter} onChange={e => setRiskFilter(e.target.value)} style={{ minWidth: 130 }}>
              <option value="">All Risk Levels</option>
              {riskLabels.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            <select className="input select" value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ minWidth: 130 }}>
              <option value="score">Sort by Score</option>
              <option value="price">Sort by Price</option>
              <option value="name">Sort by Name</option>
            </select>
            <div style={{ display: 'flex', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              <button onClick={() => setView('grid')} style={{ padding: '8px 10px', background: view === 'grid' ? 'var(--green-50)' : 'white', color: view === 'grid' ? 'var(--green-700)' : 'var(--gray-400)' }}><Grid3X3 size={16}/></button>
              <button onClick={() => setView('list')} style={{ padding: '8px 10px', background: view === 'list' ? 'var(--green-50)' : 'white', color: view === 'list' ? 'var(--green-700)' : 'var(--gray-400)' }}><List size={16}/></button>
            </div>
          </div>
          <div style={{ marginTop: 12, fontSize: '0.8rem', color: 'var(--gray-500)' }}>
            Showing {filtered.length} of {mockProjects.length} projects <span className="demo-badge" style={{ marginLeft: 8 }}>Sample data</span>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {view === 'grid' ? (
            <div className="grid grid-3" style={{ gap: 20 }}>
              {filtered.map((p, i) => (
                <FadeIn key={p.id} delay={i * 0.05}>
                  <div className="project-card" style={{ height: '100%' }}>
                    <div className="project-card-header">
                      <div><div className="project-name">{p.name}</div><div className="project-type">{p.type}</div></div>
                      <ScoreRing score={p.qualityScore} size={52} stroke={5} />
                    </div>
                    <div className="project-card-body">
                      <div className="project-meta">
                        <span className="tag">{p.registry}</span><span className="tag">{p.state}</span><span className="tag">V{p.vintage}</span>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '4px 0 12px' }}>
                        {p.coBenefits.slice(0, 3).map(c => <span key={c} className="tag tag-green" style={{ fontSize: '0.65rem' }}>{c}</span>)}
                      </div>
                      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div><div style={{ fontSize: '0.7rem', color: 'var(--gray-400)' }}>Est. Price</div><div className="price-range">${p.estimatedPrice.min}–${p.estimatedPrice.max}</div></div>
                        <RiskBadge level={p.riskLabel} />
                      </div>
                    </div>
                    <div className="project-card-footer">
                      <div style={{ display: 'flex', gap: 4 }}>{p.satelliteMRV && <span className="tag tag-blue" style={{ fontSize: '0.6rem' }}>🛰️ MRV</span>}</div>
                      <Link to={`/project/${p.id}`} className="btn btn-secondary btn-sm">View Details</Link>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Project</th><th>Type</th><th>Score</th><th>Risk</th><th>Price Range</th><th>Registry</th><th>Vintage</th><th></th></tr></thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id}>
                      <td><span style={{ fontWeight: 600 }}>{p.name}</span></td>
                      <td>{p.type}</td>
                      <td><span style={{ fontWeight: 700, color: 'var(--green-700)' }}>{p.qualityScore}</span></td>
                      <td><RiskBadge level={p.riskLabel} /></td>
                      <td>${p.estimatedPrice.min}–${p.estimatedPrice.max}</td>
                      <td><span className="tag">{p.registry}</span></td>
                      <td>{p.vintage}</td>
                      <td><Link to={`/project/${p.id}`} className="btn btn-secondary btn-sm">View</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 64, color: 'var(--gray-400)' }}>
              <p style={{ fontSize: '1.2rem', marginBottom: 8 }}>No projects match your filters</p>
              <button onClick={() => { setSearch(''); setTypeFilter(''); setRegistryFilter(''); setRiskFilter(''); }} className="btn btn-secondary">Clear Filters</button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
