# 演示数据 — AUDIT-DEMO 项目（8 个任务）

在 Jira 里新建项目，key 填 `AUDIT-DEMO`，再按下面建 8 个任务。
附件名是关键：Agent 是按文件名里的 invoice / contract / approval 关键词判定的，
所以附件名一定要按下面写（内容可以是任意 1 页 PDF/图片，演示用假数据）。

| 任务 | 摘要 | 状态 | 负责人 | 附件 | 预期风险 |
|---|---|---|---|---|---|
| AUDIT-DEMO-1 | Vendor payment — Acme Consulting, Q4 | Done | 有 | invoice-acme-q4.pdf、contract-acme-2026.pdf、approval-cfo.pdf | Low (0) |
| AUDIT-DEMO-2 | Vendor payment — Beta Logistics, Q4 | Done | 有 | contract-beta.pdf | High (90：缺发票 40 + 缺审批 30 + Done 20) |
| AUDIT-DEMO-3 | Software licence renewal — Gamma SaaS | In Progress | 有 | invoice-gamma.pdf | Medium (60：缺合同 30 + 缺审批 30) |
| AUDIT-DEMO-4 | Office renovation — Delta Build | Done | 无 | （无附件） | High (100：40+30+30+10+20，封顶 100) |
| AUDIT-DEMO-5 | Travel reimbursement — Q4 team offsite | Done | 有 | receipt-offsite.pdf、approval-manager.pdf | Medium (50：缺合同 30 + Done 20；注意：差旅本就没有合同，这正好是视频里要讲的“规则可配”改进点） |
| AUDIT-DEMO-6 | Audit fee — Epsilon CPA firm | To Do | 有 | contract-epsilon.pdf、approval-partner.pdf | Medium (40：缺发票） |
| AUDIT-DEMO-7 | Cloud hosting — Zeta Cloud, Dec | Done | 有 | invoice-zeta-dec.pdf、contract-zeta.pdf、approval-cto.pdf | Low (0) |
| AUDIT-DEMO-8 | Marketing campaign — Eta Agency | In Progress | 有 | approval-cmo.pdf | Medium (70：缺发票 40 + 缺合同 30 = 70，刚好 High 下限，演示时可讲边界） |

注：按上面算，DEMO-8 是 70 分 = High。视频里说“3 个高风险（2、4、8）、3 个中风险（3、5、6）、2 个低风险（1、7）”。

## Confluence 对照页（2 页，放在任意 space）

1. 标题 `Acme Consulting — Master Agreement 2026`，正文写一句 “Master agreement signed 2026-01-15, covers Q4 consulting.”（用来演示：DEMO-1 的合同即使不在附件里也能在 Confluence 找到）
2. 标题 `Expense Policy — Approval thresholds`，正文写 “Payments above $5,000 need CFO approval.”（用来演示：Agent 查到缺审批时能引用政策）

## 演示前自查

- [ ] 8 个任务的附件名和上面一致
- [ ] 在 Rovo 里先问一次 “Generate this quarter's audit checklist for AUDIT-DEMO”，确认 8 个都出来、分数和上面一致
- [ ] 再问一次 “Check evidence for issue AUDIT-DEMO-2”，确认它会去 Confluence 搜 Beta 的合同再下结论
