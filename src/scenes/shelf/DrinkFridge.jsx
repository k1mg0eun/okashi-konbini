import { useState, useEffect, useRef } from "react";
import { useSize } from "../../hooks/useSize.js";
import { Drink, drinkWidth } from "../../components/Drink.jsx";
import { PriceTag } from "../../components/PriceTag.jsx";
import { FONT } from "../../theme/fonts.js";
import { KONBINI } from "../../theme/colors.js";
import { playDrink, playRestock, playFridge } from "../../audio/sounds.js";

// ── 음료 냉장고 ──
// 한 단에 두 종류씩, 왼쪽 절반·오른쪽 절반으로 나눠 각자 자기 가격표 위에 선다
const DRINK_ROWS = [
  [{ id: "cola", name: "コーラ", sub: "缶 350ml", jan: "4902102072618", price: 140 }, { id: "cider", name: "サイダー", sub: "缶 350ml", jan: "4901340002807", price: 130 }],
  [{ id: "tea", name: "お茶", sub: "ペットボトル 500ml", jan: "4901085614310", price: 130 }, { id: "water", name: "水", sub: "ペットボトル 550ml", jan: "4902102113304", price: 110 }],
  [{ id: "orange", name: "オレンジジュース", sub: "ペットボトル 470ml", jan: "4902179009623", price: 150 }, { id: "grape", name: "ぶどうジュース", sub: "ペットボトル 470ml", jan: "4902179009630", price: 150 }],
  [{ id: "milk", name: "牛乳", sub: "紙パック 500ml", jan: "4902720049450", price: 130 }, { id: "coffee", name: "コーヒー", sub: "紙パック 240ml", jan: "4902720049467", price: 120 }],
];
const BOARD = 6, RAIL = 43, GAP = 3; // 선반 판 두께, 가격 레일 높이, 음료 사이 간격
const DOOR_FRAME = 7;                // 유리문 테두리 — 안쪽 내용이 이 밑에 깔려 잘리지 않게 그만큼 들여놓는다
const STICKER_ROOM = 46;             // 유리문 위쪽 스티커 자리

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

  const rows = DRINK_ROWS.map((row, i) => {
    const h = Math.round((rowH - BOARD - RAIL) * .94);
    const half = (iw || 320) / 2 - 5;
    // 조금(최대 16%) 줄여서 하나 더 들어가면 줄여서 채운다
    const sets = row.map((d) => {
      const w = drinkWidth(d.id, h), n = Math.max(2, Math.floor((half + GAP) / (w * .84 + GAP)));
      return { n, h: h * Math.min(1, ((half + GAP) / n - GAP) / w) };
    });
    nRef.current[i] = sets[0].n + sets[1].n;
    const tick = restock[i] || 0;
    return (
      <div key={i} style={{ position: "relative", flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          {row.map((d, g) => (
            <div key={d.id} style={{ flex: "1 1 0", minWidth: 0, display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden", paddingTop: 4 }}>
              {Array.from({ length: sets[g].n }).map((_, c) => {
                const k = g * sets[0].n + c, key = `${i}-${k}`, st = picked[key];
                return (
                  <div key={`${k}-${tick}`} className={`drinkSlot${st ? " " + st : anyOpen ? " canPick" : ""}${tick && !st ? " restock" : ""}`} onClick={pick(key)} style={{ width: drinkWidth(d.id, sets[g].h), marginRight: c < sets[g].n - 1 ? GAP : 0, animationDelay: tick ? `${k * 45}ms` : undefined }}>
                    <Drink id={d.id} h={sets[g].h} />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        {/* 선반 + LED 라인 */}
        <div style={{ height: BOARD, flexShrink: 0, background: "#fff", borderTop: `3px solid ${KONBINI.ink}` }} />
        {/* 가격 레일 */}
        <div style={{ height: RAIL, flexShrink: 0, display: "flex", alignItems: "center", background: "#fff", borderBottom: `3px solid ${KONBINI.ink}` }}>
          {row.map((d) => <div key={d.id} style={{ flex: "1 1 0", minWidth: 0, display: "flex", justifyContent: "center" }}><PriceTag info={d} price={d.price} scale={.72} /></div>)}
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
        <div style={{ position: "absolute", inset: 0, border: `7px solid ${KONBINI.ink}`, background: "rgba(255,255,255,.12)" }}>
          {/* 손잡이 */}
          <div className="fridgeHandle" style={{ position: "absolute", top: "32%", bottom: "32%", left: 8, width: 14, borderRadius: 7, background: KONBINI.yellow, border: `3px solid ${KONBINI.ink}` }} />
          {/* 문 위쪽 안내 — 여는 법은 문에 붙어 있어야 바로 안다 */}
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 34, background: KONBINI.blue, borderBottom: `4px solid ${KONBINI.ink}`, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 15, whiteSpace: "nowrap" }}>{isOpen ? "" : "문을 밀고 음료를 꺼내세요"}</div>
        </div>
      </div>
    );
  })();

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", background: KONBINI.red, border: `solid ${KONBINI.ink}`, borderWidth: "5px 5px 0", position: "relative" }}>
      {/* 상단 간판 */}
      <div style={{ height: 58, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: FONT.disp, fontSize: 27, whiteSpace: "nowrap" }}>つめた〜い</div>
      {/* 본체: 내부 + 유리문 */}
      <div style={{ position: "relative", flex: 1, minHeight: 0, margin: "0 14px", overflow: "hidden" }}>
        <div ref={innerRef} onClick={() => { if (anyOpen) { playFridge(); setOpen(false); } }} style={{ position: "absolute", inset: 0, padding: `${STICKER_ROOM}px ${DOOR_FRAME}px ${DOOR_FRAME}px`, visibility: iw ? "visible" : "hidden", background: KONBINI.sky, display: "flex", flexDirection: "column", overflow: "hidden", cursor: anyOpen ? "pointer" : "default" }}>
          {rows}
        </div>
        {door}
      </div>
      {/* 하단 그릴 */}
      <div style={{ height: 40, flexShrink: 0, margin: "10px 14px 12px", background: `repeating-linear-gradient(180deg, ${KONBINI.ink} 0 4px, transparent 4px 10px)` }} />
    </div>
  );
}
