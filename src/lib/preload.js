// 장면 전환 때 이미지·서체가 늦게 떠서 툭 튀어나오는 걸 막기 위해 앱 시작 직후 미리 받아 둔다

export function preloadImages(urls) {
  urls.forEach((u) => { const img = new Image(); img.src = u; });
}

// CSS font shorthand 문자열 (예: "900 1em 'Noto Sans JP'") — 첫 사용 전에 내려받아 FOUT 를 줄인다
export function warmFonts(fonts) {
  if (!document.fonts) return;
  fonts.forEach((f) => document.fonts.load(f).catch(() => {}));
}
