import { useState, useEffect } from "react";

// 미디어 쿼리 매칭 여부를 상태로 돌려준다 (창 크기가 바뀌면 갱신)
export function useMedia(q) {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => { const mq = window.matchMedia(q); const f = () => setM(mq.matches); mq.addEventListener("change", f); return () => mq.removeEventListener("change", f); }, [q]);
  return m;
}
