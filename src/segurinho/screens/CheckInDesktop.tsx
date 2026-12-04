// Ported from design/segurinho-mockups/CheckInDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './CheckInDesktop.logic';
import { Sidebar } from './Sidebar';
import './CheckInDesktop.css';

export function CheckInDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-CheckInDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ flex: "1 1 240px", background: "var(--surface-cloud)", borderRight: "1px solid var(--line)" }}>
        <Sidebar current="home" />
      </aside>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", padding: "32px 40px 56px" }}>
        <div style={{ maxWidth: "1040px", margin: "0 auto" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
            <Link to="/" style={{ textDecoration: "none" }}>Home</Link>
            {" / "}
            <span aria-current="page">Life check-in</span>
          </nav>
          <h1 style={{ margin: "16px 0 0", font: "700 34px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>What changed this year?</h1>
          <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "26px", color: "var(--ink-muted)" }}>Pick all that apply. We'll tell you what to adjust.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))", gap: "28px", marginTop: "28px", alignItems: "start" }}>
            <div role="group" aria-label="What changed" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
              {vals.events.map((e: any, _k: number) => (
                <button key={_k} type="button" aria-pressed={e.pressed} onClick={e.flip} className="chip" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "18px", minHeight: "132px", padding: "20px", border: "0", borderRadius: "22px", background: e.bg, color: e.color, textAlign: "left" }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={e.d} />
                  </svg>
                  <span style={{ fontSize: "18px", lineHeight: "24px", fontWeight: "700" }}>{e.label}</span>
                </button>
              ))}
            </div>
            <section aria-labelledby="adjust" style={{ padding: "24px", borderRadius: "24px", background: "var(--surface-cloud)" }}>
              <h2 id="adjust" style={{ margin: "0", font: "700 20px/1.3 var(--font-display)" }}>What to adjust</h2>
              {vals.hasAdvice ? (
                <>
                  <div style={{ display: "grid", gap: "10px", marginTop: "16px" }}>
                    {vals.advice.map((a: any, _k: number) => (
                      <div key={_k} className="an-up" style={{ padding: "16px 18px", borderRadius: "18px", background: "var(--surface)" }}>
                        <p style={{ margin: "0", fontSize: "16px", lineHeight: "22px", fontWeight: "700" }}>{a.label}</p>
                        <p style={{ margin: "4px 0 0", fontSize: "15px", lineHeight: "22px", color: "var(--ink-body)" }}>{a.t}</p>
                      </div>
                    ))}
                  </div>
                </>
              ) : null}
              {vals.noAdvice ? (
                <>
                  <p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>Pick a change and we'll tell you what it means for your cover.</p>
                </>
              ) : null}
              {' '}
              <Link to="/" className="sg-btn sg-btn-primary" style={{ marginTop: "20px", minWidth: "160px", justifyContent: "center", textDecoration: "none" }}>Done</Link>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
