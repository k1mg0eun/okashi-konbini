import { useState, useRef } from "react";
import { useSize } from "../../hooks/useSize.js";
import { KONBINI } from "../../theme/colors.js";
import { PriceTag } from "../../components/PriceTag.jsx";
import { playCrunch } from "../../audio/sounds.js";
import { OPEN_IMG, PKG_W, REAL } from "./products.js";
import { RealPackage } from "./RealPackage.jsx";
import { Fascia } from "./Fascia.jsx";
import { InfoPoster } from "./InfoPoster.jsx";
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
  const RAIL = 58 + 12;                            // 선반 앞면(가격표 레일) + 다음 단 위 여백 (단당 고정 높이)
  const S = gh ? Math.min(1.6, Math.max(.5, (gh - RAIL * base.length - 24) / base.reduce((a, t) => a + t.h, 0))) : 1;
  const tiers = base.map((t) => {
    const full = PKG_W[t.kind] * S;                 // 단 높이에 맞춘 폭. 조금(최대 14%) 줄여서 하나 더 들어가면 줄여서 채운다
    const inner = gw - 12;                          // 좌우 여백(6px×2) 제외한 선반 가용 폭
    // 스크롤 없이 폭에 들어가는 개수만 진열한다
    const n = gw ? Math.max(1, Math.floor((inner + 3) / (full * .86 + 3))) : t.n;
    const pw = gw ? Math.min(full, (inner + 3) / n - 3) : full;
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
            <RealPackage key={f} item={{ kind: t.kind, key: t.real }} h={t.h - 14} scale={t.pw / PKG_W[t.kind]} active={opening === `${ti}-${f}`} onClick={() => open(t.real, `${ti}-${f}`, ti)} />
          ))}
        </div>
        {/* shelf lip + price rail */}
        <div style={{ display: "flex", justifyContent: "safe center", gap: t.g, height: 58, padding: "0 6px", background: KONBINI.red, border: `solid ${KONBINI.ink}`, borderWidth: "4px 0" }}>
          {(() => {
            const span = t.span || 1;                       // facings per price tag
            const tags = Math.ceil(t.n / span);
            return Array.from({ length: tags }).map((_, g) => {
              const k = Math.min(span, t.n - g * span);    // last tag may cover fewer
              const w = t.pw * k + t.g * (k - 1);
              return (
                <div key={g} style={{ width: w, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {(g === 0 || w >= 128) && <PriceTag info={REAL[t.real]} price={t.price} /> /* 남은 자리가 가격표보다 좁으면 잘리므로 비워 둔다 */}
                </div>
              );
            });
          })()}
        </div>
        <div style={{ height: 12 }} />
      </div>
    </div>
  ));

  // ── 얇은 파사드 + [안내 포스터 컬럼 | 곤돌라 선반 | 음료 냉장고] + 바닥 ──
  return (
    <div className="scene" style={{ height: "100%", background: KONBINI.wall, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <Fascia />
      <div style={{ position: "relative", flex: 1, minHeight: 0, display: "grid", gridTemplateRows: "minmax(0, 1fr)", gridTemplateColumns: "clamp(260px, 25.5vw, 560px) 1fr clamp(280px, 30vw, 600px)" }}>
        {/* 왼쪽 벽: 포스터 + 택배 상자 */}
        <div style={{ position: "relative", zIndex: 2, padding: "26px 10px 0 28px", display: "flex", flexDirection: "column", minHeight: 0 }}>
          <InfoPoster /><BoxPile />
        </div>
        {/* right: gondola shelf */}
        <div ref={gondolaRef} style={{ position: "relative", zIndex: 2, margin: "26px 14px 0", background: KONBINI.brown, backgroundImage: "radial-gradient(#2F1C18 2.5px, transparent 3px)", backgroundSize: "22px 22px", border: `solid ${KONBINI.ink}`, borderWidth: "5px 5px 0", display: "flex", flexDirection: "column", justifyContent: "flex-end", minWidth: 0 }}>
          {/* 폭을 재기 전 첫 프레임은 숨겨서 개수가 바뀌며 튀는 걸 막는다 */}
          <div style={{ position: "relative", visibility: gw ? "visible" : "hidden" }}>{tierRows}</div>
        </div>
        {/* right: drink fridge */}
        <div style={{ position: "relative", zIndex: 2, padding: "26px 28px 0 6px", display: "flex", flexDirection: "column", minWidth: 0 }}>
          <DrinkFridge />
        </div>
      </div>
      {/* floor: kick plate + tiles */}
      <div style={{ position: "relative", zIndex: 3, height: 64, flexShrink: 0, backgroundColor: KONBINI.cream, backgroundImage: `linear-gradient(90deg, ${KONBINI.ink} 3px, transparent 3px)`, backgroundSize: "96px 100%", borderTop: `5px solid ${KONBINI.ink}` }} />
    </div>
  );
}
