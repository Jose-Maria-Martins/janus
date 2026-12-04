// Ported from design/segurinho-mockups/BuyReview.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './BuyReview.logic';
import './BuyReview.css';

export function BuyReview() {
  const vals = useDC(Logic);
  return (
    <div className="sg-BuyReview" style={{ width: "100%", minHeight: "100dvh", overflowX: "clip", boxSizing: "border-box", padding: "16px 20px 28px", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", display: "flex", flexDirection: "column" }}>
      {vals.reviewing ? (
        <>
          <header>
            <Link to="/buy" aria-label="Back" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--surface-cloud)", color: "var(--ink)", display: "grid", placeItems: "center" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </Link>
          </header>
          <h1 style={{ margin: "20px 0 0", font: "700 30px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Cover your bike</h1>
          <p style={{ margin: "8px 0 0", fontSize: "16px", lineHeight: "24px", color: "var(--ink-muted)" }}>With Ageas. Anywhere, not just at home.</p>
          <section style={{ position: "relative", overflow: "hidden", marginTop: "20px", padding: "22px", borderRadius: "24px", background: "var(--cobalt)", color: "var(--on-cobalt)" }}>
            <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-100px", right: "-80px", width: "240px", height: "240px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.5", filter: "blur(60px)" }} />
            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <div>
                <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", color: "var(--on-cobalt-muted)" }}>City bike worth €900</p>
                <p style={{ margin: "6px 0 0", font: "800 44px/1 var(--font-display)", letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>
                  {vals.price}
                  <span style={{ font: "500 16px/1 var(--font-text)", letterSpacing: "0", color: "var(--on-cobalt-muted)" }}>{" "}{vals.per}</span>
                </p>
              </div>
              <span className="an-ride" style={{ width: "64px", height: "64px", borderRadius: "20px", background: "rgba(255,255,255,0.16)", display: "grid", placeItems: "center" }}>
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5.5 17.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18.5 17.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5.5 14l4-7h5l4 7M9.5 7 12 14h-6.5M14 4h2" />
                </svg>
              </span>
            </div>
            <div role="group" aria-label="How to pay" style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "4px", marginTop: "18px", padding: "4px", borderRadius: "9999px", background: "rgba(255,255,255,0.16)" }}>
              {vals.freq.map((f: any, _k: number) => (
                <button key={_k} type="button" aria-pressed={f.pressed} onClick={f.pick} style={{ height: "40px", border: "0", borderRadius: "9999px", font: "600 14px/1 var(--font-text)", background: f.bg, color: f.color }}>{f.label}</button>
              ))}
            </div>
            <p style={{ position: "relative", margin: "10px 0 0", fontSize: "13px", lineHeight: "18px", color: "var(--on-cobalt-muted)" }}>{vals.hint}</p>
          </section>
          <ul style={{ listStyle: "none", margin: "20px 0 0", padding: "0", display: "grid", gap: "14px" }}>
            {vals.points.map((p: any, _k: number) => (
              <li key={_k} className="an-up" style={{ display: "flex", gap: "12px", animationDelay: p.delay }}>
                <span style={{ width: "32px", height: "32px", borderRadius: "10px", background: p.bg, color: p.ink, display: "grid", placeItems: "center" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={p.d} />
                  </svg>
                </span>
                <span>
                  <span style={{ display: "block", fontSize: "15px", lineHeight: "21px", fontWeight: "700" }}>{p.t}</span>
                  {' '}
                  <span style={{ display: "block", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>{p.s}</span>
                </span>
              </li>
            ))}
          </ul>
          <div style={{ flexGrow: "1" }} />
          <div style={{ display: "grid", gap: "10px" }}>
            <button type="button" onClick={vals.buy} className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px" }}>{"Buy for "}{vals.price}{" "}{vals.per}</button>
            <p style={{ margin: "0", textAlign: "center", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>Paid by direct debit from the account ending 4821. Cancel free in the first 30 days.</p>
          </div>
        </>
      ) : null}
      {vals.bought ? (
        <>
          <div style={{ flexGrow: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <span className="an-pop" style={{ width: "96px", height: "96px", borderRadius: "32px", background: "var(--cobalt)", color: "var(--on-cobalt)", display: "grid", placeItems: "center", boxShadow: "0 20px 48px rgba(37,99,235,0.35)" }}>
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path className="an-draw" d="M5 12.5l4.5 4.5L19 7" />
              </svg>
            </span>
            <h1 className="an-up" style={{ margin: "28px 0 0", font: "700 30px/1.2 var(--font-display)", animationDelay: ".3s" }}>Your bike is covered</h1>
            <p className="an-up" style={{ margin: "10px 0 0", maxWidth: "300px", fontSize: "16px", lineHeight: "24px", color: "var(--ink-muted)", animationDelay: ".4s" }}>{"Starts today. The policy is in your documents, and it's now part of your "}{vals.total}{" total."}</p>
          </div>
          <div style={{ display: "grid", gap: "10px" }}>
            <Link to="/" className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Back to home</Link>
            <button type="button" onClick={vals.undo} className="sg-btn sg-btn-ghost" style={{ justifyContent: "center" }}>Undo</button>
          </div>
        </>
      ) : null}
    </div>
  );
}
