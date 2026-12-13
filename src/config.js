/**
 * 唯一参数来源。SPEC.md 第 2/4/5/6/7/9 节的全部数值都在这里定义一次。
 * 禁止在其他文件内联任何时长、半径比例、色值、音量、震动时长。
 */

/** 半径基准 = min(canvasW, canvasH)。所有 radius 均为该基准的倍数。 */
export const BASE = 'min(width, height)';

export const CONFIG = Object.freeze({
  rounds: 4,
  roundsSupported: [3, 4],
  speed: 1,

  timing: Object.freeze({
    inhale: [5000, 4500, 4000, 3800],
    exhaleCue: 2500,
    breakWipe: 100,
    breakStill: 500,
    longExhale: 8000,
    settle: 2000,
    idleBreathPeriod: 10000,
    idleBreathAmplitude: 0.02
  }),

  geometry: Object.freeze({
    vertices: 96,
    radius: [
      { from: 0.120, to: 0.190 },
      { from: 0.178, to: 0.256 },
      { from: 0.242, to: 0.328 },
      { from: 0.312, to: 0.406 }
    ],
    exhaleRecoil: 0.88
  }),

  tone: Object.freeze({
    stops: [
      { h: 205, s: 20, l: 56 },
      { h: 184, s: 42, l: 52 },
      { h: 162, s: 36, l: 54 },
      { h: 38, s: 58, l: 58 }
    ],
    blendToNext: 0.55,
    readySaturationScale: 0.75,
    readyLightness: 54,
    settleLightness: 54
  }),

  glow: Object.freeze({
    range: [
      { from: 0.00, to: 0.12 },
      { from: 0.10, to: 0.42 },
      { from: 0.36, to: 0.68 },
      { from: 0.62, to: 1.00 }
    ],
    lightCount: 16,
    lightPoolMax: 18,
    haloScale: 1.7,
    haloGrow: 0.5,
    beamWidthRatio: 0.006,
    beamWidthMin: 0.6
  }),

  thin: Object.freeze({
    strokeWidthFrom: 1.25,
    strokeWidthTo: 0.70,
    highlightFrom: 0.62,
    highlightTo: 0.87,
    innerShellAlphaMax: 0.55,
    innerShellDash: [3, 5],
    innerShellWidth: 0.5,
    edgeLightLift: 12,
    edgeLightBase: 6
  }),

  ellipse: Object.freeze({
    perRound: [0, 0, 0.014, 0.030],
    roundTwoGrowth: 0.012,
    axisBias: 0.55
  }),

  bulge: Object.freeze({
    startProgress: 0.36,
    countMin: 2,
    countMax: 7,
    ampMin: 0.040,
    ampMax: 0.095,
    sigma: 0.26
  }),

  boil: Object.freeze({
    startProgress: 0.78,
    amp: 0.030,
    harmonics: [9, 15, 23],
    weights: [0.6, 0.4, 0.25],
    speed: 0.024
  }),

  crack: Object.freeze({
    startProgress: 0.40,
    max: 12,
    segments: 3,
    lengthRatio: 0.155,
    lengthJitter: 0.7,
    angleJitter: 0.7,
    hue: 46,
    saturation: 78,
    lightness: 90,
    widthFrom: 0.8,
    widthTo: 1.95,
    alphaBase: 0.28,
    alphaGain: 0.52
  }),

  leak: Object.freeze({
    angleSeed: 4.4,
    glowRadiusRatio: 0.14,
    strands: [2, 3],
    strandLength: [0.10, 0.20],
    strandSway: 0.12,
    hue: 46,
    saturation: 78,
    lightness: 90,
    alpha: 0.50
  }),

  breakFx: Object.freeze({
    sparkCount: 78,
    shardCount: 18,
    warmRatio: 0.16,
    warmHue: [34, 50],
    coolHue: [168, 284],
    warmSaturation: 62,
    coolSaturation: [44, 70],
    sparkSpeed: [0.6, 4.0],
    sparkRadius: [0.8, 3.2],
    sparkDecay: [0.0016, 0.0038],
    sparkDrag: 0.988,
    sparkRiseBias: 0.006,
    spreadAngle: 1.7,
    shardSpeedY: [0.25, 1.15],
    shardDecay: [0.00022, 0.00052],
    shardHue: 200,
    shardSaturation: 26,
    shardLightness: 62,
    shardAlpha: 0.30
  }),

  bright: Object.freeze({
    gain: 0.085,
    cap: 0.30,
    decay: 0.00022,
    followLerp: 0.0016,
    peak: [96, 138, 178],
    mid: [70, 108, 146]
  }),

  audio: Object.freeze({
    master: 0.85,
    reverbSeconds: 1.2,
    reverbDecay: 2.1,
    reverbSend: 0.7,
    droneBaseHz: 55,
    droneStepHz: 6,
    droneGainMax: 0.11,
    overtoneRatio: 3.02,
    overtoneGainScale: 0.055,
    droneGlide: 0.6,
    gainGlide: 0.18,
    breakTone: { freqFrom: 130, freqTo: 42, gain: 0.24, duration: 0.55 },
    breakNoise: { bandpass: 3400, q: 1.1, gain: 0.30, duration: 0.24 },
    tick: { freqFrom: 196, freqTo: 120, gain: 0.035, duration: 0.13, lowpass: 900 },
    tickGapEarly: 900,
    tickGapLate: 560
  }),

  haptics: Object.freeze({
    inhalePulse: 13,
    inhaleEvery: 70,
    release: 24,
    break: 46
  }),

  copy: Object.freeze({
    ready: [
      '按住屏幕，慢慢吸',
      '再按住，吸第二口',
      '第三口，让它更薄',
      '最后一口气，按住'
    ],
    hold: [
      '松开手指，呼——',
      '松开，呼——',
      '松开，呼——',
      ''
    ],
    lastInhaleTail: '快满了',
    lastInhaleThreshold: 0.62,
    breaking: '呼——'
  }),

  render: Object.freeze({
    dprMax: 2,
    maxParticles: 120,
    maxGradientsPerFrame: 40,
    backgroundColor: '#070B12',
    frameDeltaCap: 64
  })
});

/**
 * Object.freeze 只冻结一层，数组和嵌套对象仍可被实现层改写。
 * 这里补一次深冻结，"参数只能在 config 定义" 这条约束才成立。
 * @param {any} value
 * @returns {any}
 */
function deepFreeze(value) {
  if (value && typeof value === 'object') {
    Object.getOwnPropertyNames(value).forEach(function (key) {
      deepFreeze(value[key]);
    });
    Object.freeze(value);
  }
  return value;
}

deepFreeze(CONFIG);
