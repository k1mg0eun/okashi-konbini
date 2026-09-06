import { KONBINI } from "../../theme/colors.js";

// 매장 처마와 간판 
export function Fascia() {
  return (
    <div style={{ position: "relative", zIndex: 2, flexShrink: 0 }}>
      {/* eave */}
      <div style={{ height: 8, background: "linear-gradient(180deg, #CFD6D3, #B7C0BC)" }} />
      {/* fascia band */}
      <div style={{ background: KONBINI.green, padding: "12px 22px 0", position: "relative" }}>
        <div style={{ width: "fit-content", background: "#fff", borderRadius: 4, padding: "16px 24px 14px", boxShadow: "0 2px 0 rgba(0,0,0,.15)", display: "flex", alignItems: "baseline", gap: 14 }}>
          <div style={{ fontFamily: "'Noto Sans JP', sans-serif", fontWeight: 900, fontSize: 28, color: KONBINI.blue, letterSpacing: "-.01em", lineHeight: 1 }}>おかしコンビニ</div>
          <div style={{ fontSize: 10, fontWeight: 700, color: KONBINI.green, letterSpacing: ".22em" }}>과자 편의점 · OKASHI KONBINI · 24H</div>
        </div>
        {/* stripes */}
        <div style={{ marginTop: 8, height: 6, background: "#fff" }} />
        <div style={{ height: 6, background: KONBINI.blue }} />
      </div>
    </div>
  );
}
