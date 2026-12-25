import { KONBINI } from "../theme/colors.js";

// 게임 장면 왼쪽 위 "선반으로 돌아가기" 버튼
export function TopBar({ onBack }) {
  return (
    <div style={{ padding: "20px 24px 0" }}>
      <button className="btn" onClick={onBack} style={{ background: "#fff", color: KONBINI.green, borderColor: KONBINI.green, fontSize: 14 }}>선반으로 돌아가기</button>
    </div>
  );
}
