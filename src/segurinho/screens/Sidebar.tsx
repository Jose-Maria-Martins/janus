// Ported from design/segurinho-mockups/Sidebar.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Sidebar.logic';
import { Logo } from '../brand';
import './Sidebar.css';

export function Sidebar({ current }: { current?: string }) {
  const vals = useDC(Logic, { current });
  return (
    <div className="sg-Sidebar" style={{ boxSizing: "border-box", padding: "28px 16px 24px", fontFamily: "var(--font-text)", color: "var(--ink)", display: "flex", flexDirection: "column", gap: "28px" }}>
      <div style={{ padding: "0 12px" }}>
        <Logo mark="wrap" size={vals.logoSize} />
      </div>
      <nav aria-label="Main" style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
        {vals.items.map((t: any, _k: number) => (
          <Link key={_k} to={t.href} aria-current={t.current} className="nav-a" style={{ flex: "1 1 180px", display: "flex", alignItems: "center", gap: "12px", height: "44px", padding: "0 12px", borderRadius: "12px", background: t.bg, color: t.color, fontSize: "15px", fontWeight: t.weight, textDecoration: "none" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={t.d} />
            </svg>
            {t.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
