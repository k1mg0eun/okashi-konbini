import { KONBINI as C } from "../../theme/colors.js";
import { FONT } from "../../theme/fonts.js";
import { PKG_IMG } from "./products.js";

// 어떤 과자에 어떤 게임이 들었는지
const GAMES = [["potato", "감자 스틱", "20층 쌓기"], ["mushroom", "버섯 초콜릿", "떨어진 갓 받기"], ["animals", "동물 비스킷", "이름 맞히기"]];

// 벽에 붙은 인쇄 포스터 — 과자를 뜯으면 게임이 나온다는 안내
export function InfoPoster() {
  return (
    <div style={{ flexShrink: 0, background: "#fff", border: `5px solid ${C.ink}`, color: C.ink, wordBreak: "keep-all" }}>
      <div style={{ background: C.red, color: "#fff", padding: "20px 18px 18px", borderBottom: `5px solid ${C.ink}`, fontFamily: FONT.disp, fontSize: "clamp(27px, 3.5vw, 60px)", lineHeight: 1.08, whiteSpace: "nowrap" }}>과자를 뜯으면<br />게임이 나와요</div>
      {GAMES.map(([key, snack, game], i) => (
        <div key={key} style={{ display: "flex", alignItems: "center", gap: 14, padding: "9px 14px", borderTop: i ? `3px solid ${C.ink}` : 0 }}>
          <div style={{ width: 62, height: 48, flexShrink: 0, background: `url(${PKG_IMG[key]}) center / contain no-repeat` }} />
          <div style={{ lineHeight: 1.3 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700 }}>{snack}</div>
            <div style={{ fontSize: "clamp(16px, 1.3vw, 20px)", fontWeight: 900 }}>{game}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
