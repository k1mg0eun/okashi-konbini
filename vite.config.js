import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// 구글 폰트에 "이 사이트가 실제로 쓰는 글자"만 요청한다. 한글·일본어 서체를 통째로 부르면 목록(CSS)만 245KB 라 첫 화면이 늦게 뜬다.
// 글자는 src 의 코드에서 자동으로 모으므로, 문구를 고쳐도 따로 할 일은 없다 (개발 서버는 새로고침하면 반영)
const FAMILIES = ["Dela+Gothic+One", "Black+Han+Sans", "Noto+Sans+JP:wght@500..900", "Noto+Sans+KR:wght@500..900"];
function usedGlyphFonts() {
  const read = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? read(join(dir, e.name)) : /\.jsx?$/.test(e.name) ? [readFileSync(join(dir, e.name), "utf8")] : []);
  return {
    name: "used-glyph-fonts",
    transformIndexHtml() {
      const code = read(join(__dirname, "src")).join("\n").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/.*$/gm, ""); // 주석의 글자는 뺀다
      const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i));
      const glyphs = [...new Set([...ascii, ...code].filter((c) => c >= " "))].sort().join("");
      const href = `https://fonts.googleapis.com/css2?${FAMILIES.map((f) => `family=${f}`).join("&")}&display=swap&text=${encodeURIComponent(glyphs)}`;
      return [{ tag: "link", attrs: { rel: "stylesheet", href }, injectTo: "head" }];
    },
  };
}

// GitHub Pages 는 https://k1mg0eun.github.io/okashi-konbini/ 처럼 하위 경로에 뜨므로 에셋 경로 앞에 붙일 base 를 지정한다
export default defineConfig({
  base: "/okashi-konbini/",
  plugins: [react(), usedGlyphFonts()],
});
