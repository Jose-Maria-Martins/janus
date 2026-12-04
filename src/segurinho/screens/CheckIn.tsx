// Ported from design/segurinho-mockups/CheckIn.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './CheckIn.logic';
import './CheckIn.css';

export function CheckIn() {
  const vals = useDC(Logic);
  return (
    <div className="sg-CheckIn" style={{ width: "100%", minHeight: "100dvh", overflowX: "clip", boxSizing: "border-box", padding: "16px 20px 28px", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", display: "flex", flexDirection: "column" }}>
      <header>
        <Link to="/" aria-label="Back" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--surface-cloud)", color: "var(--ink)", display: "grid", placeItems: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
      </header>
      <h1 style={{ margin: "28px 0 0", font: "700 32px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>What changed this year?</h1>
      <p style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: "24px", color: "var(--ink-muted)" }}>Tap all that apply. We'll tell you what to adjust.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px", marginTop: "24px" }}>
        {vals.events.map((e: any, _k: number) => (
          <button key={_k} type="button" aria-pressed={e.pressed} onClick={e.flip} className="chip" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px", padding: "16px", border: "0", borderRadius: "20px", background: e.bg, color: e.color, textAlign: "left" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={e.d} />
            </svg>
            <span style={{ fontSize: "16px", lineHeight: "22px", fontWeight: "700" }}>{e.label}</span>
          </button>
        ))}
      </div>
      <div style={{ display: "grid", gap: "10px", marginTop: "20px" }}>
        {vals.advice.map((a: any, _k: number) => (
          <div key={_k} className="an-up" style={{ padding: "16px", borderRadius: "16px", background: "var(--surface-cloud)" }}>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "22px", fontWeight: "700" }}>{a.label}</p>
            <p style={{ margin: "2px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-body)" }}>{a.t}</p>
          </div>
        ))}
      </div>
      <div style={{ flexGrow: "1" }} />
      <Link to="/" className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Done</Link>
    </div>
  );
}
