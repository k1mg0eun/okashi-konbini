import { useState, useEffect } from "react";
import { playTick } from "./audio/sounds.js";
import { useMedia } from "./hooks/useMedia.js";
import { FONT } from "./theme/fonts.js";
import { KONBINI } from "./theme/colors.js";
import Entrance from "./scenes/entrance/Entrance.jsx";
import Welcome from "./scenes/welcome/Welcome.jsx";
import Shelf from "./scenes/shelf/Shelf.jsx";
import PotatoScene from "./scenes/potato/PotatoScene.jsx";
import MushroomScene from "./scenes/mushroom/MushroomScene.jsx";
import AnimalsScene from "./scenes/animals/AnimalsScene.jsx";

// 화면 폭이 900px 미만(모바일·태블릿·좁은 창)이면 게임 대신 안내만 보여준다
const DESKTOP_QUERY = "(min-width: 900px)";
function DesktopOnly() {
  return (
    <div className="scene" style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, background: KONBINI.wall, color: KONBINI.ink, textAlign: "center" }}>
      <div style={{ maxWidth: 360, width: "100%", background: "#fff", border: `3px solid ${KONBINI.green}`, borderRadius: 6, padding: "28px 26px 26px", boxShadow: "0 4px 0 rgba(0,0,0,.12)" }}>
        <div style={{ fontFamily: "'Noto Sans JP', sans-serif", fontWeight: 900, fontSize: 24, color: KONBINI.blue, lineHeight: 1 }}>おかしコンビニ</div>
        <div style={{ marginTop: 6, fontSize: 10, fontWeight: 700, color: KONBINI.green, letterSpacing: ".22em" }}>과자 편의점 · OKASHI KONBINI</div>
        <div style={{ margin: "22px 0 0", fontFamily: FONT.disp, fontSize: 22, color: KONBINI.green }}>PCでどうぞ</div>
        <p style={{ margin: "10px 0 0", fontSize: 14, fontWeight: 700, lineHeight: 1.7, wordBreak: "keep-all" }}>이 편의점은 PC에서만 영업 중이에요.<br />큰 화면으로 다시 방문해 주세요!</p>
      </div>
    </div>
  );
}

// 장면 상태 머신 — entrance → welcome → shelf → (potato | mushroom | animals) → shelf
export default function App() {
  const desktop = useMedia(DESKTOP_QUERY);
  const [scene, setScene] = useState(() => new URLSearchParams(window.location.search).get("scene") || "entrance"); // ?scene=shelf 로 바로 진입 (개발용)
  const back = () => setScene("shelf");
  // 모든 버튼에 공용 클릭음 — 자기 효과음이 있는 버튼(data-silent)은 제외. 캡처 단계라 stopPropagation 과 무관하다
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest?.('button, [role="button"]');
      if (el && !el.disabled && !el.hasAttribute("data-silent")) playTick();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return (
    <div style={{ fontFamily: FONT.body }}>
      {!desktop && <DesktopOnly />}
      {desktop && scene === "entrance" && <Entrance onEnter={() => setScene("welcome")} onChimeEnd={back} />}
      {desktop && scene === "welcome" && <Welcome />}
      {desktop && scene === "shelf" && <Shelf onOpen={setScene} />}
      {desktop && scene === "potato" && <PotatoScene onBack={back} />}
      {desktop && scene === "mushroom" && <MushroomScene onBack={back} />}
      {desktop && scene === "animals" && <AnimalsScene onBack={back} />}
    </div>
  );
}
