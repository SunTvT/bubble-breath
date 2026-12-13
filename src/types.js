/**
 * 类型定义与常量枚举。运行时无逻辑，只有 JSDoc 与冻结对象。
 */

/**
 * @typedef {'ready'|'inhale'|'hold'|'exhale'|'breaking'|'long'|'settle'} Phase
 */

/**
 * 状态枚举。纯 JS 无 enum，用冻结对象代替。
 * 使用方式：Phase.READY
 */
export const Phase = Object.freeze({
  READY: 'ready',
  INHALE: 'inhale',
  HOLD: 'hold',
  EXHALE: 'exhale',
  BREAKING: 'breaking',
  LONG: 'long',
  SETTLE: 'settle'
});

/**
 * @typedef {Object} BubbleBreathOptions
 * @property {3|4} [rounds]            轮数，默认 4
 * @property {number} [speed]           全部时长倍率，默认 1
 * @property {boolean} [audio]          是否启用音频，默认 true
 * @property {boolean} [haptics]        是否启用触觉，默认 true
 * @property {boolean} [reducedMotion]  减弱动效，默认跟随 prefers-reduced-motion
 * @property {(phase: Phase, round: number) => void} [onPhase]
 * @property {() => void} [onComplete]
 */

/**
 * 内部状态。所有可变量集中在这里，避免散落在渲染函数中。
 * @typedef {Object} BreathState
 * @property {Phase} phase
 * @property {number} round          当前第几轮，0 起
 * @property {number} elapsed        当前 phase 已过毫秒（已乘 speed）
 * @property {boolean} held          指针是否按下
 * @property {number} tension        0-1，跨轮累积的压力，用于 UI/调试
 * @property {number} bright         背景亮度 0-1
 * @property {number} brightTarget
 */

/**
 * 阶段时序解析结果。
 * @typedef {Object} PhaseTiming
 * @property {number} inhaleMs
 * @property {number} exhaleCueMs
 * @property {number} breakWipeMs
 * @property {number} breakStillMs
 * @property {number} longExhaleMs
 * @property {number} settleMs
 */
