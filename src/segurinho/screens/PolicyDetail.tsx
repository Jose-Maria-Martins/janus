// Ported from design/segurinho-mockups/PolicyDetail.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './PolicyDetail.logic';
import './PolicyDetail.css';

export function PolicyDetail() {
  const vals = useDC(Logic);
  return (
    <div className="sg-PolicyDetail" style={{ position: "relative", width: "100%", minHeight: "100dvh", overflowX: "clip", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", paddingBottom: "130px" }}>
      <section style={{ position: "relative", overflow: "hidden", padding: "16px 20px 80px", borderRadius: "0 0 32px 32px", background: "var(--cobalt)", color: "var(--on-cobalt)" }}>
        <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-120px", right: "-100px", width: "300px", height: "300px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.5", filter: "blur(70px)" }} />
        <header style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link to="/policies" aria-label="Back" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "rgba(255,255,255,0.16)", color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </Link>
          <span style={{ fontSize: "13px", color: "var(--on-cobalt-muted)" }}>{vals.pol.num}</span>
        </header>
        <nav aria-label="Your policies" style={{ position: "relative", display: "flex", gap: "8px", marginTop: "16px" }}>
          {vals.others.map((o: any, _k: number) => (
            <Link key={_k} to={o.href} aria-current={o.current} style={{ height: "32px", padding: "0 14px", borderRadius: "9999px", display: "inline-flex", alignItems: "center", fontSize: "14px", fontWeight: "600", textDecoration: "none", background: o.bg, color: o.color }}>{o.label}</Link>
          ))}
        </nav>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: "14px", marginTop: "20px" }}>
          <span aria-hidden="true" style={{ width: "52px", height: "52px", borderRadius: "16px", background: vals.pol.tileBg, color: "var(--white)", boxShadow: "0 0 0 2px rgba(255,255,255,0.9)", display: "grid", placeItems: "center", overflow: "hidden" }}>
            {vals.pol.hasLogo ? (
              <>
                <img src={vals.pol.logo} alt="" style={{ width: "80%", height: "80%", objectFit: "contain" }} />
              </>
            ) : null}
            {vals.pol.noLogo ? (
              <>
                <svg width="45%" height="45%" viewBox="0 0 24 24">
                  <path d={vals.pol.phD} fill="currentColor" />
                </svg>
              </>
            ) : null}
          </span>
          <div>
            <h1 style={{ margin: "0", font: "700 24px/1.25 var(--font-display)" }}>{vals.pol.title}</h1>
            <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", color: "var(--on-cobalt-muted)" }}>{vals.pol.sub}</p>
          </div>
        </div>
        <p style={{ position: "relative", margin: "20px 0 0", font: "800 48px/1 var(--font-display)", letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>
          {vals.pol.price}
          <span style={{ font: "500 17px/1 var(--font-text)", letterSpacing: "0", color: "var(--on-cobalt-muted)" }}>{" a month"}</span>
        </p>
      </section>
      <section className="an-pop" style={{ position: "relative", margin: "-56px 16px 0", padding: "18px", borderRadius: "22px", background: "var(--surface)", boxShadow: "0 16px 40px rgba(11,19,43,0.16)" }}>
        <p style={{ margin: "0", fontSize: "16px", lineHeight: "23px", fontWeight: "700" }}>{vals.pol.renewTitle}</p>
        <p style={{ margin: "4px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>{vals.pol.renewText}</p>
        <div aria-hidden="true" style={{ marginTop: "14px", height: "6px", borderRadius: "9999px", background: "var(--surface-cloud)", overflow: "hidden" }}>
          <div className="an-fill" style={{ width: vals.pol.bar, height: "100%", borderRadius: "9999px", background: "var(--cobalt)" }} />
        </div>
        <p style={{ margin: "6px 0 0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{vals.pol.left}</p>
      </section>
      <section style={{ padding: "24px 20px 0" }}>
        <div role="tablist" aria-label="Cover" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "4px", padding: "4px", borderRadius: "9999px", background: "var(--surface-cloud)" }}>
          {vals.tabs.map((t: any, _k: number) => (
            <button key={_k} type="button" role="tab" aria-selected={t.selected} onClick={t.pick} style={{ height: "40px", border: "0", borderRadius: "9999px", fontSize: "14px", fontWeight: "600", background: t.bg, color: t.color, boxShadow: t.shadow }}>{t.label}</button>
          ))}
        </div>
        <div role="tabpanel" style={{ marginTop: "6px" }}>
          {vals.items.map((c: any, _k: number) => (
            <div key={_k} className="an-up" style={{ display: "flex", gap: "12px", padding: "14px 0", borderTop: c.border, animationDelay: c.delay }}>
              <span style={{ width: "32px", height: "32px", borderRadius: "10px", background: c.dotBg, color: c.dotInk, display: "grid", placeItems: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={c.d} />
                </svg>
              </span>
              <div style={{ minWidth: "0" }}>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "21px", fontWeight: "700" }}>{c.t}</p>
                <p style={{ margin: "2px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-body)" }}>{c.plain}</p>
                {' '}
                <span style={{ display: "inline-block", marginTop: "4px", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{c.clause}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      <details style={{ margin: "8px 20px 0", borderRadius: "16px", background: "var(--surface-cloud)" }}>
        <summary style={{ padding: "14px 16px", fontSize: "15px", fontWeight: "600", cursor: "pointer" }}>Policy details</summary>
        <div style={{ padding: "0 16px 12px" }}>
          {vals.details.map((d: any, _k: number) => (
            <div key={_k} style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "8px 0", fontSize: "14px", lineHeight: "20px" }}>
              <span style={{ color: "var(--ink-muted)" }}>{d.k}</span>
              <span style={{ fontWeight: "600", textAlign: "right" }}>{d.v}</span>
            </div>
          ))}
        </div>
      </details>
      <div style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "20", display: "flex", gap: "10px", padding: "14px 20px 28px", background: "rgba(255,255,255,0.86)", backdropFilter: "blur(20px) saturate(180%)", WebkitBackdropFilter: "blur(20px) saturate(180%)", borderTop: "1px solid var(--line)" }}>
        <Link to={vals.pol.ctaHref} className="sg-btn sg-btn-primary" style={{ flexGrow: "1", height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>{vals.pol.cta}</Link>
        <Link to="/ask" aria-label="Ask about this policy" className="sg-btn sg-btn-secondary" style={{ width: "52px", height: "52px", padding: "0", justifyContent: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
