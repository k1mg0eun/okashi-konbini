import { rand } from "../../lib/math.js";

// 뚜껑을 연 컵 그림(903×1031) — 표시 폭 기준으로 환산. cx·cy·rx·ry = 입구 안쪽 타원. 스틱은 이 타원 안에서 솟아 앞쪽 테두리에 가려진다
export const CUP_W = 250, CUP_S = CUP_W / 903;
export const CUP = { w: CUP_W, h: Math.round(1031 * CUP_S), cx: 451 * CUP_S, cy: 76 * CUP_S, rx: 418 * CUP_S, ry: 62 * CUP_S };
// 접시 그림 — 표시 폭 330px. 안쪽 평평한 면의 중심(위에서 52%)에 탑 밑바닥을 놓는다
export const PLATE_W = 330, PLATE_H = Math.round(PLATE_W * 397 / 1028), PLATE_TOP_Y = Math.round(PLATE_H * 0.52), TOWER_BOTTOM = PLATE_H - PLATE_TOP_Y;
export const STICK_H = 150, STICK_W = Math.round(STICK_H * 140 / 800); // 스틱 그림 비율 유지 (굵기 ≈ 컵 폭의 1/9)
// 컵 속 스틱 배치: 뒤·중간·앞 세 줄로 입구를 채운다 (base = 입구 타원 중심 기준 아랫단 y, z = 깊이)
export const CUP_ROWS = [{ base: -9, n: 7 }, { base: 0, n: 7 }, { base: 9, n: 6 }];
export function mkStick(id, row, i) {
  const r = CUP_ROWS[row], span = CUP.rx * 0.74 * 2;
  return { id, row, i, x: -CUP.rx * 0.74 + (r.n === 1 ? span / 2 : i * span / (r.n - 1)) + rand(-5, 5) - STICK_W / 2, top: r.base - rand(46, 80), tilt: rand(-4, 4) + (i - (r.n - 1) / 2) * 2.2, flip: Math.random() < .5 };
}

// ── 탑 기하 ───────────────────────────────────────────────────
// 한 층 = 눕힌 스틱 1개
export const LAYER_W = 116, LAYER_H = 20, LAYER_STEP = 16;
export const MAX_LAYERS = 20;                // 여기까지 쌓으면 완성
export const PLAY_H = 520;                   // 플레이 영역 높이 — 접시 위 20층(61 + 320)이 들어온다
export const SUPPORT = LAYER_W / 2 * 0.95;   // 아래 층이 위쪽 무게를 받아줄 수 있는 반폭
export const PLATE_SUPPORT = PLATE_W * 0.32; // 접시 안쪽 평면의 반폭 — 여기를 벗어나게는 놓지 못한다

// 젠가 물리의 단순 버전 — 각 접촉면에서 그 위 층들의 무게중심이 지지 폭 안에 있어야 한다
export function stability(layers) {
  let risk = 0, dir = 1;
  for (let i = 0; i < layers.length; i++) {
    const above = layers.slice(i);
    const com = above.reduce((s, l) => s + l.x, 0) / above.length;
    const cx = layers[Math.max(0, i - 1)].x; // i층이 딛고 선 면의 중심 (0층은 접시에 닿은 자기 밑면)
    const r = Math.abs(com - cx) / SUPPORT;
    if (r > risk) { risk = r; dir = Math.sign(com - cx) || 1; }
  }
  return { ok: risk <= 1, risk, dir };
}
