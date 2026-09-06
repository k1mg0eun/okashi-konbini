import { KONBINI } from "../../theme/colors.js";
import { ENTRANCE, GLASS_REFLECT } from "./theme.js";

// 유리창 너머 매장 내부 — 흰 벽·천장 조명·빈 진열대 (과자는 보이지 않는다). 문이 열리면 밝아진다
export function Interior({ lit, shelves = 2 }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #F7F9FA 0 22%, #E9EEF0 22% 88%, #D9DFE2 88%)", filter: lit ? "brightness(1)" : "brightness(.9)", transition: "filter 1.1s", overflow: "hidden" }}>
      {/* 천장 매입등 두 줄 */}
      {[7, 15].map((y) => (
        <div key={y} style={{ position: "absolute", top: `${y}%`, left: "6%", right: "6%", height: 5, borderRadius: 3, background: "#fff", boxShadow: lit ? "0 0 18px 6px rgba(255,255,255,.9)" : "0 0 8px 2px rgba(255,255,255,.5)", transition: "box-shadow 1.1s" }} />
      ))}
      {/* 벽과 바닥의 경계 */}
      <div style={{ position: "absolute", left: 0, right: 0, top: "88%", height: 2, background: "#C7CFD3" }} />
      {/* 빈 진열대 — 회색 철제, 선반 세 단 */}
      {Array.from({ length: shelves }, (_, i) => (
        <div key={i} style={{ position: "absolute", bottom: "12%", left: shelves === 1 ? "50%" : `${14 + i * (72 / (shelves - 1))}%`, transform: "translateX(-50%)", width: "26%", maxWidth: 220, height: "34%", maxHeight: 150, background: "repeating-linear-gradient(90deg, #C3CBCF 0 1px, transparent 1px 6px), repeating-linear-gradient(0deg, #C3CBCF 0 1px, transparent 1px 6px), #DCE2E5", border: "2px solid #AEB8BD", borderRadius: 2, boxShadow: "0 3px 0 #9FA9AE" }}>
          {[30, 62, 94].map((t) => <div key={t} style={{ position: "absolute", left: -2, right: -2, top: `${t}%`, height: 4, background: "#B6C0C5", boxShadow: "0 2px 0 #97A2A8" }} />)}
        </div>
      ))}
    </div>
  );
}

// 유리창 한 짝 — 위 2/3 유리, 아래 1/3 초록 패널(흰 줄·파란 줄)
export function StoreWindow({ lit, shelves = 2 }) {
  return (
    <div style={{ position: "relative", height: "100%", border: `7px solid ${ENTRANCE.frame}`, borderBottom: 0, background: ENTRANCE.frameDark, overflow: "hidden", minWidth: 0 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: "66%", overflow: "hidden" }}>
        <Interior lit={lit} shelves={shelves} />
        <div style={GLASS_REFLECT} />
      </div>
      {/* 초록 패널 */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "34%", background: ENTRANCE.panel, boxShadow: "inset 0 7px 0 #fff, inset 0 11px 0 " + KONBINI.blue }} />
      {/* 세로 멀리언 */}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: 7, marginLeft: -3, background: ENTRANCE.frame }} />
    </div>
  );
}

// 자동문 한 짝 — 초록 테두리 유리문. 열리면 각자 바깥쪽으로 미끄러진다
export function DoorPanel({ side, opened, vertical, sticker }) {
  return (
    <div style={{ position: "absolute", top: 0, bottom: 0, [side]: 0, width: "50%", border: `8px solid ${ENTRANCE.panel}`, boxShadow: "inset 0 0 0 2px #0B7A33", background: ENTRANCE.glass, transform: opened ? `translateX(${side === "left" ? "-100%" : "100%"})` : "none", transition: "transform 1.5s cubic-bezier(.65,0,.35,1)", overflow: "hidden" }}>
      <div style={GLASS_REFLECT} />
      {/* 세로 로고 — 오른쪽 문 유리에 초록 글자 */}
      {vertical && side === "right" && (
        <div style={{ position: "absolute", top: "7%", left: 16, writingMode: "vertical-rl", fontFamily: "'Noto Sans JP', sans-serif", fontWeight: 900, fontSize: "clamp(26px, 2.8vw, 38px)", color: KONBINI.green, letterSpacing: ".16em", textShadow: "0 1px 0 rgba(255,255,255,.8)" }}>おかしコンビニ</div>
      )}
      {/* 「営業中」 팻말 — 왼쪽 문 유리에 흡착 고리로 매달려 살짝 흔들린다 */}
      {sticker && side === "left" && (
        <div style={{ position: "absolute", left: "50%", top: "10%", width: 0, height: 0, zIndex: 2 }}>
          <div style={{ position: "absolute", left: -7, top: -7, width: 14, height: 14, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #F4F7F6, #9AA5A1)", boxShadow: "0 1px 2px rgba(0,0,0,.35)" }} />
          <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", animation: opened ? "none" : "swing 3.2s ease-in-out infinite" }}>
            {/* 끈 */}
            <div style={{ position: "absolute", left: -1, top: 4, width: 2, height: 30, background: "#8A7A5A" }} />
            {/* 팻말 */}
            <div style={{ position: "absolute", top: 32, left: "50%", transform: "translateX(-50%)", width: "max(96px, min(150px, 10vw))", background: "#FFFDF6", border: "3px solid #2B2B2B", borderRadius: 6, padding: "9px 8px 8px", textAlign: "center", fontFamily: "'Noto Sans JP', sans-serif", boxShadow: "0 3px 6px rgba(0,0,0,.25)" }}>
              <div style={{ fontWeight: 900, fontSize: "clamp(20px, 2.2vw, 30px)", lineHeight: 1, color: "#D0021B", letterSpacing: ".04em", whiteSpace: "nowrap" }}>営業中</div>
              <div style={{ marginTop: 6, paddingTop: 5, borderTop: "2px solid #2B2B2B", fontWeight: 900, fontSize: "clamp(10px, 1.05vw, 13px)", color: KONBINI.blue, letterSpacing: ".18em", whiteSpace: "nowrap" }}>24時間</div>
            </div>
          </div>
        </div>
      )}
      {/* 긴 손잡이 */}
      <div style={{ position: "absolute", top: "36%", bottom: "38%", [side === "left" ? "right" : "left"]: 12, width: 9, borderRadius: 5, background: "linear-gradient(90deg, #8F9A96, #F2F5F4 45%, #8F9A96)", boxShadow: "0 1px 3px rgba(0,0,0,.35)" }} />
    </div>
  );
}
