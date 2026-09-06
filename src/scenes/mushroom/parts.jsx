import { MUSHROOM } from "./theme.js";

// 갓·줄기 이미지는 선택 사항 — src/assets/mushroom-cap.png / mushroom-stem.png 를 넣으면 자동으로 쓰고, 없으면 CSS 도형으로 그린다
const MUSH_PART = import.meta.glob("../../assets/mushroom-{cap,stem}.png", { eager: true, query: "?url", import: "default" });
const CAP_IMG = MUSH_PART["../../assets/mushroom-cap.png"];
const STEM_IMG = MUSH_PART["../../assets/mushroom-stem.png"];
export const CAP_RATIO = 401 / 435, STEM_RATIO = 511 / 221; // 높이/폭 — 실제 사진 비율 (mushroom-cap.png 435×401, mushroom-stem.png 221×511)

export function ChocoCap({ w, style }) {
  const h = w * CAP_RATIO;
  if (CAP_IMG) return <img src={CAP_IMG} alt="" draggable={false} style={{ width: w, height: h, objectFit: "contain", objectPosition: "bottom", display: "block", pointerEvents: "none", ...style }} />;
  return <div style={{ width: w, height: h, borderRadius: "50% 50% 12% 12% / 70% 70% 14% 14%", background: `linear-gradient(135deg, ${MUSHROOM.chocoLite}, ${MUSHROOM.choco} 60%)`, boxShadow: "inset 4px 4px 6px rgba(255,255,255,.18), 0 3px 0 #2A1508", ...style }} />;
}
export function BiscuitStem({ w, style }) {
  const h = w * STEM_RATIO;
  if (STEM_IMG) return <img src={STEM_IMG} alt="" draggable={false} style={{ width: w, height: h, objectFit: "contain", objectPosition: "bottom", display: "block", pointerEvents: "none", ...style }} />;
  return <div style={{ width: w, height: h, borderRadius: "22% 22% 40% 40% / 8% 8% 14% 14%", background: `linear-gradient(90deg, ${MUSHROOM.stemDeep}, ${MUSHROOM.stem} 45%, ${MUSHROOM.stemDeep})`, boxShadow: "inset 0 -4px 0 #D9C08C", ...style }} />;
}
