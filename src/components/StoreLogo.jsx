import { KONBINI } from "../theme/colors.js";
import { FONT } from "../theme/fonts.js";

// 매장 안 처마에 쓰는 가게 이름 (입구 간판은 Street.jsx 의 SVG 안에 같은 서체로 그린다). size 는 글자 크기(CSS 길이)
export function StoreLogo({ size }) {
  return <div style={{ fontFamily: FONT.disp, fontSize: size, lineHeight: 1, color: KONBINI.blue }}>おかしコンビニ</div>;
}
