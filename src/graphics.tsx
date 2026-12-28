// G1 to G9 and the smaller designed graphics. Frame-driven, clamped, move/scale/fade/clip only.
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { C, E, H, M, T, W, ink, label, pixel, poster } from './theme';
import { Col, Rise, Scrim, Small, Strike, leave, mix, pr, useF } from './kit';

const hair = 'rgba(242,237,226,0.42)';
/** G1 THE USERNAME BOX. typeAt / backAt: frame of each letter; lit: letters that light up; strikeAt: one clean line */
export const UserBox: React.FC<{ d: number; name: string; typeAt?: number[]; strikeAt?: number; lit?: { i: number; at: number }[]; delAt?: number[]; hold?: boolean; fadeAt?: number; markAt?: number; clear?: boolean }> =
  ({ d, name, typeAt, strikeAt, lit = [], delAt, hold, fadeAt, markAt, clear }) => {
    const f = useF(); let n = typeAt ? typeAt.filter((x) => f >= x).length : name.length;
    if (delAt) n = name.length - delAt.filter((x) => f >= x).length;
    const busy = [...(typeAt ?? []), ...(delAt ?? [])].some((x) => f >= x && f < x + 8), cur = busy || Math.floor(f / 16) % 2 === 0;
    const bw = 1040, bh = 190, o = hold ? 1 : leave(f, d), dark = fadeAt === undefined ? 1 : 1 - pr(f, fadeAt, d - 1, (x) => x);
    return (
      <AbsoluteFill style={{ background: clear ? undefined : C.ink }}>
        <AbsoluteFill style={{ opacity: o * dark }}>
          <div style={{ position: 'absolute', left: (W - bw) / 2, top: (H - bh) / 2 - 20, width: bw }}>
            <div style={{ ...label(34), opacity: 0.8, marginBottom: 18 }}>Username</div>
            <div style={{ height: bh, border: `3px solid ${C.cream}`, background: ink(0.7), display: 'flex', alignItems: 'center', padding: '0 44px', position: 'relative' }}>
              <span style={{ ...pixel(190), position: 'relative', top: -4 }}>{name.slice(0, n).split('').map((ch, i) => { const l = lit.find((x) => x.i === i), k = l ? pr(f, l.at, l.at + 6) : 0;
                return <span key={i} style={{ position: 'relative' }}>{ch}{l && <span style={{ position: 'absolute', left: 0, top: 0, color: C.gold, opacity: k }}>{ch}</span>}</span>; })}</span>
              <span style={{ width: 16, height: 122, background: C.cream, marginLeft: 10, opacity: cur ? 1 : 0 }} />
              {strikeAt !== undefined && <Strike w={640} at={strikeAt} dur={10} t={9} style={{ left: 30, top: 78 }} />}
            </div>
          </div>
        </AbsoluteFill>
        {markAt !== undefined && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 120, textAlign: 'center', opacity: pr(f, markAt, markAt + 14) * dark }}><span style={{ ...poster(54), letterSpacing: '0.16em' }}>Senpai</span></div>}
      </AbsoluteFill>);
  };

/** G5 THE LEDGER: one cream sheet, two columns, always the same place and move */
const ROWS = [
  { k: 'girl', t: 'Girl Month', col: 0 }, { k: 'offer', t: '$300,000', col: 2, note: 'He said no' }, { k: 'box', t: 'The box', col: 0 },
  { k: 'hormones', t: 'Hormones', col: 1 }, { k: 'surgery', t: 'Surgery', col: 1 }];
const LW = 900, LH = 640, LX = W - M - LW + 30, LY = 220;
const Pen: React.FC<{ at: number; children: React.ReactNode; dur?: number; style?: React.CSSProperties }> = ({ at, children, dur = 14, style }) => {
  const k = pr(useF(), at, at + dur, E.cam); return <span style={{ display: 'block', whiteSpace: 'nowrap', clipPath: `inset(-20% ${(1 - k) * 100}% -20% -2%)`, ...style }}>{children}</span>; };
export const Ledger: React.FC<{ d: number; upto: number; at: number }> = ({ d, upto, at }) => {
  const f = useF(), k = pr(f, 0, 14), out = pr(f, d - T.out, d - 1, E.out), goldInk = '#9A6B12', mintInk = '#2F7F60';
  return (
    <AbsoluteFill><Scrim side="right" o={0.75 * k * (1 - out)} />
      <div style={{ position: 'absolute', left: LX, top: LY, width: LW, height: LH, background: C.cream, transform: `translate(${mix(k, LW + 200, 0) + out * (LW + 200)}px,0) rotate(-0.8deg)` }}>
        <div style={{ position: 'absolute', left: 50, top: 34, width: 380, ...poster(38, goldInk) }}>Someone paid</div>
        <div style={{ position: 'absolute', left: 480, top: 34, width: 400, ...poster(38, mintInk), whiteSpace: 'nowrap' }}>No donor we found</div>
        <div style={{ position: 'absolute', left: LW / 2, top: 20, bottom: 24, width: 2, background: ink(0.35) }} />
        {[...Array(6)].map((_, i) => <div key={i} style={{ position: 'absolute', left: 30, right: 30, top: 104 + i * 100, height: 2, background: ink(i ? 0.16 : 0.5) }} />)}
        {ROWS.slice(0, upto).map((r, i) => { const nw = i === upto - 1, a = nw ? at : -60, st = { ...poster(56, C.ink), lineHeight: '96px', textTransform: 'none' as const };
          return r.col === 2
            ? <div key={r.k} style={{ position: 'absolute', left: 50, right: 40, top: 106 + i * 100, display: 'flex', justifyContent: 'center', gap: 40, background: C.cream, height: 96 }}><Pen at={a} style={st}>{r.t}</Pen><Pen at={a + 14} style={{ ...st, color: mintInk }}>{r.note}</Pen></div>
            : <div key={r.k} style={{ position: 'absolute', left: r.col ? 480 : 50, top: 106 + i * 100 }}><Pen at={a} style={{ ...st, color: r.col ? mintInk : goldInk }}>{r.t}</Pen></div>; })}
      </div>
    </AbsoluteFill>);
};
/** the finished sheet, full screen: three lines light up */
export const LedgerFull: React.FC<{ d: number; ats: number[] }> = ({ d, ats }) => {
  const f = useF(), k = pr(f, 0, 14), g = '#9A6B12', m = '#2F7F60', L = 1500, X0 = (W - L) / 2; void d;
  const right = [{ t: 'The hormones he hid.', at: ats[0] }, { t: 'The clinic he kept secret.', n: 'he helped fund it', at: ats[1] }, { t: 'The surgery.', at: ats[2] }];
  const s = (c: string) => ({ ...poster(56, c), textTransform: 'none' as const, whiteSpace: 'nowrap' as const });
  return (
    <AbsoluteFill style={{ background: C.ink }}><div style={{ position: 'absolute', left: X0, top: 90, width: L, height: 900, background: C.cream, transform: `translateY(${mix(k, 1080, 0)}px)` }}>
      <div style={{ position: 'absolute', left: 70, top: 54, ...poster(50, g) }}>Someone paid</div><div style={{ position: 'absolute', left: 720, top: 54, ...poster(50, m) }}>No donor we found</div>
      <div style={{ position: 'absolute', left: 650, top: 30, height: 560, width: 2, background: ink(0.35) }} />
      {[142, 292, 442, 592, 742].map((y, i) => <div key={y} style={{ position: 'absolute', left: 40, right: 40, top: y, height: 2, background: ink(i ? 0.16 : 0.5) }} />)}
      <div style={{ position: 'absolute', left: 70, top: 180, ...s(g) }}>Girl Month</div><div style={{ position: 'absolute', left: 70, top: 330, ...s(g) }}>The box</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 632, display: 'flex', justifyContent: 'center', gap: 44 }}><span style={s(C.ink)}>$300,000</span><span style={s(m)}>He said no</span></div>
      {right.map((r, i) => { const q = pr(f, r.at, r.at + 12); return <div key={i} style={{ position: 'absolute', left: 700, right: 40, top: 144 + i * 150, height: 146 }}>
        <div style={{ position: 'absolute', inset: 0, background: C.mint, opacity: 0.55, transformOrigin: 'left', transform: `scaleX(${q})` }} />
        <div style={{ position: 'absolute', left: 20, top: r.n ? 18 : 38, ...s(C.ink), opacity: mix(q, 0.35, 1) }}>{r.t}</div>
        {r.n && <div style={{ position: 'absolute', left: 22, top: 92, ...label(34, C.ink), fontWeight: 600, opacity: q }}>{r.n}</div>}</div>; })}
    </div></AbsoluteFill>);
};

/** G3 pop-ups: an amount, no name */
const Pop: React.FC<{ x: number; y: number; t: string; at: number; s?: number }> = ({ x, y, t, at, s = 1 }) => {
  const k = pr(useF(), at, at + 12); return <div style={{ position: 'absolute', left: x, top: y, padding: `${14 * s}px ${34 * s}px`, background: C.gold, opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * 46}px)` }}><span style={{ ...poster(64 * s, C.ink) }}>{t}</span></div>; };
export const Popups: React.FC<{ d: number; items: { t: string; at: number }[] }> = ({ d, items }) => {
  const f = useF(); return <AbsoluteFill style={{ background: C.ink, opacity: leave(f, d + 9) }}>{items.map((p, i) => <Pop key={i} x={i ? 1010 : 330} y={i ? 520 : 330} t={p.t} at={p.at} s={2.2} />)}</AbsoluteFill>; };
/** the two halves of one screen. phase 1 sits over his picture (left), phase 2 is the money (right) */
export const HalfFound: React.FC<{ d: number; at: number }> = ({ d, at }) => {
  const f = useF(); void d; return <AbsoluteFill><div style={{ position: 'absolute', left: W / 2, top: 0, bottom: 0, width: W / 2, background: C.ink, transform: `translateX(${mix(pr(f, 0, 14), W / 2, 0)}px)` }} />
    <div style={{ position: 'absolute', left: 0, width: W / 2, bottom: 0, height: 460, background: `linear-gradient(0deg, ${ink(0.9)}, ${ink(0)})` }} />
    <div style={{ position: 'absolute', left: M, bottom: M }}><Rise at={at} dur={12} style={poster(120)}>He found</Rise><Rise at={at + 3} dur={12} style={poster(120)}>himself</Rise></div></AbsoluteFill>; };
export const HalfPushed: React.FC<{ d: number; at: number; pops: { x: number; y: number; t: string; at: number }[] }> = ({ d, at, pops }) => {
  const f = useF(); return <AbsoluteFill style={{ background: C.ink, opacity: leave(f, d) }}>
    <div style={{ position: 'absolute', left: M, bottom: M, opacity: 0.42 }}><div style={poster(120)}>He found</div><div style={poster(120)}>himself</div></div>
    <div style={{ position: 'absolute', left: W / 2, top: 0, bottom: 0, width: 2, background: hair }} />
    {pops.map((p, i) => <Pop key={i} {...p} />)}
    <div style={{ position: 'absolute', left: W / 2 + M, bottom: M }}><Rise at={at} dur={12} style={poster(120, C.gold)}>He was</Rise><Rise at={at + 3} dur={12} style={poster(120, C.gold)}>pushed</Rise></div></AbsoluteFill>; };
export const TwoCards: React.FC<{ d: number; a: string; b: string; aAt: number; bAt: number }> = ({ d, a, b, aAt, bAt }) => {
  const f = useF(), one = (x: number, t: string, at: number, c: string) => { const k = pr(f, at, at + 14); return <div style={{ position: 'absolute', left: x, top: 330, width: 780, height: 420, border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - k) * 60}px)` }}><span style={poster(170, c)}>{t}</span></div>; };
  return <AbsoluteFill style={{ background: C.ink, opacity: leave(f, d + 9) }}>{one(M + 60, a, aAt, C.gold)}{one(W / 2 + 24, b, bAt, C.mint)}</AbsoluteFill>; };

/** G4 over moving gameplay */
export const SubCounter: React.FC<{ d: number; at: [number, number]; from: [number, number] }> = ({ d, at, from }) => {
  const f = useF(), a = Math.round(interpolate(f, [from[0], at[0]], [0, 10000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: E.cam })), b = Math.round(interpolate(f, [from[1], at[1]], [0, 40000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: E.cam }));
  const n = a + b, r = n > 10000 ? Math.floor(n / 100) * 100 : Math.floor(n / 10) * 10;
  return <AbsoluteFill style={{ opacity: leave(f, d) * pr(f, 0, 12) }}><Scrim side="left" o={1} /><Col side="left" w={900}><div style={{ ...poster(230), fontVariantNumeric: 'tabular-nums' }}>{r.toLocaleString('en-US')}</div><Small size={40} at={4} style={{ marginTop: 34 }}>{n > 10000 ? 'subscribers, end of 2018' : 'subscribers, 2017'}</Small></Col></AbsoluteFill>; };

/** G6 a year of small squares, on the right of the frame */
export const YearGrid: React.FC<{ d: number; stages: { n: number; at: number; y?: string }[]; full?: boolean; toEnd?: number; label?: string }> = ({ d, stages, full, toEnd, label: lb }) => {
  const f = useF(), cols = 25, s = 32, g = 7, X = W - M - cols * (s + g), Y = 168; let n = 0, cur = stages[0];
  stages.forEach((q, i) => { const p = i ? stages[i - 1].n : 0; if (f >= q.at - 12 || i === 0) { n = p + (q.n - p) * pr(f, q.at - 12, q.at + 10, E.cam); if (f >= q.at - 6) cur = q; } });
  const extra = toEnd === undefined ? 0 : (365 - 243) * pr(f, toEnd - 8, toEnd + 34, E.cam);
  return <AbsoluteFill style={{ background: full ? C.ink : undefined, opacity: leave(f, d) }}>{!full && <><Scrim side="right" o={1} /><Scrim side="right" o={0.8} /></>}
    <div style={{ position: 'absolute', left: X, top: Y }}>{[...Array(365)].map((_, i) => { const on = toEnd === undefined ? i < Math.round(n) : i >= 243 && i < 243 + Math.round(extra); return <div key={i} style={{ position: 'absolute', left: (i % cols) * (s + g), top: Math.floor(i / cols) * (s + g), width: s, height: s, background: on ? C.gold : 'transparent', border: `2px solid ${on ? C.gold : hair}`, boxSizing: 'border-box' }} />; })}</div>
    {lb && <div style={{ position: 'absolute', left: X, top: Y + 15 * (s + g) + 18, ...label(32) }}>{lb}</div>}
    {toEnd === undefined && stages.map((q, i) => f >= q.at - 6 && cur === q && <div key={i} style={{ position: 'absolute', left: full ? M + 40 : X, top: full ? 330 : 780 + 60, display: full ? 'block' : 'flex', gap: 26, alignItems: 'baseline' }}><Rise at={q.at - 4} dur={12} style={{ ...poster(full ? 330 : 130, C.gold), fontVariantNumeric: 'tabular-nums' }}>{q.n}</Rise><Small at={q.at} size={full ? 44 : 38}>{`days, ${q.y}`}</Small></div>)}
  </AbsoluteFill>; };

/** G7 ten thousand dots, one turns gold */
export const Dots: React.FC<{ d: number; at: number }> = ({ d, at }) => {
  const f = useF(), nx = 125, ny = 80, sx = W / nx, sy = H / ny, k = pr(f, at, at + 14), gx = 88, gy = 31, z = mix(pr(f, 0, d, E.cam), 1, 1.05);
  return <AbsoluteFill style={{ background: C.ink, opacity: leave(f, d) }}><AbsoluteFill style={{ transform: `scale(${z})` }}>
    <svg width={W} height={H}><defs><pattern id="f1dots" width={sx} height={sy} patternUnits="userSpaceOnUse"><circle cx={sx / 2} cy={sy / 2} r={2.6} fill={C.cream} opacity={0.5} /></pattern></defs><rect width={W} height={H} fill="url(#f1dots)" /><circle cx={(gx + 0.5) * sx} cy={(gy + 0.5) * sy} r={mix(k, 2.6, 15)} fill={C.gold} opacity={k} /></svg></AbsoluteFill>
    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 1150, background: `linear-gradient(90deg, ${ink(0.95)} 60%, ${ink(0)})`, opacity: pr(f, at - 10, at + 4) }} />
    <Col side="left" w={900}><Rise at={at} dur={12} style={poster(120)}>Top</Rise><Rise at={at + 3} dur={12} style={poster(270, C.gold)}>0.01%</Rise></Col></AbsoluteFill>; };

/** G8 left: NO, 2022. right: ink, then today's picture underneath is uncovered */
export const Split: React.FC<{ d: number; noAt: number; openAt: number }> = ({ d, noAt, openAt }) => {
  const f = useF(), k = pr(f, openAt, openAt + 14); void d;
  return <AbsoluteFill><div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: W / 2, background: C.ink }} /><div style={{ position: 'absolute', left: W / 2, top: 0, bottom: 0, width: W / 2, background: C.ink, transformOrigin: 'right', transform: `scaleX(${1 - k})` }} />
    <div style={{ position: 'absolute', left: W / 2 - 1, top: 0, bottom: 0, width: 2, background: hair }} />
    <div style={{ position: 'absolute', left: M, top: 300, width: W / 2 - 2 * M }}><Rise style={poster(90)}>2022</Rise><Rise at={noAt} dur={12} style={poster(330)}>No</Rise></div>
    <div style={{ position: 'absolute', left: W / 2, right: 0, bottom: 0, height: 460, opacity: k, background: 'linear-gradient(to top, rgba(14,16,20,0.92) 15%, rgba(14,16,20,0))' }} />
    <div style={{ position: 'absolute', right: M, bottom: M, opacity: pr(f, openAt + 6, openAt + 18) }}><span style={{ ...poster(90, C.mint) }}>2026</span></div></AbsoluteFill>; };
export const BigNo: React.FC<{ d: number; at: number }> = ({ d, at }) => { const f = useF(); void d; return <AbsoluteFill style={{ background: C.ink, alignItems: 'center', justifyContent: 'center' }}><div style={{ opacity: f >= at ? 1 : 0 }}><Rise at={at} dur={8} style={poster(620)}>No.</Rise></div></AbsoluteFill>; };

export const LoginLost: React.FC<{ d: number; at: number }> = ({ d, at }) => {
  const f = useF(), w = 900; void d;
  return <AbsoluteFill style={{ background: C.ink }}><div style={{ position: 'absolute', left: (W - w) / 2, top: 250, width: w }}><div style={{ ...label(32), opacity: 0.8, marginBottom: 14 }}>Password</div>
    <div style={{ height: 130, border: `3px solid ${C.cream}`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 40px' }}>{[...Array(9)].map((_, i) => { const k = pr(f, 4 + i * 1.5, 9 + i * 1.5); return <div key={i} style={{ width: 30, height: 30, borderRadius: 15, background: C.cream, position: 'relative' }}><div style={{ position: 'absolute', inset: 0, borderRadius: 15, background: '#C4553F', opacity: k }} /></div>; })}</div>
    <Rise at={at} dur={10} style={{ ...poster(140), marginTop: 60, textAlign: 'center' }}>Account lost</Rise></div></AbsoluteFill>; };
const Bar: React.FC<{ y: number; t: string; k: number; c: string }> = ({ y, t, k, c }) => <div style={{ position: 'absolute', left: 260, right: 260, top: y, height: 150, border: `2px solid ${hair}` }}><div style={{ position: 'absolute', inset: 0, background: c, transformOrigin: 'left', transform: `scaleX(${k})` }} /><span style={{ position: 'absolute', left: 36, top: 34, ...poster(74), color: C.cream, mixBlendMode: 'normal' }}>{t}</span></div>;
export const Poll: React.FC<{ d: number; winAt: number }> = ({ d, winAt }) => {
  const f = useF(), a = 0.3 * pr(f, 6, winAt - 20, E.cam) + 0.52 * pr(f, winAt - 10, winAt + 6), b = 0.36 * pr(f, 6, winAt - 14, E.cam);
  return <AbsoluteFill style={{ background: C.ink, opacity: leave(f, d) }}><div style={{ position: 'absolute', left: 260, top: 210, ...label(44) }}>Halloween costume</div><Bar y={330} t="E-girl" k={a} c={'rgba(127,200,169,0.62)'} /><Bar y={530} t="Something else" k={b} c={'rgba(242,237,226,0.22)'} /></AbsoluteFill>; };
/** the donation goal; empty = it stays at zero */
export const GoalBar: React.FC<{ d: number; fullAt?: number; fadeAt?: number }> = ({ d, fullAt, fadeAt }) => {
  const f = useF(), k = fullAt === undefined ? 0 : pr(f, 6, fullAt, E.cam), o = fadeAt === undefined ? leave(f, d) : 1 - pr(f, fadeAt, fadeAt + 24, E.cam);
  return <AbsoluteFill style={{ background: C.ink }}><AbsoluteFill style={{ opacity: o }}><div style={{ position: 'absolute', left: 260, right: 260, top: 380, display: 'flex', justifyContent: 'space-between' }}><span style={label(46)}>Goal</span><span style={{ ...poster(90, fullAt === undefined ? C.cream : C.gold), fontVariantNumeric: 'tabular-nums' }}>{fullAt === undefined ? '0' : `${Math.round(k * 100)}%`}</span></div>
    <div style={{ position: 'absolute', left: 260, right: 260, top: 510, height: 90, border: `3px solid ${C.cream}` }}><div style={{ position: 'absolute', inset: 8, background: C.gold, transformOrigin: 'left', transform: `scaleX(${k})` }} /></div></AbsoluteFill></AbsoluteFill>; };
export const ChatLine: React.FC<{ d: number; name: string; at: number }> = ({ d, name, at }) => {
  const f = useF(), k = pr(f, at, at + 12); return <AbsoluteFill style={{ background: C.ink, opacity: leave(f, d + 9) }}><div style={{ position: 'absolute', left: 360, right: 360, top: 480, borderBottom: `2px solid ${hair}`, paddingBottom: 26 }}><div style={{ ...label(92), fontWeight: 600, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>{name}</div></div></AbsoluteFill>; };
export const Limit: React.FC<{ d: number; at: number }> = ({ d, at }) => {
  const f = useF(), k = pr(f, 0, at, E.cam); return <AbsoluteFill style={{ background: C.ink, opacity: leave(f, d + 9) }}><div style={{ position: 'absolute', left: 0, top: 520, height: 14, width: W, background: C.cream, transformOrigin: 'left', transform: `scaleX(${k})` }} /><div style={{ position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center' }}><Rise at={at} dur={12} style={poster(190)}>Limit</Rise></div>
    {[0, 1, 2, 3].map((i) => { const q = pr(f, at + 8 + i * 7, at + 24 + i * 7, E.cam); return <div key={i} style={{ position: 'absolute', left: 420 + i * 300, top: 900 - q * 330, width: 150, height: 62, background: C.gold, opacity: 0.9 * pr(f, at + 8 + i * 7, at + 12 + i * 7) }} />; })}</AbsoluteFill>; };
/** chat bubbles without words stack up */
export const Bubbles: React.FC<{ d: number; ats: number[] }> = ({ d, ats }) => {
  const f = useF(), up = ats.reduce((s, a, i) => s + (i >= 5 ? pr(f, a, a + 10) : 0), 0);
  return <AbsoluteFill style={{ background: C.ink, opacity: leave(f, d + 9) }}>{ats.map((a, i) => { const k = pr(f, a, a + 10), w = [760, 560, 900, 640, 820, 500, 700, 880][i % 8]; return <div key={i} style={{ position: 'absolute', left: 420, top: 130 + (i - up) * 168, width: w, height: 128, background: i % 2 ? 'rgba(224,169,62,0.92)' : C.gold, opacity: k * (i - up < -0.2 ? 0 : 1), transform: `translateX(${(1 - k) * -60}px)` }}>{[0.72, 0.46].map((q, j) => <div key={j} style={{ position: 'absolute', left: 34, top: 36 + j * 34, width: w * q - 40, height: 14, background: ink(0.55) }} />)}</div>; })}</AbsoluteFill>; };
export const StreamGone: React.FC<{ d: number; dateAt: number; goneAt: number }> = ({ d, dateAt, goneAt }) => {
  const f = useF(), g = f >= goneAt, X = 330, Y = 96, w = 1260, h = 709; void d; // the picture underneath shows through the window until it vanishes in one frame
  return <AbsoluteFill><div style={{ position: 'absolute', left: 0, top: 0, width: W, height: Y, background: C.ink }} /><div style={{ position: 'absolute', left: 0, top: Y + h, width: W, bottom: 0, background: C.ink }} /><div style={{ position: 'absolute', left: 0, top: Y, width: X, height: h, background: C.ink }} /><div style={{ position: 'absolute', left: X + w, top: Y, right: 0, height: h, background: C.ink }} />
    <div style={{ position: 'absolute', left: X, top: Y, width: w, height: h, background: g ? '#B9B6AE' : undefined, boxShadow: `inset 0 0 0 3px ${C.cream}` }} />
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 86, textAlign: 'center' }}><Rise at={dateAt} dur={14} style={poster(110)}>February 7, 2023</Rise></div></AbsoluteFill>; };
export const Track: React.FC<{ d: number }> = ({ d }) => {
  const f = useF(), x = mix(pr(f, 0, d, (q) => q), 80, -260), n = pr(f, 4, d - 6, E.cam) * 6; return <AbsoluteFill style={{ background: C.ink }}><div style={{ position: 'absolute', left: 0, top: 0, transform: `translateX(${x}px)` }}><div style={{ position: 'absolute', left: 130, top: 716, width: 2500, height: 8, background: hair }} /><div style={{ position: 'absolute', left: 130, top: 716, width: 2500, height: 8, background: C.gold, transformOrigin: 'left', transform: `scaleX(${(n * 300) / 2500})` }} />
    {[...Array(9)].map((_, i) => <div key={i} style={{ position: 'absolute', left: 130 + i * 300, top: 380, width: 250, height: 290, border: `3px solid ${i < n ? C.gold : hair}`, background: i < n ? 'rgba(224,169,62,0.22)' : 'rgba(242,237,226,0.05)' }}><div style={{ position: 'absolute', left: 85, top: 105, width: 80, height: 80, background: i < n ? C.gold : hair, transform: 'rotate(45deg)' }} /></div>)}</div></AbsoluteFill>; };
/** a video call window with the camera off */
export const CallOff: React.FC<{ d: number }> = ({ d }) => { const f = useF(), k = pr(f, 0, 14); return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side="full" o={k} /><div style={{ position: 'absolute', left: 460, top: 190, width: 1000, height: 620, background: '#1C1E23', border: `2px solid ${hair}`, opacity: k, transform: `scale(${mix(k, 0.96, 1)})` }}><div style={{ position: 'absolute', left: 395, top: 175, width: 210, height: 210, borderRadius: 105, background: '#8E8C86' }} /><div style={{ position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', ...label(34) }}>Camera off</div></div></AbsoluteFill>; };
/** the picture goes dark block by block */
export const BlockDark: React.FC<{ d: number }> = ({ d }) => { const f = useF(), s = 120; return <AbsoluteFill>{[...Array(16 * 9)].map((_, i) => { const r = ((i * 73 + 41) % 144) / 144, on = f >= 14 + r * (d - 26); return <div key={i} style={{ position: 'absolute', left: (i % 16) * s, top: Math.floor(i / 16) * s, width: s + 1, height: s + 1, background: C.ink, opacity: on ? 1 : 0 }} />; })}</AbsoluteFill>; };
export const FadeDark: React.FC<{ d: number; at: number }> = ({ d, at }) => <AbsoluteFill style={{ background: C.ink, opacity: pr(useF(), at, d - 2, E.cam) }} />;

/** pic 167: a drawer slides shut over a wig. No words. */
export const Drawer: React.FC<{ d: number }> = ({ d }) => {
  const f = useF(), k = pr(f, 14, 36, E.cam), op = 1 - k; void d;            // op 1 = pulled out, 0 = shut
  const L = 430, R = 1490, top = 330, fh = 300, dy = 330 * op, g = 46 * op, fy = top + dy;   // the front comes down and a little wider when it is out
  const st = { fill: 'none', stroke: C.cream, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  return <AbsoluteFill style={{ background: C.ink }}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
    <defs><clipPath id="well"><path d={`M${L} ${top} H${R} L${R + g} ${fy} H${L - g} Z`} /></clipPath></defs>
    <rect x={L - 70} y={top - 110} width={R - L + 140} height={fh + 190} fill="#17191E" stroke={C.cream} strokeWidth={5} />
    <path d={`M${L - 70} ${top - 40} H${R + 70}`} {...st} strokeWidth={3} opacity={0.5} />
    <path d={`M${L} ${top} H${R} L${R + g} ${fy} H${L - g} Z`} fill="#08090B" stroke={C.cream} strokeWidth={4} />
    <g clipPath="url(#well)"><g transform={`translate(960 ${top + 30 - 250 * k})`}>
      <path d="M0 0 C-150 -4 -215 60 -235 140 C-255 205 -330 215 -345 268 C-270 292 -190 282 -140 244 C-128 200 -120 150 -84 118 C-40 134 40 134 84 118 C120 150 128 200 140 244 C190 282 270 292 345 268 C330 215 255 205 235 140 C215 60 150 -4 0 0 Z" fill="#6B4A35" stroke={C.cream} strokeWidth={4} />
      {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M4 6 C70 20 150 60 172 150 C184 214 240 240 300 262" {...st} strokeWidth={3} opacity={0.55} /><path d="M6 14 C56 40 110 76 132 130 C146 190 170 232 214 262" {...st} strokeWidth={3} opacity={0.55} /><path d="M4 30 C30 60 50 90 60 122" {...st} strokeWidth={3} opacity={0.55} /></g>)}
    </g></g>
    <rect x={L - g} y={fy} width={R - L + 2 * g} height={fh} fill="#23262D" stroke={C.cream} strokeWidth={5} />
    <rect x={L - g + 34} y={fy + 34} width={R - L + 2 * g - 68} height={fh - 68} {...st} strokeWidth={2} opacity={0.4} />
    <rect x={880} y={fy + fh / 2 - 14} width={160} height={28} rx={14} fill={C.cream} />
  </svg></AbsoluteFill>; };
