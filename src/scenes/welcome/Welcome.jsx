import CUP_IMG from "../../assets/cup.webp";
import MUSH_IMG from "../../assets/mushroom.webp";
import ANIM_IMG from "../../assets/animals.webp";
import { FONT } from "../../theme/fonts.js";
import { KONBINI as C } from "../../theme/colors.js";

// 온보딩 — 문이 열리고 들어서는 순간. 전단지처럼 인사말이 화면을 꽉 채우고, 과자 3종이 차례로 계산대에 놓인다
// 타임라인(초): 입구에서 1.2초 뒤에 켜지고, 벨(5.7초)이 끝나는 4.5초 즈음에 선반으로 넘어간다
const T = { item: 0.5, itemGap: 0.45 };
const SNACKS = [
  { img: CUP_IMG, name: "じゃがりこ", h: "88%" },
  { img: MUSH_IMG, name: "きのこの山", h: "62%" },
  { img: ANIM_IMG, name: "たべっ子どうぶつ", h: "100%" },
];

export default function Welcome() {
  return (
    <div style={{ height: "100%", background: C.red, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", fontFamily: FONT.disp, color: "#fff", whiteSpace: "nowrap" }}>
        <div style={{ fontSize: "min(12.6vw, 24vh)", lineHeight: 1.1 }}>いらっしゃいませ</div>
        <div style={{ fontSize: "min(5vw, 9.5vh)", lineHeight: 1.25, color: C.yellow }}>어서 오세요</div>
      </div>
      <div style={{ height: "46%", flexShrink: 0, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "4%" }}>
        {SNACKS.map((s, i) => (
          <img key={s.name} src={s.img} alt={s.name} draggable={false} style={{ display: "block", height: s.h, width: "auto", animation: `putDown .32s cubic-bezier(.3,0,.5,1) ${T.item + i * T.itemGap}s both` }} />
        ))}
      </div>
      <div style={{ height: "11%", flexShrink: 0, background: C.yellow, borderTop: `6px solid ${C.ink}` }} />
    </div>
  );
}
