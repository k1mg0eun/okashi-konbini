import { useState, useEffect, useRef } from "react";
import { useSize } from "../../hooks/useSize.js";
import { PriceTag } from "../../components/PriceTag.jsx";
import { playDrink, playRestock, playFridge } from "../../audio/sounds.js";

// ── 음료 냉장고 ──
// 한 단 = 한 종류. 실제 음료 이미지가 오면 kind/color 대신 img로 교체하면 된다.
const DRINK_ROWS = [
  { kind: "can", colors: ["#D8232A", "#D8232A", "#D8232A", "#1B5DB8", "#1B5DB8", "#1B5DB8", "#0B7A3B", "#0B7A3B", "#0B7A3B"] , tags: [{ name: "コーラ", sub: "缶 350ml", jan: "4902102072618", price: 140 }, { name: "サイダー", sub: "缶 350ml", jan: "4901340002807", price: 130 }] },
  { kind: "pet", colors: ["#BFE3F5", "#BFE3F5", "#BFE3F5", "#BFE3F5", "#8FD0F0", "#8FD0F0", "#3DBE6C", "#3DBE6C"], tags: [{ name: "お茶", sub: "ペットボトル 500ml", jan: "4901085614310", price: 130 }, { name: "水", sub: "ペットボトル 550ml", jan: "4902102113304", price: 110 }] },
  { kind: "pet", colors: ["#F39A1E", "#F39A1E", "#F39A1E", "#F6C62B", "#F6C62B", "#E8442E", "#E8442E", "#7B4DB5"], tags: [{ name: "オレンジジュース", sub: "ペットボトル 470ml", jan: "4902179009623", price: 150 }, { name: "ぶどうジュース", sub: "ペットボトル 470ml", jan: "4902179009630", price: 150 }] },
  { kind: "milk", colors: ["#FFFFFF", "#FFFFFF", "#FFFFFF", "#FFE9A8", "#FFE9A8", "#D7B48A", "#D7B48A", "#F6C5D6"], tags: [{ name: "牛乳", sub: "紙パック 500ml", jan: "4902720049450", price: 130 }, { name: "コーヒー", sub: "紙パック 240ml", jan: "4902720049467", price: 120 }] },
];

// 색상 목록을 슬롯 수에 맞춰 고르게 배분 — 같은 색끼리 묶은 뒤, 앞 그룹부터 하나씩 더 받는 식으로 n개를 채운다
// (슬롯이 줄어도 뒤쪽 색이 통째로 사라지지 않게)
function spreadColors(colors, n) {
  const groups = colors.filter((c, i) => i === 0 || c !== colors[i - 1]);
  const G = groups.length, base = Math.floor(n / G), extra = n % G;
  return groups.flatMap((c, g) => Array(base + (g < extra ? 1 : 0)).fill(c));
}

function Drink({ kind, color, h }) {
  const w = kind === "can" ? h * .52 : h * .36;
  const label = <div style={{ position: "absolute", left: "12%", right: "12%", top: kind === "can" ? "34%" : "48%", height: "26%", background: "rgba(255,255,255,.85)", borderRadius: 2, boxShadow: "inset 0 0 0 1px rgba(0,0,0,.08)" }} />;
  const shine = <div style={{ position: "absolute", left: "14%", top: "6%", bottom: "6%", width: "14%", borderRadius: 99, background: "rgba(255,255,255,.45)" }} />;
  if (kind === "can") return (
    <div style={{ position: "relative", width: w, height: h, flexShrink: 0, borderRadius: "6px 6px 5px 5px", background: `linear-gradient(90deg, ${color}, ${color} 60%, rgba(0,0,0,.18))`, boxShadow: "inset 0 -3px 0 rgba(0,0,0,.25), 0 2px 3px rgba(0,0,0,.2)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: "8%", borderRadius: "6px 6px 0 0", background: "linear-gradient(180deg, #F2F5F4, #AAB3B0)" }} />
      {shine}{label}
    </div>
  );
  // PET / 우유병: 캡 + 목 + 몸통
  const cap = kind === "milk" ? "#2F6FB8" : (color === "#BFE3F5" || color === "#8FD0F0" ? "#4CA9E6" : color);
  return (
    <div style={{ position: "relative", width: w, height: h, flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: "46%", height: "9%", background: cap, borderRadius: "3px 3px 1px 1px", boxShadow: "inset 0 -2px 0 rgba(0,0,0,.25)" }} />
      <div style={{ width: "58%", height: "10%", background: kind === "milk" ? color : `color-mix(in srgb, ${color} 60%, #fff)`, borderRadius: "40% 40% 0 0 / 100% 100% 0 0" }} />
      <div style={{ position: "relative", width: "100%", flex: 1, borderRadius: kind === "milk" ? "4px 4px 5px 5px" : "5px 5px 6px 6px", background: `linear-gradient(90deg, ${color}, ${color} 62%, rgba(0,0,0,.14))`, boxShadow: "inset 0 -3px 0 rgba(0,0,0,.18), 0 2px 3px rgba(0,0,0,.2)" }}>
        {shine}{label}
      </div>
    </div>
  );
}

export function DrinkFridge() {
  const [open, setOpen] = useState(() => new URLSearchParams(window.location.search).get("fridge") === "open"); // ?fridge=open 으로 열린 상태 확인 (개발용)
  const innerRef = useRef(null);
  const { w: iw, h: ih } = useSize(innerRef);
  const rowH = ih ? ih / DRINK_ROWS.length : 150;
  const anyOpen = open;
  // 음료 집기: key(`row-idx`) → "picking"(튀어오름) → "taken"(폭이 0으로 줄며 옆 병들이 밀려와 채움)
  const [picked, setPicked] = useState({});
  const pick = (key) => (e) => {
    e.stopPropagation();
    if (!anyOpen || picked[key]) return;
    playDrink();
    setPicked((m) => ({ ...m, [key]: "picking" }));
    setTimeout(() => setPicked((m) => ({ ...m, [key]: "taken" })), 280);
  };
  // 재입고: 한 줄을 다 비우면 잠시 뒤 새 음료가 뒤에서 밀려 들어와 채움
  const nRef = useRef([]);
  const [restock, setRestock] = useState({});           // row → tick (키를 바꿔 슬라이드 인 애니메이션 재생)
  useEffect(() => {
    const timers = [];
    DRINK_ROWS.forEach((_, i) => {
      const n = nRef.current[i];
      if (!n) return;
      const taken = Object.entries(picked).filter(([k, v]) => k.startsWith(`${i}-`) && v === "taken").length;
      if (taken < n) return;
      timers.push(setTimeout(() => {
        setPicked((m) => Object.fromEntries(Object.entries(m).filter(([k]) => !k.startsWith(`${i}-`))));
        setRestock((r) => ({ ...r, [i]: (r[i] || 0) + 1 }));
        playRestock();
      }, 1200));
    });
    return () => timers.forEach(clearTimeout);
  }, [picked]);

  const rows = DRINK_ROWS.map((r, i) => {
    const avail = rowH - 42;                                   // 선반 8 + 가격 레일 34
    const h = Math.round(avail * (r.kind === "can" ? .62 : .86));
    const w = r.kind === "can" ? h * .52 : h * .36;
    const gap = 3;
    const n = iw ? Math.max(4, Math.floor((iw - 16) / (w + gap)) - 1) : 7; // 꽉 채울 수 있는 개수보다 하나 적게 (너무 꽉 차 보이지 않도록)
    nRef.current[i] = n;
    const tick = restock[i] || 0;
    const slotColors = spreadColors(r.colors, n);
    return (
      <div key={i} style={{ position: "relative", flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "0 8px", overflow: "hidden" }}>
          {Array.from({ length: n }).map((_, k) => {
            const key = `${i}-${k}`, st = picked[key];
            return (
              <div key={`${k}-${tick}`} className={`drinkSlot${st ? " " + st : anyOpen ? " canPick" : ""}${tick && !st ? " restock" : ""}`} onClick={pick(key)} style={{ width: w, marginRight: gap, animationDelay: tick ? `${k * 45}ms` : undefined }}>
                <Drink kind={r.kind} color={slotColors[k]} h={h} />
              </div>
            );
          })}
        </div>
        {/* 선반 + LED 라인 */}
        <div style={{ height: 8, background: "linear-gradient(180deg, #F4F8FA, #C9D3D8)", boxShadow: "0 2px 0 #9FB0B8, 0 -6px 12px rgba(255,255,255,.9)" }} />
        {/* 가격 레일 — 곤돌라와 같은 방식, 카드 2장을 좌우로 벌려 배치 */}
        <div style={{ height: 34, display: "flex", alignItems: "center", justifyContent: "space-evenly", padding: "0 8px", background: "#E9F0F3", borderBottom: "2px solid #B9C7CE", overflow: "hidden" }}>
          {r.tags.map((t, g) => (
            <PriceTag key={g} info={{ name: t.name, sub: t.sub, jan: t.jan }} price={t.price} scale={.72} />
          ))}
        </div>
      </div>
    );
  });

  // 슬라이드 유리문 1짝 — 왼쪽 손잡이를 잡고 오른쪽으로 밀어 넣는 방식
  const door = (() => {
    const isOpen = open;
    return (
      <div className="fridgeDoor" role="button" data-silent aria-label={isOpen ? "냉장고 문 닫기" : "냉장고 문 열기"} onClick={() => { playFridge(); setOpen((o) => !o); }}
        style={{ transform: isOpen ? "translateX(86%)" : "none", zIndex: 5 }}>
        {/* 유리 + 프레임 */}
        <div style={{ position: "absolute", inset: 0, border: "7px solid #C0C9CE", borderColor: "#D9E0E3 #A3AEB4 #A3AEB4 #D9E0E3", background: isOpen ? "linear-gradient(115deg, rgba(255,255,255,.14) 0 18%, rgba(220,235,242,.08) 18% 42%, rgba(255,255,255,.06) 42% 55%, rgba(200,222,232,.1) 55%)" : "linear-gradient(115deg, rgba(255,255,255,.28) 0 18%, rgba(220,235,242,.16) 18% 42%, rgba(255,255,255,.12) 42% 55%, rgba(200,222,232,.18) 55%)", boxShadow: isOpen ? "-10px 0 24px rgba(0,0,0,.22), inset 0 0 0 2px rgba(255,255,255,.6)" : "inset 0 0 0 2px rgba(255,255,255,.6)" }}>
          {/* 손잡이 */}
          <div className="fridgeHandle" style={{ position: "absolute", top: "30%", bottom: "30%", left: 10, width: 10, borderRadius: 5, background: "linear-gradient(90deg, #8F9A96, #E8EDEB 50%, #8F9A96)", boxShadow: "0 2px 4px rgba(0,0,0,.35)" }} />
          {/* つめた〜い 스티커 */}
          <div style={{ position: "absolute", top: 14, left: 30, padding: "5px 9px", background: "#1B5DB8", color: "#fff", borderRadius: 99, fontFamily: "'Noto Sans JP', sans-serif", fontWeight: 900, fontSize: 11, letterSpacing: ".06em", boxShadow: "0 2px 0 rgba(0,0,0,.2)", transform: "rotate(-4deg)" }}>❄ つめた〜い</div>
          <div style={{ position: "absolute", top: 14, right: 14, width: 64, padding: "5px 0", background: "#FFF07A", color: "#D0021B", border: `2px solid #B8244F`, borderRadius: 3, textAlign: "center", fontFamily: "'Noto Sans JP', sans-serif", fontWeight: 900, fontSize: 11, transform: "rotate(3deg)", boxShadow: "0 2px 0 rgba(0,0,0,.15)" }}>2本で<br />¥200</div>
        </div>
      </div>
    );
  })();

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", borderRadius: "6px 6px 0 0", background: "linear-gradient(180deg, #D5DDE1, #B9C3C8)", boxShadow: "0 0 0 2px #9EA9AF, 0 10px 24px rgba(0,0,0,.18)", position: "relative" }}>
      {/* 상단 간판 */}
      <div style={{ height: 46, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, background: "linear-gradient(180deg, #C6CFD4, #ADB8BE)", borderBottom: "2px solid #939EA4", borderRadius: "6px 6px 0 0", color: "#fff", textShadow: "0 1px 0 rgba(0,0,0,.15)", fontFamily: "'Noto Sans JP', sans-serif", fontWeight: 900 }}>
        <span style={{ fontSize: 18, letterSpacing: ".18em", whiteSpace: "nowrap" }}>ドリンク</span>
        {iw >= 340 && <span style={{ fontSize: 10, letterSpacing: ".24em", color: "#E6F5EE", whiteSpace: "nowrap" }}>COLD DRINKS</span>}
      </div>
      {/* 본체: 내부 + 유리문 */}
      <div style={{ position: "relative", flex: 1, minHeight: 0, margin: "0 8px", overflow: "hidden" }}>
        <div ref={innerRef} onClick={() => { if (anyOpen) { playFridge(); setOpen(false); } }} style={{ position: "absolute", inset: 0, visibility: iw ? "visible" : "hidden", background: "linear-gradient(180deg, #F3FAFF, #DCEBF4)", boxShadow: "inset 0 0 40px rgba(120,170,200,.35)", display: "flex", flexDirection: "column", overflow: "hidden", cursor: anyOpen ? "pointer" : "default" }}>
          {/* 내부 LED 천장 */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 6, background: "#fff", boxShadow: "0 0 24px 10px rgba(255,255,255,.95)", zIndex: 2 }} />
          {rows}
        </div>
        {door}
      </div>
      {/* 하단 그릴 */}
      <div style={{ height: 40, flexShrink: 0, margin: "0 8px", background: "repeating-linear-gradient(180deg, #C6CFD4 0 4px, #A3AEB4 4px 8px)", borderTop: "4px solid #B9C3C8" }} />
    </div>
  );
}
