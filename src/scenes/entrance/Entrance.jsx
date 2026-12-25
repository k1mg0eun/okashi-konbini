import { useState, useRef } from "react";
import { playChimeThenBgm } from "../../audio/sounds.js";
import { useSize } from "../../hooks/useSize.js";
import { KONBINI as C, inkLine } from "../../theme/colors.js";
import { FONT } from "../../theme/fonts.js";
import { Street, STAGE, DOOR } from "./Street.jsx";

// 자동문 한 짝 — 풍경과 따로 떨어진 층이라, 열릴 때 풍경 전체를 다시 그리지 않는다
function Door({ side, opened }) {
  const left = side === "left", w = DOOR.w / 2, h = DOOR.h;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`doorLeaf${opened ? " opened" : ""}`} style={{ [side]: 0, "--to": left ? -1 : 1 }} aria-hidden="true">
      <rect x="2.5" y="2.5" width={w - 5} height={h - 5} fill={C.green} {...inkLine(5)} />
      <rect x="14" y="14" width={w - 28} height={h - 40} fill="#CFEAF0" {...inkLine(3.5)} />
      <path d={left ? "M44 16 H70 L16 160 V96 Z" : "M70 16 H96 L18 224 V160 Z"} fill="#fff" opacity=".6" />
      <rect x={left ? w - 32 : 22} y="112" width="9" height="78" rx="4.5" fill={C.yellow} {...inkLine(2.5)} />
      {left && <><circle cx="54" cy="84" r="27" fill={C.red} {...inkLine(3)} /><text x="54" y="92" textAnchor="middle" fontFamily={FONT.body} fontWeight="900" fontSize="22" fill="#fff">自動</text></>}
    </svg>
  );
}

// 편의점 입구 — 문을 누르면 벨 + BGM과 함께 입장
// onEnter: 문이 거의 열렸을 때(1.2초) — 온보딩으로 / onChimeEnd: 입장 벨이 끝나는 순간 — BGM 과 함께 선반으로
export default function Entrance({ onEnter, onChimeEnd }) {
  const [opened, setOpened] = useState(false);
  const ref = useRef(null);
  const { w, h } = useSize(ref);
  const k = Math.min(w / STAGE.w, h / STAGE.h); // 풍경이 다 보이는 배율. 남는 자리는 이어 그린 풍경이 채운다
  function enter() {
    if (opened) return;
    setOpened(true);
    playChimeThenBgm().then(onChimeEnd);
    setTimeout(onEnter, 1200);
  }
  return (
    <div ref={ref} className="scene" style={{ height: "100%", background: C.yellow, position: "relative", overflow: "hidden" }}>
      {k > 0 && (
        <div style={{ position: "absolute", left: (w - STAGE.w * k) / 2, bottom: 0, width: STAGE.w * k, height: STAGE.h * k }}>
          <Street />
          <button type="button" className="shopDoor" data-silent onClick={enter} aria-label="편의점 입장" style={{ position: "absolute", left: DOOR.x * k, top: DOOR.y * k, width: DOOR.w * k, height: DOOR.h * k, cursor: opened ? "default" : "pointer" }}>
            <Door side="left" opened={opened} />
            <Door side="right" opened={opened} />
          </button>
        </div>
      )}
    </div>
  );
}
