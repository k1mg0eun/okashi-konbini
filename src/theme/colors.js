// 가게 색 — 과자 포장에서 뽑은 색을 먹선과 함께 평평하게만 쓴다 (그라데이션·흐린 그림자 없이)
export const KONBINI = { green: "#1F8F4A", blue: "#1D5FB4", red: "#E23B25", yellow: "#F9CC3D", cream: "#FFF4DA", sky: "#9CD3E8", kraft: "#D29A5B", brown: "#4B3029", ink: "#1F1A17", wall: "#F9CC3D" };
// 먹선 — 큰 윤곽은 굵게, 안쪽 디테일은 가늘게
export const inkLine = (w = 4) => ({ stroke: KONBINI.ink, strokeWidth: w, strokeLinejoin: "round", strokeLinecap: "round" });
