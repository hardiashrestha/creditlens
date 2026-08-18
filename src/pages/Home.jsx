import { Link } from 'react-router-dom';
import { AnimatedCounter, ScoreRing, FadeIn, SectionHeader, RiskBadge } from '../components/ui';
import { mockProjects, heroStats, mockMarketStats, getGrade } from '../data/mockData';
import { Shield, Search, BarChart3, Satellite, AlertTriangle, GitCompare, ArrowRight, Leaf, Building2, Users, TrendingUp, Globe } from 'lucide-react';

export default function Home() {
  const featured = mockProjects.filter(p => p.featured);
  return (
    <main>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div className="hero-content animate-slide">
            <span className="demo-badge" style={{ marginBottom: 16 }}>✦ Demo Product Preview</span>
            <h1>AI-powered carbon credit <span className="highlight">quality screening</span>, listing &amp; marketplace</h1>
            <p>CreditLens helps climate buyers and project developers evaluate, discover, and transact high-quality carbon credits with confidence.</p>
            <div className="hero-buttons">
              <Link to="/marketplace" className="btn btn-primary btn-lg">Explore Marketplace <ArrowRight size={18}/></Link>
              <Link to="/scores" className="btn btn-secondary btn-lg">See Quality Scores</Link>
            </div>
          </div>
          <div style={{ position: 'relative' }} className="animate-fade">
            {/* Hero Visual: Mock Dashboard Preview */}
            <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', padding: 24, border: '1px solid var(--gray-200)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <div><span style={{ fontSize: '0.7rem', color: 'var(--gray-400)' }}>CREDITLENS SCORE</span>
                  <h3 style={{ fontSize: '1.1rem' }}>Rice Methane Reduction</h3></div>
                <ScoreRing score={92} size={72} stroke={6} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
                {[['Additionality', 94], ['Permanence', 88], ['Methodology', 95], ['Transparency', 90]].map(([k,v]) => (
                  <div key={k} style={{ padding: '8px 12px', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--gray-500)' }}>{k}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                      <div className="progress-bar" style={{ flex: 1, height: 4 }}>
                        <div className="progress-fill" style={{ width: `${v}%`, background: getGrade(v).color }} />
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: getGrade(v).color }}>{v}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span className="tag tag-green">Low Risk</span>
                <span className="tag">Verra (VCS)</span>
                <span className="tag">Punjab, India</span>
                <span className="tag">Vintage 2024</span>
              </div>
            </div>
            {/* Floating cards */}
            <div style={{ position: 'absolute', top: -20, right: -20, background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: '12px 16px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--green-200)', animation: 'float 4s ease-in-out infinite' }}>
              <div style={{ fontSize: '0.65rem', color: 'var(--gray-500)' }}>AI Confidence</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--green-700)' }}>96%</div>
            </div>
            <div style={{ position: 'absolute', bottom: -16, left: -16, background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: '10px 14px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--green-200)', animation: 'float 5s ease-in-out infinite .5s' }}>
              <div style={{ fontSize: '0.65rem', color: 'var(--gray-500)' }}>🛰️ Satellite MRV</div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--green-700)' }}>Active monitoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Metrics Strip ── */}
      <section style={{ background: 'var(--white)', borderBottom: '1px solid var(--gray-200)' }}>
        <div className="container">
          <div className="metrics-strip">
            {heroStats.map((s, i) => (
              <div className="metric-item" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="metric-value"><AnimatedCounter value={s.value} />{s.suffix}</div>
                <div className="metric-label">{s.label}</div>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', fontSize: '0.7rem', color: 'var(--gray-400)', paddingBottom: 16 }}>* Sample demo data for prototype showcase</p>
        </div>
      </section>

      {/* ── Problem Section ── */}
      <section className="section" style={{ background: 'var(--sage-50)' }}>
        <div className="container">
          <FadeIn><SectionHeader tag="The Problem" title="Carbon markets need a trust layer" subtitle="Today's voluntary carbon markets face critical transparency and quality challenges that undermine buyer confidence and project integrity." center /></FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
            {[
              { icon: <AlertTriangle size={20}/>, title: 'Opaque Quality', desc: 'No standardized, accessible way to evaluate credit quality before purchase. Buyers rely on fragmented, manual due diligence.' },
              { icon: <Search size={20}/>, title: 'Fragmented Discovery', desc: 'Credits are scattered across registries with no unified marketplace for comparing, filtering, or benchmarking projects.' },
              { icon: <Shield size={20}/>, title: 'Trust Deficit', desc: 'Greenwashing risks, verification gaps, and limited monitoring erode confidence in the entire carbon credit ecosystem.' },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div className="card" style={{ padding: 28, height: '100%' }}>
                  <div className="feature-icon" style={{ background: i === 2 ? 'var(--red-100)' : 'var(--green-100)', color: i === 2 ? 'var(--red-500)' : 'var(--green-700)' }}>{item.icon}</div>
                  <h3 style={{ fontSize: '1.05rem', margin: '16px 0 8px' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="section">
        <div className="container">
          <FadeIn><SectionHeader tag="How It Works" title="From project to trusted credit" subtitle="CreditLens creates an end-to-end quality intelligence layer for carbon credits." center /></FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, position: 'relative' }}>
            <div style={{ position: 'absolute', top: 44, left: '12.5%', right: '12.5%', height: 2, background: 'linear-gradient(90deg, var(--green-200), var(--green-500), var(--green-200))', zIndex: 0 }} />
            {[
              { n: '01', title: 'Projects Onboarded', desc: 'Carbon projects submit documentation and metadata for screening', icon: <Leaf size={22}/> },
              { n: '02', title: 'AI Quality Insights', desc: 'CreditLens generates quality scores across multiple dimensions', icon: <BarChart3 size={22}/> },
              { n: '03', title: 'Listed & Compared', desc: 'Projects are listed with transparent quality data for discovery', icon: <GitCompare size={22}/> },
              { n: '04', title: 'Buyers Evaluate', desc: 'Buyers discover, compare, and evaluate credits with confidence', icon: <Users size={22}/> },
            ].map((step, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--green-700)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: '0.8rem', fontWeight: 700, boxShadow: '0 0 0 4px var(--white), 0 0 0 6px var(--green-200)' }}>{step.icon}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--green-600)', fontWeight: 700, marginBottom: 4 }}>STEP {step.n}</div>
                  <h4 style={{ fontSize: '1rem', marginBottom: 6 }}>{step.title}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', maxWidth: 200, margin: '0 auto' }}>{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Core Features ── */}
      <section className="section" style={{ background: 'var(--green-50)' }}>
        <div className="container">
          <FadeIn><SectionHeader tag="Core Features" title="Intelligence tools for carbon markets" center /></FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {[
              { icon: <Shield size={22}/>, title: 'AI Quality Score', desc: 'Multi-factor scoring like CIBIL for carbon credits. Evaluate additionality, permanence, methodology confidence, and more.', tag: 'Signature Feature' },
              { icon: <BarChart3 size={22}/>, title: 'Listing Intelligence', desc: 'Structured project profiles with standardized data, documents, and quality metrics for transparent comparison.' },
              { icon: <Search size={22}/>, title: 'Marketplace Discovery', desc: 'Search, filter, and compare carbon credits across project types, registries, geographies, and quality tiers.' },
              { icon: <Satellite size={22}/>, title: 'Satellite MRV Layer', desc: 'AI-assisted satellite monitoring for vegetation, land cover, and anomaly detection on carbon project sites.', tag: 'Pilot Module' },
              { icon: <AlertTriangle size={22}/>, title: 'Risk Flags', desc: 'Automated risk indicators highlighting concerns around additionality, permanence, methodology, and data quality.' },
              { icon: <GitCompare size={22}/>, title: 'Project Comparison', desc: 'Side-by-side comparison of credits across quality, price, geography, co-benefits, and verification status.' },
            ].map((f, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="feature-card" style={{ height: '100%' }}>
                  <div className="feature-icon">{f.icon}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <h3>{f.title}</h3>
                    {f.tag && <span className={`demo-badge ${f.tag === 'Pilot Module' ? 'pilot' : ''}`}>{f.tag}</span>}
                  </div>
                  <p>{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Credits ── */}
      <section className="section">
        <div className="container">
          <FadeIn><SectionHeader tag="Marketplace Preview" title="Featured carbon credits" subtitle="Explore a curated selection of listed projects with quality scores and transparent data." center /></FadeIn>
          <div className="grid grid-4" style={{ gap: 20 }}>
            {featured.map((p, i) => (
              <FadeIn key={p.id} delay={i * 0.1}>
                <div className="project-card">
                  <div className="project-card-header">
                    <div>
                      <div className="project-name">{p.name}</div>
                      <div className="project-type">{p.type}</div>
                    </div>
                    <ScoreRing score={p.qualityScore} size={52} stroke={5} />
                  </div>
                  <div className="project-card-body">
                    <div className="project-meta">
                      <span className="tag">{p.registry}</span>
                      <span className="tag">{p.state}</span>
                      <span className="tag">V{p.vintage}</span>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '4px 0 12px' }}>
                      {p.coBenefits.slice(0, 3).map(c => <span key={c} className="tag tag-green" style={{ fontSize: '0.65rem' }}>{c}</span>)}
                    </div>
                    <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--gray-400)' }}>Est. Price</div>
                        <div className="price-range">${p.estimatedPrice.min}–${p.estimatedPrice.max}</div>
                      </div>
                      <RiskBadge level={p.riskLabel} />
                    </div>
                  </div>
                  <div className="project-card-footer">
                    <span style={{ fontSize: '0.7rem', color: 'var(--gray-400)' }}>Sample project</span>
                    <Link to={`/project/${p.id}`} className="btn btn-secondary btn-sm">View Details</Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link to="/marketplace" className="btn btn-primary">View Full Marketplace <ArrowRight size={16}/></Link>
          </div>
        </div>
      </section>

      {/* ── Satellite MRV Showcase ── */}
      <section className="section" style={{ background: 'var(--gray-900)' }}>
        <div className="container">
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <span className="demo-badge pilot">Pilot Module – Demo Only</span>
              <h2 style={{ fontSize: '2.2rem', color: 'white', marginTop: 12 }}>Satellite MRV Intelligence</h2>
              <p style={{ color: 'var(--gray-400)', marginTop: 12, maxWidth: 600, margin: '12px auto 0', fontSize: '1.05rem' }}>
                AI-assisted satellite monitoring for project verification, vegetation tracking, and anomaly detection.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="mrv-map">
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                    <div><span style={{ fontSize: '0.7rem', color: 'var(--green-400)', fontWeight: 600 }}>PROJECT BOUNDARY</span>
                      <h3 style={{ color: 'white', fontSize: '1.1rem' }}>Agroforestry Project – Maharashtra</h3></div>
                    <span className="demo-badge pilot">Demo</span>
                  </div>
                  {/* Mock map grid */}
                  <div style={{ background: 'rgba(45,157,94,.1)', border: '1px solid rgba(45,157,94,.3)', borderRadius: 'var(--radius-lg)', height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, transparent, transparent 29px, rgba(45,157,94,.1) 30px), repeating-linear-gradient(90deg, transparent, transparent 29px, rgba(45,157,94,.1) 30px)' }} />
                    <div style={{ position: 'absolute', top: '20%', left: '30%', width: '45%', height: '55%', border: '2px dashed var(--green-400)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontSize: '0.7rem', color: 'var(--green-400)', fontWeight: 600 }}>3,200 ha Project Zone</span>
                    </div>
                    <div style={{ position: 'absolute', bottom: 10, right: 10, fontSize: '0.6rem', color: 'rgba(255,255,255,.3)' }}>19.2°N, 73.2°E</div>
                    {/* Anomaly dot */}
                    <div style={{ position: 'absolute', top: '60%', left: '65%', width: 12, height: 12, borderRadius: '50%', background: 'var(--amber-500)', animation: 'pulse 2s infinite', boxShadow: '0 0 8px var(--amber-500)' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    { label: 'NDVI Score', value: '0.65', color: 'var(--green-400)' },
                    { label: 'Confidence', value: '78%', color: 'var(--green-400)' },
                    { label: 'Cloud Cover', value: '28%', color: 'var(--gray-400)' },
                    { label: 'Trend', value: 'Declining ↓', color: 'var(--amber-500)' },
                  ].map((m, i) => (
                    <div key={i} style={{ background: 'rgba(255,255,255,.05)', borderRadius: 'var(--radius-md)', padding: '12px 16px', border: '1px solid rgba(255,255,255,.08)' }}>
                      <div style={{ fontSize: '0.65rem', color: 'var(--gray-400)', fontWeight: 600 }}>{m.label}</div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 700, color: m.color }}>{m.value}</div>
                    </div>
                  ))}
                  <div style={{ background: 'rgba(245,158,11,.1)', border: '1px solid rgba(245,158,11,.3)', borderRadius: 'var(--radius-md)', padding: 12 }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--amber-500)' }}>⚠ Anomaly Alert</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)', marginTop: 4 }}>Vegetation loss detected in SE sector</div>
                  </div>
                </div>
              </div>
              <p style={{ fontSize: '0.65rem', color: 'var(--gray-500)', marginTop: 16, textAlign: 'center' }}>
                ⓘ AI-assisted satellite MRV demo. Not a final verification output. Pilot feature for showcase purposes.
              </p>
            </div>
          </FadeIn>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link to="/satellite-mrv" className="btn btn-secondary" style={{ borderColor: 'rgba(255,255,255,.2)', color: 'white' }}>Explore MRV Module <ArrowRight size={16}/></Link>
          </div>
        </div>
      </section>

      {/* ── Use Cases ── */}
      <section className="section">
        <div className="container">
          <FadeIn><SectionHeader tag="Use Cases" title="Built for the carbon market ecosystem" center /></FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {[
              { icon: <Building2 size={22}/>, title: 'Carbon Credit Buyers', desc: 'Screen credit quality, compare listings, discover high-integrity projects, and make informed procurement decisions.' },
              { icon: <Leaf size={22}/>, title: 'Project Developers', desc: 'List projects with transparent quality data, attract buyer interest, and manage your carbon project portfolio.' },
              { icon: <Users size={22}/>, title: 'ESG Consultancies', desc: 'Access quality intelligence for client advisory, portfolio construction, and carbon market due diligence.' },
              { icon: <TrendingUp size={22}/>, title: 'Aggregators', desc: 'Evaluate project pipelines, benchmark quality across portfolios, and identify high-value credit opportunities.' },
              { icon: <Globe size={22}/>, title: 'Future Compliance', desc: 'Prepare for evolving compliance markets with quality benchmarks, registry integrations, and monitoring tools.', tag: 'Future' },
            ].map((uc, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="card" style={{ padding: 28, height: '100%' }}>
                  <div className="feature-icon">{uc.icon}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '16px 0 8px' }}>
                    <h3 style={{ fontSize: '1.05rem' }}>{uc.title}</h3>
                    {uc.tag && <span className="demo-badge coming-soon">{uc.tag}</span>}
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', lineHeight: 1.7 }}>{uc.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Roadmap ── */}
      <section className="section" style={{ background: 'var(--sage-50)' }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <FadeIn><SectionHeader tag="Roadmap" title="Building the future of carbon quality" center /></FadeIn>
          <div style={{ position: 'relative' }}>
            {[
              { phase: 'P1', title: 'Quality Screening & Listings', desc: 'AI-powered quality scores, project listings, and marketplace foundation.', status: 'Demo / Prototype Stage', active: true },
              { phase: 'P2', title: 'Marketplace & Partner Onboarding', desc: 'Expanded marketplace with buyer-developer workflows, partner integrations, and enhanced discovery.' },
              { phase: 'P3', title: 'Satellite MRV Pilot', desc: 'Satellite-based monitoring, NDVI tracking, anomaly detection, and geospatial intelligence layer.' },
              { phase: 'P4', title: 'Market Intelligence & Compliance', desc: 'Deep analytics, compliance readiness tools, rating engine, API access, and registry integrations.' },
            ].map((r, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div className="roadmap-item">
                  {i < 3 && <div className="roadmap-line" />}
                  <div className={`roadmap-dot ${r.active ? 'active' : ''}`}>{r.phase}</div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '1.05rem', marginBottom: 4 }}>{r.title}</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', lineHeight: 1.6 }}>{r.desc}</p>
                    {r.status && <span className="demo-badge" style={{ marginTop: 8 }}>{r.status}</span>}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--green-700), var(--green-600))' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <FadeIn>
            <h2 style={{ color: 'white', fontSize: '2rem' }}>Ready to explore carbon credit quality?</h2>
            <p style={{ color: 'rgba(255,255,255,.7)', marginTop: 12, fontSize: '1.05rem' }}>
              Sign in to the demo platform and explore the marketplace, quality scores, and satellite MRV intelligence.
            </p>
            <div style={{ marginTop: 32, display: 'flex', gap: 12, justifyContent: 'center' }}>
              <Link to="/login" className="btn btn-lg" style={{ background: 'white', color: 'var(--green-700)' }}>Get Started</Link>
              <Link to="/about" className="btn btn-lg" style={{ border: '1.5px solid rgba(255,255,255,.3)', color: 'white' }}>Learn More</Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
