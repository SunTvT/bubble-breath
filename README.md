# bubble-core

心理放松 App 的气泡呼吸插件。四轮累积吸气，末轮撑破，内部彩光逸散。

**不是游戏。** 无失败态、无计分、无倒计时、不催人。

## 现状

P0 已完成：参数层、类型层、阶段表、自检页。尚无渲染。

## 运行

无需构建、无需安装依赖：

```bash
npx --yes serve . -l 4173
# 打开 http://localhost:4173/demo/inspect.html
```

或直接用浏览器打开 `demo/inspect.html`（部分浏览器对 `file://` 的 ES module 有限制，用本地静态服务器最稳）。

## 目录

```
SPEC.md              唯一事实来源，改需求先改这里
AGENTS.md            给 AI 协作代理的仓库约定
src/config.js        全部数值，只允许在这里定义一次
src/types.js         Phase 枚举与 JSDoc 类型
src/index.js         对外入口
demo/inspect.html    P0 自检页，零构建
reference/           P0 前的交互原型，仅作视觉参考，不参与构建
```

## 类型检查

源码是 `.js` + JSDoc，用 tsc 的 `checkJs` 做类型校验，不产出任何文件：

```bash
npm i && npm run check
```

## 接入

```js
import { BubbleBreath } from './src/index.js';

const instance = new BubbleBreath(el, { rounds: 4, haptics: true });
instance.start();
// 页面销毁前务必：
instance.destroy();
```

P0 阶段 `BubbleBreath` 尚未实现，以上为 P6 完成后的目标形态。

## 关键约束

- 零运行时依赖
- demo 必须零构建可运行
- 所有时长与视觉参数只能在 `config.js` 定义
- 破开后 500 ms 内不得产生任何视觉或音频事件
