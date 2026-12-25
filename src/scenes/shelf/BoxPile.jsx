import { useState, useLayoutEffect, useRef } from "react";
import { playMeow } from "../../audio/sounds.js";
import { KONBINI as C, inkLine } from "../../theme/colors.js";
import { FONT } from "../../theme/fonts.js";

// 골판지 택배 상자 — 정면에서 본 먹선 그림 (윗뚜껑 띠 + 가운데 테이프 + 인쇄 마크)
function CardboardBox({ w = 150, h = 100, style }) {
  const lid = h * .2, up = (x) => `M${x} ${h - 14} v-22 m-8 8 l8 -8 l8 8`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ display: "block", ...style }} aria-hidden="true">
      <rect x="2" y="2" width={w - 4} height={h - 4} fill={C.kraft} {...inkLine(4)} />
      <path d={`M2 ${lid} H${w - 2}`} {...inkLine(3)} />
      <path d={`M${w * .43} 2 h${w * .14} v${h * .42} l${-w * .035} -6 l${-w * .035} 6 l${-w * .035} -6 l${-w * .035} 6 z`} fill={C.cream} {...inkLine(3)} />
      <path d={`${up(w - 44)} ${up(w - 22)} M${w - 54} ${h - 9} h42`} fill="none" {...inkLine(3)} />
    </svg>
  );
}

// 상자 위에서 웅크려 자는 회색 고양이 — 클릭하면 귀·꼬리를 움찔하며 잠깐 눈을 뜬다
// 숨쉬기와 zzz 는 SVG 안쪽이 아니라 바깥 요소에 건다. 안쪽에 걸면 브라우저가 매 프레임 그림을 다시 그려서 화면 전체가 버벅인다
function SleepingCat({ width = 150, style }) {
  const [poke, setPoke] = useState(false);
  const fur = "#AEB9C2", stripe = "#76848F", pink = "#F3A0B0";
  const onPoke = () => { if (poke) return; playMeow(); setPoke(true); setTimeout(() => setPoke(false), 900); };
  const M = inkLine(3.5), S = inkLine(2.5), tail = "M126 84 C 160 88, 170 62, 152 55 C 143 52, 138 62, 147 65";
  return (
    <div className={`cat${poke ? " poke" : ""}`} onClick={onPoke} onPointerDown={(e) => e.stopPropagation()} style={{ width, height: width * 90 / 170, ...style }}>
      <span className="cat-z" style={{ left: "44%", top: "2%", fontFamily: FONT.disp }}>z</span>
      <svg className="cat-body" viewBox="0 0 170 90" width="100%" height="100%" style={{ display: "block", overflow: "visible" }} aria-hidden="true">
        <g className="cat-tail" fill="none" strokeLinecap="round"><path d={tail} stroke={C.ink} strokeWidth="17" /><path d={tail} stroke={fur} strokeWidth="10" /></g>
        <path d="M40 88 Q34 38 96 36 Q153 38 153 74 Q153 88 140 88 Z" fill={fur} {...M} />
        <path d="M102 38 q6 10 2 21 M121 41 q6 10 2 20 M138 50 q4 8 0 16" fill="none" {...inkLine(5)} stroke={stripe} />
        <path d="M74 88 v-6 M96 88 v-6" {...S} />
        <path className="cat-ear-l" d="M19 40 L17 11 L40 28 Z" fill={pink} {...M} />
        <path className="cat-ear-r" d="M65 40 L67 11 L44 28 Z" fill={pink} {...M} />
        <ellipse cx="42" cy="54" rx="28" ry="25" fill={fur} {...M} />
        <path d="M34 34 v7 M42 32 v9 M50 34 v7" {...inkLine(4)} stroke={stripe} />
        {poke
          ? <g fill={C.ink}><ellipse cx="31" cy="53" rx="3.4" ry="4.4" /><ellipse cx="53" cy="53" rx="3.4" ry="4.4" /></g>
          : <path d="M25 52 q6 5 12 0 M47 52 q6 5 12 0" fill="none" {...S} />}
        <path d="M39 59 h6 l-3 3.5 z" fill={C.ink} /><path d="M42 62 q-3 5 -7 2 M42 62 q3 5 7 2" fill="none" {...S} />
      </svg>
    </div>
  );
}

// 포스터 아래 쌓아둔 택배 상자 2단 (데스크톱 전용) — 바닥선에 딱 붙이고, 남은 높이가 모자라면 통째로 축소. 그래도 모자라면 작은 상자 하나만 둔다
export function BoxPile() {
  const B = { w: 240, h: 145 }, T = { w: 166, h: 102 };
  const padTop = 14;
  const CAT = 74; // 위 상자 위 고양이 높이(zzz 포함)
  const W = B.w;
  const ref = useRef(null);
  const [{ scale, low }, setFit] = useState({ scale: 1, low: false });
  const baseH = low ? 0 : B.h - 2, H = baseH + T.h + CAT; // baseH: 위 상자가 놓이는 높이
  useLayoutEffect(() => { // 첫 페인트 전에 배율을 맞춰 상자가 줄어드는 프레임이 보이지 않게
    const el = ref.current; if (!el) return;
    const fit = () => {
      const room = el.clientHeight - padTop, full = B.h - 2 + T.h + CAT;
      const low = room / full < .45;
      setFit({ low, scale: Math.max(.3, Math.min(1, room / (low ? T.h + CAT : full))) });
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ flex: 1, minHeight: 0, position: "relative", width: "100%" }}>
      <div style={{ position: "absolute", left: "50%", bottom: 0, transform: `translateX(-50%) scale(${scale})`, transformOrigin: "bottom center", width: W, height: H, overflow: "visible" }}>
        {!low && <CardboardBox w={B.w} h={B.h} style={{ position: "absolute", left: 0, bottom: 0 }} />}
        {/* 위 상자 — 살짝 왼쪽으로 치우쳐 얹힘 */}
        <CardboardBox w={T.w} h={T.h} style={{ position: "absolute", left: 20, bottom: baseH }} />
        {/* 위 상자 위에서 자는 고양이 */}
        <SleepingCat width={150} style={{ position: "absolute", left: 20 + (T.w - 150) / 2, bottom: baseH + T.h - 3 }} />
      </div>
    </div>
  );
}
