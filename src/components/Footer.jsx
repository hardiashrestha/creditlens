import { Logo } from './ui';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, color: 'var(--green-400)' }}>
              <Logo size={24} /><span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'white' }}>CreditLens</span>
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.7, maxWidth: 320 }}>
              AI-powered carbon credit quality screening, listing, and marketplace platform.
              Building trust infrastructure for carbon markets.
            </p>
            <div style={{ marginTop: 16, padding: '8px 14px', background: 'var(--gray-800)', borderRadius: 'var(--radius-md)', fontSize: '0.7rem', display: 'inline-block' }}>
              🏷️ Demo product for showcase purposes. Sample data displayed.
            </div>
          </div>
          <div>
            <h4>Platform</h4>
            <Link to="/marketplace">Marketplace</Link>
            <Link to="/scores">Quality Scores</Link>
            <Link to="/satellite-mrv">Satellite MRV</Link>
            <Link to="/about">About Us</Link>
          </div>
          <div>
            <h4>Resources</h4>
            <a href="#">Documentation</a>
            <a href="#">API (Coming Soon)</a>
            <a href="#">Methodology</a>
            <a href="#">Blog</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="mailto:hello@creditlens.demo">hello@creditlens.demo</a>
            <a href="#">LinkedIn</a>
            <a href="#">Twitter / X</a>
            <div style={{ marginTop: 16 }}>
              <Link to="/login" className="btn btn-primary btn-sm" style={{ width: '100%' }}>Get Started</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 CreditLens. Demo prototype.</span>
          <div style={{ display: 'flex', gap: 24 }}>
            <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
