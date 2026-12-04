// Ported from design/segurinho-mockups/Buy.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Buy.logic';
import './Buy.css';

export function Buy() {
  const vals = useDC(Logic);
  return (
    <div className="sg-Buy" style={{ width: "100%", minHeight: "100dvh", overflowX: "clip", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <header style={{ padding: "16px 20px 0" }}>
        <Link to="/" aria-label="Back" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--surface-cloud)", color: "var(--ink)", display: "grid", placeItems: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
      </header>
      <section style={{ padding: "20px 20px 0" }}>
        <h1 style={{ margin: "6px 0 0", font: "700 30px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>We found 2 opportunities</h1>
        <p style={{ margin: "8px 0 0", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>You could save €48 a year and close one gap.</p>
      </section>
      <article className="an-up" style={{ margin: "20px 16px 0", padding: "20px", borderRadius: "24px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line), 0 12px 32px rgba(11,19,43,0.08)" }}>
        <span className="sg-badge sg-badge-danger">Paying twice</span>
        {' '}
        <h2 style={{ margin: "10px 0 0", font: "700 20px/1.3 var(--font-display)" }}>Travel cover</h2>
        <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "22px", color: "var(--ink-body)" }}>Your Visa card already covers your trips. Allianz repeats most of it.</p>
        {vals.active ? (
          <>
            <div role="img" aria-label="Visa card and Allianz both cover medical costs and luggage" style={{ position: "relative", width: "290px", height: "150px", margin: "18px auto 0" }}>
              <div className="an-l" style={{ position: "absolute", left: "0", top: "0", width: "150px", height: "150px", borderRadius: "9999px", background: "rgba(56,189,248,0.22)", boxShadow: "inset 0 0 0 1.5px var(--sky)" }}>
                <div style={{ position: "absolute", left: "18px", top: "56px", width: "74px" }}>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "18px", fontWeight: "700" }}>Visa card</p>
                  <p style={{ margin: "0", fontSize: "12px", lineHeight: "16px", color: "var(--ink-muted)" }}>Free</p>
                </div>
              </div>
              <div className="an-r" style={{ position: "absolute", right: "0", top: "0", width: "150px", height: "150px", borderRadius: "9999px", background: "rgba(37,99,235,0.14)", boxShadow: "inset 0 0 0 1.5px var(--cobalt)" }}>
                <div style={{ position: "absolute", right: "16px", top: "56px", width: "74px", textAlign: "right" }}>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "18px", fontWeight: "700" }}>Allianz</p>
                  <p style={{ margin: "0", fontSize: "12px", lineHeight: "16px", color: "var(--ink-muted)" }}>€48 a year</p>
                </div>
              </div>
              <div className="an-pop" style={{ position: "absolute", left: "50%", top: "50%", width: "44px", height: "44px", margin: "-22px 0 0 -22px", borderRadius: "9999px", background: "var(--danger-ink)", color: "var(--white)", display: "grid", placeItems: "center", font: "800 18px/1 var(--font-display)" }}>2</div>
            </div>
            <p style={{ margin: "6px 0 0", textAlign: "center", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>covered by both</p>
            <details style={{ marginTop: "14px", borderTop: "1px solid var(--line)" }}>
              <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "44px", fontSize: "15px", fontWeight: "600", color: "var(--link)", cursor: "pointer" }}>
                See why
                <svg className="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              {vals.rows.map((r: any, _k: number) => (
                <div key={_k} style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "8px 0", fontSize: "14px", lineHeight: "20px" }}>
                  <span>{r.t}</span>
                  <span style={{ fontWeight: "700", color: r.color, whiteSpace: "nowrap" }}>{r.who}</span>
                </div>
              ))}
              <p style={{ margin: "8px 0 4px", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>You'd only lose cancellation cover. If you rarely cancel trips, it isn't worth €48 a year.</p>
            </details>
            <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
              <button type="button" onClick={vals.cancel} className="sg-btn sg-btn-primary" style={{ flexGrow: "1", justifyContent: "center" }}>Cancel and save €48</button>
              <Link to="/ask" className="sg-btn sg-btn-secondary" style={{ textDecoration: "none" }}>Ask</Link>
            </div>
          </>
        ) : null}
        {vals.done ? (
          <>
            <div className="an-up" style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "16px", padding: "16px", borderRadius: "18px", background: "var(--success-soft)" }}>
              <span style={{ width: "40px", height: "40px", borderRadius: "9999px", background: "var(--success-ink)", color: "var(--white)", display: "grid", placeItems: "center" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
              </span>
              <p style={{ margin: "0", flexGrow: "1", fontSize: "14px", lineHeight: "20px", color: "var(--success-ink)" }}>
                <strong>Done.</strong>
                {" We'll ask Allianz to cancel at no cost. You save €48 a year."}
              </p>
              <button type="button" onClick={vals.undo} className="sg-btn sg-btn-ghost sg-btn-sm">Undo</button>
            </div>
          </>
        ) : null}
      </article>
      <article className="an-up" style={{ margin: "12px 16px 0", padding: "20px", borderRadius: "24px", background: "var(--surface-cloud)", animationDelay: ".1s" }}>
        <div style={{ display: "flex", gap: "14px" }}>
          <span style={{ width: "48px", height: "48px", borderRadius: "16px", background: "var(--sky-soft)", color: "var(--sky-deep)", display: "grid", placeItems: "center" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5.5 17.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18.5 17.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5.5 14l4-7h5l4 7M9.5 7 12 14h-6.5M14 4h2" />
            </svg>
          </span>
          <div style={{ minWidth: "0" }}>
            <span className="sg-badge sg-badge-info">Gap</span>
            {' '}
            <h2 style={{ margin: "8px 0 0", font: "700 18px/1.3 var(--font-display)" }}>Your bike, outside home</h2>
            <p style={{ margin: "4px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-body)" }}>You cycle to work, but your contents policy only covers it inside the flat.</p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "16px" }}>
          <span style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
            {"From "}
            <strong style={{ font: "800 18px/1 var(--font-display)", color: "var(--ink)" }}>€3</strong>
            {" a month"}
          </span>
          <Link to="/buy/bike" className="sg-btn sg-btn-secondary sg-btn-sm" style={{ textDecoration: "none" }}>See options</Link>
        </div>
      </article>
    </div>
  );
}
