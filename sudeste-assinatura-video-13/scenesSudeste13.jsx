/* Sudeste Assinatura — VÍDEO 13 (1080×1920). "Coisas que todo mundo faz quando está sozinho no carro".
   1 carro chega (recorte), vidro abaixa, câmera entra pela janela → 2 a 6 vídeo em cima + painel de texto (verde água / branco alternando) → 7 verde água: ícones + pergunta
   Cores: verde água #00d1b2 + branco Sudeste #efefef. Verde escuro só em texto/ícones. Preto = área de vídeo (campo `video` de cada cena). */
const { useScene, SceneStage, Easing, clamp, VideoSprite, useTweaks, TweaksPanel, TweakSection, TweakToggle } = window;

const W = 1080, H = 1920;
const MINT = '#00d1b2', WHITE = '#efefef', TEAL = '#034845', BLACK = '#000000';
const FONT = "'DM Sans', system-ui, sans-serif";
const LOGO_W = 640, LOGO_TOP = 200;
const PANEL_TOP = 1080, RISE = 0.75, ZOOM = 1.1;
const E = Easing;
const RT = { showLogo: true, scenes: [] };

function ease(lt, delay, d) { return E.easeOutCubic(clamp((lt - (delay || 0)) / (d || 0.65), 0, 1)); }
function easeIO(lt, delay, d) { return E.easeInOutCubic(clamp((lt - (delay || 0)) / (d || 0.65), 0, 1)); }
function back(lt, delay, d) { const x = clamp((lt - delay) / (d || 0.7), 0, 1); const c = 1.5; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }
const LIGHT = (fs, lh) => ({ fontWeight: 300, fontSize: fs, lineHeight: lh + 'px', letterSpacing: '-0.02em' });
const REG = (fs, lh) => ({ fontWeight: 400, fontSize: fs, lineHeight: lh + 'px', letterSpacing: '0em' });

/* **negrito** · ==marca-texto== */
function rich(text, mark, markColor) {
  return String(text).split('==').map((seg, j) => j % 2 === 1
    ? <span key={j} style={{ fontWeight: 500, padding: '0 12px', margin: '0 -4px', backgroundImage: `linear-gradient(${markColor}, ${markColor})`, backgroundRepeat: 'no-repeat', backgroundPosition: 'left 58%', backgroundSize: `${mark * 100}% 80%` }}>{seg}</span>
    : seg.split('**').map((p, i) => i % 2 === 1
      ? <span key={j + '-' + i} style={{ fontWeight: 700 }}>{p}</span>
      : <React.Fragment key={j + '-' + i}>{p}</React.Fragment>));
}
/* cada string = uma linha */
function Lines({ list, lt, delay, step, style, markColor, markAt }) {
  return (list || []).map((ln, i) => {
    const p = ease(lt, (delay || 0) + i * (step || 0.1));
    return <div key={i} style={{ whiteSpace: 'nowrap', opacity: p, transform: `translateY(${(1 - p) * 22}px)`, ...style }}>{rich(ln, easeIO(lt, markAt || 0, 0.5), markColor)}</div>;
  });
}
function Logo({ kind, opacity }) {
  if (!RT.showLogo) return null;
  return <img src={`assets/logo-${kind}.png`} alt="Sudeste Assinaturas" decoding="sync" loading="eager"
    style={{ position: 'absolute', top: LOGO_TOP, left: W / 2 - LOGO_W / 2, width: LOGO_W, height: 'auto', zIndex: 20, opacity: opacity == null ? 1 : opacity }} />;
}
/* ÁREA DE VÍDEO: preta até a cena receber video: { src, start, end, pos }.
   O vídeo é sincronizado com o tempo da PRÓPRIA cena (t), então sempre começa em `start` quando a tela entra. */
function VideoArea({ v, t }) {
  const clock = React.useContext(window.TimelineContext);
  return (
    <div style={{ position: 'absolute', inset: 0, background: BLACK }}>
      {v && v.src ? (
        <React.Fragment>
          <window.TimelineContext.Provider value={{ ...clock, time: t || 0 }}>
            <VideoSprite src={v.src} start={v.start || 0} end={v.end} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: v.pos || '50% 50%' }} />
          </window.TimelineContext.Provider>
          {/* escurece só o topo, para o logo branco continuar legível */}
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 620, background: 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.4) 45%, rgba(0,0,0,0) 100%)' }}></div>
        </React.Fragment>
      ) : null}
    </div>
  );
}

/* ── Ícones (48×48), cada um com um movimento contínuo ─────────── */
function Icon({ name, lt, size }) {
  const s = { fill: 'none', stroke: TEAL, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const osc = (f, ph) => 0.5 + 0.5 * Math.sin(lt * f + (ph || 0));
  let g = null;
  if (name === 'mic') {
    g = <g transform={`rotate(${Math.sin(lt * 4) * 5} 24 40)`}>
      <path {...s} d="M24 6 A6.5 6.5 0 0 1 30.5 12.5 V21 A6.5 6.5 0 0 1 17.5 21 V12.5 A6.5 6.5 0 0 1 24 6 Z M12 21 A12 12 0 0 0 36 21 M24 33 V41 M17 41 H31"></path>
      <path {...s} d="M8 10 C6 14 6 18 8 22" opacity={osc(8)}></path>
      <path {...s} d="M40 10 C42 14 42 18 40 22" opacity={osc(8)}></path>
    </g>;
  } else if (name === 'selftalk') {
    const a = 1 + 0.1 * Math.max(0, Math.sin(lt * 3.2)), b = 1 + 0.1 * Math.max(0, -Math.sin(lt * 3.2));
    g = <g>
      <g transform={`translate(15 17) scale(${a}) translate(-15 -17)`}>
        <path {...s} d="M8 6 H23 A4 4 0 0 1 27 10 V18 A4 4 0 0 1 23 22 H13 L7 27 V22 A4 4 0 0 1 4 18 V10 A4 4 0 0 1 8 6 Z"></path>
        <path {...s} strokeWidth="2.2" d="M13 11.5 A2.6 2.6 0 1 1 15.6 14.6 V15.4 M15.6 18.4 V18.5"></path>
      </g>
      <g transform={`translate(33 33) scale(${b}) translate(-33 -33)`}>
        <path {...s} d="M32 22 H40 A4 4 0 0 1 44 26 V34 A4 4 0 0 1 41 38 V43 L35 38 H25 A4 4 0 0 1 21 34 V28"></path>
        <path {...s} strokeWidth="2.4" d="M33 26.5 V30.5 M33 34 V34.1"></path>
      </g>
    </g>;
  } else if (name === 'repeat') {
    const turn = Math.floor(lt / 1.6) + E.easeInOutCubic(clamp((lt % 1.6) / 0.9, 0, 1));
    g = <g>
      <g transform={`rotate(${turn * 180} 24 24)`}>
        <path {...s} d="M7 24 A17 17 0 0 1 37.5 13.5 M38.5 6 V14 H30.5 M41 24 A17 17 0 0 1 10.5 34.5 M9.5 42 V34 H17.5"></path>
      </g>
      <path {...s} strokeWidth="2.4" d="M22 29 V17.5 L29 16 V27"></path>
      <circle cx="19.6" cy="29" r="2.6" fill={TEAL}></circle><circle cx="26.6" cy="27" r="2.6" fill={TEAL}></circle>
    </g>;
  } else if (name === 'rehearse') {
    g = <g>
      <path {...s} d="M11 8 H37 A6 6 0 0 1 43 14 V28 A6 6 0 0 1 37 34 H23 L13 42 V34 H11 A6 6 0 0 1 5 28 V14 A6 6 0 0 1 11 8 Z"></path>
      {[15, 24, 33].map((x, i) => <circle key={i} cx={x} cy={21 - 4 * Math.max(0, Math.sin(lt * 5 - i * 0.8))} r="2.7" fill={TEAL}></circle>)}
    </g>;
  } else if (name === 'clip') {
    const c = lt % 1.8, arm = -20 * (1 - clamp((c - 0.9) / 0.12, 0, 1)) * clamp(c / 0.5, 0, 1);
    g = <g>
      <path {...s} d="M6 20 H42 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 Z M21 26 L29 30.5 L21 35 Z"></path>
      <g transform={`rotate(${arm} 7 19)`}><path {...s} d="M6 19 V11 H42 V19 Z M15 11 L11 19 M25 11 L21 19 M35 11 L31 19"></path></g>
    </g>;
  }
  return <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ overflow: 'visible' }}>{g}</svg>;
}

/* ── Carro (capa): perfil de SUV, 1000×400, chão em y=400 ───────── */
const GLASS_F = 'M 336 164 C 368 126 402 92 438 74 C 466 60 520 58 570 58 L 582 162 Q 582 168 576 168 L 340 170 Q 332 169 336 164 Z';
const GLASS_R = 'M 604 58 C 690 58 756 64 806 78 L 815 158 Q 815 164 809 164 L 620 167 Q 614 167 613 161 Z';
const GLASS_Q = 'M 828 85 C 840 89 848 93 854 100 L 889 148 Q 893 156 884 158 L 842 161 Q 837 161 836 155 Z';
const BODY = 'M 34 336 C 16 332 10 318 11 292 L 14 238 C 15 212 26 198 52 190 C 128 168 206 156 286 150 C 330 108 376 66 424 46 C 462 30 540 26 640 27 C 736 28 812 37 872 56 C 884 60 890 64 894 70 C 916 104 938 136 958 162 C 978 174 986 196 987 226 L 988 296 C 988 322 978 338 954 340 L 894 342 A 96 96 0 1 0 706 342 L 289 342 A 96 96 0 1 0 101 342 Z';
function Wheel({ cx, rot }) {
  return (
    <g transform={`translate(${cx} 322)`}>
      <circle r="78" fill="#0d1f1e"></circle>
      <circle r="66" fill="none" stroke="#26403e" strokeWidth="2"></circle>
      <circle r="56" fill="#17302e"></circle>
      <g transform={`rotate(${rot})`}>
        {[0, 72, 144, 216, 288].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M -8 -10 L -17 -50 A 53 53 0 0 1 -3 -53 L -1 -12 Z" fill={WHITE}></path>
            <path d="M 8 -10 L 17 -50 A 53 53 0 0 0 3 -53 L 1 -12 Z" fill="#c3d0cd"></path>
          </g>
        ))}
        <circle r="13" fill={WHITE}></circle><circle r="6" fill={MINT}></circle>
      </g>
      <circle r="54" fill="none" stroke={WHITE} strokeWidth="4"></circle>
    </g>
  );
}
/* vídeo visto através da janela: sincronizado com o próprio relógio da cena (t),
   revelado pelo mesmo deslizar do vidro que já existia (sem opacidade extra). */
function WindowVideo({ t }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const v = ref.current;
    if (!v || v.readyState < 1) return;
    if (Math.abs(v.currentTime - t) > 0.05) v.currentTime = t;
  }, [t]);
  return (
    <foreignObject x="330" y="50" width="260" height="130" clipPath="url(#s13win)">
      <div style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'relative' }}>
        {/* object-fit: cover só mostraria uma faixa vertical de 540px da fonte
            (1080x1920) para preencher a largura inteira da janela, o que cortava
            a testa dela. Dimensiona o vídeo manualmente para mostrar do topo do
            quadro até a altura do queixo, mesmo sobrando margem nas laterais. */}
        <video xmlns="http://www.w3.org/1999/xhtml" ref={ref} src="videos/tela2.mp4" muted playsInline preload="auto"
          style={{ position: 'absolute', top: 0, left: 52, width: 156, height: 277, display: 'block' }}></video>
      </div>
    </foreignObject>
  );
}
/* open: 0 vidro fechado · 1 vidro aberto (interior preto) */
function Car({ open, rot, pitch, videoLt }) {
  const seam = { fill: 'none', stroke: '#8fa3a0', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
  return (
    <g>
      <ellipse cx="500" cy="401" rx="500" ry="13" fill="#02312f" opacity="0.28"></ellipse>
      <g transform={`rotate(${pitch} 500 330)`}>
        {/* caixas de roda e assoalho */}
        <path d="M 99 340 A 98 98 0 1 1 291 340 Z M 704 340 A 98 98 0 1 1 896 340 Z" fill="#0a1a19"></path>
        {/* rack de teto */}
        <path d="M 470 32 C 480 16 496 13 520 13 L 760 17 C 800 19 826 28 842 44" fill="none" stroke="#17302e" strokeWidth="8" strokeLinecap="round"></path>
        <path d={BODY} fill="url(#s13paint)"></path>
        <g clipPath="url(#s13body)">
          {/* luz no capô/teto, vinco e sombra lateral */}
          <path d="M 0 214 C 180 186 420 196 1000 188 L 1000 222 C 640 224 300 222 0 246 Z" fill="#ffffff" opacity="0.75"></path>
          <path d="M 300 290 C 480 272 600 272 700 282 L 700 345 H 300 Z" fill="#b9c8c5" opacity="0.6"></path>
          {/* plástico inferior + molduras das rodas */}
          <path d="M 0 312 H 1000 V 350 H 0 Z" fill="#17302e"></path>
          <circle cx="195" cy="322" r="100" fill="none" stroke="#17302e" strokeWidth="22"></circle>
          <circle cx="800" cy="322" r="100" fill="none" stroke="#17302e" strokeWidth="22"></circle>
          {/* grade, farol e lanterna */}
          <path d="M 0 248 L 46 244 Q 60 244 56 256 L 48 288 Q 45 298 34 298 L 0 298 Z" fill="#17302e"></path>
          <path d="M 0 206 L 92 190 Q 108 188 100 200 L 88 218 Q 82 226 70 227 L 0 232 Z" fill="#17302e"></path>
          <path d="M 18 211 L 84 198 L 75 213 Q 72 217 66 218 L 16 222 Z" fill="#ffffff"></path>
          <path d="M 1000 178 L 944 180 Q 932 181 937 192 L 944 206 Q 948 213 958 213 L 1000 212 Z" fill="#17302e"></path>
          <path d="M 1000 188 L 952 190 L 957 202 L 1000 202 Z" fill={MINT}></path>
        </g>
        {/* área envidraçada */}
        <path d="M 304 174 C 344 124 388 82 430 62 C 462 47 552 43 640 44 C 732 46 808 54 862 76 L 912 152 Q 918 168 902 170 L 322 182 Q 298 183 304 174 Z" fill="#17302e"></path>
        <path d={GLASS_R} fill="url(#s13glass)"></path><path d={GLASS_Q} fill="url(#s13glass)"></path>
        <path d="M 690 60 L 742 64 L 706 166 L 650 167 Z" fill="#ffffff" opacity="0.16"></path>
        <path d={GLASS_F} fill={BLACK}></path>
        <WindowVideo t={videoLt} />
        <g clipPath="url(#s13win)">
          <g transform={`translate(${open * 14} ${open * 124})`}>
            <path d={GLASS_F} fill="url(#s13glass)"></path>
            <path d="M 470 50 L 528 50 L 470 176 L 408 176 Z M 544 50 L 556 50 L 500 176 L 486 176 Z" fill="#ffffff" opacity="0.3" clipPath="url(#s13win)"></path>
            <path d="M 336 164 C 368 126 402 92 438 74 C 466 60 520 58 570 58" fill="none" stroke="#d9f7f1" strokeWidth="2.4"></path>
          </g>
        </g>
        <path d="M 330 181 L 904 169" fill="none" stroke={WHITE} strokeWidth="2.4" strokeLinecap="round"></path>
        {/* portas, maçanetas, vinco */}
        <path {...seam} d="M 322 184 C 312 226 312 268 324 310 M 593 178 L 600 310 M 828 172 C 832 188 828 200 820 209"></path>
        <path {...seam} d="M 112 222 C 124 206 150 200 200 198 C 420 190 660 190 926 192" opacity="0.7"></path>
        <path {...seam} d="M 286 150 C 220 160 160 172 112 188"></path>
        <rect x="524" y="197" width="54" height="13" rx="6.5" fill="#17302e"></rect><rect x="734" y="195" width="54" height="13" rx="6.5" fill="#17302e"></rect>
        {/* retrovisor */}
        <path d="M 330 178 L 334 154 L 381 154 L 376 179 Z" fill="#17302e"></path>
        <path d="M 318 148 Q 320 134 336 132 L 368 131 Q 382 132 381 146 L 379 158 Q 377 166 367 166 L 330 166 Q 316 165 318 148 Z" fill="#17302e"></path>
        <path d="M 318 148 Q 320 134 336 132 L 368 131 Q 382 132 381 146 L 380 152 L 318 156 Z" fill={WHITE}></path>
      </g>
      <Wheel cx={195} rot={rot} /><Wheel cx={800} rot={rot} />
    </g>
  );
}

/* ── 1 · recorte do carro (frente + janela): o vidro abaixa e a câmera entra ── */
const CAR_K = 2.7, CAR_X = -560, CAR_Y = 965, EX = CAR_X + 470 * CAR_K, EY = CAR_Y + 118 * CAR_K; // EX/EY = centro da janela
function Cover() {
  const { localTime: lt, scene: sc } = useScene();
  const zt = clamp((lt - (sc.dur - ZOOM)) / ZOOM, 0, 1), zp = zt * zt * (1.6 - 0.6 * zt);
  const z = Math.pow(20, zp), out = clamp(zt / 0.35, 0, 1), w = clamp((zp - 0.62) / 0.1, 0, 1);
  const open = easeIO(lt, sc.openAt || 2.5, 1.4);
  const videoLt = Math.max(0, lt - (sc.openAt || 2.5));
  // chegada: entra pela direita, freia (leve mergulho da frente) e para na posição final
  const dx = (1 - ease(lt, 0.15, 1.9)) * 1660, st = lt - 1.45;
  const pitch = st > 0 ? -0.9 * Math.exp(-st * 4) * Math.sin(st * 8) : 0, rot = 12 + dx / (78 * CAR_K) * 180 / Math.PI;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', fontFamily: FONT, background: MINT, color: TEAL }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
        <defs>
          <linearGradient id="s13paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff"></stop><stop offset="0.5" stopColor={WHITE}></stop><stop offset="1" stopColor="#cbd7d4"></stop></linearGradient>
          <linearGradient id="s13glass" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="175"><stop offset="0" stopColor="#2f7d77"></stop><stop offset="1" stopColor="#7fcfc4"></stop></linearGradient>
          <clipPath id="s13body"><path d={BODY}></path></clipPath>
          <clipPath id="s13win"><path d={GLASS_F}></path></clipPath>
        </defs>
        <g transform={`translate(${EX} ${EY}) scale(${z}) translate(${-EX} ${-EY})`}>
          <g transform={`translate(${CAR_X + dx} ${CAR_Y}) scale(${CAR_K})`}><Car open={open} rot={rot} pitch={pitch} videoLt={videoLt} /></g>
        </g>
      </svg>
      <Logo kind="dark" opacity={1 - w} /><Logo kind="white" opacity={w} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 410, textAlign: 'center', opacity: 1 - out, transform: `translateY(${-out * 60}px)` }}>
        <Lines list={sc.title} lt={lt} delay={0.1} step={0.12} style={LIGHT(86, 98)} markColor={WHITE} markAt={1.2} />
        <div style={{ marginTop: 44 }}><Lines list={sc.sub} lt={lt} delay={1.8} step={0.12} style={REG(64, 76)} /></div>
      </div>
    </div>
  );
}

/* ── 2 a 6 · vídeo em cima + painel fixo: só a cor e o texto trocam ─── */
const TONES = { mint: { bg: MINT, alt: WHITE }, white: { bg: WHITE, alt: MINT } };
const R = 150; // canto arredondado, sempre à esquerda
function Content({ sc, lt, static: still }) {
  const tn = TONES[sc.tone] || TONES.mint, t = still ? 99 : lt, sz = sc.size || 88;
  return (
    <div style={{ position: 'absolute', left: 80, right: 80, top: 120, bottom: 110, display: 'flex', flexDirection: 'column', justifyContent: 'center', color: TEAL }}>
      <Lines list={sc.big} lt={t} delay={0.45} step={0.1} style={LIGHT(sz, Math.round(sz * 1.08))} markColor={tn.alt} markAt={1.15} />
      <div style={{ marginTop: 44, position: 'relative', padding: '32px 0', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: tn.alt, borderRadius: '0 56px 0 56px', clipPath: `inset(0 ${(1 - easeIO(t, 1.7, 0.6)) * 100}% 0 0)` }}></div>
        <div style={{ position: 'relative' }}><Lines list={sc.punch} lt={t} delay={2.0} step={0.12} style={REG(50, 66)} /></div>
      </div>
    </div>
  );
}
function IconChip({ sc, lt, scale }) {
  if (scale <= 0) return null;
  return (
    <div style={{ position: 'absolute', top: PANEL_TOP - 100, right: 80, width: 200, height: 200, background: (TONES[sc.tone] || TONES.mint).alt, borderRadius: '70px 0 70px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${scale})` }}>
      <Icon name={sc.icon} lt={lt} size={120} />
    </div>
  );
}
function Situation() {
  const { localTime: lt, scene: sc } = useScene();
  const group = RT.scenes.filter((x) => x.layout === 'situation');
  const prev = group[group.findIndex((x) => x.name === sc.name) - 1];
  const tone = (x) => (TONES[x.tone] || TONES.mint).bg;
  const p = easeIO(lt, 0, RISE), ph = H - PANEL_TOP, wiping = prev && p < 1;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', fontFamily: FONT, background: BLACK }}>
      <VideoArea v={sc.video} t={lt} />
      <Logo kind="white" />
      {/* um único recorte arredondado: a cor nova sobe por dentro dele, sem sobra da cor anterior na borda */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: PANEL_TOP, height: ph, overflow: 'hidden', borderRadius: `${R}px 0 0 0`, background: wiping ? tone(prev) : tone(sc), transform: prev ? 'none' : `translateY(${(1 - ease(lt, 0, RISE)) * ph}px)` }}>
        {wiping ? <Content sc={prev} static /> : null}
        {wiping ? <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: ph, background: tone(sc), transform: `translateY(${(1 - p) * ph}px)` }}></div> : null}
        <Content sc={sc} lt={lt} />
      </div>
      {prev ? <IconChip sc={prev} lt={prev.dur + lt} scale={1 - ease(lt, 0, 0.3)} /> : null}
      <IconChip sc={sc} lt={lt} scale={clamp(back(lt, 0.5, 0.6), 0, 1.2)} />
    </div>
  );
}

/* ── 7 · o painel verde água cresce e vira a tela inteira: ícones + pergunta ── */
function Closing() {
  const { localTime: lt, scene: sc } = useScene();
  const group = RT.scenes.filter((x) => x.layout === 'situation'), prev = group[group.length - 1];
  const p = easeIO(lt, 0, 0.85), top = (1 - p) * PANEL_TOP, w = clamp((top - 170) / 90, 0, 1);
  const cyc = lt - 3.2; // destaque passando de ícone em ícone
  const chip = (x, i) => {
    const s = back(lt, 0.7 + i * 0.13, 0.6);
    const k = ((cyc - i * 0.6) % 3 + 3) % 3, hop = cyc > i * 0.6 && k < 0.6 ? Math.sin(k / 0.6 * Math.PI) : 0;
    return (
      <div key={x.name} style={{ width: 190, height: 190, background: WHITE, borderRadius: '64px 0 64px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(s * 2, 0, 1), transform: `translateY(${-hop * 16}px) scale(${Math.max(0, s) * (1 + 0.07 * hop)})` }}>
        <Icon name={x.icon} lt={lt} size={112} />
      </div>
    );
  };
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', fontFamily: FONT, background: BLACK, color: TEAL }}>
      {prev && p < 1 ? <VideoArea v={prev.video} t={prev.dur + lt} /> : null}
      <div style={{ position: 'absolute', left: 0, right: 0, top, bottom: 0, background: MINT, borderRadius: `${R * (1 - p)}px 0 0 0` }}></div>
      {prev && lt < 0.35 ? <div style={{ position: 'absolute', left: 0, right: 0, top: PANEL_TOP, bottom: 0, opacity: 1 - clamp(lt / 0.3, 0, 1) }}><Content sc={prev} static /></div> : null}
      {prev ? <IconChip sc={prev} lt={prev.dur + lt} scale={1 - ease(lt, 0, 0.3)} /> : null}
      <Logo kind="dark" opacity={1 - w} /><Logo kind="white" opacity={w} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', flexDirection: 'column', gap: 30 }}>
        {[group.slice(0, 3), group.slice(3)].map((r, j) => <div key={j} style={{ display: 'flex', justifyContent: 'center', gap: 30 }}>{r.map((x, i) => chip(x, i + j * 3))}</div>)}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1030, textAlign: 'center' }}>
        <Lines list={sc.big} lt={lt} delay={1.2} step={0.12} style={LIGHT(88, 102)} markColor={WHITE} markAt={2.0} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1370, textAlign: 'center' }}>
        <Lines list={sc.sub} lt={lt} delay={3.2} step={0.14} style={REG(64, 80)} />
      </div>
    </div>
  );
}

const LAYOUTS = { cover: Cover, situation: Situation, closing: Closing };

function SudesteVideo13() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS);
  RT.showLogo = t.showLogo !== false;
  const scenes = React.useMemo(() => JSON.parse(window.OM_SCENES), [window.OM_SCENES]);
  RT.scenes = scenes;
  React.useEffect(() => {
    ['assets/logo-dark.png', 'assets/logo-white.png'].forEach((src) => { const im = new Image(); im.src = src; if (im.decode) im.decode().catch(() => {}); });
  }, []);
  const children = {};
  scenes.forEach((sc) => { children[sc.name] = LAYOUTS[sc.layout] || Situation; });
  return (
    <React.Fragment>
      <SceneStage width={W} height={H} scenes={window.OM_SCENES} playback={window.OM_PLAYBACK} bg={BLACK} transition="cut">
        {children}
      </SceneStage>
      <TweaksPanel>
        <TweakSection label="Vídeo" />
        <TweakToggle label="Mostrar logo" value={t.showLogo !== false} onChange={(v) => setTweak('showLogo', v)} />
        <TweakSection label="Edição" />
        <TweakToggle label="Editor de tempo" value={t.motionEditor} onChange={(v) => setTweak('motionEditor', v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}
window.SudesteVideo13 = SudesteVideo13;
