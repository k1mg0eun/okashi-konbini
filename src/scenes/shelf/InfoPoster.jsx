import { KONBINI } from "../../theme/colors.js";
import { FONT } from "../../theme/fonts.js";

// 유리창 — 선반 옆 세로 창
export function GlassStrip({ children }) {
  return (
    <div style={{ background: "linear-gradient(180deg, #E4EEF3, #CFDEE6)", border: "6px solid #9EAAB0", borderBottom: "none", borderRadius: "6px 6px 0 0", padding: "18px 14px 20px", position: "relative", overflow: "hidden", zIndex: 2, flex: 1, display: "flex", flexDirection: "column" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(115deg, transparent 0 140px, rgba(255,255,255,.35) 140px 170px)", pointerEvents: "none" }} />
      {children}
    </div>
  );
}

// 유리창에 붙은 것들 — 「営業中」 팻말 + 점원이 매직으로 쓴 과자 POP + 냉장고 이용 안내(인쇄물)
export function InfoPoster() {
  return (
    <div style={{ maxWidth: 560, margin: "0 auto", display: "flex", flexDirection: "column", gap: 26, alignItems: "center", position: "relative", width: "100%" }}>
      {/* hanging door sign */}
      <div style={{ flexShrink: 0, alignSelf: "center", width: 62, display: "flex", flexDirection: "column", alignItems: "center", marginTop: -18, transformOrigin: "top center", animation: "swing 3.2s ease-in-out infinite" }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#B7C0BC", boxShadow: "inset 0 -2px 0 #8F9A96" }} />
        <div style={{ width: 2, height: 14, background: "#8F9A96" }} />
        <div style={{ width: 62, background: "#fff", border: "2px solid " + KONBINI.ink, borderRadius: 6, padding: "6px 0 5px", textAlign: "center", boxShadow: "0 2px 0 rgba(0,0,0,.2)", fontFamily: "'Noto Sans JP', sans-serif" }}>
          <div style={{ fontWeight: 900, fontSize: 13, color: KONBINI.green, lineHeight: 1 }}>営業中</div>
          <div style={{ fontWeight: 900, fontSize: 8, color: KONBINI.blue, letterSpacing: ".08em", marginTop: 3 }}>24時間</div>
        </div>
      </div>
      {/* 과자 POP — 노란 종이에 매직 글씨, 마스킹테이프로 붙였다 */}
      <div style={{ position: "relative", width: "100%", maxWidth: 280, background: "#FFE94A", padding: "22px 18px 18px", fontFamily: FONT.hand, color: KONBINI.ink, transform: "rotate(-2deg)", boxShadow: "0 2px 3px rgba(0,0,0,.18)", wordBreak: "keep-all" }}>
        <div style={{ position: "absolute", top: -9, left: 22, width: 64, height: 18, background: "#6FB7D6", opacity: .85, transform: "rotate(-5deg)" }} />
        <div style={{ position: "absolute", top: -7, right: 16, width: 52, height: 18, background: "#6FB7D6", opacity: .85, transform: "rotate(4deg)" }} />
        <div style={{ fontSize: 23, lineHeight: 1.1 }}>눈으로만 보지 말고</div>
        <div style={{ fontSize: 46, lineHeight: 1.1, color: "#D0021B", marginTop: 2 }}>뜯으세요!</div>
        <svg viewBox="0 0 200 8" style={{ display: "block", width: "72%", marginTop: 2 }} aria-hidden="true"><path d="M2 5 C 40 1, 70 7, 110 3 S 170 6, 198 2" fill="none" stroke="#D0021B" strokeWidth="3" strokeLinecap="round" /></svg>
        <div style={{ fontSize: 20, lineHeight: 1.25, marginTop: 10 }}>과자마다 다른 게임이<br />들어 있어요</div>
      </div>
      {/* 냉장고 이용 안내 — 본사에서 내려온 것 같은 작은 인쇄물 */}
      <div style={{ alignSelf: "flex-end", width: "78%", maxWidth: 220, background: "#fff", borderTop: `7px solid ${KONBINI.blue}`, padding: "9px 12px 11px", color: KONBINI.ink, boxShadow: "0 1px 2px rgba(0,0,0,.18)", wordBreak: "keep-all" }}>
        <div style={{ fontWeight: 900, fontSize: 15, color: KONBINI.blue }}>음료 꺼내는 법</div>
        <div style={{ marginTop: 4, fontSize: 12.5, fontWeight: 500, lineHeight: 1.55 }}>유리문을 옆으로 밀고 음료를 누르세요. 한 줄이 비면 바로 채워 둡니다.</div>
      </div>
    </div>
  );
}
