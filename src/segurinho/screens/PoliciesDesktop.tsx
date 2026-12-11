// Ported from design/segurinho-mockups/PoliciesDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './PoliciesDesktop.logic';
import { Sidebar } from './Sidebar';
import './PoliciesDesktop.css';

export function PoliciesDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-PoliciesDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ flex: "1 1 240px", background: "var(--surface-cloud)", borderRight: "1px solid var(--line)" }}>
        <Sidebar current="policies" />
      </aside>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", padding: "32px 40px 56px" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <h1 style={{ margin: "0", font: "700 34px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Policies</h1>
          <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "26px", color: "var(--ink-muted)" }}>Everything you're insured for, with every insurer.</p>
          <div className="an-up" style={{ position: "relative", overflow: "hidden", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", marginTop: "28px", padding: "28px", borderRadius: "28px", background: "var(--cobalt)", color: "var(--on-cobalt)", boxShadow: "0 16px 40px rgba(37,99,235,0.28)" }}>
            <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-130px", right: "-80px", width: "320px", height: "320px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.5", filter: "blur(70px)" }} />
            <div style={{ position: "relative" }}>
              <p style={{ margin: "0", fontSize: "14px", fontWeight: "700", color: "var(--on-cobalt-muted)" }}>You pay</p>
              <p style={{ margin: "6px 0 0", font: "800 44px/1.1 var(--font-display)" }}>
                {"€83 "}
                <span style={{ font: "600 18px/1 var(--font-text)", color: "var(--on-cobalt-muted)" }}>a month</span>
              </p>
            </div>
            <p style={{ position: "relative", margin: "0", fontSize: "16px", lineHeight: "24px", color: "var(--on-cobalt-muted)" }}>4 policies with 4 insurers. 2 need a look.</p>
          </div>
          <h2 style={{ margin: "36px 0 12px", font: "700 20px/1.3 var(--font-display)" }}>Next renewal first</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))", gap: "12px" }}>
            {vals.policies.map((p: any, _k: number) => (
              <Link key={_k} to={p.href} className="lift an-up" style={{ display: "flex", alignItems: "center", gap: "14px", padding: "18px 20px", borderRadius: "22px", background: "var(--surface-cloud)", color: "var(--ink)", textDecoration: "none", animationDelay: p.delay }}>
                <span style={{ width: "48px", height: "48px", flex: "none", borderRadius: "14px", background: p.tileBg, color: p.tileInk, display: "grid", placeItems: "center" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={p.d} />
                  </svg>
                </span>
                <span style={{ flexGrow: "1", minWidth: "0" }}>
                  <span style={{ display: "block", fontSize: "16px", lineHeight: "1.4", fontWeight: "700" }}>{p.name}</span>
                  {' '}
                  <span style={{ display: "block", marginTop: "2px", fontSize: "14px", lineHeight: "1.4", color: "var(--ink-muted)" }}>{p.sub}</span>
                  {' '}
                  {p.hasFlag ? (
                    <>
                      <span className="sg-badge sg-badge-danger" style={{ marginTop: "6px" }}>{p.flag}</span>
                    </>
                  ) : null}
                </span>
                <span style={{ flex: "none", textAlign: "right" }}>
                  <span style={{ display: "block", fontSize: "18px", lineHeight: "24px", fontWeight: "700", fontVariantNumeric: "tabular-nums" }}>{p.price}</span>
                  {' '}
                  <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>a month</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
