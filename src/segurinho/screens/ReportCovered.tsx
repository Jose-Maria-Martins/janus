// Ported from design/segurinho-mockups/ReportCovered.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './ReportCovered.logic';
import './ReportCovered.css';

export function ReportCovered() {
  const vals = useDC(Logic);
  return (
    <div className="sg-ReportCovered" style={{ width: "100%", minHeight: "100dvh", overflowX: "clip", boxSizing: "border-box", padding: "16px 20px 28px", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", display: "flex", flexDirection: "column" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Link to="/claims" aria-label="Back" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--surface-cloud)", color: "var(--ink)", display: "grid", placeItems: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
        <div role="progressbar" aria-label="Step 2 of 4" aria-valuenow={2} aria-valuemin={1} aria-valuemax={4} style={{ flexGrow: "1", height: "6px", borderRadius: "9999px", background: "var(--cobalt-tint)" }}>
          <div className="an-fill" style={{ width: "50%", height: "6px", borderRadius: "9999px", background: "var(--cobalt)" }} />
        </div>
      </header>
      <div style={{ position: "relative", marginTop: "32px", width: "80px", height: "80px" }}>
        <span aria-hidden="true" className="an-ring" style={{ position: "absolute", inset: "0", borderRadius: "9999px", background: "var(--sky)" }} />
        {' '}
        <span className="an-pop" style={{ position: "absolute", inset: "0", borderRadius: "9999px", background: "var(--sky)", color: "var(--on-sky)", display: "grid", placeItems: "center" }}>
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path className="an-draw" d="M5 12.5l4.5 4.5L19 7" />
          </svg>
        </span>
      </div>
      <h1 className="an-up" style={{ margin: "24px 0 0", font: "700 40px/1.1 var(--font-display)", letterSpacing: "-0.02em", animationDelay: ".25s" }}>Yes, you're covered.</h1>
      <p className="an-up" style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "26px", color: "var(--ink-muted)", animationDelay: ".32s" }}>Water coming from another flat is covered by your Tranquilidade contents policy.</p>
      <div className="an-up" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px", marginTop: "22px", animationDelay: ".4s" }}>
        <div style={{ padding: "14px", borderRadius: "18px", background: "var(--sky-soft)" }}>
          <p style={{ margin: "0", fontSize: "13px", lineHeight: "18px", color: "var(--sky-deep)", fontWeight: "600" }}>They pay up to</p>
          <p style={{ margin: "4px 0 0", font: "800 24px/1 var(--font-display)", fontVariantNumeric: "tabular-nums" }}>€15,000</p>
        </div>
        <div style={{ padding: "14px", borderRadius: "18px", background: "var(--surface-cloud)" }}>
          <p style={{ margin: "0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)", fontWeight: "600" }}>You pay the first</p>
          <p style={{ margin: "4px 0 0", font: "800 24px/1 var(--font-display)", fontVariantNumeric: "tabular-nums" }}>€150</p>
        </div>
      </div>
      <a href="#" style={{ display: "flex", gap: "6px", marginTop: "10px", fontSize: "13px", lineHeight: "18px", textDecoration: "none" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: "2px" }}>
          <path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6" />
        </svg>
        Art. 2.4: Water damage
      </a>
      <fieldset style={{ margin: "24px 0 0", padding: "0", border: "0" }}>
        <legend style={{ padding: "0", fontSize: "15px", lineHeight: "22px", fontWeight: "700" }}>Before you continue</legend>
        <div style={{ display: "grid", gap: "8px", marginTop: "10px" }}>
          {vals.todo.map((t: any, _k: number) => (
            <button key={_k} type="button" role="checkbox" aria-checked={t.checked} onClick={t.flip} className="tick" style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "52px", padding: "10px 14px", border: "0", borderRadius: "16px", background: t.bg, boxShadow: t.ring, color: "var(--ink)", textAlign: "left", fontSize: "15px", lineHeight: "21px" }}>
              <span style={{ width: "24px", height: "24px", borderRadius: "8px", background: t.boxBg, boxShadow: t.boxRing, color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
              </span>
              {t.label}
            </button>
          ))}
        </div>
      </fieldset>
      <div style={{ flexGrow: "1" }} />
      <div style={{ display: "grid", gap: "6px" }}>
        <Link to="/claims/open" className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Continue</Link>
        <Link to="/ask" className="sg-btn sg-btn-ghost" style={{ justifyContent: "center", textDecoration: "none" }}>I'd rather talk to a person</Link>
      </div>
    </div>
  );
}
