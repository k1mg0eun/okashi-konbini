// 언덕 슬롯 — 뒤 9 · 중간 8 · 앞 7 = 24자리. 갓도 딱 이 수만큼 떨어지고, 전부 받으면 언덕이 가득 찬다
// x: 화면 폭 기준 %, y: 언덕 띠 높이 기준 % (아래에서), sc: 크기 배율 (앞줄일수록 큼)
export const HILL_SLOTS = (() => {
  const rows = [
    { n: 9, y: 54, sc: 0.5, x0: 7, x1: 93 },
    { n: 8, y: 29, sc: 0.61, x0: 10, x1: 90 },
    { n: 7, y: 4, sc: 0.72, x0: 13, x1: 87 },
  ];
  const out = [];
  rows.forEach((r, ri) => { for (let i = 0; i < r.n; i++) out.push({ x: r.x0 + (r.x1 - r.x0) * (i / (r.n - 1)), y: r.y, sc: r.sc, z: ri + 1 }); });
  return out;
})();
export const N_CAPS = HILL_SLOTS.length;
export const HILL = 0.28;       // 화면 아래 언덕 비율
// 언덕 윗선의 y (화면 위에서부터). 언덕 div 는 좌우로 10% 씩 삐져나가고 border-radius "50% 50% 0 0 / 30% 30% 0 0" 라
// 윗선 전체가 반지름 (0.6w, 0.3·언덕높이) 인 타원 호다. 줄기·부스러기가 이 곡선 위에 놓여야 공중에 뜨지 않는다
export function hillTopAt(x, w, h) {
  const rx = 0.6 * w, ry = 0.3 * HILL * h;
  const d = (x + 0.1 * w - rx) / rx;
  return h - HILL * h + ry * (1 - Math.sqrt(Math.max(0, 1 - d * d)));
}
