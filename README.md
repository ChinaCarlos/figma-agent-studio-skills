# Figma Agent Studio Skills

[Figma Agent Studio](https://github.com/ChinaCarlos/figma-agent-studio) 的技能目录。原型、可交互 HTML 和视觉评审共用一套索引。先读 [catalog.json](catalog.json) 中的适用范围，再按需读取对应目录的 SKILL.md 和引用资料。

| 插件分组 | 数量 | 作用 |
| --- | ---: | --- |
| [内置基础技能](builtin/foundation) | 35 | [通用](builtin/foundation/general) 16、[OP](builtin/foundation/op) 2、[H5](builtin/foundation/h5) 15、[App](builtin/foundation/app) 2 |
| [内置视觉技能](builtin/visual) | 8 | 品牌、插画、材质、商品、海报、动效、玩法反馈、视觉评审 |
| [UI UX Pro Max](third-party/ui-ux-pro-max) | 1 | 交互规则与 38 份 CSV 设计资料 |
| [Awesome Design Skills](third-party/awesome-design-skills) | 67 | 选择一个主风格，按需阅读 DESIGN.md |

## 在 Studio 中使用

Studio 的 Runtime 随包提供上表 111 项技能。首次使用时直接描述需求即可，无需克隆本仓库或重复添加 GitHub 扩展。进入「设置 → Skills」可独立启停四个库，用「技能匹配测试」查看候选和来源。在对话中展开已读取的技能，核对本轮实际使用的版本。

### 怎样更新

1. 连接 Runtime，进入「设置 → Skills」。四个库共用一次 `main` 提交检查，各自与本机使用的完整 Git SHA 比较。检查成功且全部最新时，界面显示七位短哈希，悬停可查看完整值，更新按钮隐藏。
2. 有差异时，在弹窗勾选需要的库并点击「更新所选」，也可在开关旁单独更新。选择「暂不更新」后，可通过「查看可用更新」重新打开弹窗。
3. 新任务使用已安装的版本，运行中的任务保留原版本。检查失败时仍可读取离线技能。检查按仓库提交进行，即使仅修改 README，四个库也可能同时提示更新。

上传的技能和团队私有扩展由用户在本机管理。详细步骤见 [Studio 的 Skills 使用指南](https://github.com/ChinaCarlos/figma-agent-studio/blob/main/docs/skills.md)。

### 维护随包快照

在本仓库执行 `node scripts/check.mjs`，审查改动、许可证并提交。两个仓库位于同一父目录时，在 Studio 根目录执行以下命令。

```bash
pnpm skills:sync ../figma-agent-studio-skills "$(git -C ../figma-agent-studio-skills rev-parse HEAD)"
git diff --stat
pnpm test:skills
pnpm check
```

同步读取指定提交中的文件，工作区未提交的改动不会进入快照。核对 `vendor/studio-skills/catalog.json` 的版本与目标提交一致，检查资源差异，再提交 Studio。同步过程不执行技能脚本。

## 在其他 Agent 中使用

例如要做「低保真活动原型和复古票根风的精美 HTML」，原型可读取 [线框规范](builtin/foundation/general/wireframe-spec/SKILL.md) 和流程标注。HTML 继承业务、数据和交互，另读 [活动交接](builtin/foundation/h5/h5-campaign-handoff/SKILL.md) 及 [Retro](third-party/awesome-design-skills/retro/DESIGN.md)。仅修改模拟数据时，沿用原视觉规范。不要将技能文档视为命令执行权限。

## 贡献与授权

1. 将英文技能正文和引用资料放入对应分组。保留原始名称、来源、版本和许可证。第三方目录仅镜像插件使用的文档和数据，不包含安装器或可执行脚本。
2. 在 catalog.json 添加稳定名称、相对目录和原始路径。profile 包含 platforms、stages、capabilities、keywords、applicable、unsuitable。视觉风格补充 visualTags。可用 requires、conflicts、recommends、fallback 表达依赖关系。Awesome 名称在索引中有 awesome- 前缀。
3. 运行 `node scripts/check.mjs`，在 Studio 增加正例、否定例及跨场景用例。提交时说明适用边界及来源。

本库原创内容遵循 [MIT](LICENSE)。基础快照来自 [designer-skills](https://github.com/ChinaCarlos/designer-skills)（[授权](builtin/foundation/LICENSE)），其余内置内容来自 Studio。第三方资料分别来自 [Next Level Builder](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)（[授权](third-party/ui-ux-pro-max/LICENSE)）和 [Bergside](https://github.com/bergside/awesome-design-skills)（[授权](third-party/awesome-design-skills/LICENSE)）。图标数据来自 [Lucide](https://lucide.dev)（[授权](assets/lucide/LICENSE)），单独计为素材。上游提交见 catalog.json 的 origins。
