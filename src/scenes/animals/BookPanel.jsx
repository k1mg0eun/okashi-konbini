import { FONT } from "../../theme/fonts.js";
import { SidePanel } from "../../components/SidePanel.jsx";
import { TopBar } from "../../components/TopBar.jsx";
import { ANIMAL, ANIMALS } from "./data.js";

// 동물 비스킷 안내 패널 — 도감 한 쪽. 맞힌 동물부터 칸에 그림과 이름이 채워진다
export function BookPanel({ onBack, order, idx, score, done }) {
  return (
    <SidePanel bg={ANIMAL.yellow} border={ANIMAL.pinkDeep} color={ANIMAL.ink}>
      <TopBar onBack={onBack} />
      <div style={{ padding: "36px 24px 28px", wordBreak: "keep-all" }}>
        <h1 style={{ margin: 0, fontFamily: FONT.disp, fontWeight: 400, fontSize: "clamp(32px, 3.4vw, 48px)", lineHeight: 1.1, color: ANIMAL.pinkDeep, whiteSpace: "nowrap" }}>どうぶつ図鑑</h1>
        <p style={{ margin: "12px 0 0", fontSize: 16, fontWeight: 500, lineHeight: 1.6 }}>모양만 보고 이름을 맞혀 도감을 채우세요. 비스킷은 이리저리 돌려 볼 수 있어요.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 24 }}>
          {order.map((ai, i) => {
            const a = ANIMALS[ai], found = i < score, now = i === idx && !done;
            return (
              <div key={a.name} style={{ position: "relative", background: "#fff", border: `2px solid ${ANIMAL.pinkDeep}`, boxShadow: now ? `0 0 0 3px ${ANIMAL.pinkDeep}` : "none", padding: "8px 8px 7px", textAlign: "center" }}>
                <div style={{ position: "absolute", left: 7, top: 4, fontSize: 13, fontWeight: 700, color: ANIMAL.pinkDeep }}>{i + 1}</div>
                <img src={a.img} alt="" draggable={false} style={{ display: "block", width: 104, height: 100, margin: "8px auto 0", objectFit: "contain", filter: found ? "none" : "brightness(0)", opacity: found ? 1 : .16, transition: "filter .4s, opacity .4s" }} />
                <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>{found ? a.ko : now ? "누구일까?" : "\u00a0"}</div>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 18, fontSize: 17, fontWeight: 700 }}>여섯 마리 중 <span style={{ fontFamily: FONT.disp, fontWeight: 400, fontSize: 34, color: ANIMAL.pinkDeep }}>{score}</span>마리 찾음</div>
      </div>
    </SidePanel>
  );
}
