// Ported from design/segurinho-mockups/CompareOffers.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './CompareOffers.logic';
import './CompareOffers.css';

export function CompareOffers() {
  const vals = useDC(Logic);
  return (
    <div className="sg-CompareOffers" style={{ position: "relative", width: "100%", minHeight: "100dvh", overflowX: "clip", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", paddingBottom: "130px" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "14px", padding: "16px 20px 0" }}>
        <Link to="/policies/open" aria-label="Back" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--surface-cloud)", color: "var(--ink)", display: "grid", placeItems: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
        <span style={{ fontSize: "15px", fontWeight: "600" }}>Car insurance</span>
      </header>
      <section style={{ padding: "22px 20px 0" }}>
        <span className="sg-badge sg-badge-success">Save up to €78 a year</span>
        {' '}
        <h1 style={{ margin: "12px 0 0", font: "700 30px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Same cover, for less</h1>
        <p style={{ margin: "8px 0 0", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>At renewal you'd pay Fidelidade €510 a year. Tap an offer to see what changes.</p>
      </section>
      <div role="radiogroup" aria-label="Offers" style={{ display: "grid", gap: "10px", padding: "20px 20px 0" }}>
        {vals.offers.map((o: any, _k: number) => (
          <button key={_k} type="button" role="radio" aria-checked={o.checked} onClick={o.pick} className="offer an-up" style={{ textAlign: "left", padding: "16px", border: "0", borderRadius: "20px", background: o.bg, boxShadow: o.ring, color: "var(--ink)", animationDelay: o.delay }}>
            <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span aria-hidden="true" style={{ width: "44px", height: "44px", borderRadius: "14px", background: o.tileBg, boxShadow: o.tileRing, color: o.tileInk, display: "grid", placeItems: "center", overflow: "hidden", font: "800 14px/1 var(--font-display)" }}>
                {o.hasLogo ? (
                  <>
                    <img src={o.logo} alt="" style={{ width: o.logoW, height: o.logoW, objectFit: "contain" }} />
                  </>
                ) : null}
                {o.noLogo ? (
                  <>
                    <span style={{ width: "100%", height: "100%", background: o.phBg, color: "var(--white)", display: "grid", placeItems: "center" }}>
                      <svg width="45%" height="45%" viewBox="0 0 24 24">
                        <path d={o.phD} fill="currentColor" fillRule="evenodd" />
                      </svg>
                    </span>
                  </>
                ) : null}
              </span>
              <span style={{ flexGrow: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontSize: "16px", lineHeight: "22px", fontWeight: "700" }}>{o.name}</span>
                {' '}
                <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", fontWeight: "700", color: o.tagColor }}>{o.tag}</span>
              </span>
              <span style={{ textAlign: "right" }}>
                <span style={{ display: "block", font: "800 21px/1.2 var(--font-display)", fontVariantNumeric: "tabular-nums" }}>{o.year}</span>
                {' '}
                <span style={{ display: "block", fontSize: "12px", lineHeight: "16px", color: "var(--ink-muted)" }}>a year</span>
              </span>
            </span>
            {' '}
            {o.open ? (
              <>
                <span className="an-up" style={{ display: "grid", gap: "8px", marginTop: "14px", paddingTop: "14px", borderTop: "1px solid var(--line)" }}>
                  {o.diffs.map((d: any, _k2: number) => (
                    <span key={_k2} style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", lineHeight: "20px", color: "var(--ink-body)" }}>
                      <span style={{ width: "22px", height: "22px", borderRadius: "8px", background: d.bg, color: d.ink, display: "grid", placeItems: "center" }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d={d.d} />
                        </svg>
                      </span>
                      {d.t}
                    </span>
                  ))}
                </span>
              </>
            ) : null}
          </button>
        ))}
      </div>
      <footer style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "20", padding: "14px 20px 28px", display: "grid", gap: "8px", background: "rgba(255,255,255,0.86)", backdropFilter: "blur(20px) saturate(180%)", WebkitBackdropFilter: "blur(20px) saturate(180%)", borderTop: "1px solid var(--line)" }}>
        <button type="button" onClick={vals.confirm} className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px" }}>{vals.cta}</button>
        <p style={{ margin: "0", textAlign: "center", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{vals.note}</p>
      </footer>
      {vals.switched ? (
        <>
          <div className="an-fade" style={{ position: "absolute", inset: "0", background: "rgba(11,19,43,0.4)" }} />
          <div role="dialog" aria-modal="true" aria-labelledby="sw-t" className="an-sheet" style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "20", padding: "12px 20px 28px", borderRadius: "28px 28px 0 0", background: "var(--surface)" }}>
            <div aria-hidden="true" style={{ width: "40px", height: "5px", margin: "0 auto", borderRadius: "9999px", background: "var(--line-strong)" }} />
            {' '}
            <span style={{ display: "grid", placeItems: "center", width: "56px", height: "56px", marginTop: "18px", borderRadius: "18px", background: "var(--cobalt)", color: "var(--on-cobalt)" }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7" />
              </svg>
            </span>
            {' '}
            <h2 id="sw-t" style={{ margin: "16px 0 0", font: "700 24px/1.25 var(--font-display)" }}>{vals.sheetTitle}</h2>
            <ol style={{ listStyle: "none", margin: "18px 0 0", padding: "0", display: "grid", gap: "14px" }}>
              {vals.steps.map((s: any, _k: number) => (
                <li key={_k} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <span style={{ width: "24px", height: "24px", borderRadius: "9999px", background: s.dot, color: s.dotInk, display: "grid", placeItems: "center", fontSize: "12px", fontWeight: "700" }}>{s.n}</span>
                  <span>
                    <span style={{ display: "block", fontSize: "15px", lineHeight: "21px", fontWeight: s.weight }}>{s.t}</span>
                    {' '}
                    <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{s.when}</span>
                  </span>
                </li>
              ))}
            </ol>
            {vals.needSign ? (
              <>
                <p style={{ margin: "18px 0 0", padding: "14px", borderRadius: "16px", background: "var(--surface-cloud)", fontSize: "14px", lineHeight: "20px", color: "var(--ink-body)" }}>{vals.signText}</p>
              </>
            ) : null}
            <div style={{ display: "flex", gap: "10px", marginTop: "22px" }}>
              {vals.canUndo ? (
                <>
                  <button type="button" onClick={vals.undo} className="sg-btn sg-btn-secondary" style={{ height: "52px", justifyContent: "center" }}>Undo</button>
                </>
              ) : null}
              {vals.needSign ? (
                <>
                  <button type="button" onClick={vals.sign} className="sg-btn sg-btn-primary" style={{ flexGrow: "1", height: "52px", justifyContent: "center", fontSize: "16px" }}>Sign and switch</button>
                </>
              ) : null}
              {vals.isDone ? (
                <>
                  <Link to="/" className="sg-btn sg-btn-primary" style={{ flexGrow: "1", height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Back to home</Link>
                </>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
