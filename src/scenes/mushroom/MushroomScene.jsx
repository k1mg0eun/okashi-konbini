import { useState, useEffect, useRef, useMemo } from "react";
import { playCapCatch, playCapMiss, playClear } from "../../audio/sounds.js";
import { useSize } from "../../hooks/useSize.js";
import { rand, clamp, lerp, mix } from "../../lib/math.js";
import { FONT } from "../../theme/fonts.js";
import { TopBar } from "../../components/TopBar.jsx";
import { SidePanel, GAME_COLS, PANEL_BODY, PANEL_GROUP } from "../../components/SidePanel.jsx";
import { UI_ZOOM } from "../../theme/layout.js";
import { MUSHROOM } from "./theme.js";
import { HILL_SLOTS, N_CAPS, HILL, hillTopAt } from "./hill.js";
import { CAP_RATIO, STEM_RATIO, ChocoCap, BiscuitStem } from "./parts.jsx";

// 초코 버섯 받기 — 떨어지는 초콜릿 갓을 비스킷 줄기로 받아 언덕에 심는다. 갓이 다 떨어지면 밤이 된다
export default function MushroomScene({ onBack }) {
  const areaRef = useRef(null);
  const dims = useSize(areaRef);
  const measure = () => { const el = areaRef.current; return el ? { w: el.clientWidth, h: el.clientHeight } : dims; }; // 실제 크기는 매번 요소에서 직접 읽는다

  const capW = 92, capH = capW * CAP_RATIO;
  const stemW = capW * 0.52, stemH = stemW * STEM_RATIO;
  const OVERLAP = stemH * 0.26; // 줄기 윗부분이 이만큼 갓 안으로 들어간다 (실제 きのこの山 처럼)

  const devT = new URLSearchParams(window.location.search).get("mush"); // ?mush=0.7 로 그 시각부터 바로 플레이 (개발용)
  const [phase, setPhase] = useState(devT != null ? "play" : "ready"); // ready → play → done
  const [, setFrame] = useState(0);
  const g = useRef(null);
  const stars = useMemo(() => Array.from({ length: 46 }, (_, i) => ({ id: i, x: rand(0, 100), y: rand(0, 62), s: rand(1.5, 3.2), d: rand(0, 3) })), []);

  function fresh() {
    const { w } = measure();
    const t0 = devT != null ? clamp(+devT || 0, 0, 0.99) : 0;
    const order = HILL_SLOTS.map((_, i) => i).sort(() => Math.random() - 0.5); // 이번 판에 슬롯이 채워지는 순서
    const dropped = Math.round(t0 * N_CAPS);
    const planted = Array.from({ length: Math.round(dropped * 0.8) }, (_, i) => ({ id: -1 - i, slot: order[i] }));
    return { t: t0, x: w / 2, tx: w / 2, caps: [], crumbs: [], order, planted, missed: 0, dropped, interval: 1.2, spawn: 1.2, hold: 0, nextId: 1, pending: 0 };
  }
  if (!g.current) g.current = fresh();
  const s = g.current;

  function start() { g.current = fresh(); setPhase("play"); }

  // 포인터 위치 → 줄기 목표 x (화면 픽셀을 내부 픽셀로)
  const onPointer = (e) => { const r = e.currentTarget.getBoundingClientRect(); g.current.tx = (e.clientX - r.left) / UI_ZOOM; };

  useEffect(() => {
    if (phase !== "play") return;
    let raf, last = performance.now();
    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const s = g.current, { w, h } = measure();
      if (!w || !h) { raf = requestAnimationFrame(step); return; }
      const groundAt = (x) => hillTopAt(x, w, h) + 6; // 언덕 곡선을 따라 살짝 파묻힌 바닥선
      // 줄기 이동 (부드럽게 따라감)
      s.x = clamp(s.x + (s.tx - s.x) * Math.min(1, dt * 40), capW / 2, w - capW / 2); // 거의 즉시 따라감
      const stemTop = groundAt(s.x) - stemH;
      // 갓 생성 — 슬롯 수만큼만. 뒤로 갈수록 자주, 빠르게, 옆으로 흔들리며
      if (s.dropped < N_CAPS) {
        s.spawn -= dt;
        if (s.spawn <= 0) {
          const drift = s.t > 0.35 ? rand(-1, 1) * lerp(0, 70, (s.t - 0.35) / 0.65) : 0;
          s.caps.push({ id: s.nextId++, x: rand(capW / 2 + 8, w - capW / 2 - 8), y: -capH - 10, vy: lerp(170, 340, s.t) * 1.25, vx: drift, rot: rand(-14, 14), spin: rand(-30, 30) });
          s.dropped += 1;
          s.interval = lerp(1.4, 0.7, s.dropped / N_CAPS); s.spawn = s.interval;
        }
      }
      // 하루의 흐름 = 떨어진 갓 수 (마지막 갓이 떨어지는 순간 밤)
      s.t = clamp((s.dropped - (s.dropped < N_CAPS ? s.spawn / s.interval : 0)) / (N_CAPS - 1), 0, 1);
      // 갓 낙하 / 받기 / 놓치기
      const keep = [];
      for (const c of s.caps) {
        c.y += c.vy * dt; c.x += c.vx * dt; c.rot += c.spin * dt;
        if (c.x < capW / 2) { c.x = capW / 2; c.vx = Math.abs(c.vx); }
        if (c.x > w - capW / 2) { c.x = w - capW / 2; c.vx = -Math.abs(c.vx); }
        const bottom = c.y + capH;
        // 받기 판정: 갓 박스가 줄기 윗부분(머리~절반)과 겹치면 성공. 가장자리끼리 닿아도 인정
        const touchX = Math.abs(c.x - s.x) <= capW * 0.5 + stemW * 0.35;
        const touchY = bottom >= stemTop - 4 && c.y <= stemTop + stemH * 0.55;
        if (touchX && touchY) {
          // 받았다 → 잠깐 줄기 위에 얹혀 보였다가 언덕에 심긴다
          s.hold = 0.42; s.pending = (s.pending || 0) + 1; playCapCatch();
          continue;
        }
        const groundY = groundAt(c.x);
        if (bottom >= groundY + 8) {
          s.missed += 1; playCapMiss();
          for (let i = 0; i < 7; i++) s.crumbs.push({ id: s.nextId++, x: c.x + rand(-10, 10), y: groundY + rand(-4, 4), vx: rand(-90, 90), vy: rand(-220, -60), life: rand(0.5, 0.8), size: rand(4, 9) });
          continue;
        }
        keep.push(c);
      }
      s.caps = keep;
      if (s.hold > 0) {
        s.hold -= dt;
        if (s.hold <= 0) {
          while (s.pending > 0) { s.planted.push({ id: s.nextId++, slot: s.order[s.planted.length] }); s.pending -= 1; }
        }
      }
      // 부스러기
      for (const p of s.crumbs) { p.life -= dt; p.vy += 600 * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
      s.crumbs = s.crumbs.filter((p) => p.life > 0);
      setFrame((f) => f + 1);
      if (s.dropped >= N_CAPS && s.caps.length === 0 && s.hold <= 0) { s.crumbs = []; setPhase("done"); playClear(); return; }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const t = s.t;
  const DUSK = 0.58; // 이 시각까지 노을, 그 뒤로 밤
  const skyTop = t < DUSK ? mix(MUSHROOM.sky, MUSHROOM.dusk, t / DUSK) : mix(MUSHROOM.dusk, MUSHROOM.night, (t - DUSK) / (1 - DUSK));
  const skyBot = t < DUSK ? mix("#FFF0A8", "#FFB98A", t / DUSK) : mix("#FFB98A", "#5B4A8A", (t - DUSK) / (1 - DUSK));
  const skyBg = `linear-gradient(180deg, ${skyTop}, ${skyBot})`;
  const nightAmt = clamp((t - DUSK) / (1 - DUSK), 0, 1); // 별·달·언덕 어두워짐
  const { w: W, h: H } = measure();
  const groundY = H * (1 - HILL) + 6; // 해·달 궤도의 지평선 기준
  const stemGround = hillTopAt(s.x, W, H) + 6;
  const stemTop = stemGround - stemH;
  const slope = (hillTopAt(s.x + 10, W, H) - hillTopAt(s.x - 10, W, H)) / 20; // 경사 → 줄기를 살짝 기울임
  const stemTilt = Math.atan(slope) * 180 / Math.PI * 0.7;
  const sunSize = 96;
  const SUNSET = 0.72, sunT = clamp(t / SUNSET, 0, 1);
  const sunX = lerp(0.08, 0.92, sunT) * W - sunSize / 2;
  const sunY = groundY - Math.sin(Math.PI * sunT) * (groundY - sunSize * 0.6) - sunSize / 2; // 지평선에서 떠서 지평선으로
  const sunFade = 1 - clamp((t - 0.62) / 0.1, 0, 1);
  const moonT = clamp((t - 0.66) / 0.34, 0, 1);
  const moonY = groundY - Math.sin(Math.PI * moonT * 0.5) * (groundY * 0.78) - sunSize / 2;
  const planted = s.planted.length;

  const title = (
    <div>
      <h1 style={{ fontFamily: FONT.disp, fontSize: "clamp(40px, 4vw, 56px)", lineHeight: 1.05, margin: 0, color: MUSHROOM.choco, textShadow: `3px 3px 0 ${MUSHROOM.stem}` }}>きのこ<br />キャッチ</h1>
      <div style={{ marginTop: 16, fontSize: 13, fontWeight: 700, letterSpacing: ".18em", color: MUSHROOM.choco, opacity: .75 }}>초코 버섯 받기</div>
      <p style={{ margin: "34px 0 0", maxWidth: 340, fontSize: "clamp(13px, 1.2vw, 15.5px)", lineHeight: 1.9, fontWeight: 700, wordBreak: "keep-all" }}>초콜릿 갓을 비스킷 줄기로 받아보세요!<br />받을 때마다 버섯이 언덕에 심겨요.<br />밤이 될때까지 언덕을 가득 채워보세요!</p>
    </div>
  );
  const score = (
    <div>
      <div style={{ fontFamily: FONT.disp, fontSize: 60, color: MUSHROOM.choco, lineHeight: 1 }}>{planted}<span style={{ fontSize: 22, marginLeft: 6 }}>/ {N_CAPS}</span></div>
      <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: ".1em", marginTop: 4 }}>심은 버섯 · 놓침 {s.missed}</div>
    </div>
  );
  const dayBar = (
    <div style={{ marginTop: 14, maxWidth: 320 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700 }}><span>☀ あさ</span><span>よる ☾</span></div>
      <div style={{ position: "relative", height: 8, marginTop: 8, borderRadius: 99, background: `linear-gradient(90deg, ${MUSHROOM.sky}, ${MUSHROOM.dusk}, ${MUSHROOM.night})` }}>
        <div style={{ position: "absolute", top: -4, left: `calc(${t * 100}% - 8px)`, width: 16, height: 16, borderRadius: "50%", background: "#fff", border: `3px solid ${MUSHROOM.choco}` }} />
      </div>
    </div>
  );

  const sky = (
    <>
      {/* 별 — 해질녘부터 서서히 */}
      {stars.map((st) => <div key={st.id} style={{ position: "absolute", left: `${st.x}%`, top: `${st.y}%`, width: st.s, height: st.s, borderRadius: "50%", background: "#FFF8D6", opacity: nightAmt * (0.55 + 0.45 * Math.sin((performance.now() / 600) + st.d)), boxShadow: "0 0 6px #FFF8D6" }} />)}
      {/* 해 */}
      <div style={{ position: "absolute", left: sunX, top: sunY, width: sunSize, height: sunSize, borderRadius: "50%", background: t > 0.4 ? "#FFB347" : "#FFF07A", boxShadow: t > 0.4 ? "0 0 50px #FF9E4A99" : "0 0 60px #FFE24A", opacity: sunFade }} />
      {/* 달 */}
      <div style={{ position: "absolute", left: `${lerp(6, 18, moonT)}%`, top: moonY, width: sunSize * 0.7, height: sunSize * 0.7, borderRadius: "50%", background: "#FFF6CC", boxShadow: `inset ${-sunSize * 0.16}px ${-sunSize * 0.08}px 0 ${mix("#2C2A5E", "#5B4A8A", 0.4)}, 0 0 40px #FFF6CC66`, opacity: clamp(moonT * 2, 0, 1) }} />
    </>
  );

  const hill = (
    <div style={{ position: "absolute", left: "-10%", right: "-10%", bottom: 0, height: `${HILL * 100}%`, background: `radial-gradient(ellipse at 50% 100%, ${MUSHROOM.grass}, ${MUSHROOM.grassDeep})`, borderRadius: "50% 50% 0 0 / 30% 30% 0 0", zIndex: 1 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "inherit", background: "#141438", opacity: nightAmt * 0.45 }} />
      {/* 심은 버섯들 — 고정 슬롯에 채워짐. 언덕 div 가 화면보다 20% 넓게(-10%~) 깔려 있어서 화면 % → 언덕 % 로 환산 */}
      {s.planted.map((m) => {
        const sl = HILL_SLOTS[m.slot];
        const scale = sl.sc;
        return (
          <div key={m.id} style={{ position: "absolute", left: `${(sl.x + 10) / 1.2}%`, bottom: `${sl.y}%`, width: capW * scale, marginLeft: -capW * scale / 2, transformOrigin: "bottom center", animation: `sprout .55s cubic-bezier(.2,.9,.3,1.3) both`, zIndex: sl.z }}>
            <BiscuitStem w={stemW * scale} style={{ margin: "0 auto", marginTop: (capH - OVERLAP) * scale }} />
            <ChocoCap w={capW * scale} style={{ position: "absolute", left: 0, top: 0 }} />
          </div>
        );
      })}
    </div>
  );

  const player = phase !== "ready" && (
    <div style={{ position: "absolute", left: s.x - stemW / 2, top: stemTop, width: stemW, zIndex: 2, pointerEvents: "none", transform: `rotate(${stemTilt}deg)`, transformOrigin: "bottom center" }}>
      <BiscuitStem w={stemW} />
      {s.hold > 0 && <ChocoCap w={capW} style={{ position: "absolute", left: (stemW - capW) / 2, top: -(capH - OVERLAP), animation: "openPopL .3s ease-out both" }} />}
    </div>
  );
  const falling = s.caps.map((c) => <div key={c.id} style={{ position: "absolute", left: c.x - capW / 2, top: c.y, transform: `rotate(${c.rot}deg)`, zIndex: 3, filter: "drop-shadow(0 6px 6px rgba(0,0,0,.25))" }}><ChocoCap w={capW} /></div>);
  const crumbs = s.crumbs.map((p) => <div key={p.id} style={{ position: "absolute", left: p.x, top: p.y, width: p.size, height: p.size, borderRadius: "40%", background: MUSHROOM.choco, opacity: clamp(p.life * 2, 0, 1), zIndex: 3 }} />);

  const overlayWrap = { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: `${HILL * 60}%`, zIndex: 5, pointerEvents: "none" };
  const overlayCard = { textAlign: "center", background: "rgba(255,243,214,.95)", border: `4px solid ${MUSHROOM.choco}`, borderRadius: 22, padding: "30px 44px", boxShadow: "0 10px 0 #2A1508", animation: "fadeIn .35s both", minWidth: 340, pointerEvents: "auto" };
  const bigBtn = { marginTop: 18, background: MUSHROOM.choco, color: MUSHROOM.stem, boxShadow: "0 5px 0 #2A1508", fontSize: 19, padding: "14px 30px" };
  const ready = phase === "ready" && (
    <div style={overlayWrap}><div style={overlayCard}>
      <div style={{ fontFamily: FONT.disp, fontSize: 30, color: MUSHROOM.choco }}>きのこキャッチ</div>
      <div style={{ marginTop: 10, fontSize: 15, fontWeight: 700, color: MUSHROOM.ink, lineHeight: 1.6 }}>마우스를 좌우로 움직여 초콜릿을 받으세요</div>
      <button className="btn" onClick={start} style={bigBtn}>시작하기</button>
    </div></div>
  );
  const done = phase === "done" && (
    <div style={overlayWrap}><div style={overlayCard}>
      <div style={{ fontFamily: FONT.disp, fontSize: 30, color: MUSHROOM.choco }}>{planted === N_CAPS ? "きのこ いっぱい！" : "よるに なりました"}</div>
      <div style={{ fontSize: 13, fontWeight: 700, color: MUSHROOM.ink, opacity: .7, marginTop: 2 }}>{planted === N_CAPS ? "언덕이 버섯으로 가득 찼어요!" : "밤이 되었어요"}</div>
      <div style={{ fontFamily: FONT.disp, fontSize: 68, color: MUSHROOM.choco, lineHeight: 1.1, marginTop: 10 }}>{planted}<span style={{ fontSize: 24, marginLeft: 6 }}>개</span></div>
      <div style={{ fontSize: 16, fontWeight: 700, color: MUSHROOM.ink, marginTop: 14 }}>버섯을 심었어요 · 놓친 갓 {s.missed}개</div>
      <button className="btn" onClick={start} style={bigBtn}>다시 하기</button>
    </div></div>
  );

  const field = (
    <section ref={areaRef} onPointerMove={onPointer} onPointerDown={onPointer} style={{ position: "relative", overflow: "hidden", background: skyBg, touchAction: "none", cursor: phase === "play" ? "none" : "default", flex: 1, minHeight: 0 }}>
      {sky}
      {hill}
      {player}
      {falling}
      {crumbs}
      {ready}
      {done}
    </section>
  );

  return (
    <div className="scene" style={{ height: "100%", display: "grid", gridTemplateColumns: GAME_COLS, background: MUSHROOM.stem, color: MUSHROOM.ink, overflow: "hidden" }}>
      <SidePanel bg={MUSHROOM.stem} border={MUSHROOM.choco} color={MUSHROOM.ink}>
        <TopBar onBack={onBack} />
        <div style={{ ...PANEL_BODY, paddingLeft: 40 }}>
          <div style={{ ...PANEL_GROUP, margin: "7vh 0 auto" }}>
            {title}
            {score}
            {dayBar}
          </div>
        </div>
      </SidePanel>
      {field}
    </div>
  );
}
