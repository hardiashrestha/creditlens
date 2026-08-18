import { mockProjects, getGrade, QUALITY_GRADES } from '../data/mockData';
import { ScoreRing, ScoreBar, FadeIn, SectionHeader } from '../components/ui';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';

export default function Scores() {
  const sorted = [...mockProjects].sort((a, b) => b.qualityScore - a.qualityScore);
  return (
    <main style={{ background: 'var(--gray-50)', minHeight: '100vh' }}>
      <section style={{ background: 'linear-gradient(180deg, var(--white), var(--green-50))', padding: '48px 0 40px' }}>
        <div className="container">
          <SectionHeader tag="Quality Intelligence" title="CreditLens Quality Scores" subtitle="AI-assisted carbon credit quality screening across multiple dimensions. Like a CIBIL score for carbon credits." />
          <div className="card" style={{ padding: 24, display: 'flex', alignItems: 'flex-start', gap: 16, background: 'var(--green-50)', border: '1px solid var(--green-200)' }}>
            <Info size={20} style={{ color: 'var(--green-600)', flexShrink: 0, marginTop: 2 }} />
            <div><p style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}><strong>CreditLens Score</strong> is a demo representation of AI-assisted carbon credit quality screening. Scores range from 0–100, graded AAA to Watchlist. Each score is broken down by additionality, permanence, methodology confidence, data transparency, co-benefits, issuance quality, and monitoring confidence.</p></div>
          </div>
        </div>
      </section>
      <section className="section-sm">
        <div className="container">
          <div style={{ display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap' }}>
            {Object.values(QUALITY_GRADES).map(g => (
              <div key={g.label} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: g.bg, borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, color: g.color }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: g.color }} />
                {g.label} ({g.min}+)
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {sorted.map((p, i) => (
              <FadeIn key={p.id} delay={i * 0.05}>
                <Link to={`/project/${p.id}`} className="card" style={{ display: 'grid', gridTemplateColumns: '60px 1fr 2fr auto', gap: 24, alignItems: 'center', padding: '20px 24px' }}>
                  <ScoreRing score={p.qualityScore} size={56} stroke={5} />
                  <div>
                    <div style={{ fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{p.type} · {p.state}</div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                    {[['Additionality', p.breakdown.additionality], ['Permanence', p.breakdown.permanence], ['Methodology', p.breakdown.methodology], ['Transparency', p.breakdown.transparency]].map(([k, v]) => (
                      <div key={k}>
                        <div style={{ fontSize: '0.65rem', color: 'var(--gray-400)', marginBottom: 2 }}>{k}</div>
                        <div className="progress-bar" style={{ height: 4 }}><div className="progress-fill" style={{ width: `${v}%`, background: getGrade(v).color }} /></div>
                      </div>
                    ))}
                  </div>
                  <span className={`risk-${p.riskLabel.toLowerCase()}`}>{p.riskLabel}</span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
