import { KONBINI } from "../theme/colors.js";
import { FONT } from "../theme/fonts.js";

// 가게 로고 — 초록·파랑 두 줄 마크 + 이름. 입구 간판과 매장 안 처마가 같이 쓴다. size 는 글자 크기(CSS 길이)
export function StoreLogo({ size }) {
  const bar = { width: "0.94em", height: "0.38em", borderRadius: 3 };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.25em", fontSize: size, lineHeight: 1 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <div style={{ ...bar, background: KONBINI.green }} />
        <div style={{ ...bar, background: KONBINI.blue }} />
      </div>
      <div style={{ fontFamily: FONT.body, fontWeight: 900, color: KONBINI.navy, letterSpacing: "-.01em" }}>おかしコンビニ</div>
    </div>
  );
}
