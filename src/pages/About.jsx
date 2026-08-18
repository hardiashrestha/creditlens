import { FadeIn, SectionHeader } from '../components/ui';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Shield, Globe, BarChart3, Satellite, Users, Zap } from 'lucide-react';

export default function About() {
  return (
    <main style={{ background: 'var(--white)' }}>
      {/* Hero */}
      <section style={{ padding: '80px 0 60px', background: 'linear-gradient(180deg, var(--green-50), var(--white))' }}>
        <div className="container" style={{ maxWidth: 800, textAlign: 'center' }}>
          <FadeIn>
            <span className="demo-badge">Our Vision</span>
            <h1 style={{ fontSize: '2.8rem', marginTop: 16 }}>Trust as infrastructure for <span style={{ color: 'var(--green-600)' }}>carbon markets</span></h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--gray-500)', marginTop: 20, lineHeight: 1.8 }}>
              CreditLens is building the intelligence layer that carbon markets need — transparent quality screening,
              structured listings, and data-driven discovery to help every participant make confident decisions.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
            <FadeIn>
              <div>
                <h2 style={{ fontSize: '1.8rem', marginBottom: 16 }}>Our Mission</h2>
                <p style={{ fontSize: '1rem', color: 'var(--gray-600)', lineHeight: 1.8 }}>
                  To make carbon credit quality transparent, accessible, and actionable — so that every ton of carbon
                  reduced or removed can be trusted, valued, and scaled.
                </p>
                <p style={{ fontSize: '1rem', color: 'var(--gray-600)', lineHeight: 1.8, marginTop: 16 }}>
                  We believe the carbon market's biggest challenge isn't supply or demand — it's trust. Without
                  standardized quality intelligence, buyers hesitate, developers struggle, and the market underperforms
                  its climate potential.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div>
                <h2 style={{ fontSize: '1.8rem', marginBottom: 16 }}>Why Now</h2>
                <p style={{ fontSize: '1rem', color: 'var(--gray-600)', lineHeight: 1.8 }}>
                  India's voluntary carbon market is at an inflection point. With growing corporate climate commitments,
                  evolving regulations, and increasing global demand for high-integrity credits, the need for quality
                  infrastructure has never been more urgent.
                </p>
                <p style={{ fontSize: '1rem', color: 'var(--gray-600)', lineHeight: 1.8, marginTop: 16 }}>
                  Satellite technology, AI capabilities, and digital infrastructure have converged to make real-time
                  quality monitoring and intelligent screening possible at scale.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Why India */}
      <section className="section" style={{ background: 'var(--sage-50)' }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <FadeIn>
            <SectionHeader title="Why India-First" subtitle="India represents one of the world's largest and fastest-growing pools of carbon credit supply — from agriculture and forestry to industrial efficiency and renewables." center />
            <div className="card card-elevated" style={{ padding: 32 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                {[
                  { title: 'Diverse Project Types', desc: 'From rice methane to mangrove restoration, India hosts a rich variety of nature-based and technology-based carbon projects.' },
                  { title: 'Growing Buyer Demand', desc: 'Indian corporates and global buyers are increasingly seeking high-quality, India-origin credits with verified co-benefits.' },
                  { title: 'Regulatory Momentum', desc: 'India\'s carbon credit trading scheme and evolving climate policies create a foundation for market growth and compliance demand.' },
                  { title: 'Scaling Opportunity', desc: 'Starting with India\'s voluntary market, CreditLens is designed to expand across geographies and eventually serve compliance markets.' },
                ].map((item, i) => (
                  <div key={i} style={{ padding: 16 }}>
                    <h4 style={{ fontSize: '1rem', marginBottom: 8 }}>{item.title}</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', lineHeight: 1.7 }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What We're Building */}
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <FadeIn><SectionHeader tag="Today" title="What CreditLens is building" center /></FadeIn>
          <div className="grid grid-3" style={{ gap: 20 }}>
            {[
              { icon: <Shield size={22}/>, title: 'Quality Screening', desc: 'AI-assisted multi-factor scoring for carbon credits — the CIBIL score for carbon.' },
              { icon: <BarChart3 size={22}/>, title: 'Project Listings', desc: 'Structured, transparent project profiles with standardized quality data.' },
              { icon: <Globe size={22}/>, title: 'Marketplace Discovery', desc: 'Search, compare, and evaluate credits across types, registries, and quality tiers.' },
            ].map((f, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="feature-card" style={{ height: '100%' }}>
                  <div className="feature-icon">{f.icon}</div>
                  <h3 style={{ marginTop: 12, marginBottom: 8 }}>{f.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)' }}>{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Future Vision */}
      <section className="section" style={{ background: 'var(--green-50)' }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <FadeIn><SectionHeader tag="Tomorrow" title="What CreditLens aims to build" subtitle="Our long-term vision extends across the full carbon market value chain." center /></FadeIn>
          <div className="grid grid-2" style={{ gap: 16 }}>
            {[
              { icon: <Satellite size={20}/>, title: 'Satellite MRV Intelligence', desc: 'Geospatial monitoring, NDVI tracking, anomaly detection, and land cover analysis for project verification.', tag: 'Pilot' },
              { icon: <BarChart3 size={20}/>, title: 'Quality Benchmarking', desc: 'Market-wide quality benchmarks, rating engine, and comparative analytics across project categories.' },
              { icon: <Users size={20}/>, title: 'Project Discovery Network', desc: 'Buyer-developer matching, workflow automation, and integrated due diligence tools.' },
              { icon: <Zap size={20}/>, title: 'Market Analytics', desc: 'Pricing trends, supply-demand intelligence, vintage analysis, and market forecasting.' },
              { icon: <Shield size={20}/>, title: 'Compliance Readiness', desc: 'Tools and frameworks to help projects and buyers prepare for emerging compliance carbon markets.' },
              { icon: <Globe size={20}/>, title: 'Registry & API Integrations', desc: 'Direct integrations with major registries and open API access for ecosystem partners.' },
            ].map((f, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="card" style={{ display: 'flex', gap: 16, padding: 20, height: '100%' }}>
                  <div className="feature-icon" style={{ flexShrink: 0 }}>{f.icon}</div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <h4 style={{ fontSize: '0.95rem' }}>{f.title}</h4>
                      {f.tag && <span className="demo-badge pilot">{f.tag}</span>}
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)', lineHeight: 1.6 }}>{f.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--green-700), var(--green-600))' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <FadeIn>
            <h2 style={{ color: 'white', fontSize: '2rem' }}>Interested in CreditLens?</h2>
            <p style={{ color: 'rgba(255,255,255,.7)', marginTop: 12, fontSize: '1.05rem' }}>
              Explore our demo platform or get in touch to learn more about our vision.
            </p>
            <div style={{ marginTop: 32, display: 'flex', gap: 12, justifyContent: 'center' }}>
              <Link to="/login" className="btn btn-lg" style={{ background: 'white', color: 'var(--green-700)' }}>Try Demo <ArrowRight size={16}/></Link>
              <a href="mailto:hello@creditlens.demo" className="btn btn-lg" style={{ border: '1.5px solid rgba(255,255,255,.3)', color: 'white' }}>Contact Us</a>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
