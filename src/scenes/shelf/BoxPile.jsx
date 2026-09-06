import { useState, useLayoutEffect, useRef } from "react";
import { playMeow } from "../../audio/sounds.js";

// 골판지 택배 상자 — 정면에서 본 납작한 2D 일러스트 (윗뚜껑 띠 + 가운데 테이프 + 인쇄 마크)
function CardboardBox({ w = 150, h = 100, style }) {
  const edge = "#8A6437", lid = Math.round(h * 0.2);
  return (
    <div style={{ position: "relative", width: w, height: h, background: "linear-gradient(180deg, #D8B279, #CBA066)", border: `2px solid ${edge}`, borderRadius: 3, boxSizing: "border-box", overflow: "hidden", flexShrink: 0, ...style }}>
      {/* 골판지 결 */}
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(90deg, transparent 0 6px, rgba(0,0,0,.035) 6px 7px)", pointerEvents: "none" }} />
      {/* 윗뚜껑 띠 */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: lid, background: "linear-gradient(180deg, #E6C48F, #D8B279)", borderBottom: `2px solid ${edge}` }} />
      {/* 가운데 테이프 */}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: Math.round(w * 0.11), marginLeft: -Math.round(w * 0.055), background: "rgba(255,248,230,.45)", borderLeft: "1px solid rgba(0,0,0,.10)", borderRight: "1px solid rgba(0,0,0,.10)" }} />
      {/* 인쇄 마크: 이 면이 위 / 줄무늬 */}
      <div style={{ position: "absolute", right: 10, top: lid + 8, fontSize: Math.round(h * 0.18), lineHeight: 1, fontWeight: 900, color: edge, opacity: .5, letterSpacing: "-.05em" }}>⇧⇧</div>
      <div style={{ position: "absolute", left: 10, bottom: 10, width: Math.round(w * 0.26), height: 5, borderRadius: 2, background: edge, opacity: .28 }} />
      <div style={{ position: "absolute", left: 10, bottom: 19, width: Math.round(w * 0.16), height: 5, borderRadius: 2, background: edge, opacity: .28 }} />
      {/* 바닥 쪽 살짝 어둡게 */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 8, background: "rgba(0,0,0,.06)" }} />
    </div>
  );
}

// 상자 위에서 웅크려 자는 회색 고양이 — 숨 쉬듯 배가 오르내리고, 클릭하면 귀·꼬리를 움찔하며 잠깐 눈을 뜬다
function SleepingCat({ width = 150, style }) {
  const [poke, setPoke] = useState(false);
  const fur = "#A9B3BD", furDark = "#7C8894", furLight = "#E6EBEF", pink = "#F2A2B0", ink = "#3C4650";
  const onPoke = () => { if (poke) return; playMeow(); setPoke(true); setTimeout(() => setPoke(false), 900); };
  return (
    <svg className={`cat${poke ? " poke" : ""}`} viewBox="0 0 170 90" width={width} height={width * 90 / 170} style={{ display: "block", overflow: "visible", ...style }} onClick={onPoke} onPointerDown={e => e.stopPropagation()}>
      {/* zzz */}
      <text className="cat-z" x="72" y="26" fontFamily="'Mochiy Pop One', 'Zen Maru Gothic', sans-serif" fontSize="13" fill={ink} opacity=".8">z</text>
      <text className="cat-z cat-z2" x="84" y="16" fontFamily="'Mochiy Pop One', 'Zen Maru Gothic', sans-serif" fontSize="10" fill={ink} opacity=".8">z</text>
      <g className="cat-body">
        {/* 꼬리 — 몸 앞쪽을 감싸듯 */}
        <g className="cat-tail">
          <path d="M126 84 C 160 88, 170 62, 152 55 C 143 52, 138 62, 147 65" fill="none" stroke={fur} strokeWidth="10" strokeLinecap="round" />
          <path d="M126 84 C 160 88, 170 62, 152 55 C 143 52, 138 62, 147 65" fill="none" stroke={furDark} strokeWidth="10" strokeLinecap="round" strokeDasharray="5 11" strokeDashoffset="-14" opacity=".55" />
        </g>
        {/* 몸통(식빵 자세) */}
        <ellipse cx="95" cy="62" rx="58" ry="26" fill={fur} />
        <path d="M100 38 q7 11 2 24" fill="none" stroke={furDark} strokeWidth="6" strokeLinecap="round" opacity=".7" />
        <path d="M119 41 q7 11 2 22" fill="none" stroke={furDark} strokeWidth="6" strokeLinecap="round" opacity=".7" />
        <path d="M137 49 q5 9 0 18" fill="none" stroke={furDark} strokeWidth="5" strokeLinecap="round" opacity=".7" />
        {/* 앞발 */}
        <rect x="50" y="75" width="24" height="12" rx="6" fill={fur} />
        <rect x="76" y="77" width="22" height="11" rx="5.5" fill={fur} />
        <path d="M58 87 v-4 M66 87 v-4 M84 88 v-4 M91 88 v-4" stroke={furDark} strokeWidth="1.5" strokeLinecap="round" opacity=".6" />
        {/* 머리 */}
        <g>
          <g className="cat-ear-l">
            <path d="M20 40 L17 11 L39 27 Z" fill={fur} />
            <path d="M23 36 L21 18 L34 28 Z" fill={pink} opacity=".8" />
          </g>
          <g className="cat-ear-r">
            <path d="M64 40 L67 11 L45 27 Z" fill={fur} />
            <path d="M61 36 L63 18 L50 28 Z" fill={pink} opacity=".8" />
          </g>
          <circle cx="42" cy="52" r="26" fill={fur} />
          <path d="M35 30 v9 M42 28 v10 M49 30 v9" stroke={furDark} strokeWidth="3" strokeLinecap="round" opacity=".7" />
          <ellipse cx="42" cy="61" rx="15" ry="10" fill={furLight} />
          {/* 눈 — 자는 중엔 감고, 건드리면 살짝 뜸 */}
          {poke ? (
            <>
              <ellipse cx="32" cy="50" rx="3.2" ry="4" fill={ink} />
              <ellipse cx="52" cy="50" rx="3.2" ry="4" fill={ink} />
              <circle cx="33" cy="48.5" r="1" fill="#fff" />
              <circle cx="53" cy="48.5" r="1" fill="#fff" />
            </>
          ) : (
            <>
              <path d="M26 50 q6 5 12 0" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
              <path d="M46 50 q6 5 12 0" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
            </>
          )}
          <path d="M39 57 h6 l-3 3.5 z" fill={pink} />
          <path d="M42 60.5 q-3 4 -6 2 M42 60.5 q3 4 6 2" fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M22 58 l-12 -2 M22 62 l-12 2 M62 58 l12 -2 M62 62 l12 2" stroke={ink} strokeWidth="1.2" strokeLinecap="round" opacity=".55" />
        </g>
      </g>
    </svg>
  );
}

// 유리창 아래 쌓아둔 택배 상자 2단 (데스크톱 전용) — 바닥선에 딱 붙이고, 남은 높이가 모자라면 통째로 축소
export function BoxPile() {
  const B = { w: 240, h: 145 }, T = { w: 166, h: 102 };
  const padTop = 8, padBottom = 20; // padBottom: GlassStrip의 하단 패딩만큼 내려 바닥선에 붙임
  const CAT = 74; // 위 상자 위 고양이 높이(zzz 포함)
  const W = B.w, H = B.h + T.h + CAT;
  const ref = useRef(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => { // 첫 페인트 전에 배율을 맞춰 상자가 줄어드는 프레임이 보이지 않게
    const el = ref.current; if (!el) return;
    const fit = () => setScale(Math.max(.45, Math.min(1, (el.clientHeight + padBottom - padTop) / H)));
    fit();
    const ro = new ResizeObserver(fit); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ flex: 1, minHeight: 0, position: "relative", width: "100%" }}>
      <div style={{ position: "absolute", left: "50%", bottom: -padBottom, transform: `translateX(-50%) scale(${scale})`, transformOrigin: "bottom center", width: W, height: H, overflow: "visible" }}>
        {/* 바닥 그림자 */}
        <div style={{ position: "absolute", left: -6, right: -6, bottom: -3, height: 12, background: "radial-gradient(ellipse at center, rgba(0,0,0,.24), transparent 72%)", filter: "blur(2px)" }} />
        <CardboardBox w={B.w} h={B.h} style={{ position: "absolute", left: 0, bottom: 0 }} />
        {/* 위 상자 — 살짝 왼쪽으로 치우쳐 얹힘 */}
        <CardboardBox w={T.w} h={T.h} style={{ position: "absolute", left: 20, bottom: B.h - 2 }} />
        {/* 위 상자 위에서 자는 고양이 */}
        <SleepingCat width={150} style={{ position: "absolute", left: 20 + (T.w - 150) / 2, bottom: B.h - 2 + T.h - 3 }} />
      </div>
    </div>
  );
}
