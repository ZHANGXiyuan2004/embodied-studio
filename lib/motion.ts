import type { CSSProperties } from 'react';

// CSS and Motion share one clock for each kind of interaction.
const control = 220;
const reveal = 360;
const page = 480;
const ease: [number, number, number, number] = [0.25, 0.8, 0.3, 1];
const travel: [number, number, number, number] = [0.4, 0, 0.25, 1];

export const controlTransition = { duration: control / 1000, ease };
export const revealTransition = { duration: reveal / 1000, ease: travel };
export const motionVariables = {
  '--control-time': control + 'ms',
  '--reveal-time': reveal + 'ms',
  '--page-time': page + 'ms',
  '--ease-studio': 'cubic-bezier(' + ease.join(',') + ')',
  '--ease-travel': 'cubic-bezier(' + travel.join(',') + ')',
} as CSSProperties;
