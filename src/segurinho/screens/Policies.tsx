// Ported from design/segurinho-mockups/Policies.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Policies.logic';
import { TabBar } from './TabBar';
import './Policies.css';

export function Policies() {
  const vals = useDC(Logic);
  return (
    <div className="sg-Policies" style={{ position: "relative", width: "100%", minHeight: "100dvh", overflowX: "clip", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", paddingBottom: "100px" }}>
      <header style={{ padding: "24px 20px 0" }}>
        <h1 style={{ margin: "0", font: "700 30px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Policies</h1>
        <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>Everything you're insured for, with every insurer.</p>
      </header>
      <div className="an-up" style={{ position: "relative", overflow: "hidden", margin: "20px 16px 0", padding: "20px", borderRadius: "24px", background: "var(--cobalt)", color: "var(--on-cobalt)", boxShadow: "0 16px 40px rgba(37,99,235,0.28)" }}>
        <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-110px", right: "-70px", width: "240px", height: "240px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.5", filter: "blur(60px)" }} />
        <p style={{ position: "relative", margin: "0", fontSize: "13px", fontWeight: "700", color: "var(--on-cobalt-muted)" }}>You pay</p>
        <p style={{ position: "relative", margin: "4px 0 0", font: "800 34px/1.1 var(--font-display)" }}>
          {"€83 "}
          <span style={{ font: "600 16px/1 var(--font-text)", color: "var(--on-cobalt-muted)" }}>a month</span>
        </p>
        <p style={{ position: "relative", margin: "12px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--on-cobalt-muted)" }}>4 policies with 4 insurers. 2 need a look.</p>
      </div>
      <h2 style={{ margin: "28px 20px 10px", font: "700 18px/1.3 var(--font-display)" }}>Next renewal first</h2>
      {vals.policies.map((p: any, _k: number) => (
        <Link key={_k} to={p.href} className="lift an-up" style={{ display: "flex", alignItems: "center", gap: "12px", margin: "0 16px 8px", padding: "14px 16px", borderRadius: "20px", background: "var(--surface-cloud)", color: "var(--ink)", textDecoration: "none", animationDelay: p.delay }}>
          <span style={{ width: "44px", height: "44px", flex: "none", borderRadius: "14px", background: p.tileBg, color: p.tileInk, display: "grid", placeItems: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={p.d} />
            </svg>
          </span>
          <span style={{ flexGrow: "1", minWidth: "0" }}>
            <span style={{ display: "block", fontSize: "15px", lineHeight: "1.4", fontWeight: "700" }}>{p.name}</span>
            {' '}
            <span style={{ display: "block", marginTop: "2px", fontSize: "13px", lineHeight: "1.4", color: "var(--ink-muted)" }}>{p.sub}</span>
            {' '}
            {p.hasFlag ? (
              <>
                <span className="sg-badge sg-badge-danger" style={{ marginTop: "6px" }}>{p.flag}</span>
              </>
            ) : null}
          </span>
          <span style={{ flex: "none", textAlign: "right" }}>
            <span style={{ display: "block", fontSize: "16px", lineHeight: "22px", fontWeight: "700", fontVariantNumeric: "tabular-nums" }}>{p.price}</span>
            {' '}
            <span style={{ display: "block", fontSize: "12px", lineHeight: "16px", color: "var(--ink-muted)" }}>a month</span>
          </span>
        </Link>
      ))}
      <div style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "20" }}>
        <TabBar current="policies" />
      </div>
    </div>
  );
}
