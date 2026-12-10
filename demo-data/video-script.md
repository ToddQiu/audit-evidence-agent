# 演示视频脚本 — 5 分钟内、英文旁白、公开 YouTube

总时长目标：4 分 30 秒。画面全是真实操作，不用剪辑特效。
每段先说一句话“这是在解决什么问题”，再动手。

## 0:00–0:40 问题（对着 Jira 讲）

> "Every quarter, finance and audit teams ask the same question: which completed work is still missing an invoice, a contract, or an approval? Today it means opening every Jira issue and checking attachments one by one."

画面：Jira 里 AUDIT-DEMO 项目的 8 个任务，点开 AUDIT-DEMO-2，附件里只有一份合同。

## 0:40–1:20 Agent 登场

> "This is Audit Evidence Agent, a Rovo agent built on Forge. I just ask it in plain language."

画面：在 Rovo 里选 Audit Evidence Agent，输入：
`Which issues are missing audit evidence in AUDIT-DEMO?`
等它调用 generate-audit-checklist，出现表格。

## 1:20–3:00 结果表（重点）

> "It checked 8 issues: 3 high risk, 3 medium, 2 low. Each row cites the issue key and the attachment it actually found — nothing is invented."

画面：逐行指 3 个高风险：
- DEMO-4：什么附件都没有，100 分
- DEMO-2：只有合同，缺发票和审批，90 分
- DEMO-8：只有审批，70 分
再指 1 个低风险 DEMO-1：三件证据齐全，0 分。

## 3:00–3:50 它还会去 Confluence 复核

> "Before calling something missing, the agent searches Confluence — a contract might live there instead of on the issue."

画面：问 `Check evidence for issue AUDIT-DEMO-2`，看它搜 Confluence，确认 Beta 的合同确实不在，再下结论。
再切一页 Confluence 政策页：`Expense Policy — Approval thresholds`。

## 3:50–4:30 收尾：给谁用、怎么装

> "It is read-only, so it cannot change your data, and it installs from a link like any Forge app. Built for finance and audit teams, in the Business Teams category, entered for Best Agents."

画面：Devpost 提交页（类别 + Best Agents 已选）、安装链接页，一闪而过即可。
最后一帧字幕：Audit Evidence Agent — Codegeist 2026 — Business Teams + Best Agents。

## 录制检查单

- [ ] 全程英文旁白，字幕可选
- [ ] 时长 < 5:00（YouTube 显示为准）
- [ ] 视频设为 Public，链接放进 Devpost 提交表单
- [ ] 画面里不要出现真实公司、真实金额、真实客户名（全部用 Acme / Beta 等假名）
- [ ] 录之前先完整跑一遍，避免现场等加载
