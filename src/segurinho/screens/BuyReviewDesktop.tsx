// Ported from design/segurinho-mockups/BuyReviewDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './BuyReviewDesktop.logic';
import { Sidebar } from './Sidebar';
import './BuyReviewDesktop.css';

export function BuyReviewDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-BuyReviewDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ flex: "1 1 240px", background: "var(--surface-cloud)", borderRight: "1px solid var(--line)" }}>
        <Sidebar current="home" />
      </aside>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", padding: "32px 40px 56px" }}>
        <div style={{ maxWidth: "1040px", margin: "0 auto" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
            <Link to="/" style={{ textDecoration: "none" }}>Home</Link>
            {" / "}
            <Link to="/buy" style={{ textDecoration: "none" }}>What we found</Link>
            {" / "}
            <span aria-current="page">Bike cover</span>
          </nav>
          {vals.reviewing ? (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))", gap: "40px", marginTop: "16px", alignItems: "start" }}>
                <div>
                  <h1 style={{ margin: "0", font: "700 40px/1.15 var(--font-display)", letterSpacing: "-0.02em" }}>Cover your bike</h1>
                  <p style={{ margin: "10px 0 0", fontSize: "18px", lineHeight: "28px", color: "var(--ink-muted)" }}>With Ageas. Anywhere, not just at home.</p>
                  <ul style={{ listStyle: "none", margin: "32px 0 0", padding: "0", display: "grid", gap: "20px" }}>
                    {vals.points.map((p: any, _k: number) => (
                      <li key={_k} className="an-up" style={{ display: "flex", gap: "14px", animationDelay: p.delay }}>
                        <span style={{ width: "40px", height: "40px", flex: "none", borderRadius: "12px", background: p.bg, color: p.ink, display: "grid", placeItems: "center" }}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d={p.d} />
                          </svg>
                        </span>
                        <span>
                          <span style={{ display: "block", fontSize: "17px", lineHeight: "24px", fontWeight: "700" }}>{p.t}</span>
                          {' '}
                          <span style={{ display: "block", marginTop: "2px", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>{p.s}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <section aria-label="Price" style={{ position: "relative", overflow: "hidden", padding: "28px", borderRadius: "28px", background: "var(--cobalt)", color: "var(--on-cobalt)", boxShadow: "0 20px 48px rgba(37,99,235,0.28)" }}>
                  <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-120px", right: "-90px", width: "300px", height: "300px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.5", filter: "blur(70px)" }} />
                  <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
                    <div>
                      <p style={{ margin: "0", fontSize: "15px", lineHeight: "22px", color: "var(--on-cobalt-muted)" }}>City bike worth €900</p>
                      <p style={{ margin: "8px 0 0", font: "800 56px/1 var(--font-display)", letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>
                        {vals.price}
                        <span style={{ font: "500 18px/1 var(--font-text)", letterSpacing: "0", color: "var(--on-cobalt-muted)" }}>{" "}{vals.per}</span>
                      </p>
                    </div>
                    <span className="an-ride" style={{ width: "76px", height: "76px", flex: "none", borderRadius: "24px", background: "rgba(255,255,255,0.16)", display: "grid", placeItems: "center" }}>
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5.5 17.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18.5 17.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5.5 14l4-7h5l4 7M9.5 7 12 14h-6.5M14 4h2" />
                      </svg>
                    </span>
                  </div>
                  <div role="group" aria-label="How to pay" style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "4px", marginTop: "22px", padding: "4px", borderRadius: "9999px", background: "rgba(255,255,255,0.16)" }}>
                    {vals.freq.map((f: any, _k: number) => (
                      <button key={_k} type="button" aria-pressed={f.pressed} onClick={f.pick} style={{ height: "44px", border: "0", borderRadius: "9999px", font: "600 15px/1 var(--font-text)", background: f.bg, color: f.color }}>{f.label}</button>
                    ))}
                  </div>
                  <p style={{ position: "relative", margin: "12px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--on-cobalt-muted)" }}>{vals.hint}</p>
                  <button type="button" onClick={vals.buy} className="sg-btn" style={{ position: "relative", width: "100%", height: "56px", marginTop: "24px", justifyContent: "center", border: "0", background: "var(--white)", color: "var(--link)", fontSize: "17px" }}>{"Buy for "}{vals.price}{" "}{vals.per}</button>
                  <p style={{ position: "relative", margin: "12px 0 0", textAlign: "center", fontSize: "13px", lineHeight: "18px", color: "var(--on-cobalt-muted)" }}>Paid by direct debit from the account ending 4821. Cancel free in the first 30 days.</p>
                </section>
              </div>
            </>
          ) : null}
          {vals.bought ? (
            <>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "96px 0 48px" }}>
                <span className="an-pop" style={{ width: "112px", height: "112px", borderRadius: "36px", background: "var(--cobalt)", color: "var(--on-cobalt)", display: "grid", placeItems: "center", boxShadow: "0 20px 48px rgba(37,99,235,0.35)" }}>
                  <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path className="an-draw" d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
                <h1 className="an-up" style={{ margin: "32px 0 0", font: "700 40px/1.15 var(--font-display)", letterSpacing: "-0.02em", animationDelay: ".3s" }}>Your bike is covered</h1>
                <p className="an-up" style={{ margin: "12px 0 0", maxWidth: "440px", fontSize: "18px", lineHeight: "28px", color: "var(--ink-muted)", animationDelay: ".4s" }}>{"Starts today. The policy is in your documents, and it's now part of your "}{vals.total}{" total."}</p>
                <div className="an-up" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", marginTop: "32px", animationDelay: ".5s" }}>
                  <Link to="/" className="sg-btn sg-btn-primary" style={{ height: "52px", padding: "0 28px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Back to home</Link>
                  <button type="button" onClick={vals.undo} className="sg-btn sg-btn-ghost" style={{ height: "52px" }}>Undo</button>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </main>
    </div>
  );
}
