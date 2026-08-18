import { useEffect, useRef, useState } from 'react';
import { getGrade } from '../data/mockData';

/* ── Animated Counter ── */
export function AnimatedCounter({ value, duration = 1500, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const step = () => {
          const p = Math.min((Date.now() - start) / duration, 1);
          setCount(Math.floor(p * value));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value, duration]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ── Score Ring ── */
export function ScoreRing({ score, size = 100, stroke = 8 }) {
  const grade = getGrade(score);
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  return (
    <div className="score-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--gray-200)" strokeWidth={stroke} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={grade.color} strokeWidth={stroke}
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)' }} />
      </svg>
      <span className="score-value" style={{ fontSize: size * 0.28 }}>{score}</span>
      <span className="score-grade" style={{ background: grade.bg, color: grade.color }}>{grade.label}</span>
    </div>
  );
}

/* ── Progress Bar with label ── */
export function ScoreBar({ label, value, max = 100 }) {
  const grade = getGrade(value);
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--gray-700)' }}>{label}</span>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: grade.color }}>{value}</span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${(value / max) * 100}%`, background: grade.color }} />
      </div>
    </div>
  );
}

/* ── Risk Badge ── */
export function RiskBadge({ level }) {
  const cls = level === 'Low' ? 'risk-low' : level === 'High' ? 'risk-high' : 'risk-medium';
  return <span className={cls}>{level} Risk</span>;
}

/* ── Section Header ── */
export function SectionHeader({ tag, title, subtitle, center }) {
  return (
    <div style={{ textAlign: center ? 'center' : 'left', marginBottom: 48, maxWidth: center ? 680 : 'none', margin: center ? '0 auto 48px' : '0 0 48px' }}>
      {tag && <span className="demo-badge" style={{ marginBottom: 12, display: 'inline-flex' }}>{tag}</span>}
      <h2 style={{ fontSize: '2.2rem', marginTop: tag ? 12 : 0 }}>{title}</h2>
      {subtitle && <p style={{ color: 'var(--gray-500)', marginTop: 12, fontSize: '1.05rem', lineHeight: 1.7 }}>{subtitle}</p>}
    </div>
  );
}

/* ── CreditLens Logo ── */
export function Logo({ size = 28 }) {
  return (
    <img src="/logo.png" alt="CreditLens" width={size} height={size} style={{ objectFit: 'contain' }} />
  );
}

/* ── Scroll Animation Wrapper ── */
export function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}
      style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity .6s ease ${delay}s, transform .6s ease ${delay}s` }}>
      {children}
    </div>
  );
}

/* ── Empty State ── */
export function EmptyState({ icon, title, description }) {
  return (
    <div style={{ textAlign: 'center', padding: '64px 24px', color: 'var(--gray-400)' }}>
      <div style={{ fontSize: '3rem', marginBottom: 16 }}>{icon || '📋'}</div>
      <h3 style={{ color: 'var(--gray-600)', marginBottom: 8 }}>{title}</h3>
      <p style={{ fontSize: '0.875rem' }}>{description}</p>
    </div>
  );
}
