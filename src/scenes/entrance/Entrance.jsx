import { useState } from "react";
import { playChimeThenBgm } from "../../audio/sounds.js";
import { KONBINI } from "../../theme/colors.js";
import { ENTRANCE, BRICK, GLASS_REFLECT } from "./theme.js";
import { Interior, StoreWindow, DoorPanel } from "./StoreWindow.jsx";

// 편의점 입구 — 문을 누르면 벨 + BGM과 함께 입장
// 실제 편의점 정면처럼: 벽돌 처마 → 초록 띠 → 흰 간판 → 파란 선 → 유리창(위)·초록 패널(아래) → 보도 타일
// onEnter: 문이 거의 열렸을 때(1.2초) — 온보딩으로 / onChimeEnd: 입장 벨이 끝나는 순간 — BGM 과 함께 선반으로
export default function Entrance({ onEnter, onChimeEnd }) {
  const [opened, setOpened] = useState(false);
  function enter() {
    if (opened) return;
    setOpened(true);
    playChimeThenBgm().then(onChimeEnd);
    setTimeout(onEnter, 1200);
  }

  // 처마·간판: 벽돌 → 초록 띠 → 흰 간판(로고) → 파란 선 → 벽돌
  const fascia = (
    <div style={{ flexShrink: 0, position: "relative", zIndex: 2, boxShadow: "0 6px 14px rgba(0,0,0,.18)" }}>
      <div style={{ height: 16, ...BRICK }} />
      <div style={{ height: 34, background: KONBINI.green }} />
      <div style={{ height: 112, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <div style={{ width: 60, height: 24, background: KONBINI.green, borderRadius: 3 }} />
          <div style={{ width: 60, height: 24, background: KONBINI.blue, borderRadius: 3 }} />
        </div>
        <div style={{ fontFamily: "'Noto Sans JP', sans-serif", fontWeight: 900, fontSize: "clamp(40px, 4.6vw, 66px)", color: ENTRANCE.navy, letterSpacing: "-.01em", lineHeight: 1 }}>おかしコンビニ</div>
      </div>
      <div style={{ height: 8, background: KONBINI.blue }} />
      <div style={{ height: 12, ...BRICK }} />
    </div>
  );

  // 자동문 구역 — 위쪽 유리 트랜섬 + 두 짝의 문. 문 뒤로 매장 내부가 보인다
  const door = (
    <div onClick={enter} role="button" data-silent aria-label="편의점 입장" style={{ position: "relative", height: "100%", border: `7px solid ${ENTRANCE.frame}`, borderBottom: 0, background: ENTRANCE.frameDark, overflow: "hidden", cursor: opened ? "default" : "pointer" }}>
      <Interior lit={opened} shelves={0} />
      {/* 트랜섬(문 위 고정 유리) */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: "17%", borderBottom: `7px solid ${ENTRANCE.frame}`, overflow: "hidden" }}><div style={GLASS_REFLECT} /></div>
      {/* 문 두 짝 */}
      <div style={{ position: "absolute", left: 0, right: 0, top: "17%", bottom: 0, overflow: "hidden" }}>
        <DoorPanel side="left" opened={opened} sticker />
        <DoorPanel side="right" opened={opened} vertical />
      </div>
    </div>
  );

  // 보도 — 킥플레이트 + 밝은 회색 타일
  const sidewalk = (h) => (
    <div style={{ position: "relative", zIndex: 3, height: h, flexShrink: 0, background: "#DDE3E0", backgroundImage: "linear-gradient(180deg, #8F9A96 0 9px, #C9D1CE 9px 12px, transparent 12px), linear-gradient(90deg, rgba(0,0,0,.07) 1px, transparent 1px), linear-gradient(180deg, rgba(0,0,0,.07) 1px, transparent 1px)", backgroundSize: "100% 100%, 64px 64px, 64px 64px", boxShadow: "inset 0 12px 16px -10px rgba(0,0,0,.28)" }} />
  );

  return (
    <div className="scene" style={{ height: "100vh", background: "linear-gradient(180deg, #CFE4F5, #EAF3FA)", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {/* 하늘 */}
      <div style={{ flex: "0 0 9vh" }} />
      {fascia}
      {/* 정면: [유리창 | 자동문 | 유리창] */}
      <div style={{ flex: 1, minHeight: 0, position: "relative", background: "#B4BEC3", padding: 0, display: "grid", gridTemplateColumns: "1fr clamp(380px, 30vw, 540px) 1fr", columnGap: 10, alignItems: "stretch" }}>
        <StoreWindow lit={opened} shelves={0} />
        {door}
        <StoreWindow lit={opened} shelves={0} />
      </div>
      {sidewalk("13vh")}
    </div>
  );
}
