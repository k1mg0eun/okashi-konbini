// 화면 배율 — 디자인은 브라우저 90% 배율에서 가장 잘 맞아서, 루트에 CSS zoom 으로 같은 효과를 낸다 (main.jsx 에서 적용)
// zoom 안에서는 getBoundingClientRect·clientX 가 화면 픽셀, ResizeObserver·clientWidth 가 내부 픽셀이라
// 포인터 좌표를 내부 좌표로 바꿀 때 이 값으로 나눠야 한다. 높이는 vh 대신 % 체인(html→body→#root→장면)을 쓴다
export const UI_ZOOM = 0.9;
