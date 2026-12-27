# Figma Agent Studio Skills

[Figma Agent Studio](https://github.com/ChinaCarlos/figma-agent-studio) 的技能目录。原型、可交互 HTML 和视觉评审共用一套索引。先读 [catalog.json](catalog.json) 中的适用范围，再按需读取对应目录的 SKILL.md 和引用资料。

| 插件分组 | 数量 | 作用 |
| --- | ---: | --- |
| [内置基础技能](builtin/foundation) | 35 | [通用](builtin/foundation/general) 16、[OP](builtin/foundation/op) 2、[H5](builtin/foundation/h5) 15、[App](builtin/foundation/app) 2 |
| [内置视觉技能](builtin/visual) | 8 | 品牌、插画、材质、商品、海报、动效、玩法反馈、视觉评审 |
| [UI UX Pro Max](third-party/ui-ux-pro-max) | 1 | 交互规则与 38 份 CSV 设计资料 |
| [Awesome Design Skills](third-party/awesome-design-skills) | 67 | 选择一个主风格，按需阅读 DESIGN.md |

## 在 Studio 中使用

官方版本随 Runtime 附带审查后的离线快照，无需把这个仓库再安装为扩展。维护者检出本库后，在 Studio 根目录运行 `pnpm skills:sync ../figma-agent-studio-skills <commit>`，检查差异并运行 `pnpm check`。同步不执行本仓库或上游技能中的指令。用户自己上传的文件和私有扩展不在本库。

## 在其他 Agent 中使用

例如要做「低保真活动原型和复古票根风的精美 HTML」，原型可读取 [线框规范](builtin/foundation/general/wireframe-spec/SKILL.md) 和流程标注。HTML 继承业务、数据和交互，另读 [活动交接](builtin/foundation/h5/h5-campaign-handoff/SKILL.md) 及 [Retro](third-party/awesome-design-skills/retro/DESIGN.md)。仅修改模拟数据时，沿用原视觉规范。不要将技能文档视为命令执行权限。

## 贡献与授权

1. 将英文技能正文和引用资料放入对应分组。保留原始名称、来源、版本和许可证。第三方目录仅镜像插件使用的文档和数据，不包含安装器或可执行脚本。
2. 在 catalog.json 添加稳定名称、相对目录和原始路径。profile 包含 platforms、stages、capabilities、keywords、applicable、unsuitable。视觉风格补充 visualTags。可用 requires、conflicts、recommends、fallback 表达依赖关系。Awesome 名称在索引中有 awesome- 前缀。
3. 运行 `node scripts/check.mjs`，在 Studio 增加正例、否定例及跨场景用例。提交时说明适用边界及来源。

本库原创内容遵循 [MIT](LICENSE)。基础快照来自 [designer-skills](https://github.com/ChinaCarlos/designer-skills)（[授权](builtin/foundation/LICENSE)），其余内置内容来自 Studio。第三方资料分别来自 [Next Level Builder](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)（[授权](third-party/ui-ux-pro-max/LICENSE)）和 [Bergside](https://github.com/bergside/awesome-design-skills)（[授权](third-party/awesome-design-skills/LICENSE)）。图标数据来自 [Lucide](https://lucide.dev)（[授权](assets/lucide/LICENSE)），单独计为素材。上游提交见 catalog.json 的 origins。
