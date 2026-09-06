// 게임 공통: 좌우 분할 (왼쪽 안내 패널 | 오른쪽 플레이 영역)
export const GAME_COLS = "clamp(300px, 30vw, 420px) 1fr";
export function SidePanel({ bg, border, color, children }) {
  return (
    <aside style={{ position: "relative", zIndex: 3, background: bg, color, borderRight: `5px solid ${border}`, display: "flex", flexDirection: "column", minHeight: 0, overflow: "auto", boxShadow: "6px 0 28px rgba(0,0,0,.10)" }}>
      {children}
    </aside>
  );
}
export const PANEL_BODY = { padding: "18px 24px 26px", display: "flex", flexDirection: "column", gap: 22, flex: 1 };
export const PANEL_GROUP = { margin: "auto 0", display: "flex", flexDirection: "column", gap: 22 }; // 타이틀·설명·점수 묶음을 세로 가운데로
