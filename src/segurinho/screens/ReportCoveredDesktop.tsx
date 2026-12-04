// Ported from design/segurinho-mockups/ReportCoveredDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './ReportCoveredDesktop.logic';
import { Sidebar } from './Sidebar';
import './ReportCoveredDesktop.css';

export function ReportCoveredDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-ReportCoveredDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ flex: "1 1 240px", background: "var(--surface-cloud)", borderRight: "1px solid var(--line)" }}>
        <Sidebar current="claims" />
      </aside>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", padding: "32px 40px 56px" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
            <Link to="/claims" style={{ textDecoration: "none" }}>Claims</Link>
            {" / "}
            <span aria-current="page">Report something</span>
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", maxWidth: "420px", marginTop: "16px" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--ink-muted)", whiteSpace: "nowrap" }}>Step 2 of 4</span>
            <div role="progressbar" aria-label="Step 2 of 4" aria-valuenow={2} aria-valuemin={1} aria-valuemax={4} style={{ flexGrow: "1", height: "6px", borderRadius: "9999px", background: "var(--cobalt-tint)" }}>
              <div className="an-fill" style={{ width: "50%", height: "6px", borderRadius: "9999px", background: "var(--cobalt)" }} />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))", gap: "40px", marginTop: "36px", alignItems: "start" }}>
            <div>
              <div style={{ position: "relative", width: "88px", height: "88px" }}>
                <span aria-hidden="true" className="an-ring" style={{ position: "absolute", inset: "0", borderRadius: "9999px", background: "var(--sky)" }} />
                {' '}
                <span className="an-pop" style={{ position: "absolute", inset: "0", borderRadius: "9999px", background: "var(--sky)", color: "var(--on-sky)", display: "grid", placeItems: "center" }}>
                  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path className="an-draw" d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
              </div>
              <h1 className="an-up" style={{ margin: "28px 0 0", font: "700 52px/1.08 var(--font-display)", letterSpacing: "-0.025em", animationDelay: ".25s" }}>Yes, you're covered.</h1>
              <p className="an-up" style={{ margin: "14px 0 0", maxWidth: "480px", fontSize: "18px", lineHeight: "28px", color: "var(--ink-muted)", animationDelay: ".32s" }}>Water coming from another flat is covered by your Tranquilidade contents policy.</p>
              <div className="an-up" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px", maxWidth: "480px", marginTop: "28px", animationDelay: ".4s" }}>
                <div style={{ padding: "18px", borderRadius: "20px", background: "var(--sky-soft)" }}>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", color: "var(--sky-deep)", fontWeight: "600" }}>They pay up to</p>
                  <p style={{ margin: "6px 0 0", font: "800 30px/1 var(--font-display)", fontVariantNumeric: "tabular-nums" }}>€15,000</p>
                </div>
                <div style={{ padding: "18px", borderRadius: "20px", background: "var(--surface-cloud)" }}>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)", fontWeight: "600" }}>You pay the first</p>
                  <p style={{ margin: "6px 0 0", font: "800 30px/1 var(--font-display)", fontVariantNumeric: "tabular-nums" }}>€50</p>
                </div>
              </div>
              {' '}
              <Link to="/policies" style={{ display: "inline-flex", gap: "6px", marginTop: "14px", fontSize: "14px", lineHeight: "20px", textDecoration: "none" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: "2px" }}>
                  <path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6" />
                </svg>
                Art. 2.4: Water damage
              </Link>
            </div>
            <section className="an-up" style={{ padding: "28px", borderRadius: "28px", background: "var(--surface-cloud)", animationDelay: ".45s" }}>
              <fieldset style={{ margin: "0", padding: "0", border: "0" }}>
                <legend style={{ padding: "0", font: "700 20px/1.3 var(--font-display)" }}>Before you continue</legend>
                <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>Two quick things that make the claim go faster.</p>
                <div style={{ display: "grid", gap: "10px", marginTop: "18px" }}>
                  {vals.todo.map((t: any, _k: number) => (
                    <button key={_k} type="button" role="checkbox" aria-checked={t.checked} onClick={t.flip} className="tick" style={{ display: "flex", alignItems: "center", gap: "14px", minHeight: "56px", padding: "12px 16px", border: "0", borderRadius: "18px", background: t.bg, boxShadow: t.ring, color: "var(--ink)", textAlign: "left", fontSize: "16px", lineHeight: "22px" }}>
                      <span style={{ width: "26px", height: "26px", flex: "none", borderRadius: "8px", background: t.boxBg, boxShadow: t.boxRing, color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12.5l4.5 4.5L19 7" />
                        </svg>
                      </span>
                      {t.label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "24px" }}>
                <Link to="/claims/open" className="sg-btn sg-btn-primary" style={{ height: "52px", padding: "0px 28px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Continue</Link>
                <Link to="/ask" className="sg-btn sg-btn-ghost" style={{ height: "52px", textDecoration: "none" }}>Talk to a person</Link>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
