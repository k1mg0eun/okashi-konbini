import { KONBINI } from "../../theme/colors.js";

// 유리창 — 선반 옆 세로 창
export function GlassStrip({ children }) {
  return (
    <div style={{ background: "linear-gradient(180deg, #E4EEF3, #CFDEE6)", border: "6px solid #9EAAB0", borderBottom: "none", borderRadius: "6px 6px 0 0", padding: "18px 14px 20px", position: "relative", overflow: "hidden", zIndex: 2, flex: 1, display: "flex", flexDirection: "column" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(115deg, transparent 0 140px, rgba(255,255,255,.35) 140px 170px)", pointerEvents: "none" }} />
      {children}
    </div>
  );
}

// 유리창에 붙은 안내 포스터 — 「営業中」 팻말 + 이용 안내 + 음료 안내
export function InfoPoster() {
  return (
    <div style={{ maxWidth: 560, margin: "0 auto", display: "flex", flexDirection: "column", gap: 40, alignItems: "center", position: "relative", width: "100%" }}>
      {/* hanging door sign */}
      <div style={{ flexShrink: 0, alignSelf: "center", width: 62, display: "flex", flexDirection: "column", alignItems: "center", marginTop: -18, transformOrigin: "top center", animation: "swing 3.2s ease-in-out infinite" }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#B7C0BC", boxShadow: "inset 0 -2px 0 #8F9A96" }} />
        <div style={{ width: 2, height: 14, background: "#8F9A96" }} />
        <div style={{ width: 62, background: "#fff", border: "2px solid " + KONBINI.ink, borderRadius: 6, padding: "6px 0 5px", textAlign: "center", boxShadow: "0 2px 0 rgba(0,0,0,.2)", fontFamily: "'Noto Sans JP', sans-serif" }}>
          <div style={{ fontWeight: 900, fontSize: 13, color: KONBINI.green, lineHeight: 1 }}>営業中</div>
          <div style={{ fontWeight: 900, fontSize: 8, color: KONBINI.blue, letterSpacing: ".08em", marginTop: 3 }}>24時間</div>
        </div>
      </div>
      {/* poster taped to the glass */}
      <div style={{ width: "100%", maxWidth: 270, background: "#fff", borderRadius: 4, padding: "11px 13px 12px", boxShadow: "0 3px 8px rgba(0,0,0,.12)", position: "relative", fontFamily: "'Noto Sans JP', 'Zen Maru Gothic', sans-serif", color: KONBINI.ink, transform: "rotate(-1.2deg)" }}>
        <div style={{ position: "absolute", top: -6, left: "50%", transform: "translateX(-50%) rotate(-2deg)", width: 46, height: 12, background: "rgba(255,255,255,.7)", border: "1px solid rgba(0,0,0,.08)" }} />
        <div style={{ display: "inline-block", background: KONBINI.green, color: "#fff", fontSize: 10, fontWeight: 900, padding: "2px 8px", borderRadius: 2, letterSpacing: ".1em" }}>あそびかた · 이용 안내</div>
        <div style={{ fontWeight: 900, fontSize: 16, marginTop: 8, lineHeight: 1.35, wordBreak: "keep-all" }}>
          좋아하는 과자를 골라 <span style={{ color: KONBINI.blue }}>뜯으면</span>,<br />미니게임이 시작돼요.
        </div>
        <ol style={{ margin: "8px 0 0", paddingLeft: 18, fontSize: 11, fontWeight: 700, lineHeight: 1.7, wordBreak: "keep-all" }}>
          <li>선반에 놓인 과자를 천천히 구경하세요</li>
          <li>마음에 드는 과자를 톡 누르면 포장이 열려요</li>
          <li>재밌는 미니 게임을 즐겨보세요!</li>
        </ol>
        <div style={{ marginTop: 10, fontSize: 9, fontWeight: 700, color: "#6B7A83", letterSpacing: ".08em" }}>じゃがりこ · きのこの山 · たべっ子どうぶつ</div>
      </div>
      {/* 음료 안내 메모 */}
        <div style={{ width: "100%", maxWidth: 260, background: "#fff", borderRadius: 4, padding: "10px 12px 12px", boxShadow: "0 3px 8px rgba(0,0,0,.12)", position: "relative", fontFamily: "'Noto Sans JP', 'Zen Maru Gothic', sans-serif", color: KONBINI.ink, transform: "rotate(1deg)" }}>
          <div style={{ position: "absolute", top: -6, left: "50%", transform: "translateX(-50%) rotate(2deg)", width: 40, height: 12, background: "rgba(255,255,255,.7)", border: "1px solid rgba(0,0,0,.08)" }} />
          <div style={{ display: "inline-block", background: KONBINI.blue, color: "#fff", fontSize: 10, fontWeight: 900, padding: "2px 8px", borderRadius: 2, letterSpacing: ".1em" }}>のみもの · 음료 안내</div>
          <div style={{ fontWeight: 900, fontSize: 15, marginTop: 8, lineHeight: 1.35, wordBreak: "keep-all" }}>
            시원한 <span style={{ color: KONBINI.blue }}>음료</span>도 마실 수 있어요.
          </div>
          <ol style={{ margin: "8px 0 0", paddingLeft: 18, fontSize: 11, fontWeight: 700, lineHeight: 1.7, wordBreak: "keep-all" }}>
            <li>냉장고 유리문을 톡 눌러 옆으로 미세요</li>
            <li>마음에 드는 음료를 누르면 꺼내져요</li>
            <li>한 줄을 다 비우면 새로 채워져요</li>
          </ol>
          <div style={{ marginTop: 8, fontSize: 9, fontWeight: 700, color: "#6B7A83", letterSpacing: ".08em" }}>コーラ · お茶 · ジュース · 牛乳</div>
        </div>
    </div>
  );
}
