import CAP_IMG from "../../assets/mushroom-cap.svg";   // 435×401
import STEM_IMG from "../../assets/mushroom-stem.svg"; // 221×511

// 초콜릿 갓과 비스킷 줄기 — 과자 상자에 그려진 버섯처럼 먹선으로 그린 그림
export const CAP_RATIO = 401 / 435, STEM_RATIO = 511 / 221; // 높이/폭
const part = (src, w, ratio, style) => <img src={src} alt="" draggable={false} style={{ width: w, height: w * ratio, display: "block", pointerEvents: "none", ...style }} />;

export function ChocoCap({ w, style }) { return part(CAP_IMG, w, CAP_RATIO, style); }
export function BiscuitStem({ w, style }) { return part(STEM_IMG, w, STEM_RATIO, style); }
