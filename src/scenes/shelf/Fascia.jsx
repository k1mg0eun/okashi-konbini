import { KONBINI } from "../../theme/colors.js";
import { StoreLogo } from "../../components/StoreLogo.jsx";

// 매장 처마 — 입구 간판과 같은 순서로 초록 띠 → 흰 간판 → 파란 선
export function Fascia() {
  return (
    <div style={{ position: "relative", zIndex: 2, flexShrink: 0 }}>
      <div style={{ height: 20, background: KONBINI.green, borderBottom: `4px solid ${KONBINI.ink}` }} />
      <div style={{ background: "#fff", padding: "13px 28px 14px" }}><StoreLogo size={36} /></div>
      <div style={{ height: 20, background: KONBINI.blue, border: `solid ${KONBINI.ink}`, borderWidth: "4px 0" }} />
    </div>
  );
}
