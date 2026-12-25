import { KONBINI } from "../../theme/colors.js";
import { StoreLogo } from "../../components/StoreLogo.jsx";

// 매장 처마 — 입구 간판과 같은 순서로 초록 띠 → 흰 간판 → 파란 선
export function Fascia() {
  return (
    <div style={{ position: "relative", zIndex: 2, flexShrink: 0 }}>
      <div style={{ height: 8, background: "linear-gradient(180deg, #CFD6D3, #B7C0BC)" }} />
      <div style={{ height: 18, background: KONBINI.green }} />
      <div style={{ background: "#fff", padding: "14px 24px" }}><StoreLogo size={34} /></div>
      <div style={{ height: 6, background: KONBINI.blue }} />
    </div>
  );
}
