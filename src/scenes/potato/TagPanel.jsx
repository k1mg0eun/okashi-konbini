import { FONT } from "../../theme/fonts.js";
import { SidePanel } from "../../components/SidePanel.jsx";
import { TopBar } from "../../components/TopBar.jsx";
import { POTATO } from "./theme.js";
import { MAX_LAYERS } from "./physics.js";

// 바코드 줄 굵기 — 한 줄이 탑 한 층이다. 쌓을 때마다 왼쪽부터 진하게 찍힌다
const BARS = [3, 6, 2, 4, 8, 3, 2, 6, 4, 2, 7, 3, 5, 2, 4, 8, 2, 5, 3, 6];

// 감자 스틱 안내 패널 — 선반 가격표를 크게 확대한 모양. 가격 자리에 층수가 찍힌다
export function TagPanel({ onBack, layers, toppled, done, shaky, onReset, onTopple }) {
  const over = toppled || done;
  const note = toppled ? "무너졌어요" : done ? "끝까지 다 쌓았어요" : shaky ? "위태위태해요" : layers === 0 ? "스틱을 접시로 끌어오세요" : `${MAX_LAYERS}층까지 ${MAX_LAYERS - layers}층 남음`;
  return (
    <SidePanel bg={POTATO.green} border={POTATO.greenDeep} color={POTATO.greenDeep}>
      <TopBar onBack={onBack} />
      <div style={{ padding: "44px 24px 28px", display: "flex", flexDirection: "column" }}>
        {/* 가격표 */}
        <div style={{ position: "relative", background: "#fff", borderRadius: 5, padding: "18px 20px 16px", color: "#111", wordBreak: "keep-all" }}>
          <h1 style={{ margin: 0, fontSize: "clamp(23px, 2.35vw, 33px)", fontWeight: 900, lineHeight: 1.15, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>ポテトスティック</h1>
          <div style={{ marginTop: 5, fontSize: 16, fontWeight: 700 }}>감자 스틱 탑 쌓기</div>
          <div role="img" aria-label={`${MAX_LAYERS}층 중 ${layers}층`} style={{ display: "flex", justifyContent: "space-between", height: 62, marginTop: 18 }}>
            {BARS.map((w, i) => <div key={i} style={{ width: w * 1.5, background: i < layers ? "#111" : "#E4E4E0" }} />)}
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 14 }}>
            <span style={{ background: over && !done ? "#111" : "#D0021B", color: "#fff", fontSize: 15, fontWeight: 900, padding: "3px 8px 4px", borderRadius: 2, marginBottom: 10 }}>{over ? "기록" : "현재"}</span>
            <span style={{ fontWeight: 900, fontSize: 92, lineHeight: .95, letterSpacing: "-.05em", fontVariantNumeric: "tabular-nums" }}>{layers}<span style={{ fontSize: 30, letterSpacing: 0, marginLeft: 8 }}>층</span></span>
          </div>
          <div style={{ marginTop: 12, paddingTop: 10, borderTop: "2px solid #111", fontSize: 16, fontWeight: 700, color: shaky || toppled ? "#D0021B" : "#111" }}>{note}</div>
          {/* 판이 끝나면 찍히는 도장 */}
          {over && <div style={{ position: "absolute", left: 14, top: 96, padding: "4px 14px 6px", border: `5px solid ${toppled ? "#D0021B" : POTATO.green}`, borderRadius: 6, background: "#fff", color: toppled ? "#D0021B" : POTATO.green, fontFamily: FONT.disp, fontSize: 36, lineHeight: 1.15, whiteSpace: "nowrap", rotate: "-7deg", animation: "stamp .22s ease-in both" }}>{toppled ? "くずれた！" : "かんせい！"}</div>}
        </div>
        {/* 가격표 밑에 끼워 둔 점원 메모 */}
        <div style={{ margin: "-4px 26px 0 14px", padding: "20px 18px 18px", background: POTATO.butter, fontFamily: FONT.hand, fontSize: 26, lineHeight: 1.25, wordBreak: "keep-all" }}>
          놓은 자리에 그대로 쌓여요. 한쪽으로 쏠리면 와르르!
        </div>
        {(over || layers > 0) && (
          <button className="btn" onClick={over ? onReset : onTopple} style={{ alignSelf: "flex-start", marginTop: 24, fontSize: 17, padding: "11px 22px", background: over ? POTATO.cream : "transparent", color: over ? POTATO.greenDeep : "#fff", borderColor: over ? POTATO.cream : "#fff" }}>{over ? "다시 쌓기" : "무너뜨리기"}</button>
        )}
      </div>
    </SidePanel>
  );
}
