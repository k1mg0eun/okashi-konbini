import { useState, useEffect } from "react";
import { playTick } from "./audio/sounds.js";
import { useMedia } from "./hooks/useMedia.js";
import { preloadImages, warmFonts } from "./lib/preload.js";
import { FONT } from "./theme/fonts.js";
import { KONBINI } from "./theme/colors.js";
import Entrance from "./scenes/entrance/Entrance.jsx";
import Welcome from "./scenes/welcome/Welcome.jsx";
import Shelf from "./scenes/shelf/Shelf.jsx";
import PotatoScene from "./scenes/potato/PotatoScene.jsx";
import MushroomScene from "./scenes/mushroom/MushroomScene.jsx";
import AnimalsScene from "./scenes/animals/AnimalsScene.jsx";
import { PKG_IMG, OPEN_IMG } from "./scenes/shelf/products.js";

// 화면 폭이 900px 미만(모바일·태블릿·좁은 창)이면 게임 대신 안내만 보여준다
const DESKTOP_QUERY = "(min-width: 900px)";
function DesktopOnly() {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 24px", background: KONBINI.yellow, color: KONBINI.ink, wordBreak: "keep-all" }}>
      <div style={{ background: "#fff", border: `5px solid ${KONBINI.ink}` }}>
        <div style={{ padding: "18px 18px 16px", background: KONBINI.red, borderBottom: `5px solid ${KONBINI.ink}`, color: "#fff", fontFamily: FONT.disp, fontSize: "clamp(34px, 11vw, 60px)", lineHeight: 1.1 }}>PC에서<br />열려요</div>
        <p style={{ padding: "16px 18px 18px", fontSize: 17, fontWeight: 700, lineHeight: 1.6 }}>과자가 작아서 휴대폰으로는 못 집어요. 컴퓨터에서 다시 들러 주세요.</p>
      </div>
    </div>
  );
}

// 장면 전환 — 벽 색 커튼이 잠깐 내려왔다 올라간다. 커튼이 완전히 덮인 순간에만 장면을 바꾸므로 두 장면이 겹쳐 보이지 않는다
const DIP_IN = 140, DIP_OUT = 240;
function useSceneSwap(scene) {
  const [shown, setShown] = useState(scene);      // 실제로 그리고 있는 장면
  const [curtain, setCurtain] = useState("idle"); // idle | down | up
  useEffect(() => {
    if (shown === scene) return;
    setCurtain("down");
    const t1 = setTimeout(() => { setShown(scene); setCurtain("up"); }, DIP_IN + 30);
    const t2 = setTimeout(() => setCurtain("idle"), DIP_IN + 30 + DIP_OUT);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [scene]);
  return { shown, curtain };
}

// 장면 상태 머신 — entrance → welcome → shelf → (potato | mushroom | animals) → shelf
export default function App() {
  const desktop = useMedia(DESKTOP_QUERY);
  const [scene, setScene] = useState(() => new URLSearchParams(window.location.search).get("scene") || "entrance"); // ?scene=shelf 로 바로 진입 (개발용)
  const back = () => setScene("shelf");
  const { shown, curtain } = useSceneSwap(scene);
  // 다음 장면에서 쓸 이미지·서체를 미리 받아 둔다 (첫 전환 때 포장 사진이 늦게 뜨는 것 방지)
  useEffect(() => {
    preloadImages([...Object.values(PKG_IMG), ...Object.values(OPEN_IMG)]);
    warmFonts(["1em 'Dela Gothic One'", "900 1em 'Noto Sans JP'"], "おかし");
    warmFonts(["1em 'Black Han Sans'", "700 1em 'Noto Sans KR'"], "과자");
  }, []);
  // 모든 버튼에 공용 클릭음 — 자기 효과음이 있는 버튼(data-silent)은 제외. 캡처 단계라 stopPropagation 과 무관하다
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest?.('button, [role="button"]');
      if (el && !el.disabled && !el.hasAttribute("data-silent")) playTick();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  const render = (key) => {
    if (key === "entrance") return <Entrance onEnter={() => setScene("welcome")} onChimeEnd={back} />;
    if (key === "welcome") return <Welcome />;
    if (key === "shelf") return <Shelf onOpen={setScene} />;
    if (key === "potato") return <PotatoScene onBack={back} />;
    if (key === "mushroom") return <MushroomScene onBack={back} />;
    if (key === "animals") return <AnimalsScene onBack={back} />;
    return null;
  };
  if (!desktop) return <div style={{ fontFamily: FONT.body, height: "100%" }}><DesktopOnly /></div>;
  return (
    <div style={{ fontFamily: FONT.body, position: "relative", height: "100%", overflow: "hidden" }}>
      {render(shown)}
      <div style={{ position: "absolute", inset: 0, zIndex: 50, pointerEvents: "none", background: KONBINI.wall, opacity: curtain === "down" ? 1 : 0, visibility: curtain === "idle" ? "hidden" : "visible", transition: `opacity ${curtain === "down" ? DIP_IN : DIP_OUT}ms ${curtain === "down" ? "ease-in" : "ease-out"}` }} />
    </div>
  );
}
