import { useState, useEffect, useRef } from "react";
import { ANIMAL } from "./data.js";

// 2D PNG로 3D 느낌 내기: 포인터 위치 따라 틸트(rotateX/Y) + 같은 실루엣을 translateZ로 겹쳐 쌓아 두께 표현.
// 실루엣 모드는 filter: brightness(0)로 검게, 정답이면 원본 색으로 돌아오며 한 바퀴 돈다.
const BIS_DEPTH = 7; // 두께 레이어 수
export function Biscuit({ animal, revealed, size }) {
  const [tilt, setTilt] = useState(null); // null = 자동 흔들림, {x,y} = 손으로 잡는 중
  const [baking, setBaking] = useState(false);
  const wasRevealed = useRef(revealed);
  const boxRef = useRef(null);

  // 방금 정답이 됐을 때만 굽기(회전) 연출
  useEffect(() => {
    const justBaked = revealed && !wasRevealed.current;
    wasRevealed.current = revealed;
    if (justBaked) { setBaking(true); const t = setTimeout(() => setBaking(false), 950); return () => clearTimeout(t); }
  }, [revealed]);

  function onMove(e) {
    const r = boxRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;   // -0.5 ~ 0.5
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 40, y: px * 40 });                // 최대 ±20deg
  }
  function onLeave() { setTilt(null); }

  const depthColor = revealed ? ANIMAL.biscuitDeep : "#8A1A3D";
  const layerStep = Math.max(1, size / 110); // 크기에 비례한 두께
  const bodyClass = "bisBody" + (baking ? " bake" : tilt ? "" : " idle");
  const bodyStyle = tilt ? { transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transition: "transform .08s" } : { transition: "transform .5s cubic-bezier(.2,.9,.3,1.2)" };

  return (
    <div ref={boxRef} className="bis" onPointerMove={onMove} onPointerLeave={onLeave} onPointerCancel={onLeave}
      style={{ width: size, height: size, perspective: size * 3.2, filter: revealed ? "drop-shadow(0 14px 10px rgba(0,0,0,.25))" : "drop-shadow(0 12px 8px rgba(0,0,0,.35))" }}>
      <div className={bodyClass} style={bodyStyle}>
        {Array.from({ length: BIS_DEPTH }, (_, i) => (
          <div key={i} className="bisLayer" style={{ background: depthColor, WebkitMaskImage: `url(${animal.img})`, maskImage: `url(${animal.img})`, transform: `translateZ(${-(i + 1) * layerStep}px)` }} />
        ))}
        <img className="bisFace" src={animal.img} alt={revealed ? animal.name : "비스킷 그림자"} draggable={false} style={{ filter: revealed ? "none" : "brightness(0)" }} />
      </div>
    </div>
  );
}
