// Words, numbers, names, quotes: the plain text pieces. Everything arrives on a spoken word.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, E, M, T, W, label, poster, quote } from './theme';
import { Col, Rise, Rule, Scrim, Side, Small, Spoken, Strike, Word, leave, pr, useF } from './kit';

export const PosterWord: React.FC<{ d: number; text: string[]; side?: Side; size?: number; y?: number; c?: string; sub?: string; ats?: number[]; scrim?: number; w?: number }> =
  ({ d, text, side = 'left', size = 190, y = 0.5, c = C.cream, sub, ats, scrim = 1, w }) => {
    const f = useF();
    return (
      <AbsoluteFill style={{ opacity: leave(f, d) }}>
        {scrim > 0 && <Scrim side={side === 'center' ? 'full' : side} o={scrim * pr(f, 0, 12)} />}
        <Col side={side} y={y} w={w ?? (side === 'center' ? W - 2 * M : 860)}>
          {text.map((t, i) => <Rise key={i} at={ats ? ats[i] : i * 4} dur={13} style={poster(size, c)}>{t}</Rise>)}
          {sub && <Small at={(ats ? ats[ats.length - 1] : 0) + 8} style={{ marginTop: 18 }} size={36}>{sub}</Small>}
        </Col>
      </AbsoluteFill>);
  };
const Digit: React.FC<{ n: number; at: number; size: number; still?: boolean }> = ({ n, at, size, still }) => {
  const k = still ? 1 : pr(useF(), at, at + 16, E.in), h = size * 1.2;
  return (
    <span style={{ display: 'inline-block', height: h, overflow: 'hidden', verticalAlign: 'top' }}>
      <span style={{ display: 'block', transform: `translateY(${-(n + 2) * h * k}px)` }}>
        {Array.from({ length: n + 3 }, (_, i) => <span key={i} style={{ display: 'block', height: h, lineHeight: `${h}px`, textAlign: 'center' }}>{(i + 8) % 10}</span>)}
      </span>
    </span>);
};
/** G2: digits roll and stop dead. `still`: it simply stands there */
export const BigNumber: React.FC<{ d: number; value: string; side?: Side; size?: number; y?: number; below?: string; above?: string; scrim?: number; still?: boolean; c?: string; at?: number }> =
  ({ d, value, side = 'left', size = 210, y = 0.5, below, above, scrim = 1, still, c = C.gold, at = 0 }) => {
    const f = useF(); let n = 0;
    return (
      <AbsoluteFill style={{ opacity: leave(f, d) * (still ? pr(f, 0, 14) : 1) }}>
        {scrim > 0 && <Scrim side={side === 'center' ? 'full' : side} o={scrim * pr(f, 0, 12)} />}
        <Col side={side} y={y} w={side === 'center' ? W - 2 * M : 1100}>
          {above && <Small size={36} style={{ marginBottom: 4 }}>{above}</Small>}
          <div style={{ ...poster(size, c), lineHeight: 1.2, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
            {value.split('').map((ch, i) => /\d/.test(ch) ? <Digit key={i} n={+ch} at={at + n++ * 1.2} size={size} still={still} /> : <span key={i} style={{ display: 'inline-block', height: size * 1.2, lineHeight: `${size * 1.2}px`, verticalAlign: 'top', whiteSpace: 'pre', opacity: still ? 1 : pr(f, at, at + 8) }}>{ch}</span>)}
          </div>
          {below && <Small at={at + 8} size={36} style={{ marginTop: 2 }}>{below}</Small>}
        </Col>
      </AbsoluteFill>);
  };
/** a thin line, the name. No box. */
export const NameTag: React.FC<{ d: number; name: string; fact?: string; side?: Side }> = ({ d, name, fact, side = 'left' }) => {
  const f = useF();
  return (
    <AbsoluteFill style={{ opacity: leave(f, d) }}>
      <Scrim side="bottom" o={0.85 * pr(f, 0, 12)} />
      <div style={{ position: 'absolute', bottom: M, ...(side === 'right' ? { right: M, width: 620 } : { left: M, width: 900 }) }}>
        <Rule w={140} k={pr(f, 0, 14)} c={C.cream} style={{ marginBottom: 18 }} />
        <Rise at={2} dur={12} style={poster(72)}>{name}</Rise>
        {fact && <Small at={6} size={32} style={{ marginTop: 6 }}>{fact}</Small>}
      </div>
    </AbsoluteFill>);
};
/** his face on one side, his words on the other. `line`: index of the word that gets a thin line under it */
export const QuoteCard: React.FC<{ d: number; words: Word[]; side?: Side; size?: number; w?: number; y?: number; solid?: boolean; line?: number; lineAt?: number; hold?: boolean }> = ({ d: d0, hold, words, side = 'left', size = 92, w = 820, y = 0.5, solid, line, lineAt = 0 }) => {
  const f = useF(), d = hold ? d0 + 60 : d0;
  return (
    <AbsoluteFill style={{ opacity: solid ? 1 : leave(f, d) }}>
      {solid ? <AbsoluteFill style={{ background: C.ink }} /> : <Scrim side={side} o={pr(f, 0, 14)} />}
      <Col side={side} w={w} y={y} style={{ opacity: leave(f, d) }}>
        {line === undefined ? <Spoken words={words} style={quote(size)} /> :
          <div style={{ ...quote(size), whiteSpace: 'nowrap' }}>{words.map((x, i) => { const k = pr(f, x.f - 2, x.f + 9); return (
            <span key={i} style={{ position: 'relative', display: 'inline-block', opacity: k, transform: `translateY(${(1 - k) * 14}px)`, marginRight: '0.26em' }}>{x.t}
              {i === line && <span style={{ position: 'absolute', left: 0, right: 0, bottom: -4, height: 4, background: C.cream, transformOrigin: 'left', transform: `scaleX(${pr(f, lineAt, lineAt + 14, E.cam)})` }} />}</span>); })}</div>}
      </Col>
    </AbsoluteFill>);
};
/** FACE on one side, VOICE on the other */
export const Pair: React.FC<{ d: number; a: string; b: string; bAt: number }> = ({ d, a, b, bAt }) => {
  const f = useF();
  return (
    <AbsoluteFill style={{ opacity: leave(f, d) }}>
      <Scrim side="bottom" o={0.95 * pr(f, 0, 10)} />
      <div style={{ position: 'absolute', left: M, bottom: M - 20, width: 700 }}><Rise dur={12} style={poster(170)}>{a}</Rise></div>
      <div style={{ position: 'absolute', right: M, bottom: M - 20, width: 700, textAlign: 'right' }}><Rise at={bAt} dur={12} style={poster(170)}>{b}</Rise></div>
    </AbsoluteFill>);
};
export const DateCard: React.FC<{ d: number; date: string; sub: string; subAt: number }> = ({ d, date, sub, subAt }) => {
  const f = useF(); void d;
  return <AbsoluteFill style={{ background: C.ink }}><Col side="center" w={W - 2 * M}><Rise style={poster(150)}>{date}</Rise><div style={{ ...label(50), letterSpacing: '0.18em', marginTop: 26, opacity: pr(f, subAt, subAt + 16) }}>{sub}</div></Col></AbsoluteFill>;
};
export const Wordmark: React.FC<{ d: number }> = ({ d }) => {
  const f = useF();
  return <AbsoluteFill style={{ opacity: leave(f, d) }}><Scrim side="bottom" o={0.7} />
    <div style={{ position: 'absolute', left: M, bottom: M }}><Rule w={92} k={pr(f, 0, 14)} c={C.cream} style={{ marginBottom: 16 }} /><Rise at={2} style={{ ...poster(62), letterSpacing: '0.14em' }}>Senpai</Rise></div></AbsoluteFill>;
};
void T; void Strike;
