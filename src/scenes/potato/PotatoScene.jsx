import { useState, useEffect, useRef, useMemo } from "react";
import CUP_REAL_IMG from "../../assets/cup-real.png"; // 실제 컵 사진 (살짝 위에서, 배경 투명)
import PLATE_IMG from "../../assets/plate.png";       // 접시 (1028×397, 배경 투명)
import { playStickGrab, playStickPlace, playStickTopple, playClear } from "../../audio/sounds.js";
import { useSize } from "../../hooks/useSize.js";
import { rand, clamp } from "../../lib/math.js";
import { FONT } from "../../theme/fonts.js";
import { TopBar } from "../../components/TopBar.jsx";
import { SidePanel, GAME_COLS, PANEL_BODY, PANEL_GROUP } from "../../components/SidePanel.jsx";
import { UI_ZOOM } from "../../theme/layout.js";
import { POTATO } from "./theme.js";
import { CUP, PLATE_W, PLATE_H, TOWER_BOTTOM, CUP_ROWS, mkStick, LAYER_W, LAYER_H, LAYER_STEP, MAX_LAYERS, PLAY_H, SUPPORT, PLATE_SUPPORT, stability } from "./physics.js";
import { Stick3D, Layer } from "./Stick.jsx";

// 감자 스틱 탑 쌓기 — 컵에서 스틱을 드래그해 접시 위에 쌓는다. 무게중심이 지지 폭을 벗어나면 무너진다
export default function PotatoScene({ onBack }) {
  const mk = () => CUP_ROWS.flatMap((r, row) => Array.from({ length: r.n }, (_, i) => mkStick(row * 10 + i, row, i)));
  const [cupSticks, setCupSticks] = useState(mk);
  const [tower, setTower] = useState(() => { const n = Math.min(MAX_LAYERS, +new URLSearchParams(window.location.search).get("tower") || 0); return Array.from({ length: n }, (_, i) => ({ id: -1 - i, x: rand(-14, 14), wob: rand(-1.6, 1.6) })); }); // ?tower=5 로 쌓인 상태 확인 (개발용)
  const [held, setHeld] = useState(null); // 손에 들고 있는 스틱 { id, px, py, x, over }
  const [toppled, setToppled] = useState(false);
  const [rattle, setRattle] = useState(false);
  const [particles, setParticles] = useState([]);
  const [flash, setFlash] = useState(0); // 방금 놓인 층 번호 (통통 튀는 연출)
  const idRef = useRef(100);

  const areaRef = useRef(null);
  const anchorRef = useRef(null); // 탑 밑바닥 기준점 (접시 안쪽 중심)
  const { w: aw, h: ah } = useSize(areaRef);
  const PLAY_W = 760;
  const k = !aw ? 1 : clamp(Math.min((aw - 48) / PLAY_W, (ah - 48) / (PLAY_H + 30)), 1, 1.7); // 남는 공간만큼 확대

  // 포인터 핸들러가 최신 값을 보도록 거울 ref를 둔다 (드래그 중 리스너를 다시 붙이지 않기 위해)
  const heldRef = useRef(null), towerRef = useRef(tower), kRef = useRef(k), topRef = useRef(false);
  towerRef.current = tower; kRef.current = k; topRef.current = toppled;
  const setHold = (v) => { heldRef.current = typeof v === "function" ? v(heldRef.current) : v; setHeld(heldRef.current); };

  // 화면 좌표 → 탑 기준 좌표 (플레이 영역이 scale(k) 되어 있고 루트가 zoom 되어 있으므로 둘 다 되돌린다)
  function project(cx, cy) {
    const el = anchorRef.current;
    if (!el) return { x: 0, y: 0, over: false };
    const r = el.getBoundingClientRect();
    const x = (cx - r.left) / (kRef.current * UI_ZOOM), y = (r.top - cy) / (kRef.current * UI_ZOOM);
    return { x, y, over: Math.abs(x) < 200 && y > -70 && y < 520 };
  }

  // 컵에서 스틱을 잡는다 — 뽑혀 날아가는 대신 그대로 손에 들린다
  function grab(e, s) {
    if (heldRef.current || toppled || towerRef.current.length >= MAX_LAYERS) return;
    e.preventDefault(); e.stopPropagation();
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { }
    playStickGrab();
    setHold({ id: s.id, px: e.clientX, py: e.clientY, ...project(e.clientX, e.clientY) });
  }
  // 손을 뗀 자리를 그 층의 위치로 삼는다. 컵에는 새 스틱이 솟아오른다
  function release(place) {
    const h = heldRef.current; if (!h) return;
    const t = towerRef.current;
    if (place && h.over && !topRef.current && t.length < MAX_LAYERS) {
      const x = clamp(h.x, -PLATE_SUPPORT, PLATE_SUPPORT);
      const next = [...t, { id: idRef.current++, x, wob: rand(-1.6, 1.6) }];
      setTower(next);
      playStickPlace();
      setFlash(next.length); setTimeout(() => setFlash(0), 400);
      const st = stability(next);
      if (!st.ok) setTimeout(() => topple(st.dir), 300);
      else if (next.length >= MAX_LAYERS) setTimeout(playClear, 350); // 20층 완성 — 놓는 소리 뒤에 축하 멜로디
    }
    setCupSticks((p) => p.map((c) => (c.id === h.id ? { ...mkStick(idRef.current++, c.row, c.i), fresh: true } : c)));
    setHold(null);
  }

  const dragging = !!held;
  useEffect(() => {
    if (!dragging) return;
    const move = (e) => setHold((h) => h && { ...h, px: e.clientX, py: e.clientY, ...project(e.clientX, e.clientY) });
    const up = () => release(true);
    const cancel = () => release(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", cancel); };
  }, [dragging]);

  function topple(dir = 1) {
    setToppled(true);
    playStickTopple();
    setTower((t) => t.map((l, i) => {
      const to = clamp(l.x * 0.3 + dir * (12 + i * 9) + rand(-22, 22), -PLATE_SUPPORT - 26, PLATE_SUPPORT + 26);
      return { ...l, fx: to - l.x, fy: i * LAYER_STEP - rand(0, 6), fr: dir * (25 + i * 16) + rand(-18, 18) };
    }));
    setParticles(Array.from({ length: 26 }, (_, i) => ({ id: i, x: rand(-160, 160), y: rand(-220, -40), r: rand(0, 360), s: rand(0.5, 1.2), d: rand(0, 0.25), kind: i % 5 === 0 ? "word" : i % 2 ? "fleck" : "crumb" })));
  }
  function reset() { setTower([]); setToppled(false); setParticles([]); }
  function shake() { if (heldRef.current) return; setRattle(true); setTimeout(() => setRattle(false), 500); }

  // 안정도 — 지금 탑이 얼마나 위태로운지. 놓기 전 미리보기도 같은 규칙으로 판정한다
  const st = useMemo(() => stability(tower), [tower]);
  const topX = tower.length ? tower[tower.length - 1].x : 0;
  const snapX = held ? clamp(held.x, -PLATE_SUPPORT, PLATE_SUPPORT) : 0;
  const aiming = !!held && held.over && !toppled;
  const preview = useMemo(() => (aiming ? stability([...tower, { x: snapX }]) : null), [aiming, snapX, tower]);
  const okNow = !preview || preview.ok;
  const lean = toppled ? 0 : st.dir * Math.max(0, st.risk - 0.35) / 0.65 * 7; // 위태로울수록 그쪽으로 기운다
  const amp = toppled ? 0 : Math.min(6, tower.length * 0.4 + st.risk * 3);
  const shaky = !toppled && st.risk > 0.72;
  const done = !toppled && tower.length >= MAX_LAYERS; // 20층 완성 — 더는 쌓지 못한다
  const left = MAX_LAYERS - tower.length;
  const guideW = tower.length ? SUPPORT : PLATE_SUPPORT;

  const pattern = <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(45deg, ${POTATO.greenLite}22 25%, transparent 25%, transparent 75%, ${POTATO.greenLite}22 75%), linear-gradient(45deg, ${POTATO.greenLite}22 25%, transparent 25%, transparent 75%, ${POTATO.greenLite}22 75%)`, backgroundSize: "40px 40px", backgroundPosition: "0 0, 20px 20px", opacity: 0.6, pointerEvents: "none" }} />;
  const title = (
    <div>
      <h1 style={{ fontFamily: FONT.disp, fontSize: "clamp(40px, 4vw, 56px)", lineHeight: 1.05, margin: 0, color: POTATO.green, textShadow: `3px 3px 0 ${POTATO.cream}` }}>ポテト<br />スティック</h1>
      <div style={{ marginTop: 16, fontSize: 13, fontWeight: 700, letterSpacing: ".18em", color: POTATO.green, opacity: .8 }}>감자 스틱 탑 쌓기</div>
      <p style={{ margin: "34px 0 0", maxWidth: 320, fontSize: 17, lineHeight: 1.85, fontWeight: 700, wordBreak: "keep-all" }}>컵에서 과자를 드래그해 접시 위에 놓으세요.<br />놓은 자리 그대로 층이 쌓여요.<br />균형이 안 맞으면 와르르 무너지니 조심!</p>
    </div>
  );
  const scoreBox = (
    <div>
      <div style={{ fontFamily: FONT.disp, fontSize: 60, color: POTATO.red, lineHeight: 1 }}>{toppled ? 0 : left}<span style={{ fontSize: 24, marginLeft: 4 }}>/{MAX_LAYERS}</span></div>
      <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: ".1em", marginTop: 4 }}>남은 층</div>
    </div>
  );
  const status = toppled ? (
    <>
      <div style={{ fontFamily: FONT.disp, fontSize: 34, color: POTATO.red, animation: "floaty 1.4s ease-in-out infinite" }}>くずれた！</div>
      <div style={{ marginTop: 6, fontSize: 16, fontWeight: 700, letterSpacing: ".14em", color: POTATO.green, opacity: .8 }}>{tower.length}층에서 무너졌어요!</div>
      <button className="btn" onClick={reset} style={{ marginTop: 12, background: POTATO.green, color: POTATO.cream, boxShadow: `0 4px 0 ${POTATO.greenDeep}`, fontSize: 16, padding: "12px 24px" }}>다시 쌓기</button>
    </>
  ) : done ? (
    <>
      <div style={{ fontFamily: FONT.disp, fontSize: 34, color: POTATO.green, animation: "floaty 1.4s ease-in-out infinite" }}>かんせい！</div>
      <div style={{ marginTop: 6, fontSize: 16, fontWeight: 700, letterSpacing: ".14em", color: POTATO.green, opacity: .8 }}>{MAX_LAYERS}층 완성! 다 쌓았어요</div>
      <button className="btn" onClick={reset} style={{ marginTop: 12, background: POTATO.green, color: POTATO.cream, boxShadow: `0 4px 0 ${POTATO.greenDeep}`, fontSize: 16, padding: "12px 24px" }}>다시 쌓기</button>
    </>
  ) : tower.length === 0 ? (
    <div style={{ fontSize: 16, fontWeight: 700, color: POTATO.green, animation: "floaty 1.6s ease-in-out infinite" }}>스틱을 잡고 접시로 끌어오세요 →</div>
  ) : (
    <>
      <div style={{ fontFamily: FONT.disp, fontSize: 34, color: shaky ? POTATO.red : POTATO.green }}>{tower.length}층</div>
      {shaky && <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700, color: POTATO.red, animation: "floaty .7s ease-in-out infinite" }}>위태위태…</div>}
      <button className="btn" onClick={() => topple(st.dir)} style={{ marginTop: 12, background: "transparent", color: POTATO.green, border: `2px solid ${POTATO.green}`, fontSize: 14, padding: "8px 18px" }}>무너뜨리기</button>
    </>
  );
  const play = (
    <main style={{ position: "relative", visibility: aw ? "visible" : "hidden", display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "end", width: PLAY_W, height: PLAY_H, padding: "0 24px", transform: `scale(${k})`, transformOrigin: "center center", flexShrink: 0, touchAction: "none" }}>
      <div style={{ position: "relative", height: 420, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>
        <div onClick={shake} role="button" aria-label="컵 흔들기" style={{ position: "relative", width: CUP.w, height: CUP.h, animation: rattle ? "rattle .12s linear 4" : "none", cursor: "pointer" }}>
          {/* 바닥 그림자 */}
          <div style={{ position: "absolute", left: "8%", right: "8%", bottom: 4, height: 26, borderRadius: "50%", background: "radial-gradient(ellipse at 50% 50%, rgba(60,30,0,.28), rgba(60,30,0,0) 70%)" }} />
          {/* 스틱: 컵 뒤에 세 줄로 서 있고, 각 스틱은 포인터 따라 기울어지는 3D */}
          <div style={{ position: "absolute", left: CUP.cx, top: CUP.cy, width: 0, height: 0 }}>
            {cupSticks.map((s) => (
              <div key={s.id} style={{ position: "absolute", left: s.x, top: s.top, zIndex: s.row + 1, transform: `rotate(${s.tilt}deg)`, transformOrigin: "50% 40px", opacity: held && held.id === s.id ? 0 : 1 }}>
                <button className="stickBtn" data-silent onPointerDown={(e) => grab(e, s)} onClick={(e) => e.stopPropagation()} aria-label="스틱 잡기" style={{ animation: s.fresh ? "rise .45s cubic-bezier(.2,.9,.3,1.2)" : rattle ? "rattle .12s linear 4" : "none" }}><Stick3D flip={s.flip} /></button>
              </div>
            ))}
          </div>
          {/* 컵 (정면) — 스틱 아랫부분을 가린다 */}
          <img src={CUP_REAL_IMG} alt="" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 5 }} />
        </div>
      </div>

      <div style={{ position: "relative", height: 420, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>
        {/* 접시 — 바닥 그림자 + 사진 */}
        <div style={{ position: "absolute", bottom: 6, width: PLATE_W * .9, height: 30, borderRadius: "50%", background: "radial-gradient(ellipse at 50% 50%, rgba(60,30,0,.30), rgba(60,30,0,0) 70%)" }} />
        <img src={PLATE_IMG} alt="" draggable={false} style={{ position: "absolute", bottom: 0, width: PLATE_W, height: PLATE_H, pointerEvents: "none", filter: "drop-shadow(0 4px 4px rgba(60,30,0,.18))" }} />

        {/* 탑 — 접시 안쪽 중심을 기준점으로 두고 층을 절대 배치한다 */}
        <div ref={anchorRef} style={{ position: "absolute", bottom: TOWER_BOTTOM, left: "50%", width: 0, height: 0 }}>
          <div style={{ position: "absolute", left: 0, bottom: 0, width: 0, height: 0, transform: `rotate(${lean}deg)`, transformOrigin: "0 0", transition: "transform .35s cubic-bezier(.3,.9,.4,1.2)" }}>
            {/* 놓을 자리 가이드 — 끌고 있는 동안만 보인다 */}
            {aiming && (
              <div style={{ position: "absolute", left: 0, bottom: tower.length * LAYER_STEP, width: 0, height: 0, pointerEvents: "none", zIndex: 20 }}>
                <div style={{ position: "absolute", left: topX - guideW, bottom: -4, width: guideW * 2, height: 3, borderRadius: 2, background: okNow ? POTATO.green : POTATO.red, opacity: .55, transition: "background .15s" }} />
                <div style={{ position: "absolute", left: topX - 1, bottom: -10, width: 2, height: 15, borderRadius: 1, background: okNow ? POTATO.green : POTATO.red, opacity: .45 }} />
                <div style={{ position: "absolute", left: snapX - LAYER_W / 2, bottom: 1, opacity: okNow ? .55 : .35, filter: okNow ? "none" : "grayscale(.7)" }}><Layer /></div>
              </div>
            )}
            {/* 층 — 흔들림은 조준하는 동안 멈춘다 */}
            <div style={{ position: "absolute", left: 0, bottom: 0, width: 0, height: 0, "--amp": amp, animation: tower.length && !held && !toppled && !done ? `wobble ${Math.max(0.6, 1.8 - tower.length * 0.15)}s ease-in-out infinite` : "none", transformOrigin: "0 0" }}>
              {tower.map((layer, i) => (
                <div key={layer.id} style={{ position: "absolute", left: layer.x - LAYER_W / 2, bottom: i * LAYER_STEP, width: LAYER_W, height: LAYER_H, zIndex: 10 - i, animation: toppled ? `tumble .62s cubic-bezier(.4,0,.7,1) ${(tower.length - 1 - i) * 0.035}s forwards` : "none", "--x": `${layer.fx || 0}px`, "--y": `${layer.fy || 0}px`, "--r": `${layer.fr || 0}deg` }}>
                  <div style={{ position: "relative", transform: `rotate(${layer.wob}deg)`, animation: !toppled && flash === i + 1 ? "placePop .3s cubic-bezier(.3,.9,.4,1.4)" : "none" }}>
                    <Layer />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {particles.map((p) => (
          <div key={p.id} style={{ position: "absolute", bottom: TOWER_BOTTOM + 30, left: "50%", "--x": `${p.x}px`, "--y": `${p.y}px`, "--r": `${p.r}deg`, "--s": p.s, animation: `pop 1.1s ease-out ${p.d}s forwards`, opacity: 0, pointerEvents: "none" }}>
            {p.kind === "word" ? <span style={{ fontFamily: FONT.disp, color: POTATO.red, fontSize: 18, textShadow: `2px 2px 0 ${POTATO.cream}` }}>サラダ！</span> : p.kind === "fleck" ? <div style={{ width: 8, height: 8, borderRadius: 3, background: POTATO.fleck }} /> : <div style={{ width: 12, height: 9, borderRadius: 3, background: POTATO.cream, boxShadow: `inset 0 -2px 0 ${POTATO.creamDeep}` }} />}
          </div>
        ))}
      </div>
    </main>
  );

  // 손에 들린 스틱 — 화면 좌표를 따라다닌다 (fixed 요소도 zoom 을 받으므로 내부 픽셀로 환산)
  const inHand = held && (
    <div style={{ position: "fixed", left: held.px / UI_ZOOM, top: held.py / UI_ZOOM, zIndex: 60, pointerEvents: "none", transform: `translate(-50%, -50%) scale(${k * (held.over ? 1 : .88)}) rotate(${held.over ? 0 : -16}deg)`, transition: "transform .18s", filter: "drop-shadow(0 8px 8px rgba(60,30,0,.3))" }}>
      <Layer />
    </div>
  );

  return (
    <>
      <div className="scene" style={{ height: "100%", display: "grid", gridTemplateColumns: GAME_COLS, background: POTATO.butter, color: POTATO.greenDeep, overflow: "hidden", cursor: held ? "grabbing" : "auto" }}>
        <SidePanel bg="#FFF9DD" border={POTATO.green} color={POTATO.greenDeep}>
          <TopBar onBack={onBack} />
          <div style={{ ...PANEL_BODY, paddingLeft: 40 }}>
            <div style={{ ...PANEL_GROUP, margin: "7vh 0 auto" }}>
              {title}
              {scoreBox}
              {/* 탑 상태 — 점수 바로 아래 (애니멀의 비스킷 격자와 같은 자리) */}
              <div style={{ marginTop: 14 }}>{status}</div>
            </div>
          </div>
        </SidePanel>
        <section ref={areaRef} style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {pattern}
          {play}
        </section>
      </div>
      {inHand}
    </>
  );
}
