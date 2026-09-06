// 선반·냉장고 가격표 — JAN 바코드와 税込 가격
export function PriceTag({ info, price, scale = 1 }) {
  return (
    <div style={{ flexShrink: 0, width: 128, zoom: scale, background: "#fff", borderRadius: 3, padding: "3px 6px 3px", boxShadow: "0 1px 0 #c9d1ce", fontFamily: "'Noto Sans JP', 'Hiragino Kaku Gothic ProN', 'Zen Maru Gothic', sans-serif", color: "#111", lineHeight: 1.15 }}>
      <div style={{ fontSize: 8.5, fontWeight: 900, letterSpacing: ".02em", whiteSpace: "nowrap", overflow: "hidden" }}>{info.name}</div>
      <div style={{ fontSize: 5.5, fontWeight: 700, color: "#333", marginTop: 1, whiteSpace: "nowrap" }}>{info.sub}</div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 3 }}>
        <div>
          <div style={{ height: 9, width: 52, background: "repeating-linear-gradient(90deg, #111 0 1px, transparent 1px 2px, #111 2px 4px, transparent 4px 5px, #111 5px 6px, transparent 6px 8px)" }} />
          {info.jan && <div style={{ fontSize: 4.8, letterSpacing: ".14em", color: "#222", marginTop: 1, fontVariantNumeric: "tabular-nums" }}>{info.jan}</div>}
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
          <span style={{ background: "#D0021B", color: "#fff", fontSize: 6, fontWeight: 900, padding: "1px 3px", borderRadius: 2, alignSelf: "center" }}>税込</span>
          <span style={{ fontSize: 16, fontWeight: 900, letterSpacing: "-.02em", lineHeight: 1 }}>{price}</span>
          <span style={{ fontSize: 7, fontWeight: 900 }}>円</span>
        </div>
      </div>
    </div>
  );
}
