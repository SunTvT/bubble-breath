# AGENTS.md — 本仓库的协作约定

给在此仓库工作的所有 AI 编码代理。开工前必须读完本文件与 `SPEC.md`。

## 事实来源顺序

1. `SPEC.md` — 需求、参数、状态机、验收标准。**与任何代码冲突时以它为准。**
2. `src/config.js` — 参数默认值。SPEC 的数值只在这里落地一次。
3. `reference/prototype.html` — 视觉参考，不是代码来源。可以看效果，不要复制它的实现。

## 三条硬规则

1. **一次只做一个 PR，只做被要求的那一件事。** 不要顺手补别的模块，不要"顺便优化一下"。
2. **禁止重构已合并的代码。** 如果发现旧代码有问题，先在回复里指出来，等确认；不要自行修改。
3. **禁止内联数值。** 任何时长、半径比例、色相、音量、震动时长，必须从 `config.js` 取。若需要新参数，先加进 config 和 SPEC，再使用。

## 代码风格

- 原生 ES module，`.js` 后缀，import 必须带扩展名
- 类型用 JSDoc 注释，不用 `.ts`（因为 demo 要求零构建）
- 不使用可选链之外的现代语法糖时特别注意：目标环境是 WebView，按 ES2020 写
- 不使用 `class` 之外的继承；不用装饰器；不用私有 `#field`（WebView 兼容性）
- 循环渲染内不得创建新对象（对象池），不得调用 `createRadialGradient` 超过 `CONFIG.render.maxGradientsPerFrame`
- 注释写"为什么"，不写"是什么"

## 每次提交前自检

- `node --check` 对所有改动的 `.js` 通过
- 打开 `demo/` 下对应页面无 console 报错
- 不是 `not implemented` 占位，未完成的先做可运行的降级版本并在回复中说明
- 提交信息格式：`feat(p1): state machine + ball outline`

## 回复格式

完成一个 PR 后，用这个结构回复，不要省略：

```
## 本次做了什么
（一句话）

## 改动文件
- src/xxx.js — 做了什么

## 如何验证
（可被人类照着执行的步骤，不要写"应该可以"）

## 未完成 / 已知问题
（如果无，写"无"）
```

不要汇报"已实现"，除非 `如何验证` 那一节能被独立复现。

## 绝对不要做

- 引入第三方运行时依赖（devDependencies 仅限 typescript）
- 把工程改成需要构建才能预览的形态
- 添加 SPEC 之外的元素：彩虹色、星星、emoji、贴图、光斑素材
- 使用 `setInterval` 驱动动画（统一用 `requestAnimationFrame`）
- 在 `destroy()` 之外的位置持有 `AudioContext` 或 rAF id
