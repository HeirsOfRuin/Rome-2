// The master palette (DESIGN §11): every scene image is snapped to these colours by tools/art.ts.
// It sits inside Caeruleum: Egyptian blue and bronze carry the period colour, marble and limestone
// are the light, iron grey, ochre, olive and a cold Channel grey-green for Britain, the warmer dust
// of the East for the postings, and madder red kept for tunics and shields.
// Append only: a converted image stores colours, not indices, but a renderer's ramps read the order.
// Settled at calibration (2026-12-10) on the first three images: title, prologue_rhine, channel_beach.

export const MASTER = [
  // iron, cool grey, dark to light
  '#14181c', '#1d2329', '#283038', '#36404a', '#48535e', '#5e6a75', '#77838d', '#939ea6', '#b3bcc1', '#d3d8da',
  // marble and limestone
  '#9e9684', '#bdb6a5', '#d8d4c8', '#ecebe6', '#f8f7f3',
  // Egyptian blue
  '#0f2a3d', '#163f5a', '#1f5f86', '#3a7da6', '#6fa3c4', '#a9c9dc',
  // bronze
  '#3e2c14', '#5e4520', '#84622e', '#a8833f', '#c9a55e', '#e3c98c',
  // ochre and the dust of the East
  '#6b4a24', '#946a35', '#b98d4f', '#d4b073', '#e8d3a4',
  // madder red: tunics and shields
  '#3a1510', '#5e2118', '#86301f', '#a8432b', '#c66245',
  // olive and grass
  '#262b1a', '#3a4226', '#535e34', '#727d48', '#959e66', '#b8bc8c',
  // the Channel: sea, mist and wet ground, grey-green
  '#2b3a3a', '#425654', '#61766f', '#879a90', '#b0bfb4', '#d4ddd4',
  // earth and timber
  '#1f1712', '#33261b', '#4d3a29', '#6c533a', '#8f7353',
  // skin
  '#5c3d2e', '#8c624a', '#b7896a', '#d9b090',
  // dawn and fire
  '#c9785a', '#e8935a', '#f0b66a', '#f6d9a4',
] as const;
