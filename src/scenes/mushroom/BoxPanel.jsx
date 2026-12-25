import { FONT } from "../../theme/fonts.js";
import { SidePanel } from "../../components/SidePanel.jsx";
import { TopBar } from "../../components/TopBar.jsx";
import { MUSHROOM, skyAt } from "./theme.js";
import { N_CAPS } from "./hill.js";

const LINE = `2px solid ${MUSHROOM.choco}`;
function Row({ label, children }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "88px 1fr", borderBottom: LINE }}>
      <div style={{ padding: "13px 0 13px 10px", borderRight: LINE, fontSize: 14, fontWeight: 700 }}>{label}</div>
      <div style={{ padding: "12px 12px", fontSize: 15, fontWeight: 500, lineHeight: 1.5 }}>{children}</div>
    </div>
  );
}

// 초코 버섯 안내 패널 — 과자 상자 뒷면. 점수와 남은 시간이 식품 표시표 칸에 적힌다
export function BoxPanel({ onBack, planted, missed, t }) {
  const now = Math.min(N_CAPS - 1, Math.floor(t * N_CAPS)); // 하루를 갓 수만큼 나눈 칸 중 지금 칸
  return (
    <SidePanel bg={MUSHROOM.box} border={MUSHROOM.choco} color={MUSHROOM.choco}>
      <TopBar onBack={onBack} />
      <div style={{ padding: "38px 24px 28px", wordBreak: "keep-all" }}>
        {/* 상자 앞면 로고처럼 타원 안에 제목 */}
        <div style={{ background: MUSHROOM.stem, border: `5px solid ${MUSHROOM.choco}`, borderRadius: "50%", padding: "28px 0 30px", textAlign: "center" }}>
          <h1 style={{ margin: 0, fontFamily: FONT.disp, fontWeight: 400, fontSize: "clamp(34px, 3.7vw, 52px)", lineHeight: 1.08 }}>きのこ<br />キャッチ</h1>
        </div>
        {/* 식품 표시표 */}
        <div style={{ marginTop: 34, background: "#fff", border: LINE, borderBottom: 0 }}>
          <Row label="품명">초코 버섯 받기</Row>
          <Row label="내용량"><span style={{ fontFamily: FONT.disp, fontSize: 46, lineHeight: 1 }}>{planted}</span><span style={{ fontWeight: 700, marginLeft: 8 }}>/ {N_CAPS}개</span></Row>
          <Row label="떨어뜨림">{missed}개</Row>
          <Row label="유통기한">
            밤이 될 때까지
            <div style={{ display: "flex", gap: 1, height: 18, marginTop: 7 }}>
              {Array.from({ length: N_CAPS }, (_, i) => <div key={i} style={{ flex: 1, background: skyAt(i / (N_CAPS - 1)).top, outline: i === now ? `3px solid ${MUSHROOM.choco}` : "none", zIndex: i === now ? 1 : 0 }} />)}
            </div>
          </Row>
          <Row label="먹는 방법">떨어지는 초콜릿 갓을 비스킷 줄기로 받으세요. 받은 버섯은 언덕에 심깁니다.</Row>
        </div>
      </div>
    </SidePanel>
  );
}
