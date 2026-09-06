// 입구 장면 색 — 간판 네이비, 창틀, 벽돌, 유리
export const ENTRANCE = { navy: "#1F3D8C", frame: "#A9B4BA", frameDark: "#7E8A90", brick: "#B6AA98", mortar: "#D3CBBF", panel: "#00A040", glass: "rgba(190,215,228,.22)" };
export const BRICK = { background: `repeating-linear-gradient(0deg, ${ENTRANCE.brick} 0 6px, ${ENTRANCE.mortar} 6px 7px), repeating-linear-gradient(90deg, transparent 0 13px, ${ENTRANCE.mortar}66 13px 14px)` };

// 유리 반사 — 하늘이 비친 옅은 하이라이트
export const GLASS_REFLECT = { position: "absolute", inset: 0, background: "linear-gradient(112deg, rgba(255,255,255,.34) 0 14%, rgba(205,225,236,.18) 14% 34%, rgba(255,255,255,.12) 34% 48%, rgba(180,205,220,.16) 48%)", pointerEvents: "none" };
