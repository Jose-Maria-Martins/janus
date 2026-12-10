// Ported from design/segurinho-mockups/Claims.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Claims.logic';
import { TabBar } from './TabBar';
import './Claims.css';

export function Claims() {
  const vals = useDC(Logic);
  return (
    <div className="sg-Claims" style={{ position: "relative", width: "100%", minHeight: "100dvh", overflowX: "clip", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", paddingBottom: "100px" }}>
      <header style={{ padding: "24px 20px 0" }}>
        <h1 style={{ margin: "0", font: "700 30px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Claims</h1>
        <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>With any insurer. We follow every step for you.</p>
      </header>
      {' '}
      <Link to="/claims/open#window" className="lift an-up" style={{ position: "relative", overflow: "hidden", display: "block", margin: "20px 16px 0", padding: "20px", borderRadius: "24px", background: "var(--cobalt)", color: "var(--on-cobalt)", textDecoration: "none", boxShadow: "0 16px 40px rgba(37,99,235,0.28)" }}>
        <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-110px", right: "-70px", width: "240px", height: "240px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.5", filter: "blur(60px)" }} />
        <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "13px", fontWeight: "700", color: "var(--on-cobalt-muted)" }}>Open, step 2 of 4</span>
          <span style={{ fontSize: "13px", color: "var(--on-cobalt-muted)" }}>Fidelidade</span>
        </div>
        <p style={{ position: "relative", margin: "10px 0 0", font: "700 21px/1.3 var(--font-display)" }}>Smashed car window</p>
        <div aria-hidden="true" style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "6px", alignItems: "center", marginTop: "18px" }}>
          <span className="an-fill" style={{ height: "6px", borderRadius: "9999px", background: "var(--white)", animationDelay: ".2s" }} />
          <span style={{ position: "relative", height: "6px", borderRadius: "9999px", background: "rgba(255,255,255,0.3)" }}>
            <span className="an-pulse" style={{ position: "absolute", left: "0", top: "-4px", width: "14px", height: "14px", borderRadius: "9999px", background: "var(--white)" }} />
          </span>
          <span style={{ height: "6px", borderRadius: "9999px", background: "rgba(255,255,255,0.3)" }} />
          <span style={{ height: "6px", borderRadius: "9999px", background: "rgba(255,255,255,0.3)" }} />
        </div>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: "12px", marginTop: "18px", padding: "12px 14px", borderRadius: "16px", background: "rgba(255,255,255,0.14)" }}>
          <span style={{ textAlign: "center", width: "40px" }}>
            <span style={{ display: "block", font: "800 20px/1 var(--font-display)" }}>{vals.day}</span>
            {' '}
            <span style={{ display: "block", marginTop: "2px", fontSize: "11px", fontWeight: "700", color: "var(--on-cobalt-muted)" }}>{vals.mon}</span>
          </span>
          <span style={{ flexGrow: "1", fontSize: "14px", lineHeight: "20px" }}>
            <strong>Your turn:</strong>
            {" scan the police report"}
          </span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </div>
      </Link>
      {' '}
      <Link to="/claims/new" className="lift an-up" style={{ display: "flex", alignItems: "center", gap: "14px", margin: "12px 16px 0", padding: "16px 18px", borderRadius: "20px", background: "var(--surface)", boxShadow: "inset 0 0 0 1.5px var(--line-strong)", color: "var(--ink)", textDecoration: "none", animationDelay: ".08s" }}>
        <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "var(--cobalt-soft)", color: "var(--link)", display: "grid", placeItems: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
        <span style={{ flexGrow: "1" }}>
          <span style={{ display: "block", fontSize: "16px", lineHeight: "22px", fontWeight: "700" }}>Report something</span>
          {' '}
          <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>We check if it's covered before you start</span>
        </span>
      </Link>
      {' '}
      <h2 style={{ margin: "28px 20px 10px", font: "700 18px/1.3 var(--font-display)" }}>Open</h2>
      {vals.open.map((c: any, _k: number) => (
        <Link key={_k} to={c.href} className="lift an-up" style={{ display: "flex", alignItems: "center", gap: "12px", margin: "0 16px 8px", padding: "14px 16px", borderRadius: "20px", background: "var(--surface-cloud)", color: "var(--ink)", textDecoration: "none", animationDelay: c.delay }}>
          <span style={{ width: "44px", height: "44px", flex: "none", borderRadius: "14px", background: c.tileBg, color: c.tileInk, display: "grid", placeItems: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={c.d} />
            </svg>
          </span>
          <span style={{ flexGrow: "1", minWidth: "0" }}>
            <span style={{ display: "block", fontSize: "15px", lineHeight: "1.4", fontWeight: "700" }}>{c.title}</span>
            {' '}
            <span style={{ display: "block", marginTop: "2px", fontSize: "13px", lineHeight: "1.4", color: "var(--ink-muted)" }}>{c.sub}</span>
          </span>
          <span className={c.badgeClass} style={{ flex: "none" }}>{c.badge}</span>
        </Link>
      ))}
      <h2 style={{ margin: "20px 20px 10px", font: "700 18px/1.3 var(--font-display)" }}>Closed</h2>
      {vals.closed.map((c: any, _k: number) => (
        <Link key={_k} to={c.href} className="lift an-up" style={{ display: "flex", alignItems: "center", gap: "12px", margin: "0 16px 8px", padding: "14px 16px", borderRadius: "20px", background: "var(--surface-cloud)", color: "var(--ink)", textDecoration: "none", animationDelay: c.delay }}>
          <span style={{ width: "44px", height: "44px", flex: "none", borderRadius: "14px", background: c.tileBg, color: c.tileInk, display: "grid", placeItems: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={c.d} />
            </svg>
          </span>
          <span style={{ flexGrow: "1", minWidth: "0" }}>
            <span style={{ display: "block", fontSize: "15px", lineHeight: "1.4", fontWeight: "700" }}>{c.title}</span>
            {' '}
            <span style={{ display: "block", marginTop: "2px", fontSize: "13px", lineHeight: "1.4", color: "var(--ink-muted)" }}>{c.sub}</span>
          </span>
          <span className={c.badgeClass} style={{ flex: "none" }}>{c.badge}</span>
        </Link>
      ))}
      <div style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "20" }}>
        <TabBar current="claims" />
      </div>
    </div>
  );
}
