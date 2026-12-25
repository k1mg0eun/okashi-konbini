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
  // 입구 자동문에 달린 「営業中」 팻말과 같은 만듦새 — 유리 위 흡착 고리에 끈으로 매달려 살짝 흔들린다
  return (
    <div style={{ height: "100%", position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #E4EEF3, #CFDEE6)", color: KONBINI.ink }}>
      {/* 유리 반사 */}
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(115deg, transparent 0 140px, rgba(255,255,255,.35) 140px 170px)", pointerEvents: "none" }} />
      {/* 매달린 팻말 */}
      <div style={{ position: "absolute", left: "50%", top: "22%", width: 0, height: 0 }}>
        {/* 흡착 고리 */}
        <div style={{ position: "absolute", left: -9, top: -9, width: 18, height: 18, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #F4F7F6, #9AA5A1)", boxShadow: "0 1px 3px rgba(0,0,0,.35)", zIndex: 2 }} />
        <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", animation: "swing 3.2s ease-in-out infinite" }}>
          {/* 끈 */}
          <div style={{ position: "absolute", left: -1, top: 6, width: 2, height: 46, background: "#8A7A5A" }} />
          {/* 팻말 */}
          <div style={{ position: "absolute", top: 50, left: "50%", transform: "translateX(-50%)", width: "min(300px, 84vw)", background: "#FFFDF6", border: "3px solid #2B2B2B", borderRadius: 8, padding: "18px 16px 16px", textAlign: "center", fontFamily: "'Noto Sans JP', sans-serif", boxShadow: "0 4px 10px rgba(0,0,0,.25)" }}>
            <div style={{ fontWeight: 900, fontSize: 12, color: KONBINI.blue, letterSpacing: ".18em", whiteSpace: "nowrap" }}>おかしコンビニ</div>
            <div style={{ marginTop: 10, fontWeight: 900, fontSize: "clamp(34px, 11vw, 44px)", lineHeight: 1, color: "#D0021B", letterSpacing: ".04em", whiteSpace: "nowrap" }}>PC専用</div>
            <div style={{ marginTop: 10, paddingTop: 8, borderTop: "2px solid #2B2B2B", fontWeight: 900, fontSize: 13, color: KONBINI.blue, letterSpacing: ".18em", whiteSpace: "nowrap" }}>スマホは おやすみ中</div>
            <p style={{ margin: "10px 0 0", fontFamily: FONT.body, fontSize: 12.5, fontWeight: 700, lineHeight: 1.65, color: KONBINI.ink, wordBreak: "keep-all" }}>과자가 작아서 휴대폰으로는 못 집어요.<br />PC에서 다시 들러 주세요.</p>
          </div>
        </div>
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
    warmFonts(["1em 'Mochiy Pop One'", "1em 'Yusei Magic'", "900 1em 'Noto Sans JP'"]);
    warmFonts(["1em 'Jua'", "700 1em 'Gaegu'", "700 1em 'Noto Sans KR'", "900 1em 'Noto Sans KR'"], "과자");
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
