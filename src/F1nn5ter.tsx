// F1NN5TER. Everything is placed by f1_props.json (tools/f1_build.py), built from timeline.json, vo_words.json and the slot map.
import React from 'react';
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, E, H, W } from './theme';
import { ensureFonts } from './fonts';
import { pr } from './kit';
import * as P from './pieces';
import * as G from './graphics';
ensureFonts();
export type Shot = { from: number; dur: number; file: string | null; type: 'video' | 'photo' | 'card'; lead: number; focus: [number, number]; mode?: 'cover' | 'frame'; dir?: number };
type A = { file: string; from: number; dur: number };
export type Props = { totalF: number; vo: A[]; bed: A[]; scenes: { id: string; from: number; dur: number }[]; shots: Shot[]; overlays: { kind: string; from: number; dur: number; props: any }[]; transitions: number[] };
const KIND: Record<string, React.FC<any>> = {
  word: P.PosterWord, num: P.BigNumber, name: P.NameTag, quote: P.QuoteCard, pair: P.Pair, date: P.DateCard, wordmark: P.Wordmark,
  userbox: G.UserBox, ledger: G.Ledger, ledgerfull: G.LedgerFull, popups: G.Popups, found: G.HalfFound, pushed: G.HalfPushed, two: G.TwoCards, subs: G.SubCounter, year: G.YearGrid, dots: G.Dots, split: G.Split, no: G.BigNo,
  lost: G.LoginLost, poll: G.Poll, goal: G.GoalBar, chat: G.ChatLine, limit: G.Limit, bubbles: G.Bubbles, gone: G.StreamGone, track: G.Track, calloff: G.CallOff, blocks: G.BlockDark, dark: G.FadeDark, drawer: G.Drawer,
};
const Photo: React.FC<{ s: Shot }> = ({ s }) => {
  const k = interpolate(useCurrentFrame(), [0, s.dur], [0, 1], { extrapolateRight: 'clamp' }), z = (s.dir ?? 1) > 0 ? 1 + 0.05 * k : 1.05 - 0.05 * k, o = `${s.focus[0]}% ${s.focus[1]}%`;
  if (s.mode === 'frame') return <AbsoluteFill style={{ background: C.ink, alignItems: 'center', justifyContent: 'center' }}><Img src={staticFile(s.file!)} style={{ maxWidth: 1560, maxHeight: 900, border: `4px solid ${C.cream}`, transform: `scale(${z})` }} /></AbsoluteFill>;
  return <AbsoluteFill style={{ background: C.ink }}><Img src={staticFile(s.file!)} style={{ width: W, height: H, objectFit: 'cover', objectPosition: o, transform: `scale(${z})`, transformOrigin: o }} /></AbsoluteFill>;
};
/** 0 blocks closing, 1 a page of the ledger, 2 a door edge wiping past, 3 a dip to ink. 14 frames over the cut. */
const Transition: React.FC<{ k: number }> = ({ k }) => {
  const f = useCurrentFrame(), a = pr(f, 0, 7, E.out), b = pr(f, 7, 14, E.in);
  if (k === 3) return <AbsoluteFill style={{ background: C.ink, opacity: f < 7 ? a : 1 - b }} />;
  if (k === 0) return <AbsoluteFill>{[...Array(16 * 9)].map((_, i) => { const x = i % 16, y = Math.floor(i / 16), r = ((i * 73 + 41) % 144) / 144, on = f < 7 ? r < (f + 1) / 7 : r > (f - 6) / 7; return on ? <div key={i} style={{ position: 'absolute', left: x * 120, top: y * 120, width: 121, height: 121, background: C.ink }} /> : null; })}</AbsoluteFill>;
  if (k === 1) return <AbsoluteFill style={{ background: C.cream, transform: `translateX(${f < 7 ? W * (1 - a) : -W * 1.02 * b}px)` }}><div style={{ position: 'absolute', left: W / 2, top: 0, bottom: 0, width: 2, background: 'rgba(14,15,18,0.35)' }} />{[...Array(9)].map((_, i) => <div key={i} style={{ position: 'absolute', left: 60, right: 60, top: 120 + i * 110, height: 2, background: 'rgba(14,15,18,0.2)' }} />)}</AbsoluteFill>;
  const x = f < 7 ? -W * (1 - a) : W * 1.04 * b;
  return <AbsoluteFill style={{ background: '#1A1C21', transform: `translateX(${x}px)` }}><div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 14, background: C.gold }} /><div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 14, background: C.gold }} /></AbsoluteFill>;
};
export const F1nn5ter: React.FC<Props> = ({ vo, bed, scenes, shots, overlays, transitions }) => (
  <AbsoluteFill style={{ background: C.ink }}>
    {shots.map((s, i) => <Sequence key={`s${i}`} from={s.from} durationInFrames={s.dur} premountFor={30}>
      {s.type === 'video' ? <OffthreadVideo src={staticFile(s.file!)} muted startFrom={s.lead} style={{ width: W, height: H, objectFit: 'cover' }} /> : s.type === 'photo' ? <Photo s={s} /> : <AbsoluteFill style={{ background: C.ink }} />}</Sequence>)}
    {overlays.map((o, i) => { const X = KIND[o.kind]; if (!X) throw new Error(`unknown overlay ${o.kind}`); return <Sequence key={`o${i}`} from={o.from} durationInFrames={o.dur}><X {...o.props} d={o.dur} /></Sequence>; })}
    {scenes.slice(1).map((s, i) => <Sequence key={`t${i}`} from={s.from - 7} durationInFrames={14}><Transition k={transitions[i]} /></Sequence>)}
    {vo.map((a, i) => <Sequence key={`v${i}`} from={a.from} durationInFrames={a.dur}><Audio src={staticFile(a.file)} /></Sequence>)}
    {bed.map((a, i) => <Sequence key={`b${i}`} from={a.from} durationInFrames={a.dur}><Audio src={staticFile(a.file)} /></Sequence>)}
  </AbsoluteFill>);
