import { useState, useRef } from "react";
import STICK_IMG from "../../assets/stick.svg"; // 스틱 한 개 (140×800)
import { STICK_H, LAYER_W, LAYER_H } from "./physics.js";

// 스틱 그림 — 세로(컵 안)와 눕힌 것(탑) 두 가지로 쓴다
export function StickImg({ h = STICK_H, style }) {
  return <img className="stickImg" src={STICK_IMG} alt="" draggable={false} style={{ height: h, width: Math.round(h * 140 / 800), ...style }} />;
}
export function StickSide({ w = 110, h = 20 }) { // 가로로 눕힌 스틱
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <StickImg h={w} style={{ transform: "rotate(90deg)", flexShrink: 0 }} />
    </div>
  );
}
// 스틱 3D — 비스킷과 같은 방식: 같은 실루엣을 translateZ로 겹쳐 두께를 내고, 포인터 위치에 따라 기울인다
const STICK_DEPTH = 5;
export function Stick3D({ h = STICK_H, flip }) {
  const [tilt, setTilt] = useState(null);
  const [hot, setHot] = useState(false); // 한 번이라도 만진 스틱만 두께 층을 그린다 — 마스크를 스틱마다 5장씩 얹으면 무겁다
  const ref = useRef(null);
  const w = Math.round(h * 140 / 800);
  function onMove(e) {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    setHot(true);
    setTilt({ x: -py * 28, y: px * 56 });
  }
  const body = tilt ? { transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transition: "transform .08s" } : { transition: "transform .5s cubic-bezier(.2,.9,.3,1.2)" };
  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={() => setTilt(null)} onPointerCancel={() => setTilt(null)} style={{ position: "relative", width: w, height: h, perspective: h * 2.5 }}>
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", ...body }}>
        {hot && Array.from({ length: STICK_DEPTH }, (_, i) => (
          <div key={i} className="bisLayer" style={{ background: "#1F1A17", WebkitMaskImage: `url("${STICK_IMG}")`, maskImage: `url("${STICK_IMG}")`, transform: `translateZ(${-(i + 1) * 2}px)` }} />
        ))}
        <img src={STICK_IMG} alt="" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", userSelect: "none", transform: flip ? "scaleX(-1)" : "none" }} />
      </div>
    </div>
  );
}
// 탑의 한 층
export function Layer() { return <StickSide w={LAYER_W} h={LAYER_H} />; }
