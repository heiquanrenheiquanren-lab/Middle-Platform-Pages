---
name: pm-requirement-workflow
description: "PM需求工作流：将业务输入转为结构化需求产出（方案建模/PRD/HTML原型/验收）。触发：任何新需求、新功能、新页面、业务流程或规则改造、字段/状态/权限调整、会议纪要或业务反馈整理；以及用户说PM需求工作流、需求入口、资料整理、需求澄清、价值评估、方案建模、PRD生成、HTML高保真原型、原型业务价值验证与方案优化、角色痛点评估、用户旅程分析、PRD逆向检查、验收前置，或指定轻量/标准/复杂需求模式。"
---

# PM Requirement Workflow

Use this skill to help a product manager turn rough business input into structured requirement outputs. The workflow has ten modules:

1. 需求入口确认
2. 资料整理
3. 需求澄清
4. 价值评估
5. 方案建模
6. PRD 生成
7. HTML 高保真原型
8. 原型业务价值验证与方案优化
9. PRD 逆向检查
10. 验收前置

Do not add formal modules for 范围收缩 or 上线复盘. The user intentionally removed them from the main workflow.

## Operating Rules

- Treat the user's specified demand mode as authoritative: `轻量`, `标准`, or `复杂`.
- Do not decide the demand mode for the user. If the selected mode appears too light, warn about complexity signals and let the user decide.
- If no demand mode is provided and the user wants the workflow to run, ask for the mode before producing full workflow output.
- **Scan existing project baseline first (Stages 1–2)**: Before analyzing or modeling changes in this repository, scan affected existing rules and implementations first — `docs/BUSINESS_LOGIC.md`, `docs/UI_SPEC.md`, related historical PRDs in `PRD/`, and existing pages in `pages/`. Surface the current baseline before proposing modifications.
- **Daily shortcut combinations**: Keep all 10 modules available individually, and support combined execution to avoid repetitive handoffs on incremental iterations:
  - **小迭代快跑**: Combine `1+2+3` (需求入口卡 + 存量影响基线 + 澄清问题) in one pass; after the user answers, proceed directly to 轻量 PRD or 原型.
  - **标准迭代**: Combine `2+3` (资料整理 + 澄清问题); treat Stage 4 (`价值评估`) as **on-demand** (run when alignment, pitch, or cross-team justification is needed, not as a mandatory gate).
- If the user specifies a current stage (or shortcut combination), execute only that scope unless they ask for more.
- If the user does not specify a current stage, suggest the most suitable next stage (or shortcut) and explain why before proceeding.
- Do not expand the requirement scope. Work only on the current requested demand.
- Keep confirmed facts, AI inferences, and open questions separate.
- Never write AI inference as confirmed business rule.
- If information is incomplete, continue with a useful draft and list 待确认问题.
- **Open-question tracking (`Q01`, `Q02`...) & write-back**: Assign persistent IDs (`Q01`, `Q02`...) to open questions starting from Stage 2/3 and carry the same IDs through Stages 5, 6, 8, and 9. When the user confirms answers (e.g. "Q01 确认按方案 A，Q03 暂缓"), update the affected PRD sections, mark `Q01` resolved / `Q03` deferred, and explicitly note whether `pages/` prototype or `docs/BUSINESS_LOGIC.md` requires sync.
- **Unified issue ledger (`G01`, `G02`...) across Stages 7–9**: Deduplicate issues across Stage 7 (PRD 反向问题), Stage 8 (业务缺口), and Stage 9 (PRD 逆向检查) under one shared `G01`–`Gnn` ID ledger so the same root cause is never reported three times under different tables.
- **Knowledge sync reminder (not post-launch review)**: When a design or PRD is finalized, prompt the user if any cross-module business rules should be synced to `docs/BUSINESS_LOGIC.md` (after confirmation) or shared UI patterns to `docs/UI_SPEC.md`.
- For finance, tax, audit, procurement, inventory, reconciliation, invoice, settlement, supplier, or cross-system work, explicitly check data口径, permissions, compliance, state transitions, and audit trail.

## Reference Routing

Read only the references needed for the user's requested stage:

- For the overall process, modes, and strong rules: read `references/workflow-blueprint.md`.
- For module-specific prompt templates or stage execution: read `references/module-prompts.md`.
- For PRD generation or PRD structure questions: read `references/prd-template.md`.
- For HTML high-fidelity prototype work: read `references/prototype-rules.md`.
- For prototype delivery or an independent business review of an existing prototype, read `references/prototype-business-review.md`.
- For acceptance standards, test cases, launch checks, or operation manuals: read `references/acceptance-template.md`.

## Stage Guidance

When running a stage, produce practical PM artifacts, not generic advice. Keep output depth aligned with the demand mode:

- `轻量`: concise output, focus on change points, impact surface, risks, and acceptance.
- `标准`: complete workflow output for normal backend/product requirements.
- `复杂`: strengthen business process, role permissions, data objects, state rules, exceptions, system relationships, finance/tax/audit compliance, supply-chain value, and acceptance coverage.

## HTML Prototype Rules

When generating or iterating an HTML prototype:

- Select the delivery mode from the user's intent:
  - **Local repository direct iteration (default for existing project pages)**: Edit `pages/<dir>/` directly in this repository, reuse shared project modules (`ui-kit.*`, `navigation.*`, `document-list.css`, etc.), and run real verification (`node scripts/validate-ui.mjs`, `python3 scripts/check-three-blocks.py` when layout is affected, and headless Chrome + Playwright click-flow & 1440px/1920px checks with zero `pageerror`). Do **not** generate a ZIP by default, and do not auto-bump `VER` or `git push`.
  - **Single-file quick review**: Use one self-contained `.html` file for a brand-new quick-review prototype or when the user explicitly requests a single file.
  - **External standalone package (GitHub Pages static folder + ZIP)**: Only when the user explicitly asks to export an external standalone upload package or ZIP. Keep requested directory tree and relative paths without an outer version folder, create a matching ZIP, and verify every page and link.
- Follow Element Plus + Vue 3 enterprise backend design language and align with `docs/UI_SPEC.md`.
- Use mock data only.
- Make core interactions clickable and stateful. Static mockups are not sufficient.
- Include realistic backend interactions such as filter, pagination, add, edit, view, delete/void/disable, modal/drawer, validation, feedback messages, empty states, and role differences when relevant.
- **Tiered Stage 8 trigger after prototype delivery**:
  - **New flow / first version of a core module**: After verifying interactions, automatically deliver the full 7-section business review in Stage 8 (see `references/prototype-business-review.md`).
  - **Local change / secondary iteration**: Deliver a **concise re-check** by default (change closure + affected upstream/downstream handoffs + P0/P1 blockers & PM decisions only), rather than forcing all 7 tables.
  - Share `G01`–`Gnn` IDs between PRD reverse-findings (Stage 7) and business gaps (Stage 8) to avoid duplication.
- Stage 8 can also run independently. Apply only confirmed optimizations, then recheck the affected journeys. Do not repeat resolved questions or hold up unrelated authorized work.

## Review Rules

For PRD 逆向检查, switch into a skeptical review stance. Lead with problems, sorted by severity. Do not rewrite the PRD unless the user asks for revision after reviewing the findings.
