import { mockSatelliteObservations, mockNDVITimeline } from '../data/mockData';
import { FadeIn, SectionHeader } from '../components/ui';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart } from 'recharts';
import { Link } from 'react-router-dom';
import { Satellite, AlertTriangle, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function SatelliteMRV() {
  const [selected, setSelected] = useState(mockSatelliteObservations[0]);
  return (
    <main style={{ background: 'var(--gray-50)', minHeight: '100vh' }}>
      <section style={{ background: 'var(--gray-900)', padding: '48px 0 40px' }}>
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="demo-badge pilot">Pilot Module – Demo Only</span>
            <h1 style={{ color: 'white', fontSize: '2.2rem', marginTop: 12 }}>Satellite MRV Intelligence</h1>
            <p style={{ color: 'var(--gray-400)', marginTop: 12, maxWidth: 640, margin: '12px auto 0', fontSize: '1.05rem' }}>
              AI-assisted satellite monitoring for carbon project verification, vegetation tracking, and anomaly detection.
            </p>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 24 }}>
            {/* Project List */}
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>Monitored Projects</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {mockSatelliteObservations.map(s => (
                  <button key={s.id} onClick={() => setSelected(s)} className="card"
                    style={{ textAlign: 'left', padding: '14px 16px', cursor: 'pointer', border: selected?.id === s.id ? '2px solid var(--green-500)' : '1px solid var(--gray-200)', width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{s.projectName.split('–')[0].trim()}</div>
                      {s.anomalyDetected ? <AlertTriangle size={14} style={{ color: 'var(--amber-500)' }}/> : <CheckCircle size={14} style={{ color: 'var(--green-500)' }}/>}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)', marginTop: 4 }}>NDVI: {s.ndviScore} · Confidence: {s.confidence}%</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Detail Panel */}
            <div>
              {selected && (
                <FadeIn key={selected.id}>
                  <div className="mrv-map" style={{ marginBottom: 20 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                      <div>
                        <span style={{ fontSize: '0.7rem', color: 'var(--green-400)', fontWeight: 600 }}>PROJECT MONITORING</span>
                        <h3 style={{ color: 'white', fontSize: '1.2rem' }}>{selected.projectName}</h3>
                        <span style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>Observed: {selected.date}</span>
                      </div>
                      <span className="demo-badge pilot">Demo</span>
                    </div>
                    {/* Mock map */}
                    <div style={{ background: 'rgba(45,157,94,.08)', border: '1px solid rgba(45,157,94,.25)', borderRadius: 'var(--radius-lg)', height: 180, position: 'relative', overflow: 'hidden', marginBottom: 20 }}>
                      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(45,157,94,.08) 25px), repeating-linear-gradient(90deg, transparent, transparent 24px, rgba(45,157,94,.08) 25px)' }} />
                      <div style={{ position: 'absolute', top: '15%', left: '25%', width: '50%', height: '60%', border: '2px dashed var(--green-400)', borderRadius: 8 }} />
                      {selected.anomalyDetected && <div style={{ position: 'absolute', top: '55%', left: '60%', width: 14, height: 14, borderRadius: '50%', background: 'var(--amber-500)', animation: 'pulse 2s infinite', boxShadow: '0 0 10px var(--amber-500)' }} />}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
                      {[
                        { label: 'NDVI Score', value: selected.ndviScore, color: 'var(--green-400)' },
                        { label: 'Confidence', value: selected.confidence + '%', color: 'var(--green-400)' },
                        { label: 'Cloud Cover', value: selected.cloudCover + '%', color: 'var(--gray-400)' },
                        { label: 'Trend', value: selected.ndviTrend, color: selected.ndviTrend === 'declining' ? 'var(--amber-500)' : 'var(--green-400)' },
                      ].map((m, i) => (
                        <div key={i} style={{ background: 'rgba(255,255,255,.05)', padding: '12px 16px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,.08)' }}>
                          <div style={{ fontSize: '0.65rem', color: 'var(--gray-400)' }}>{m.label}</div>
                          <div style={{ fontSize: '1.1rem', fontWeight: 700, color: m.color, textTransform: 'capitalize' }}>{m.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                    <div className="card">
                      <h4 style={{ marginBottom: 16, fontSize: '0.95rem' }}>NDVI Vegetation Trend (Demo)</h4>
                      <ResponsiveContainer width="100%" height={180}>
                        <AreaChart data={mockNDVITimeline}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-100)" />
                          <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="var(--gray-300)" />
                          <YAxis tick={{ fontSize: 10 }} stroke="var(--gray-300)" domain={[0.3, 0.8]} />
                          <Tooltip />
                          <Area type="monotone" dataKey="baseline" stroke="var(--gray-400)" fill="var(--gray-100)" strokeWidth={1} strokeDasharray="3 3" />
                          <Area type="monotone" dataKey="ndvi" stroke="var(--green-600)" fill="var(--green-100)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="card">
                      <h4 style={{ marginBottom: 12, fontSize: '0.95rem' }}>Observations</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--gray-600)', lineHeight: 1.7, marginBottom: 16 }}>{selected.observations}</p>
                      <div style={{ padding: '10px 14px', background: selected.anomalyDetected ? 'var(--amber-100)' : 'var(--green-100)', borderRadius: 'var(--radius-md)', fontSize: '0.8rem' }}>
                        <strong>Land Cover Change:</strong> {selected.landCoverChange}
                      </div>
                      {selected.anomalyDetected && (
                        <div style={{ padding: '10px 14px', background: 'var(--red-100)', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', marginTop: 8, color: '#991b1b' }}>
                          <strong>⚠ Anomaly Detected:</strong> Requires ground-truthing verification
                        </div>
                      )}
                    </div>
                  </div>
                  <p style={{ fontSize: '0.7rem', color: 'var(--gray-400)', marginTop: 16, textAlign: 'center' }}>
                    ⓘ AI-assisted satellite MRV demo. Not a final verification output. Pilot feature for showcase purposes.
                  </p>
                </FadeIn>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
