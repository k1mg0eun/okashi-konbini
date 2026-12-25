import { clamp, mix } from "../../lib/math.js";

// 버섯 장면 색 — 초콜릿·비스킷·언덕·하늘(낮/노을/밤)
export const MUSHROOM = { choco: "#3E2010", chocoLite: "#7A4620", stem: "#FFF3D6", stemDeep: "#E8D3A6", grass: "#8BC34A", grassDeep: "#5C9A2E", sky: "#FFD84A", dusk: "#F08A5D", night: "#2C2A5E", ink: "#5B3A1E", box: "#F7C83C" };

// 하루의 흐름 t(0 아침 → 1 밤)에 따른 하늘 위·아래 색. DUSK 까지 노을, 그 뒤로 밤
export const DUSK = 0.58;
export function skyAt(t) {
  const d = clamp(t / DUSK, 0, 1), n = clamp((t - DUSK) / (1 - DUSK), 0, 1);
  return t < DUSK
    ? { top: mix(MUSHROOM.sky, MUSHROOM.dusk, d), bot: mix("#FFF0A8", "#FFB98A", d) }
    : { top: mix(MUSHROOM.dusk, MUSHROOM.night, n), bot: mix("#FFB98A", "#5B4A8A", n) };
}
