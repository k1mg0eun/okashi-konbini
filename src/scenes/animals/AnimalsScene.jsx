import { useState, useMemo } from "react";
import { playRight, playWrong, playClear } from "../../audio/sounds.js";
import { FONT } from "../../theme/fonts.js";
import { GAME_COLS } from "../../components/SidePanel.jsx";
import { ANIMAL, ANIMALS } from "./data.js";
import { Biscuit } from "./Biscuit.jsx";
import { BookPanel } from "./BookPanel.jsx";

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

  const bisSize = 320;
  const quiz = status === "done" ? (
    <div style={{ animation: "fadeIn .4s both" }}>
      <div style={{ fontFamily: FONT.disp, fontSize: 40, color: ANIMAL.yellow }}>ぜんぶ せいかい！</div>
      <div style={{ marginTop: 8, fontSize: 19, fontWeight: 700 }}>도감을 다 채웠어요</div>
      <div style={{ display: "flex", justifyContent: "center", gap: 14, margin: "18px 0", flexWrap: "wrap" }}>
        {ANIMALS.map((a) => <Biscuit key={a.name} animal={a} revealed size={110} />)}
      </div>
      <button className="btn" onClick={restart} style={{ background: ANIMAL.yellow, color: ANIMAL.ink, fontSize: 18, padding: "11px 30px", marginTop: 10 }}>다시 하기</button>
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
            // 비스킷에 이름이 눌러 찍힌 모양 — 실제 과자에도 동물 이름이 영어로 찍혀 있다
            <button key={a.name} className="btn" data-silent onClick={() => pick(a)} style={{ background: isRight ? ANIMAL.yellow : isWrong ? ANIMAL.pinkDeep : ANIMAL.biscuit, color: isWrong ? "#fff" : isRight ? ANIMAL.ink : ANIMAL.biscuitInk, border: `3px solid ${isWrong ? "#fff" : ANIMAL.biscuitDeep}`, borderRadius: "16px 13px 18px 12px", fontFamily: FONT.disp, fontWeight: 400, fontSize: 23, padding: "15px 10px 17px", textShadow: isRight || isWrong ? "none" : "0 1px 0 rgba(255,255,255,.55)", whiteSpace: "nowrap" }}>{a.name}</button>
          );
        })}
      </div>
    </>
  );

  return (
    <div className="scene" style={{ height: "100%", display: "grid", gridTemplateColumns: GAME_COLS, background: ANIMAL.pink, color: "#fff", overflow: "hidden" }}>
      <BookPanel onBack={onBack} order={order} idx={idx} score={score} done={status === "done"} />
      <section style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }}>
        <main style={{ position: "relative", width: "100%", maxWidth: 760, textAlign: "center" }}>{quiz}</main>
      </section>
    </div>
  );
}
