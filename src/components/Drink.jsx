import { FONT } from "../theme/fonts.js";

// 음료 그림 8종 — 과자 포장처럼 검은 외곽선 + 평평한 색. 냉장고와 입구 유리창 너머 진열대가 같이 쓴다
const INK = "#1F1A17";
const line = { stroke: INK, strokeWidth: 2, strokeLinejoin: "round" };
const T = ({ x, y, size, fill, children, ...rest }) => <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" fontFamily={FONT.body} fontWeight="900" {...rest}>{children}</text>;

// ── 용기 모양 ──
const CAN = "M7 9 Q3 13 3 19 V85 Q3 91 7 94 H45 Q49 91 49 85 V19 Q49 13 45 9 Z";
function Can({ color, children }) {
  return (
    <>
      <path d={CAN} fill={color} />
      {children}
      <path d="M42 11 Q45 14 45 19 V86 Q45 90 42 93 H45 Q49 91 49 85 V19 Q49 13 45 9 Z" fill="#000" opacity=".16" />
      <path d="M9 20 V80" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".55" />
      <path d={CAN} fill="none" {...line} />
      <rect x="7" y="3" width="38" height="6" rx="2" fill="#D5DBDD" {...line} />
      <rect x="9" y="94" width="34" height="4" rx="1.5" fill="#B9C1C4" {...line} />
    </>
  );
}
const PET = "M13 10 V14 C13 21 3 22 3 33 V92 Q3 98 9 98 H29 Q35 98 35 92 V33 C35 22 25 21 25 14 V10 Z";
function Pet({ liquid, cap, children }) {
  return (
    <>
      <path d={PET} fill={liquid} />
      {children}
      <path d="M31 27 V92 Q31 96 28 98 H29 Q35 98 35 92 V33 Q35 29 31 27 Z" fill="#000" opacity=".13" />
      <path d="M8 30 V37" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8" />
      <path d={PET} fill="none" {...line} />
      <rect x="11.5" y="2" width="15" height="9" rx="1.5" fill={cap} {...line} />
    </>
  );
}
const JUICE = "M16 10 V15 C16 22 4 24 4 36 V56 Q8 60 4 64 V91 Q4 98 11 98 H35 Q42 98 42 91 V64 Q38 60 42 56 V36 C42 24 30 22 30 15 V10 Z";
function Juice({ color, cap, children }) {
  return (
    <>
      <path d={JUICE} fill={color} />
      <path d="M10 32 V40" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      <path d={JUICE} fill="none" {...line} />
      <rect x="6" y="43" width="34" height="43" rx="3" fill="#FFF8E3" {...line} />
      {children}
      <rect x="14" y="2" width="18" height="9" rx="1.5" fill={cap} {...line} />
    </>
  );
}

// ── 음료 ── size: 그림 좌표계(폭·높이), k: 같은 선반에서의 키 비율
export const DRINKS = {
  cola: { size: [52, 100], k: .74, art: (
    <Can color="#D8232A">
      <path d="M3 60 C16 48 34 74 49 58 V72 C34 88 16 62 3 74 Z" fill="#fff" />
      <T x={26} y={44} size={13.5} fill="#fff" transform="rotate(-8 26 42)">コーラ</T>
    </Can>
  ) },
  cider: { size: [52, 100], k: .74, art: (
    <Can color="#EAF6FB">
      <path d="M3 64 C16 56 34 74 49 62 V85 Q49 91 45 94 H7 Q3 91 3 85 Z" fill="#1F9FD0" />
      <path d="M3 28 V19 Q3 13 7 9 H45 Q49 13 49 19 V28 Z" fill="#1F9FD0" />
      <T x={26} y={49} size={11} fill="#14507F">サイダー</T>
      <g fill="#fff"><circle cx="17" cy="78" r="4" /><circle cx="30" cy="84" r="2.6" /><circle cx="33" cy="73" r="3.2" /><circle cx="22" cy="67" r="1.8" /></g>
    </Can>
  ) },
  tea: { size: [38, 100], k: 1, art: (
    <Pet liquid="#C3CC5A" cap="#F4F1E4">
      <rect x="3" y="40" width="32" height="44" fill="#2C7A3F" />
      <rect x="10" y="44" width="18" height="36" rx="1" fill="#FBF8EA" />
      <T x={19} y={59.5} size={14} fill="#1D4F2A">お</T><T x={19} y={75.5} size={14} fill="#1D4F2A">茶</T>
      <path d="M3 40 H35 M3 84 H35" {...line} />
    </Pet>
  ) },
  water: { size: [38, 100], k: 1, art: (
    <Pet liquid="#D9F0FA" cap="#3E8FD0">
      <path d="M4 74 H34 M4 81 H34 M4 88 H34" stroke="#8CC6E2" strokeWidth="2" />
      <rect x="3" y="37" width="32" height="32" fill="#2E7CC0" />
      <path d="M3 69 L14 53 L20 61 L26 55 L35 69 Z" fill="#fff" />
      <T x={24} y={51} size={13} fill="#fff">水</T>
      <path d="M3 37 H35 M3 69 H35" {...line} />
    </Pet>
  ) },
  orange: { size: [46, 100], k: .92, art: (
    <Juice color="#F59A23" cap="#E4572E">
      <circle cx="23" cy="59" r="10" fill="#F59A23" {...line} />
      <path d="M23 49 Q25 42 33 45 Q31 51 23 49 Z" fill="#3E9A3A" {...line} strokeWidth={1.5} />
      <T x={23} y={81.5} size={7.6} fill="#C2470F">オレンジ</T>
    </Juice>
  ) },
  grape: { size: [46, 100], k: .92, art: (
    <Juice color="#7C4BA8" cap="#4E2A75">
      <g fill="#7C4BA8" {...line} strokeWidth={1.5}><circle cx="15" cy="53" r="4.6" /><circle cx="23" cy="52" r="4.6" /><circle cx="31" cy="53" r="4.6" /><circle cx="19" cy="60" r="4.6" /><circle cx="27" cy="60" r="4.6" /><circle cx="23" cy="67" r="4.6" /></g>
      <T x={23} y={82} size={9.5} fill="#4E2A75">ぶどう</T>
    </Juice>
  ) },
  milk: { size: [46, 100], k: .96, art: (
    <>
      <path d="M8 11 H38 L43 28 H3 Z" fill="#E6EEF3" {...line} />
      <rect x="8" y="3" width="30" height="8" fill="#fff" {...line} />
      <rect x="3" y="28" width="40" height="70" fill="#fff" />
      <path d="M3 72 Q12 66 17 74 T14 90 Q8 94 3 90 Z M43 62 Q33 62 33 71 T43 80 Z M24 98 Q23 88 31 88 T39 98 Z" fill={INK} />
      <T x={22} y={53} size={17} fill="#1B5DB8">牛乳</T>
      <rect x="3" y="28" width="40" height="7" fill="#1B5DB8" />
      <rect x="3" y="28" width="40" height="70" fill="none" {...line} />
    </>
  ) },
  coffee: { size: [48, 80], k: .7, art: (
    <>
      <path d="M33 14 L38 2 L46 4" fill="none" stroke={INK} strokeWidth="6" strokeLinejoin="round" /><path d="M33 14 L38 2.6 L45.4 4.4" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
      <rect x="3" y="14" width="40" height="64" fill="#8C5A34" />
      <path d="M3 52 C14 44 30 60 43 50 V78 H3 Z" fill="#F3DFBF" />
      <T x={23} y={37} size={9.2} fill="#FFF3DC">コーヒー</T>
      <g transform="rotate(-28 23 65)"><ellipse cx="23" cy="65" rx="8.5" ry="6" fill="#5B351B" {...line} strokeWidth={1.5} /><path d="M15 65 Q21 61 23 65 T31 65" fill="none" stroke="#F3DFBF" strokeWidth="1.6" /></g>
      <rect x="3" y="14" width="40" height="64" fill="none" {...line} />
    </>
  ) },
};

// 선반 한 단에서 가장 큰 음료의 키가 h 일 때, 이 음료가 차지하는 폭
export const drinkWidth = (id, h) => { const { size, k } = DRINKS[id]; return h * k * size[0] / size[1]; };

// h: 숫자(px) 또는 "100%" 같은 CSS 길이 — 폭은 그림 비율대로 따라온다
export function Drink({ id, h }) {
  const { size, k, art } = DRINKS[id];
  return <svg viewBox={`0 0 ${size[0]} ${size[1]}`} style={{ display: "block", flexShrink: 0, height: typeof h === "number" ? h * k : `calc(${h} * ${k})`, aspectRatio: `${size[0]} / ${size[1]}` }} aria-hidden="true">{art}</svg>;
}
