import CUP_IMG from "../../assets/cup.png";
import MUSH_IMG from "../../assets/mushroom.png";
import ANIM_IMG from "../../assets/animals.png";
import { FONT } from "../../theme/fonts.js";
import { KONBINI } from "../../theme/colors.js";

// 온보딩 — 문이 열리고 매장 안으로 들어서는 순간. 조명이 켜지고, 점원이 인사하고, 오늘의 과자 3종 POP 가 세워진다
// 타임라인(초): 입구에서 1.2초 뒤에 켜지므로, 벨(5.7초)이 끝나는 4.5초 즈음에 안으로 걸어 들어가며 끝난다
const T = { greet: 0.45, card: 1.3, cardGap: 0.25, hint: 2.7, out: 3.95 };

const SNACKS = [
  { img: CUP_IMG, ja: "じゃがりこ", ko: "감자 스틱 탑 쌓기", h: 92, tilt: -3 },
  { img: MUSH_IMG, ja: "きのこの山", ko: "초코 버섯 받기", h: 80, tilt: 2 },
  { img: ANIM_IMG, ja: "たべっ子どうぶつ", ko: "동물 비스킷 퀴즈", h: 96, tilt: -1.5 },
];

const RED = "#D0021B", POP_YELLOW = "#FFF07A";

export default function Welcome() {
  return (
    <div style={{ height: "100vh", background: KONBINI.wall, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {/* 페그보드 벽 */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(#D7DEDB 1.4px, transparent 1.8px)", backgroundSize: "18px 18px" }} />
      {/* 천장 형광등 세 줄 — 왼쪽부터 차례로 깜빡이며 켜진다 */}
      <div style={{ position: "relative", zIndex: 2, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, padding: "18px 60px 0", flexShrink: 0 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ height: 12, borderRadius: 6, background: "#fff", boxShadow: "0 0 22px 8px rgba(255,255,255,.95), 0 2px 0 #C9D1CE", animation: `welcomeLight .7s steps(1, end) ${i * 0.15}s both` }} />
        ))}
      </div>
      {/* 조명이 켜지기 전 어두운 매장 */}
      <div style={{ position: "absolute", inset: 0, background: "rgba(18,24,38,.6)", zIndex: 1, pointerEvents: "none", animation: "welcomeDim .7s ease-out .25s forwards" }} />

      {/* 본문 — 마지막에 통째로 확대되며 사라진다 (안으로 걸어 들어가는 느낌) */}
      <div style={{ position: "relative", zIndex: 2, flex: 1, minHeight: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34, padding: "0 24px 24px", animation: `welcomeOut .55s ease-in ${T.out}s forwards` }}>
        {/* 점원의 인사 말풍선 */}
        <div style={{ position: "relative", background: "#fff", border: `4px solid ${KONBINI.ink}`, borderRadius: 28, padding: "22px 48px 20px", boxShadow: "0 8px 0 rgba(0,0,0,.14)", textAlign: "center", animation: `welcomePop .55s cubic-bezier(.2,.9,.3,1.35) ${T.greet}s both` }}>
          <div style={{ fontFamily: FONT.disp, fontSize: "clamp(44px, 5vw, 72px)", lineHeight: 1.1, color: KONBINI.blue, textShadow: `4px 4px 0 ${POP_YELLOW}`, whiteSpace: "nowrap" }}>いらっしゃいませ！</div>
          <div style={{ marginTop: 8, fontSize: 14, fontWeight: 700, letterSpacing: ".22em", color: KONBINI.green }}>어서 오세요 · 과자 편의점</div>
          {/* 말풍선 꼬리 */}
          <div style={{ position: "absolute", left: 56, bottom: -22, width: 0, height: 0, borderLeft: "14px solid transparent", borderRight: "14px solid transparent", borderTop: `22px solid ${KONBINI.ink}` }} />
          <div style={{ position: "absolute", left: 60, bottom: -15, width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: "16px solid #fff" }} />
        </div>

        {/* 오늘의 과자 POP 카드 3장 — 한 장씩 세워진다 */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 26, marginTop: 10 }}>
          {SNACKS.map((s, i) => (
            <div key={s.ja} style={{ "--r": `${s.tilt}deg`, width: 196, background: POP_YELLOW, borderTop: `10px solid ${RED}`, borderRadius: 6, padding: "14px 12px 12px", boxShadow: "0 6px 0 #D9C24A, 0 10px 18px rgba(0,0,0,.14)", textAlign: "center", animation: `welcomeUp .5s cubic-bezier(.2,.9,.3,1.3) ${T.card + i * T.cardGap}s both` }}>
              <div style={{ height: 100, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
                <img src={s.img} alt="" draggable={false} style={{ height: s.h, width: "auto", maxWidth: 150, objectFit: "contain", filter: "drop-shadow(0 4px 4px rgba(0,0,0,.2))" }} />
              </div>
              <div style={{ marginTop: 10, fontFamily: "'Noto Sans JP', sans-serif", fontWeight: 900, fontSize: 17, color: RED, letterSpacing: ".02em", whiteSpace: "nowrap" }}>{s.ja}</div>
              <div style={{ marginTop: 3, fontSize: 11, fontWeight: 700, color: KONBINI.ink, letterSpacing: ".06em" }}>{s.ko}</div>
            </div>
          ))}
        </div>

        {/* 안내 한 줄 */}
        <div style={{ textAlign: "center", animation: `welcomeUp .5s ease-out ${T.hint}s both` }}>
          <div style={{ fontFamily: FONT.disp, fontSize: 24, color: KONBINI.ink }}>すきな おかしを ひとつ えらんでね</div>
          <div style={{ marginTop: 4, fontSize: 13, fontWeight: 700, letterSpacing: ".12em", color: "#6B7A83" }}>좋아하는 과자를 하나 골라 주세요</div>
          <div style={{ marginTop: 10, fontFamily: FONT.disp, fontSize: 22, color: KONBINI.green, animation: "floaty 1.1s ease-in-out infinite" }}>▼</div>
        </div>
      </div>

      {/* 바닥 타일 */}
      <div style={{ position: "relative", zIndex: 2, height: 64, flexShrink: 0, background: "linear-gradient(180deg, #B9C3BF 0 8px, #DDE3E0 8px)", backgroundImage: "linear-gradient(180deg, #B9C3BF 0 8px, transparent 8px), linear-gradient(90deg, rgba(0,0,0,.06) 1px, transparent 1px), linear-gradient(180deg, rgba(0,0,0,.06) 1px, transparent 1px)", backgroundSize: "100% 100%, 56px 56px, 56px 56px", boxShadow: "inset 0 10px 14px -8px rgba(0,0,0,.25)" }} />
    </div>
  );
}
