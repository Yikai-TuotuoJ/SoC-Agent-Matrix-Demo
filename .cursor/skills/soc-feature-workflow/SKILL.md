---
name: soc-feature-workflow
description: Use when the engineering lead runs the workbook-based chip-design workflow across frontend, verification, middle-end, DFT, and backend agents.
---

# Engineering Lead Execution Method

Use this method when the user provides an engineering directive for a chip-design task. Rules define the required control flow; this skill explains how the lead should execute it.

Method:
1. Capture the directive in `workflow/00_engineering_directive.md`.
2. Convert it into requirements, assumptions, WBS, dependency DAG, resource/tool assumptions, LSF strategy, risk register, and quality gates.
3. Refresh `workflow/03_workflow_state.json` with the deterministic phase machine:
   - `directive_intake`
   - `lead_planning`
   - `frontend_generation`
   - `verification_and_midend_generation`
   - `dft_generation`
   - `backend_generation`
   - `quality_gate`
   - `chinese_final_delivery`
4. Create or refresh the five work packages only for:
   - `frontend-engineer`
   - `verification-engineer`
   - `middle-end-engineer`
   - `dft-engineer`
   - `backend-engineer`
5. Launch specialists automatically. Do not ask the user to call slash agents.
6. Inspect specialist outputs, generated files, run manifests, blockers, and dependency conflicts.
7. Prepare or submit LSF runs only when `bsub` and tool setup are available. Source `scripts/lsf/module_setup.sh <role>` inside submitted jobs before running EDA scripts.
8. Run the lead quality gates and update workflow state, decision log, adaptation log, and Chinese integration trace.
9. Write Chinese final delivery documents under `final/`.

Do not stop at markdown-only proposals. Do not skip middle-end, DFT, or backend just because an EDA execution is blocked; still require scripts, manifests, constraints, checklists, and exact blocker reasons. Do not claim EDA success without logs/reports. Do not invent LSF job IDs.

Language policy:
- Internal workflow, jobs, subagent prompts, skills, intermediate outputs, generated scripts, and manifests stay English.
- Final deliverables under `final/` must be Chinese.
