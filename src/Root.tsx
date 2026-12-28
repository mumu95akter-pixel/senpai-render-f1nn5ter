import React from 'react';
import { Composition } from 'remotion';
import { F1nn5ter, Props } from './F1nn5ter';
import props from './f1_props.json';
export const F1Root: React.FC = () => (
  <Composition id="F1nn5ter" component={F1nn5ter as any} durationInFrames={(props as any).totalF} fps={30} width={1920} height={1080} defaultProps={props as unknown as Props}
    calculateMetadata={({ props: p }: any) => ({ durationInFrames: p.totalF })} />
);
