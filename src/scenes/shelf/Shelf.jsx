import { useState, useRef } from "react";
import { useSize } from "../../hooks/useSize.js";
import { KONBINI } from "../../theme/colors.js";
import { PriceTag } from "../../components/PriceTag.jsx";
import { playCrunch } from "../../audio/sounds.js";
import { OPEN_IMG, PKG_W, REAL } from "./products.js";
import { RealPackage } from "./RealPackage.jsx";
import { Fascia } from "./Fascia.jsx";
import { GlassStrip, InfoPoster } from "./InfoPoster.jsx";
import { BoxPile } from "./BoxPile.jsx";
import { DrinkFridge } from "./DrinkFridge.jsx";

// 선반 장면 — [안내 포스터 | 곤돌라 선반 | 음료 냉장고]. 과자를 누르면 포장이 열리며 게임으로 들어간다
export default function Shelf({ onOpen }) {
  const [opening, setOpening] = useState(null);
  const [lift, setLift] = useState(null); // 포장이 열리는 동안 잠시 클리핑을 푸는 선반 단 번호
  const gondolaRef = useRef(null);
  const { w: gw, h: gh } = useSize(gondolaRef);

  function open(key, uid, ti) {
    playCrunch();
    setLift(ti);
    setOpening(uid || key);
    setTimeout(() => onOpen(key), OPEN_IMG[key] ? 1000 : 650);
  }

  // one product per shelf — n 은 폭을 재기 전(첫 렌더) 초기 개수
  const base = [
    { h: 136, n: 9, span: 3, real: "potato", price: 205, kind: "cup" },
    { h: 128, n: 6, span: 2, real: "mushroom", price: 284, kind: "mbox" },
    { h: 184, n: 6, span: 2, real: "animals", price: 178, kind: "abox" },
  ];
  // 세로로는 3단이 한 화면에 들어오게 스케일, 가로로는 폭에 맞춰 개수를 채운다
  const RAIL = 12 + 50 + 22;                       // 선반 립 + 가격표 레일 + 하단 그늘 (단당 고정 높이)
  const S = gh ? Math.min(1.6, Math.max(1, (gh - RAIL * base.length - 24) / base.reduce((a, t) => a + t.h, 0))) : 1;
  const tiers = base.map((t) => {
    const pw = PKG_W[t.kind] * S;
    const inner = gw - 12;                          // 좌우 여백(6px×2) 제외한 선반 가용 폭
    // 스크롤 없이 폭에 들어가는 개수만 진열한다
    const n = gw ? Math.max(1, Math.floor((inner + 3) / (pw + 3))) : t.n;
    // 남는 폭은 과자 사이 간격으로 균등 분배 (가격표 레일도 같은 간격을 쓴다)
    const g = gw && n > 1 ? Math.max(3, Math.min(48, Math.floor((inner - n * pw) / (n - 1)))) : 3;
    return { ...t, h: Math.round(t.h * S), pw, n, g };
  });

  const tierRows = tiers.map((t, ti) => (
    <div key={ti} style={{ position: "relative", overflow: lift === ti ? "visible" : "hidden", zIndex: lift === ti ? 20 : 1 }}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {/* products */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "safe center", gap: t.g, height: t.h, padding: "0 6px" }}>
          {Array.from({ length: t.n }).map((_, f) => (
            <RealPackage key={f} item={{ kind: t.kind, key: t.real }} h={t.h - 14} scale={S} active={opening === `${ti}-${f}`} onClick={() => open(t.real, `${ti}-${f}`, ti)} />
          ))}
        </div>
        {/* shelf lip + price rail */}
        <div style={{ height: 12, background: "linear-gradient(180deg, #FFFFFF, #E3E8E6)", boxShadow: "0 3px 0 #C5CDCA" }} />
        <div style={{ display: "flex", justifyContent: "safe center", gap: t.g, height: 50, padding: "0 6px", background: "#EEF1F0", borderBottom: `5px solid ${KONBINI.green}` }}>
          {(() => {
            const span = t.span || 1;                       // facings per price tag
            const tags = Math.ceil(t.n / span);
            return Array.from({ length: tags }).map((_, g) => {
              const k = Math.min(span, t.n - g * span);    // last tag may cover fewer
              return (
                <div key={g} style={{ width: t.pw * k + t.g * (k - 1), flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <PriceTag info={REAL[t.real]} price={t.price} />
                </div>
              );
            });
          })()}
        </div>
        <div style={{ height: 22, background: "linear-gradient(180deg, #D3DAD7, #F1F4F2)" }} />
      </div>
    </div>
  ));

  const pegboard = <div style={{ position: "absolute", inset: "0", backgroundImage: "radial-gradient(#D7DEDB 1.4px, transparent 1.8px)", backgroundSize: "18px 18px", zIndex: 0 }} />;

  // ── 얇은 파사드 + [안내 포스터 컬럼 | 곤돌라 선반 | 음료 냉장고] + 바닥 ──
  return (
    <div className="scene" style={{ height: "100%", background: KONBINI.wall, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <Fascia />
      <div style={{ position: "relative", flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "clamp(260px, 25.5vw, 560px) 1fr clamp(280px, 30vw, 600px)" }}>
        {pegboard}
        {/* ceiling light strip */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: "linear-gradient(180deg, #FFFFFF, #E9EDEB)", boxShadow: "0 2px 0 #C9D1CE, 0 12px 28px rgba(255,255,255,.9)", zIndex: 1 }} />
        {/* left: glass window with sign + poster */}
        <div style={{ position: "relative", zIndex: 2, padding: "26px 0 0 22px", display: "flex", flexDirection: "column" }}>
          <GlassStrip><InfoPoster /><BoxPile /></GlassStrip>
        </div>
        {/* right: gondola shelf */}
        <div ref={gondolaRef} style={{ position: "relative", zIndex: 2, padding: "22px 18px 0", display: "flex", flexDirection: "column", justifyContent: "flex-end", minWidth: 0 }}>
          {/* end panels (gondola uprights) */}
          <div style={{ position: "absolute", top: 12, bottom: 0, left: 6, width: 12, background: "linear-gradient(90deg, #9AA5A1, #E8EDEB 45%, #B7C0BC)", borderRadius: "3px 3px 0 0", zIndex: 5 }} />
          <div style={{ position: "absolute", top: 12, bottom: 0, right: 6, width: 12, background: "linear-gradient(90deg, #B7C0BC, #E8EDEB 55%, #9AA5A1)", borderRadius: "3px 3px 0 0", zIndex: 5 }} />
          {/* 폭을 재기 전 첫 프레임은 숨겨서 개수가 바뀌며 튀는 걸 막는다 */}
          <div style={{ position: "relative", visibility: gw ? "visible" : "hidden" }}>{tierRows}</div>
        </div>
        {/* right: drink fridge */}
        <div style={{ position: "relative", zIndex: 2, padding: "22px 22px 0 6px", display: "flex", flexDirection: "column", minWidth: 0 }}>
          <DrinkFridge />
        </div>
      </div>
      {/* floor: kick plate + tiles */}
      <div style={{ position: "relative", zIndex: 3, height: 64, flexShrink: 0, background: "linear-gradient(180deg, #B9C3BF 0 8px, #DDE3E0 8px)", backgroundImage: "linear-gradient(180deg, #B9C3BF 0 8px, transparent 8px), linear-gradient(90deg, rgba(0,0,0,.06) 1px, transparent 1px), linear-gradient(180deg, rgba(0,0,0,.06) 1px, transparent 1px)", backgroundSize: "100% 100%, 56px 56px, 56px 56px", boxShadow: "inset 0 10px 14px -8px rgba(0,0,0,.25)" }} />
    </div>
  );
}
