// Ported from design/segurinho-mockups/Main.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Main.logic';
import { AppIcon } from '../brand';
import { TabBar } from './TabBar';
import './Main.css';

export function Main() {
  const vals = useDC(Logic);
  return (
    <div className="sg-Main" style={{ width: "100%", minHeight: "100dvh", position: "relative", overflowX: "clip", boxSizing: "border-box", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", paddingBottom: "100px" }}>
      <section style={{ position: "relative", overflow: "hidden", padding: "16px 20px 84px", borderRadius: "0 0 32px 32px", background: "var(--cobalt)", color: "var(--on-cobalt)" }}>
        <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-120px", right: "-100px", width: "300px", height: "300px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.55", filter: "blur(60px)" }} />
        <div aria-hidden="true" className="an-glow" style={{ position: "absolute", bottom: "-140px", left: "-120px", width: "320px", height: "320px", borderRadius: "9999px", background: "var(--ink)", opacity: "0.35", filter: "blur(70px)", animationDelay: "-5s" }} />
        <header style={{ position: "relative", display: "flex", alignItems: "center", gap: "10px" }}>
          <AppIcon mark="wrap" size={vals.iconSize} />
          <p style={{ margin: "0", flexGrow: "1", font: "700 18px/1.2 var(--font-display)" }}>Hi, Aurelian</p>
          <button type="button" aria-label="Notifications, 1 new" style={{ position: "relative", width: "40px", height: "40px", borderRadius: "9999px", border: "0", background: "rgba(255,255,255,0.16)", color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 8 2.5 8h-17S6 15 6 9zM10 20a2 2 0 0 0 4 0" />
            </svg>
            <span style={{ position: "absolute", top: "8px", right: "9px", width: "8px", height: "8px", borderRadius: "9999px", background: "var(--sky)", boxShadow: "0 0 0 2px var(--cobalt)" }} />
          </button>
          <Link to="/profile" aria-label="Profile" style={{ width: "40px", height: "40px", borderRadius: "9999px", overflow: "hidden", boxShadow: "0 0 0 2px var(--white)", textDecoration: "none" }}>
            <img src="/segurinho/me.png" alt="" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
          </Link>
        </header>
        <div className="an-up" style={{ position: "relative", marginTop: "32px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "12px" }}>
          <div>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "22px", fontWeight: "500", color: "var(--on-cobalt-muted)" }}>{vals.totalLabel}</p>
            <p style={{ margin: "4px 0 0", font: "800 56px/1 var(--font-display)", letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>{vals.total}</p>
          </div>
          <div role="group" aria-label="Show per" style={{ display: "flex", padding: "3px", borderRadius: "9999px", background: "rgba(255,255,255,0.16)" }}>
            {vals.periods.map((p: any, _k: number) => (
              <button key={_k} type="button" aria-pressed={p.pressed} onClick={p.pick} style={{ height: "30px", padding: "0 12px", border: "0", borderRadius: "9999px", fontSize: "13px", fontWeight: "600", background: p.bg, color: p.color }}>{p.label}</button>
            ))}
          </div>
        </div>
        <p className="an-up" style={{ position: "relative", margin: "12px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--on-cobalt-muted)", animationDelay: "0.08s" }}>4 policies with 4 insurers. Next payment: €32 on 1 Jan.</p>
      </section>
      <section aria-label="Needs you" style={{ position: "relative", margin: "-60px 20px 0" }}>
        {vals.hasItems ? (
          <>
            <div aria-hidden="true" style={{ position: "absolute", left: "20px", right: "20px", bottom: "-16px", height: "40px", borderRadius: "24px", background: "var(--surface)", boxShadow: "0 6px 18px rgba(11,19,43,0.08)", opacity: vals.ghost2 }} />
            <div aria-hidden="true" style={{ position: "absolute", left: "10px", right: "10px", bottom: "-8px", height: "40px", borderRadius: "24px", background: "var(--surface)", boxShadow: "0 6px 18px rgba(11,19,43,0.08)", opacity: vals.ghost1 }} />
            <article className="an-pop" style={{ position: "relative", padding: "20px", borderRadius: "24px", background: "var(--surface)", boxShadow: "0 1px 0 rgba(11,19,43,0.04), 0 16px 40px rgba(11,19,43,0.14)", animationDelay: "0.15s" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", height: "28px", padding: "0 12px 0 6px", borderRadius: "9999px", background: vals.f.chipBg, color: vals.f.chipInk, fontSize: "13px", fontWeight: "700" }}>
                  <span style={{ width: "20px", height: "20px", borderRadius: "9999px", background: vals.f.chipInk, color: "var(--white)", display: "grid", placeItems: "center" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={vals.f.d} />
                    </svg>
                  </span>
                  {vals.f.kind}
                </span>
                <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--ink-muted)", fontVariantNumeric: "tabular-nums" }}>{vals.counter}</span>
              </div>
              <p style={{ margin: "14px 0 0", font: "700 20px/1.3 var(--font-display)", letterSpacing: "-0.01em" }}>{vals.f.title}</p>
              <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>{vals.f.why}</p>
              <div style={{ display: "flex", gap: "8px", marginTop: "18px" }}>
                <Link to={vals.f.href} className="sg-btn sg-btn-primary" style={{ flexGrow: "1", justifyContent: "center", textDecoration: "none" }}>{vals.f.action}</Link>
                <button type="button" onClick={vals.dismiss} className="sg-btn sg-btn-secondary">{vals.f.later}</button>
              </div>
            </article>
          </>
        ) : null}
        {vals.noItems ? (
          <>
            <div className="an-pop" style={{ padding: "20px", borderRadius: "24px", background: "var(--surface)", boxShadow: "0 16px 40px rgba(11,19,43,0.14)", display: "flex", gap: "14px", alignItems: "center" }}>
              <span style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--sky)", color: "var(--on-sky)", display: "grid", placeItems: "center" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
              </span>
              <div style={{ flexGrow: "1" }}>
                <p style={{ margin: "0", font: "700 17px/1.3 var(--font-display)" }}>You're all set</p>
                <p style={{ margin: "2px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>We'll tell you 30 days before anything changes.</p>
              </div>
              <button type="button" onClick={vals.reset} aria-label="Show the alerts again" className="sg-btn sg-btn-ghost sg-btn-sm">Undo</button>
            </div>
          </>
        ) : null}
      </section>
      <section aria-labelledby="mine" style={{ padding: "40px 20px 0" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <h2 id="mine" style={{ margin: "0", font: "700 20px/1.3 var(--font-display)" }}>Your policies</h2>
          <span style={{ fontSize: "13px", color: "var(--ink-muted)" }}>Next renewal first</span>
        </div>
        <div style={{ margin: "8px -8px 0", display: "grid", gap: "2px" }}>
          {vals.policies.map((p: any, _k: number) => (
            <Link key={_k} to={p.href} className="row an-up" style={{ display: "flex", alignItems: "center", gap: "14px", padding: "10px 8px", borderRadius: "16px", color: "var(--ink)", textDecoration: "none", animationDelay: p.delay }}>
              <span style={{ width: "48px", height: "48px", borderRadius: "16px", background: p.tileBg, color: p.tileInk, display: "grid", placeItems: "center" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={p.d} />
                </svg>
              </span>
              <span style={{ flexGrow: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontSize: "16px", lineHeight: "22px", fontWeight: "600" }}>{p.name}</span>
                {' '}
                <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{p.sub}</span>
              </span>
              <span style={{ textAlign: "right" }}>
                <span style={{ display: "block", fontSize: "16px", lineHeight: "22px", fontWeight: "600", fontVariantNumeric: "tabular-nums" }}>{p.price}</span>
                {' '}
                <span style={{ display: "block", fontSize: "12px", lineHeight: "16px", fontWeight: "600", color: p.flagInk }}>{p.flag}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <div style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "20" }}>
        <TabBar current="home" />
      </div>
    </div>
  );
}
