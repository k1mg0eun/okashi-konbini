import { KONBINI } from "../theme/colors.js";

// 게임 장면 왼쪽 위 "다른 과자 고르기" 버튼
export function TopBar({ onBack }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "18px 24px 0", position: "relative", zIndex: 2 }}>
      <button className="btn" onClick={onBack} style={{ background: KONBINI.green, color: "#fff", boxShadow: `0 3px 0 ${KONBINI.blue}`, fontSize: 13, whiteSpace: "nowrap", flexShrink: 0 }}>
        ← 다른 과자 고르기
      </button>
    </div>
  );
}
