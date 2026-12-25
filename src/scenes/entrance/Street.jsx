import CUP_IMG from "../../assets/cup.webp";
import MUSH_IMG from "../../assets/mushroom.webp";
import ANIM_IMG from "../../assets/animals.webp";
import { DRINKS } from "../../components/Drink.jsx";
import { FONT } from "../../theme/fonts.js";
import { KONBINI as C, inkLine } from "../../theme/colors.js";

// 입구 앞 골목 풍경 — 움직이지 않는 그림 한 장. 문 두 짝만 Entrance.jsx 가 이 위에 따로 얹는다
// 1600×1000 안에 꼭 보여야 할 것이 다 들어 있고, 창 비율이 다르면 그 바깥(좌우 -900~2500, 위 -900)까지 이어 그린 부분이 드러난다
export const STAGE = { w: 1600, h: 1000 };
export const DOOR = { x: 646, y: 560, w: 252, h: 290 };
const GROUND = 850;
const WHITE = "#fff", GLASS = "#D9F0F4", ASPHALT = "#5E5A66";

const L = inkLine(5), M = inkLine(3.5), S = inkLine(2.5);
const T = ({ children, ...p }) => <text textAnchor="middle" fontFamily={FONT.disp} {...p}>{children}</text>;
const Small = (p) => <T fontFamily={FONT.body} fontWeight="900" {...p} />; // 작은 한자는 간판 서체로 쓰면 획이 뭉개진다
const drinkW = (id, h) => (h * DRINKS[id].k * DRINKS[id].size[0]) / DRINKS[id].size[1];

// 음료를 바닥선 y 위에 왼쪽부터 빈틈없이 세운다
function DrinkRow({ ids, x, y, h, w, gap = 2 }) {
  const out = [];
  for (let cx = x, i = 0; cx < x + w; i++) {
    const id = ids[Math.floor(i / 3) % ids.length], dw = drinkW(id, h), dh = h * DRINKS[id].k;
    out.push(<use key={i} href={`#d-${id}`} x={cx} y={y - dh} width={dw} height={dh} />);
    cx += dw + gap;
  }
  return out;
}
function SnackRow({ img, ratio, x, y, h, w, gap = 3 }) {
  const pw = h * ratio;
  return Array.from({ length: Math.ceil(w / (pw + gap)) }, (_, i) => <image key={i} href={img} x={x + i * (pw + gap)} y={y - h} width={pw} height={h} />);
}
const Board = ({ x, y, w }) => <path d={`M${x} ${y} h${w} v8 h${-w} z`} fill={WHITE} {...S} />;

// 창 안쪽 진열대: 창틀 밖으로 넘치는 부분은 잘린다
function ShopWindow({ x, w, id, children }) {
  return (
    <>
      <clipPath id={id}><rect x={x} y={556} width={w} height={212} /></clipPath>
      <rect x={x} y={556} width={w} height={212} fill="#FFE9A8" />
      <g clipPath={`url(#${id})`}>{children}</g>
      <path d={`M${x + 26} 556 h34 l-70 212 h-34 z`} fill={WHITE} opacity=".28" clipPath={`url(#${id})`} />
      <rect x={x} y={556} width={w} height={212} fill="none" {...L} />
      <rect x={x} y={768} width={w} height={GROUND - 768} fill={C.green} {...L} />
      <path d={`M${x} 782 h${w}`} stroke={WHITE} strokeWidth="7" />
    </>
  );
}

function Vending({ x, color, rows, label }) {
  return (
    <g>
      <rect x={x} y={618} width={116} height={226} fill={color} {...L} />
      <rect x={x + 10} y={630} width={96} height={122} fill={GLASS} {...M} />
      {rows.map((ids, i) => (
        <g key={i}>
          <DrinkRow ids={ids} x={x + 14} y={686 + i * 58} h={44} w={74} gap={3} />
          <path d={`M${x + 10} ${688 + i * 58} h96`} {...S} />
        </g>
      ))}
      <rect x={x + 12} y={762} width={58} height={24} fill={WHITE} {...S} /><T x={x + 41} y={780} fontSize="15" fill={C.ink}>{label}</T>
      <rect x={x + 82} y={760} width={20} height={30} fill={C.yellow} {...S} /><path d={`M${x + 87} 768 h10`} {...S} />
      <rect x={x + 14} y={800} width={88} height={26} fill={C.ink} />
      <path d={`M${x + 10} 844 v8 M${x + 106} 844 v8`} {...L} />
    </g>
  );
}

function Bicycle() {
  const wheel = (cx) => <g key={cx}><circle cx={cx} cy={812} r={42} fill="none" {...L} /><path d={`M${cx - 30} 782 l60 60 M${cx + 30} 782 l-60 60 M${cx} 770 v84 M${cx - 42} 812 h84`} stroke={C.ink} strokeWidth="1.5" /><circle cx={cx} cy={812} r={5} fill={C.ink} /></g>;
  return (
    <g fill="none">
      {wheel(74)}{wheel(214)}
      <path d="M74 812 L112 746 L190 740 L136 812 Z M112 746 L136 812 M190 740 L214 812" stroke={C.ink} strokeWidth="13" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M74 812 L112 746 L190 740 L136 812 Z M112 746 L136 812 M190 740 L214 812" stroke={C.red} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M112 746 L106 724 M190 740 L184 706 L162 700" {...L} />
      <path d="M86 724 Q106 712 130 722 L126 730 H92 Z" fill={C.ink} {...M} />
      <path d="M192 702 H246 L238 742 H200 Z" fill={C.kraft} {...M} /><path d="M196 715 H243 M198 728 H240 M210 702 L213 742 M228 702 L226 742" {...S} />
      <circle cx="136" cy="812" r="10" fill={C.yellow} {...M} /><path d="M136 812 l12 18 h10" {...M} />
    </g>
  );
}

export function Street() {
  return (
    <svg viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} width="100%" height="100%" style={{ display: "block", overflow: "visible" }} aria-hidden="true">
      <defs>
        {Object.entries(DRINKS).map(([id, d]) => <symbol key={id} id={`d-${id}`} viewBox={`0 0 ${d.size[0]} ${d.size[1]}`}>{d.art}</symbol>)}
        <pattern id="tile" width="46" height="26" patternUnits="userSpaceOnUse"><path d="M0 0 V14 Q23 34 46 14 V0" fill="none" stroke={C.ink} strokeWidth="3" /></pattern>
        <pattern id="plank" width="40" height="34" patternUnits="userSpaceOnUse"><path d="M0 33 H40" stroke={C.ink} strokeWidth="2.5" /></pattern>
      </defs>

      {/* 먼 동네 — 먹선 없이 한 톤 진한 노랑 */}
      <path d="M-900 900 V430 H-640 V330 H-430 V480 H-240 V390 H-60 V300 H70 V470 H250 V250 H330 V210 H372 V250 H440 V560 H1090 V330 H1180 V280 H1290 V400 H1400 V230 H1530 V360 H1700 V280 H1900 V430 H2140 V340 H2500 V900 Z" fill="#EDB526" />

      {/* 왼쪽 집 — 나무 벽과 기와지붕 */}
      <rect x={-900} y={540} width={1190} height={GROUND - 540} fill={C.kraft} />
      <rect x={-900} y={540} width={1190} height={GROUND - 540} fill="url(#plank)" />
      <path d={`M290 540 V${GROUND}`} {...L} />
      <path d="M-900 430 H250 L322 548 H-900 Z" fill="#37506B" /><path d="M-900 430 H250 L322 548 H-900 Z" fill="url(#tile)" /><path d="M-900 430 H250 L322 548 H-900" fill="none" {...L} />
      {[-560, -230, 40].map((x) => <g key={x}><rect x={x} y={594} width={170} height={104} fill={GLASS} {...L} /><path d={`M${x + 85} 594 v104 M${x} 646 h170`} {...M} /><path d={`M${x - 10} 698 h190`} {...L} /></g>)}
      {/* 화분 */}
      {[-90, -40].map((x) => <g key={x}><path d={`M${x} 806 q-26 -34 -4 -52 q4 -28 24 -10 q26 -8 18 24 q14 22 -10 38 z`} fill={C.green} {...M} /><path d={`M${x - 8} 804 h44 l-7 46 h-30 z`} fill={C.red} {...M} /></g>)}

      {/* 오른쪽 건물 — 하늘색 타일 벽 */}
      <rect x={1268} y={300} width={1300} height={GROUND - 300} fill={C.sky} {...L} />
      <path d="M1254 300 H2500 V270 H1254 Z" fill={C.cream} {...L} />
      {[1330, 1520, 1710, 1900, 2090].map((x) => <g key={x}><rect x={x} y={360} width={120} height={130} fill={C.cream} {...L} /><path d={`M${x + 60} 360 v130`} {...M} /><path d={`M${x} 360 h60 v88 q-30 12 -60 0 z`} fill={C.red} {...M} /><rect x={x - 10} y={490} width={140} height={14} fill={WHITE} {...M} /></g>)}
      <path d="M1268 566 H2500" {...L} />
      <rect x={1540} y={620} width={150} height={230} fill={C.cream} {...L} /><path d="M1540 648 h150 M1540 676 h150 M1540 704 h150 M1540 732 h150 M1540 760 h150 M1540 788 h150 M1540 816 h150" {...S} />

      {/* 가게 2층 */}
      <path d="M372 396 V168 H1084 V396 Z" fill={C.cream} {...L} />
      <path d="M352 168 V140 H1104 V168 Z" fill={C.red} {...L} />
      <path d="M452 140 V84 H548 V140 M466 140 V96 M534 140 V96" fill="none" {...M} /><path d="M446 40 h108 v48 h-108 z" fill={WHITE} {...L} /><path d="M446 56 h108 M446 72 h108" {...S} />
      <path d="M960 140 V44 M930 60 h60 M938 78 h44 M946 96 h28" fill="none" {...M} />
      {/* 큰 창과 커튼 */}
      <rect x={430} y={212} width={190} height={122} fill={GLASS} {...L} /><path d="M430 212 h62 q4 62 -30 122 h-32 z M620 212 h-62 q-4 62 30 122 h32 z" fill={C.yellow} {...M} /><path d="M525 212 v122" {...M} />
      {/* 베란다: 빨래 → 난간 */}
      <rect x={686} y={204} width={330} height={150} fill={C.brown} {...L} />
      <path d="M686 222 H1016" {...M} />
      <path d="M706 222 h50 v72 h-50 z" fill={WHITE} {...M} /><path d="M706 236 h50 M706 280 h50" stroke={C.blue} strokeWidth="5" />
      <path d="M776 222 h64 l16 22 -14 12 -8 -8 v58 h-52 v-58 l-8 8 -14 -12 z" fill={C.red} {...M} />
      <path d="M876 222 h44 v84 h-18 v-54 h-8 v54 h-18 z" fill={C.sky} {...M} />
      <path d="M940 222 h56 v60 h-56 z" fill={C.yellow} {...M} />
      <path d="M676 300 H1026 V362 H676 Z" fill={C.cream} {...L} /><path d={Array.from({ length: 16 }, (_, i) => `M${698 + i * 21} 300 v62`).join(" ")} {...S} />
      {/* 실외기 */}
      <g transform="translate(0 -8)"><rect x={392} y={344} width={84} height={42} fill={WHITE} {...M} /><circle cx={420} cy={365} r={14} fill="none" {...S} /><path d="M409 365 h22 M420 354 v22 M448 356 h18 M448 365 h18 M448 374 h18 M402 386 v6 M466 386 v6" {...S} /></g>

      {/* 가게 1층 벽 */}
      <rect x={318} y={470} width={828} height={GROUND - 470} fill={WHITE} {...L} />
      <ShopWindow x={340} w={296} id="winL">
        <SnackRow img={CUP_IMG} ratio={847 / 942} x={326} y={622} h={58} w={330} />
        <Board x={330} y={622} w={320} />
        <SnackRow img={MUSH_IMG} ratio={769 / 470} x={312} y={690} h={54} w={340} />
        <Board x={330} y={690} w={320} />
        <SnackRow img={ANIM_IMG} ratio={806 / 859} x={334} y={768} h={64} w={330} />
      </ShopWindow>
      <ShopWindow x={908} w={218} id="winR">
        <DrinkRow ids={["cola", "cider"]} x={900} y={622} h={70} w={240} /><Board x={900} y={622} w={240} />
        <DrinkRow ids={["tea", "water"]} x={904} y={690} h={56} w={240} /><Board x={900} y={690} w={240} />
        <DrinkRow ids={["orange", "grape", "milk"]} x={898} y={768} h={64} w={240} />
      </ShopWindow>

      {/* 문 안쪽 — 문이 열리면 계산대와 진열대가 보인다 */}
      <rect x={DOOR.x} y={DOOR.y} width={DOOR.w} height={DOOR.h} fill="#FFE9A8" {...L} />
      <path d={`M${DOOR.x} 800 h${DOOR.w} v50 h${-DOOR.w} z`} fill={C.cream} {...M} />
      <path d="M664 812 V600 H760 V812 Z" fill={C.brown} {...M} />
      <SnackRow img={ANIM_IMG} ratio={806 / 859} x={670} y={664} h={42} w={76} /><Board x={664} y={664} w={96} />
      <SnackRow img={CUP_IMG} ratio={847 / 942} x={670} y={734} h={46} w={76} /><Board x={664} y={734} w={96} />
      <SnackRow img={MUSH_IMG} ratio={769 / 470} x={667} y={800} h={48} w={76} /><Board x={664} y={800} w={96} />
      <path d="M786 730 H898 V826 H786 Z" fill={C.green} {...M} /><path d="M778 718 H898 V732 H778 Z" fill={WHITE} {...M} /><path d="M822 718 V690 H872 V718 Z" fill={C.ink} /><rect x={830} y={696} width={34} height={14} fill={GLASS} />

      {/* 차양 → 간판 */}
      {Array.from({ length: 19 }, (_, i) => <path key={i} d={`M${312 + i * 44.2} 486 h44.2 v44 a22.1 18 0 0 1 -44.2 0 z`} fill={i % 2 ? WHITE : C.red} {...M} />)}
      <rect x={296} y={384} width={872} height={104} fill={WHITE} {...L} />
      <rect x={296} y={384} width={872} height={18} fill={C.green} {...L} /><rect x={296} y={474} width={872} height={14} fill={C.blue} {...L} />
      <T x={732} y={461} fontSize={58} fill={C.blue}>おかしコンビニ</T>

      {/* 세로 돌출 간판 */}
      <path d="M1084 206 h20 M1084 340 h20" {...L} />
      <rect x={1104} y={176} width={70} height={196} fill={WHITE} {...L} /><rect x={1104} y={326} width={70} height={46} fill={C.green} {...L} />
      {["お", "か", "し"].map((c, i) => <T key={c} x={1139} y={222 + i * 45} fontSize={41} fill={C.red}>{c}</T>)}
      <T x={1139} y={360} fontSize={28} fill={WHITE}>24</T>

      {/* 보도와 차도 */}
      <rect x={-900} y={GROUND} width={3400} height={56} fill={C.cream} {...L} /><path d={Array.from({ length: 43 }, (_, i) => `M${-880 + i * 80} 850 l-14 56`).join(" ")} {...S} />
      <rect x={-900} y={906} width={3400} height={900} fill={ASPHALT} {...L} />
      <path d="M-900 936 H2500" stroke={WHITE} strokeWidth="10" />

      {/* 전봇대와 전선 */}
      <g fill="none">
        <path d="M-900 40 Q200 116 1218 58 M-900 96 Q200 150 1218 96 M1240 58 Q1700 170 2500 20 M1240 96 Q1700 210 2500 70" {...inkLine(3)} />
      </g>
      <path d="M1218 -900 H1240 V852 H1214 Z" fill="#B9AFA6" {...L} />
      <path d="M1168 46 h122 v14 h-122 z M1168 84 h122 v14 h-122 z" fill={C.kraft} {...M} />
      <rect x={1240} y={128} width={44} height={66} rx={6} fill="#B9AFA6" {...M} /><path d="M1240 146 h44" {...S} />
      <path d="M1215 706 L1241 700 M1215 734 L1241 728 M1215 762 L1241 756 M1215 790 L1241 784" stroke={C.yellow} strokeWidth="13" /><path d="M1217 690 V806 M1240 690 V806" {...L} />
      <rect x={1206} y={600} width={42} height={62} fill={WHITE} {...M} /><Small x={1227} y={626} fontSize={17} fill={C.blue}>三</Small><Small x={1227} y={650} fontSize={17} fill={C.blue}>丁目</Small>

      <Vending x={1278} color={C.red} label="100円" rows={[["cola", "cider"], ["orange", "grape"]]} />
      <Vending x={1402} color={C.blue} label="110円" rows={[["tea", "water"], ["coffee", "milk"]]} />
      <Bicycle />

      {/* 문 앞 입간판 */}
      <path d="M936 862 L948 716 H1062 L1074 862" fill="none" {...L} />
      <rect x={942} y={712} width={126} height={136} fill={C.yellow} {...L} />
      <rect x={942} y={712} width={126} height={40} fill={C.red} {...L} />
      <Small x={1005} y={742} fontSize={29} fill={WHITE}>営業中</Small>
      <T x={1005} y={790} fontSize={29} fill={C.ink}>문을</T><T x={1005} y={824} fontSize={29} fill={C.ink}>누르세요</T>
    </svg>
  );
}
