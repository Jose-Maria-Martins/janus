// Ported from design/segurinho-mockups/BuyDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './BuyDesktop.logic';
import { Sidebar } from './Sidebar';
import './BuyDesktop.css';

export function BuyDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-BuyDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ flex: "1 1 240px", background: "var(--surface-cloud)", borderRight: "1px solid var(--line)" }}>
        <Sidebar current="home" />
      </aside>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", padding: "32px 40px 56px" }}>
        <div style={{ maxWidth: "1040px", margin: "0 auto" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
            <Link to="/" style={{ textDecoration: "none" }}>Home</Link>
            {" / "}
            <span aria-current="page">What we found</span>
          </nav>
          <h1 style={{ margin: "16px 0 0", font: "700 34px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>We found 2 opportunities</h1>
          <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "26px", color: "var(--ink-muted)" }}>You could save €48 a year and close one gap.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "20px", marginTop: "28px", alignItems: "start" }}>
            <article className="an-up" style={{ padding: "28px", borderRadius: "28px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line), 0 12px 32px rgba(11,19,43,0.08)" }}>
              <span className="sg-badge sg-badge-danger">Paying twice</span>
              {' '}
              <h2 style={{ margin: "12px 0 0", font: "700 24px/1.3 var(--font-display)" }}>Travel cover</h2>
              <p style={{ margin: "6px 0 0", fontSize: "16px", lineHeight: "24px", color: "var(--ink-body)" }}>Your Visa card already covers your trips. Allianz repeats most of it.</p>
              {vals.active ? (
                <>
                  <div role="img" aria-label="Visa card and Allianz both cover medical costs and luggage" style={{ position: "relative", width: "330px", maxWidth: "100%", height: "170px", margin: "24px auto 0" }}>
                    <div className="an-l" style={{ position: "absolute", left: "0", top: "0", width: "170px", height: "170px", borderRadius: "9999px", background: "rgba(56,189,248,0.22)", boxShadow: "inset 0 0 0 1.5px var(--sky)" }}>
                      <div style={{ position: "absolute", left: "22px", top: "64px", width: "80px" }}>
                        <p style={{ margin: "0", fontSize: "15px", lineHeight: "20px", fontWeight: "700" }}>Visa card</p>
                        <p style={{ margin: "0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>Free</p>
                      </div>
                    </div>
                    <div className="an-r" style={{ position: "absolute", right: "0", top: "0", width: "170px", height: "170px", borderRadius: "9999px", background: "rgba(37,99,235,0.14)", boxShadow: "inset 0 0 0 1.5px var(--cobalt)" }}>
                      <div style={{ position: "absolute", right: "20px", top: "64px", width: "80px", textAlign: "right" }}>
                        <p style={{ margin: "0", fontSize: "15px", lineHeight: "20px", fontWeight: "700" }}>Allianz</p>
                        <p style={{ margin: "0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>€48 a year</p>
                      </div>
                    </div>
                    <div className="an-pop" style={{ position: "absolute", left: "50%", top: "50%", width: "48px", height: "48px", margin: "-24px 0 0 -24px", borderRadius: "9999px", background: "var(--danger-ink)", color: "var(--white)", display: "grid", placeItems: "center", font: "800 20px/1 var(--font-display)" }}>2</div>
                  </div>
                  <p style={{ margin: "8px 0 0", textAlign: "center", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>covered by both</p>
                  <details open style={{ marginTop: "16px", borderTop: "1px solid var(--line)" }}>
                    <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "48px", fontSize: "15px", fontWeight: "600", color: "var(--link)", cursor: "pointer" }}>
                      See why
                      <svg className="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </summary>
                    {vals.rows.map((r: any, _k: number) => (
                      <div key={_k} style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "8px 0", fontSize: "15px", lineHeight: "22px", borderBottom: "1px solid var(--line)" }}>
                        <span>{r.t}</span>
                        <span style={{ fontWeight: "700", color: r.color, whiteSpace: "nowrap" }}>{r.who}</span>
                      </div>
                    ))}
                    <p style={{ margin: "12px 0 4px", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>You'd only lose cancellation cover. If you rarely cancel trips, it isn't worth €48 a year.</p>
                  </details>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "18px" }}>
                    <button type="button" onClick={vals.cancel} className="sg-btn sg-btn-primary">Cancel and save €48</button>
                    <Link to="/ask" className="sg-btn sg-btn-secondary" style={{ textDecoration: "none" }}>Ask a question</Link>
                  </div>
                </>
              ) : null}
              {vals.done ? (
                <>
                  <div className="an-up" style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "20px", padding: "18px", borderRadius: "18px", background: "var(--success-soft)" }}>
                    <span style={{ width: "44px", height: "44px", flex: "none", borderRadius: "9999px", background: "var(--success-ink)", color: "var(--white)", display: "grid", placeItems: "center" }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                    </span>
                    <p style={{ margin: "0", flexGrow: "1", fontSize: "15px", lineHeight: "22px", color: "var(--success-ink)" }}>
                      <strong>Done.</strong>
                      {" We'll ask Allianz to cancel at no cost. You save €48 a year."}
                    </p>
                    <button type="button" onClick={vals.undo} className="sg-btn sg-btn-ghost sg-btn-sm">Undo</button>
                  </div>
                </>
              ) : null}
            </article>
            <article className="an-up" style={{ padding: "28px", borderRadius: "28px", background: "var(--surface-cloud)", animationDelay: ".1s" }}>
              <span style={{ width: "56px", height: "56px", borderRadius: "18px", background: "var(--sky-soft)", color: "var(--sky-deep)", display: "grid", placeItems: "center" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5.5 17.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18.5 17.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5.5 14l4-7h5l4 7M9.5 7 12 14h-6.5M14 4h2" />
                </svg>
              </span>
              {' '}
              <div style={{ marginTop: "18px" }}>
                <span className="sg-badge sg-badge-info">Gap</span>
              </div>
              <h2 style={{ margin: "10px 0 0", font: "700 24px/1.3 var(--font-display)" }}>Your bike, outside home</h2>
              <p style={{ margin: "6px 0 0", fontSize: "16px", lineHeight: "24px", color: "var(--ink-body)" }}>You cycle to work, but your contents policy only covers it inside the flat.</p>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", marginTop: "24px", paddingTop: "20px", borderTop: "1px solid var(--line)" }}>
                <span style={{ fontSize: "15px", color: "var(--ink-muted)" }}>
                  {"From "}
                  <strong style={{ font: "800 24px/1 var(--font-display)", color: "var(--ink)" }}>€3</strong>
                  {" a month"}
                </span>
                <Link to="/buy/bike" className="sg-btn sg-btn-primary" style={{ textDecoration: "none" }}>See options</Link>
              </div>
            </article>
          </div>
        </div>
      </main>
    </div>
  );
}
