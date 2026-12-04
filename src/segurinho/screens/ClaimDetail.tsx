// Ported from design/segurinho-mockups/ClaimDetail.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './ClaimDetail.logic';
import './ClaimDetail.css';

export function ClaimDetail() {
  const vals = useDC(Logic);
  return (
    <div className="sg-ClaimDetail" style={{ width: "100%", minHeight: "100dvh", overflowX: "clip", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <section style={{ position: "relative", overflow: "hidden", padding: "16px 20px 24px", borderRadius: "0 0 32px 32px", background: "var(--cobalt)", color: "var(--on-cobalt)" }}>
        <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-120px", right: "-100px", width: "300px", height: "300px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.5", filter: "blur(70px)" }} />
        <header style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link to="/claims" aria-label="Back" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "rgba(255,255,255,0.16)", color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </Link>
          <span style={{ fontSize: "13px", color: "var(--on-cobalt-muted)" }}>SIN-2026-08841</span>
        </header>
        <p style={{ position: "relative", margin: "18px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--on-cobalt-muted)" }}>Tranquilidade home contents</p>
        <h1 style={{ position: "relative", margin: "4px 0 0", font: "700 26px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Water leak from upstairs</h1>
        <div className="an-up" style={{ position: "relative", marginTop: "18px", padding: "14px", borderRadius: "18px", background: "var(--surface)", color: "var(--ink)", display: "flex", alignItems: "center", gap: "14px", animationDelay: ".1s" }}>
          <span style={{ textAlign: "center", width: "48px", padding: "6px 0", borderRadius: "12px", background: "var(--cobalt-soft)", color: "var(--link)" }}>
            <span style={{ display: "block", font: "800 22px/1 var(--font-display)" }}>5</span>
            {' '}
            <span style={{ display: "block", marginTop: "2px", fontSize: "11px", fontWeight: "700" }}>DEC</span>
          </span>
          <span style={{ flexGrow: "1", minWidth: "0" }}>
            <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>Next</span>
            {' '}
            <span style={{ display: "block", fontSize: "15px", lineHeight: "21px", fontWeight: "700" }}>Assessor visit, 9:00 -13:00</span>
          </span>
          <button type="button" aria-label="Add to calendar" aria-pressed={vals.calPressed} onClick={vals.toggleCal} className={vals.calClass}>{vals.calLabel}</button>
        </div>
      </section>
      <section aria-label="Money" style={{ padding: "22px 20px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: "15px", fontWeight: "700" }}>Tranquilidade pays €1,050</span>
          <span style={{ fontSize: "14px", color: "var(--ink-muted)" }}>of €1,200</span>
        </div>
        <div aria-hidden="true" style={{ display: "flex", gap: "3px", height: "10px", marginTop: "10px", borderRadius: "9999px", overflow: "hidden", background: "var(--surface-cloud)" }}>
          <span className="an-fill" style={{ width: "87.5%", background: "var(--cobalt)", borderRadius: "9999px 0 0 9999px" }} />
          <span style={{ flexGrow: "1", background: "var(--line-strong)" }} />
        </div>
        <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>You pay the first €150. Estimate, until the assessor confirms.</p>
      </section>
      <section style={{ padding: "24px 20px 0" }}>
        <h2 style={{ margin: "0 0 14px", font: "700 18px/1.3 var(--font-display)" }}>Steps</h2>
        <ol style={{ listStyle: "none", margin: "0", padding: "0" }}>
          {vals.steps.map((s: any, _k: number) => (
            <li key={_k} className="an-up" style={{ display: "flex", gap: "14px", animationDelay: s.delay }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span className={s.pulse} style={{ width: "26px", height: "26px", borderRadius: "9999px", background: s.dot, boxShadow: s.ring, color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
                  {s.done ? (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                    </>
                  ) : null}
                </span>
                <span className="an-grow" style={{ width: "2px", flexGrow: "1", minHeight: "18px", background: s.line, animationDelay: s.delay }} />
              </div>
              <div style={{ paddingBottom: "16px" }}>
                <p style={{ margin: "2px 0 0", fontSize: "15px", lineHeight: "22px", fontWeight: s.weight, color: s.color }}>{s.label}</p>
                <p style={{ margin: "0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{s.date}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <details style={{ margin: "4px 20px 0", borderRadius: "16px", background: "var(--surface-cloud)" }}>
        <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", fontSize: "15px", fontWeight: "600", cursor: "pointer" }}>
          What happened
          <svg className="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </summary>
        <p style={{ margin: "0", padding: "0 16px 14px", fontSize: "14px", lineHeight: "21px", color: "var(--ink-body)" }}>
          A pipe burst in the flat upstairs on 17 Nov. Water stained the living-room ceiling and damaged the sofa and a rug. Home in Arroios, Lisbon.
        </p>
      </details>
      {' '}
      <Link to="/ask" style={{ display: "flex", alignItems: "center", gap: "12px", margin: "14px 20px 0", padding: "12px 14px", borderRadius: "16px", boxShadow: "inset 0 0 0 1px var(--line)", color: "var(--ink)", textDecoration: "none" }}>
        <img src="/segurinho/rita.png" alt="" aria-hidden="true" style={{ width: "40px", height: "40px", borderRadius: "9999px", objectFit: "cover", flex: "none", background: "var(--surface-cloud)" }} />
        <span style={{ flexGrow: "1" }}>
          <span style={{ display: "block", fontSize: "15px", lineHeight: "21px", fontWeight: "700" }}>Message Rita</span>
          {' '}
          <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>She's following your claim. Replies within hours.</span>
        </span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ color: "var(--ink-muted)" }}>
          <path d="M9 6l6 6-6 6" />
        </svg>
      </Link>
    </div>
  );
}
