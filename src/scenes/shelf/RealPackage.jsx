import { PKG_IMG, OPEN_IMG, OPEN_FIT, PKG_W } from "./products.js";

// 선반 위 과자 한 개 — 누르면 확대되며 열린 포장 이미지로 바뀐다
export function RealPackage({ item, h, active, onClick, scale = 1 }) {
  const w = PKG_W[item.kind] * scale;
  const opened = active && OPEN_IMG[item.key];
  return (
    <button className="boxBtn" data-silent onClick={onClick} aria-label="상자 열기" style={{ width: w, height: h, flexShrink: 0, position: "relative", animation: active && !opened ? "zoomIn .65s ease-in forwards" : "none", zIndex: active ? 4 : 1 }}>
      {opened ? (
        <img src={OPEN_IMG[item.key]} alt="" draggable={false} style={{ position: "absolute", left: OPEN_FIT[item.key]?.left ? 0 : "50%", bottom: 0, transform: OPEN_FIT[item.key]?.left ? "none" : "translateX(-50%)", transformOrigin: "bottom left", width: w * (OPEN_FIT[item.key]?.scale || 1), height: "auto", maxWidth: "none", animation: `${OPEN_FIT[item.key]?.left ? "openPopL" : "openPop"} .35s cubic-bezier(.2,.9,.3,1.3) both`, filter: "drop-shadow(0 8px 12px rgba(0,0,0,.25))" }} />
      ) : (
        <img src={PKG_IMG[item.key]} alt="" draggable={false} style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: "100%", maxWidth: "none", objectFit: "contain", objectPosition: "bottom" }} />
      )}
    </button>
  );
}
