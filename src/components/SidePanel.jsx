import { KONBINI } from "../theme/colors.js";

// 게임 공통: 좌우 분할 (왼쪽 안내 패널 | 오른쪽 플레이 영역)
// 여기서는 틀만 맞추고, 안쪽 생김새는 게임마다 다르다 — 감자: 가격표 / 버섯: 상자 뒷면 / 동물: 도감
export const GAME_COLS = "clamp(300px, 30vw, 420px) 1fr";
export function SidePanel({ bg, color, children }) {
  return (
    <aside style={{ position: "relative", zIndex: 3, background: bg, color, borderRight: `5px solid ${KONBINI.ink}`, display: "flex", flexDirection: "column", minHeight: 0, overflow: "auto" }}>
      {children}
    </aside>
  );
}
