// Ported from design/segurinho-mockups/TabBar.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './TabBar.logic';
import './TabBar.css';

export function TabBar({ current }: { current?: string }) {
  const vals = useDC(Logic, { current });
  return (
    <nav className="sg-TabBar" aria-label="Main" style={{ width: "100%", height: "84px", boxSizing: "border-box", padding: "8px 12px 20px", display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", background: "rgba(255,255,255,0.86)", backdropFilter: "blur(20px) saturate(180%)", WebkitBackdropFilter: "blur(20px) saturate(180%)", borderTop: "1px solid var(--line)", fontFamily: "var(--font-text)" }}>
      {vals.tabs.map((t: any, _k: number) => (
        <Link key={_k} to={t.href} aria-current={t.current} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", textDecoration: "none", color: t.color }}>
          <span style={{ width: "56px", height: "30px", borderRadius: "9999px", display: "grid", placeItems: "center", background: t.pill }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={t.d} />
            </svg>
          </span>
          <span style={{ fontSize: "12px", lineHeight: "16px", fontWeight: t.weight }}>{t.label}</span>
        </Link>
      ))}
    </nav>
  );
}
