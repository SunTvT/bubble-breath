/**
 * bubble-core 入口。
 *
 * P0 只导出配置与类型。P1 起在这里追加 BubbleBreath 类。
 */

import { CONFIG, BASE } from './config.js';
import { Phase } from './types.js';

export { CONFIG, BASE, Phase };

/**
 * 把 SPEC 的默认值合并为用户选项，并做边界收敛。
 * P0 只处理 P0 需要的部分；P1 补 speed / reducedMotion 的运行时行为。
 *
 * @param {import('./types.js').BubbleBreathOptions} [options]
 */
export function resolveOptions(options) {
  var o = options || {};
  var rounds = CONFIG.roundsSupported.indexOf(o.rounds) >= 0 ? o.rounds : CONFIG.rounds;
  return {
    rounds: rounds,
    speed: typeof o.speed === 'number' && o.speed > 0 ? o.speed : CONFIG.speed,
    audio: o.audio !== false,
    haptics: o.haptics !== false,
    reducedMotion: typeof o.reducedMotion === 'boolean'
      ? o.reducedMotion
      : typeof window !== 'undefined'
        && typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    onPhase: typeof o.onPhase === 'function' ? o.onPhase : null,
    onComplete: typeof o.onComplete === 'function' ? o.onComplete : null
  };
}

/**
 * 按轮数截取阶段表。3 轮模式去掉第 3 轮（变薄 · 渗漏），
 * 保留第 1、2 轮与最后一轮（原本的轮 4 顶上来）。
 * @param {3|4} rounds
 */
export function phaseTable(rounds) {
  var idxs = rounds === 3 ? [0, 1, 3] : [0, 1, 2, 3];
  return idxs.map(function (i) {
    return {
      inhale: CONFIG.timing.inhale[i],
      radiusFrom: CONFIG.geometry.radius[i].from,
      radiusTo: CONFIG.geometry.radius[i].to,
      glowFrom: CONFIG.glow.range[i].from,
      glowTo: CONFIG.glow.range[i].to,
      toneIndex: i,
      isLast: i === 3
    };
  });
}
