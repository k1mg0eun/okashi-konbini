import CUP_IMG from "../../assets/cup.png";
import MUSH_IMG from "../../assets/mushroom.png";
import ANIM_IMG from "../../assets/animals.png";
import { FONT } from "../../theme/fonts.js";
import { KONBINI } from "../../theme/colors.js";

// 온보딩 — 문이 열리고 매장 안으로 들어서는 순간. 점원이 인사하고, 입구 앞 진열대에 과자 3종이 놓인다
// 타임라인(초): 입구에서 1.2초 뒤에 켜지므로, 벨(5.7초)이 끝나는 4.5초 즈음에 안으로 걸어 들어가며 끝난다
const T = { greet: 0.2, item: 0.9, itemGap: 0.3, out: 3.8 };

const RED = "#D0021B";
// h: 진열대 높이 기준 크기. pop: 과자마다 점원이 따로 써 붙인 쪽지 — 종이도 자리도 제각각이다
const SNACKS = [
  { img: CUP_IMG, name: "じゃがりこ", h: "74%", pop: { text: "20층까지 쌓은 사람?", bg: "#FFE94A", color: KONBINI.ink, rot: -5, left: "-18%", width: 142 } },
  { img: MUSH_IMG, name: "きのこの山", h: "52%", pop: { text: "떨어지는 갓 조심", bg: "#fff", color: RED, border: `3px solid ${RED}`, rot: 2, left: "38%", width: 208 } },
  { img: ANIM_IMG, name: "たべっ子どうぶつ", h: "86%", pop: { text: "이름 다 알아요?", bg: "#F7A8C0", color: KONBINI.ink, rot: 6, left: "68%", width: 124 } },
];

export default function Welcome() {
  return (
    <div style={{ height: "100%", background: KONBINI.wall, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {/* 페그보드 벽 */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(#D7DEDB 1.4px, transparent 1.8px)", backgroundSize: "18px 18px" }} />
      {/* 천장 조명 띠 */}
      <div style={{ position: "relative", zIndex: 2, height: 10, flexShrink: 0, background: "linear-gradient(180deg, #FFFFFF, #E9EDEB)", boxShadow: "0 2px 0 #C9D1CE, 0 12px 28px rgba(255,255,255,.9)" }} />

      {/* 본문 — 마지막에 천천히 확대된다 (안으로 걸어 들어가는 느낌) */}
      <div style={{ position: "relative", zIndex: 2, flex: 1, minHeight: 0, display: "flex", flexDirection: "column", alignItems: "center", animation: `welcomeOut 1.2s ease-in ${T.out}s forwards` }}>
        {/* 점원의 인사 — 화면 왼쪽 밖 계산대에서 들려온다 */}
        <div style={{ flex: 1, minHeight: 0, width: "min(1080px, 92%)", display: "flex", alignItems: "center" }}>
          <div style={{ position: "relative", background: "#fff", border: `3px solid ${KONBINI.ink}`, borderRadius: 14, padding: "18px 34px 20px", fontFamily: FONT.hand, color: KONBINI.ink, transformOrigin: "0 70%", animation: `welcomePop .45s cubic-bezier(.2,.9,.3,1.2) ${T.greet}s both` }}>
            <div style={{ fontSize: "clamp(48px, 5.6vw, 80px)", lineHeight: 1.15, whiteSpace: "nowrap" }}>いらっしゃいませ〜</div>
            <div style={{ marginTop: 4, fontSize: "clamp(24px, 2.4vw, 34px)", lineHeight: 1.2 }}>어서 오세요. 하나 골라서 뜯어 보세요!</div>
            <svg width="40" height="34" viewBox="0 0 40 34" style={{ position: "absolute", left: -37, bottom: 26 }} aria-hidden="true"><path d="M40 2 L4 26 L40 22" fill="#fff" stroke={KONBINI.ink} strokeWidth="3" strokeLinejoin="round" /></svg>
          </div>
        </div>

        {/* 입구 앞 진열대 */}
        <div style={{ height: "50%", width: "min(1080px, 92%)", flexShrink: 0, display: "flex", alignItems: "flex-end", justifyContent: "space-around", padding: "0 3%" }}>
          {SNACKS.map((s, i) => (
            <div key={s.name} style={{ position: "relative", height: s.h, animation: `welcomeUp .4s cubic-bezier(.2,.9,.3,1.15) ${T.item + i * T.itemGap}s both` }}>
              <img src={s.img} alt={s.name} draggable={false} style={{ display: "block", height: "100%", maxWidth: "30vw", objectFit: "contain", objectPosition: "bottom" }} />
              <div style={{ position: "absolute", top: -38, left: s.pop.left, width: s.pop.width, padding: "9px 10px 10px", background: s.pop.bg, color: s.pop.color, border: s.pop.border, fontFamily: FONT.hand, fontSize: 26, lineHeight: 1.12, textAlign: "center", wordBreak: "keep-all", transform: `rotate(${s.pop.rot}deg)`, boxShadow: "0 2px 3px rgba(0,0,0,.2)" }}>{s.pop.text}</div>
            </div>
          ))}
        </div>
        {/* 진열대 상판 + 앞판 */}
        <div style={{ width: "min(1140px, 97%)", flexShrink: 0 }}>
          <div style={{ height: 14, background: "linear-gradient(180deg, #FFFFFF, #E3E8E6)", boxShadow: "0 3px 0 #C5CDCA" }} />
          <div style={{ height: 74, margin: "0 14px", background: KONBINI.green, borderTop: "14px solid #fff", boxShadow: `inset 0 5px 0 ${KONBINI.blue}` }} />
        </div>
      </div>

      {/* 바닥 타일 */}
      <div style={{ position: "relative", zIndex: 2, height: 64, flexShrink: 0, backgroundColor: "#EEF1F0", backgroundImage: "linear-gradient(180deg, #B9C3BF 0 8px, transparent 8px), linear-gradient(90deg, rgba(0,0,0,.06) 1px, transparent 1px), linear-gradient(180deg, rgba(0,0,0,.06) 1px, transparent 1px)", backgroundSize: "100% 100%, 56px 56px, 56px 56px", boxShadow: "inset 0 10px 14px -8px rgba(0,0,0,.25)" }} />
    </div>
  );
}
