# Audit Evidence Agent — Codegeist 2026

**类别：** Apps for Business Teams
**附加奖：** Best Agents（`rovo:agent` + 4 个可复用 `action`）
**一句话：** 在 Rovo 里问一句“哪些任务缺审计证据？”，Agent 查 Jira 任务 + 附件 + Confluence，给出一张按风险排序、有来源的审计检查清单。

只读、不写数据：4 个 action 全是 `GET`，Agent 只能看不能改，安装时要的权限最少，评委装起来不费劲。

## 演示要讲的故事（5 分钟视频就按这个走）

财务/内审每季度都要回答同一个问题：哪些已完成的工作缺发票、缺合同、缺审批？
以前是人工一个个任务点开附件看。现在：

1. 在 Rovo 里选 Audit Evidence Agent，问 “Which issues are missing audit evidence in AUDIT-DEMO?”
2. Agent 列出任务，逐个查附件文件名，按规则打分：缺发票 +40、缺合同 +30、缺审批 +30、无负责人 +10、已完成但证据不全再 +20（满分 100；70+ 高风险）。
3. 对疑似缺证据的任务，再去 Confluence 搜一遍合同/政策，确认是真缺还是存在别处。
4. 输出一张表：任务 | 缺什么 | 风险 | 来源（任务号 + 附件名），最后列“先追哪 3 个”。

## 你要先做的事（都得你本人操作）

1. **Devpost 账号**：在 https://codegeist2026.devpost.com/ 点 Join Hackathon。
2. **Atlassian 账号 + 开发者站点**：https://go.atlassian.com/cloud-dev 开一个免费开发者站点（Jira + Confluence）。
   注意：Rovo 只在付费版（Standard / Premium 试用版里有），免费站点可能看不到 Agent，先开试用版再测。
3. **工具**：Node.js 22+（这台机器上已是 v24.22.1，Forge CLI 16.1.0 已装好并验过版本，够用）、VS Code。
   ```bash
   npm install -g @forge/cli   # 已在这台机器上装好，版本 16.1.0
   forge --version
   forge login   # 用 https://id.atlassian.com/manage/api-tokens 建的 API token 登录
   ```
4. **建应用骨架**（用官方模板生成，不要手写 app id）：
   ```bash
   forge create --template rovo-agent-rovo
   # 名字填 audit-evidence-agent，按提示选好站点
   cd audit-evidence-agent
   ```
5. **把本目录的 `manifest.yml` 和 `src/index.js` 覆盖进去**，但保留模板生成的 `app.id` 和 `package.json`（那是你的应用身份和官方依赖版本，别覆盖）。
6. **部署安装**：
   ```bash
   forge deploy
   forge install
   ```
7. **造演示数据**：按 `demo-data/seed-issues.md` 在 Jira 里建一个 `AUDIT-DEMO` 项目和 8 个任务（有 3 个高风险、2 个中风险、3 个低风险，故意缺不同证据），在 Confluence 里放 1-2 页合同/政策做对照。
8. **录视频**：按 `demo-data/video-script.md` 录，5 分钟内、英文、公开 YouTube。
9. **生成安装链接**：按官方“Start sharing your app”生成，供评委安装；提交表单时填类别 Business Teams + Best Agents。

## 10 天计划（今天 12-11 起算，截止 12-23 04:00 北京时间）

| 日期 | 任务 |
|---|---|
| 12-11—12-12 | 上面 1—6 步：账号、CLI、Hello World 跑通 |
| 12-13—12-15 | 4 个 action 联调：先在 Rovo 里逐个问，修 JQL/CQL 报错 |
| 12-16—12-17 | 造演示数据，跑通 generate-audit-checklist 全流程 |
| 12-18—12-19 | 录视频、写 Devpost 提交文案（英文） |
| 12-20—12-21 | 找一台干净环境实测安装链接，修安装说明 |
| 12-22 | 缓冲日，提交，别拖到最后 4 点 |

## 文件说明

- `manifest.yml` — Agent 定义、prompt、4 个 action、权限。prompt 在 manifest 里内联写，省去 resource 声明出错。
- `src/index.js` — 4 个函数的实现，全部 `api.asUser()`，只读。
- `prompts/prompt.md` — prompt 的可读版，和 manifest 里的是同一份，改 prompt 时两边同步。
- `demo-data/seed-issues.md` — 8 个演示任务的清单。
- `demo-data/video-script.md` — 5 分钟视频分镜 + 旁白。

## 风险提示

- Rovo 测不了是最常见的卡点：先确认试用版里 Rovo 已开启，再调 Agent；不要在免费站点上死磕。
- Forge LLM 不用开：本应用没调 Forge LLM API，不会产生费用；Rovo 自带模型就够。
- 提交材料必须是英文或附英文翻译：视频旁白、Devpost 描述、安装说明都写英文。
- 奖金发放要走获奖声明 + 银行电汇，非美国居民可能要填 W-8BEN，税和汇费自理。
