import { useState, useMemo } from "react";
import { playRight, playWrong, playClear } from "../../audio/sounds.js";
import { FONT } from "../../theme/fonts.js";
import { TopBar } from "../../components/TopBar.jsx";
import { SidePanel, GAME_COLS, PANEL_BODY, PANEL_GROUP } from "../../components/SidePanel.jsx";
import { ANIMAL, ANIMALS } from "./data.js";
import { Biscuit } from "./Biscuit.jsx";

// 동물 비스킷 퀴즈 — 실루엣을 보고 어떤 동물인지 맞힌다
export default function AnimalsScene({ onBack }) {
  const [order, setOrder] = useState(() => ANIMALS.map((_, i) => i).sort(() => Math.random() - 0.5));
  const [idx, setIdx] = useState(0);
  const [status, setStatus] = useState("ask"); // ask | right | wrong | done
  const [score, setScore] = useState(0);
  const [wrongPick, setWrongPick] = useState(null);
  const current = ANIMALS[order[idx]];
  const options = useMemo(() => {
    const others = ANIMALS.filter((a) => a !== current).sort(() => Math.random() - 0.5).slice(0, 2);
    return [current, ...others].sort(() => Math.random() - 0.5);
  }, [idx, order]);

  function pick(a) {
    if (status !== "ask") return;
    if (a === current) {
      setStatus("right"); setScore((s) => s + 1); playRight();
      setTimeout(() => {
        if (idx + 1 >= order.length) { setStatus("done"); playClear(); } // 여섯 마리 다 맞히면 축하 멜로디
        else { setIdx((i) => i + 1); setStatus("ask"); }
      }, 1000);
    } else {
      setWrongPick(a.name); setStatus("wrong"); playWrong();
      setTimeout(() => { setStatus("ask"); setWrongPick(null); }, 500);
    }
  }
  function restart() { setOrder(ANIMALS.map((_, i) => i).sort(() => Math.random() - 0.5)); setIdx(0); setScore(0); setStatus("ask"); }

  const revealed = status === "right" || status === "done";

  const title = (
    <div>
      <h1 style={{ fontFamily: FONT.disp, fontSize: "clamp(40px, 3.6vw, 56px)", lineHeight: 1.05, margin: 0, color: ANIMAL.yellow, textShadow: `3px 3px 0 ${ANIMAL.pinkDeep}` }}>どうぶつ<br />だあれ？</h1>
      <div style={{ marginTop: 16, fontSize: 13, fontWeight: 700, letterSpacing: ".18em", color: "rgba(255,255,255,.75)" }}>어떤 동물일까?</div>
      <p style={{ margin: "34px 0 0", maxWidth: 320, fontSize: 17, lineHeight: 1.85, fontWeight: 700, wordBreak: "keep-all" }}>그림자를 보고 동물을 맞혀 보세요!<br />잡고 돌려 보며 살펴본 뒤 정답을 골라주세요. 맞히면 정체가 공개돼요!</p>
    </div>
  );
  const scoreBox = (
    <div>
      <div style={{ fontFamily: FONT.disp, fontSize: 60, color: ANIMAL.yellow, lineHeight: 1 }}>{score}<span style={{ fontSize: 24 }}>/{ANIMALS.length}</span></div>
      <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: ".1em", marginTop: 4 }}>맞힌 비스킷</div>
    </div>
  );
  const dots = <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(#fff3 2px, transparent 2.5px)", backgroundSize: "28px 28px", pointerEvents: "none" }} />;
  const bg = `radial-gradient(circle at 20% 10%, #FF7FA3, ${ANIMAL.pink} 40%, ${ANIMAL.pinkDeep})`;
  const bisSize = 320;
  const quiz = status === "done" ? (
    <div style={{ animation: "fadeIn .4s both" }}>
      <div style={{ fontFamily: FONT.disp, fontSize: 40, color: ANIMAL.yellow }}>ぜんぶ せいかい！</div>
      <div style={{ marginTop: 6, fontSize: 15, fontWeight: 700, letterSpacing: ".16em", color: "rgba(255,255,255,.85)" }}>전부 정답!</div>
      <div style={{ display: "flex", justifyContent: "center", gap: 14, margin: "18px 0", flexWrap: "wrap" }}>
        {ANIMALS.map((a) => <Biscuit key={a.name} animal={a} revealed size={110} />)}
      </div>
      <button className="btn" onClick={restart} style={{ background: ANIMAL.yellow, color: ANIMAL.ink, boxShadow: `0 5px 0 ${ANIMAL.pinkDeep}`, fontFamily: FONT.disp, fontSize: 18, padding: "8px 36px", marginTop: 10 }}>다시하기</button>
    </div>
  ) : (
    <>
      <div key={idx} style={{ display: "inline-block", animation: status === "wrong" ? "shakeX .4s" : "fadeIn .35s both" }}>
        <Biscuit animal={current} revealed={revealed} size={bisSize} />
      </div>
      <div style={{ display: "grid", gap: 14, marginTop: 30, gridTemplateColumns: "repeat(3, minmax(150px, 210px))", justifyContent: "center" }}>
        {options.map((a) => {
          const isRight = revealed && a === current;
          const isWrong = wrongPick === a.name;
          return (
            <button key={a.name} className="btn" data-silent onClick={() => pick(a)} style={{ background: isRight ? ANIMAL.yellow : isWrong ? ANIMAL.pinkDeep : "#fff", color: isRight ? ANIMAL.ink : isWrong ? "#fff" : ANIMAL.pinkDeep, fontFamily: FONT.disp, fontSize: 18, letterSpacing: ".12em", padding: "14px", boxShadow: `0 4px 0 ${ANIMAL.pinkDeep}`, whiteSpace: "nowrap", alignSelf: "start" }}>
              {a.name}{isRight && <span style={{ display: "block", fontFamily: FONT.body, fontSize: 12, letterSpacing: 0, marginTop: 2, wordBreak: "keep-all", whiteSpace: "nowrap" }}>{a.ko}</span>}
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 26, fontFamily: FONT.disp, fontSize: 26, letterSpacing: ".14em", color: ANIMAL.yellow, textShadow: `2px 2px 0 ${ANIMAL.pinkDeep}` }}>{idx + 1} / {ANIMALS.length}</div>
    </>
  );

  return (
    <div className="scene" style={{ height: "100vh", display: "grid", gridTemplateColumns: GAME_COLS, background: bg, color: "#fff", overflow: "hidden" }}>
      <SidePanel bg={ANIMAL.pinkDeep} border={ANIMAL.yellow} color="#fff">
        <TopBar onBack={onBack} />
        <div style={{ ...PANEL_BODY, paddingLeft: 40 }}>
          <div style={{ ...PANEL_GROUP, margin: "7vh 0 auto" }}>
            {title}
            {scoreBox}
            {/* 진행 상황 — 출제 순서대로 비스킷이 구워진다 */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, justifyItems: "center", width: "100%", maxWidth: 340, alignSelf: "center", marginTop: 14 }}>
              {order.map((ai, i) => {
                const baked = i < score;
                const now = i === idx && status !== "done";
                return (
                  <div key={ai} style={{ width: "100%", aspectRatio: "1", maxWidth: 96, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 16, background: now ? "rgba(255,255,255,.14)" : "transparent", boxShadow: now ? `inset 0 0 0 2px ${ANIMAL.yellow}` : "none", transition: "background .3s, box-shadow .3s" }}>
                    <img src={ANIMALS[ai].img} alt={baked ? ANIMALS[ai].name : ""} draggable={false} style={{ width: "80%", height: "80%", objectFit: "contain", filter: baked ? "drop-shadow(0 2px 0 rgba(0,0,0,.25))" : "brightness(0)", opacity: baked ? 1 : 0.45, transform: baked ? "scale(1)" : "scale(.88)", transition: "filter .5s, opacity .5s, transform .4s cubic-bezier(.3,1.4,.5,1)" }} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </SidePanel>
      <section style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }}>
        {dots}
        <main style={{ position: "relative", width: "100%", maxWidth: 760, textAlign: "center" }}>{quiz}</main>
      </section>
    </div>
  );
}
