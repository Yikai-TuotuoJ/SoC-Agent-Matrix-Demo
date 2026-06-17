# Workbook-Driven Chip Design Agent Demo

This repo implements the agent division from the user-provided chip-design role workbook.

The main Cursor Agent acts as engineering lead/company lead. It automatically coordinates five specialist subagents:

- `frontend-engineer`
- `verification-engineer`
- `middle-end-engineer`
- `dft-engineer`
- `backend-engineer`

Final demo deliverables in `final/` are Chinese. Internal workflow files, job files, prompts, skills, and intermediate outputs remain English.

The workflow is intentionally deterministic:
- rules define the lead identity, phase machine, artifact contract, handoff contract, LSF policy, quality gates, and language policy
- skills define execution methods
- agent prompts define specialist ownership
- hooks and validators check drift, run-honesty, and queue/host policy

The fixed phase order is:
1. `directive_intake`
2. `lead_planning`
3. `frontend_generation`
4. `verification_and_midend_generation`
5. `dft_generation`
6. `backend_generation`
7. `quality_gate`
8. `chinese_final_delivery`

## Test In Cursor

Open this folder:

```text
E:\shixi02\SubAgentDemo
```

Use Cursor Agent mode and type one English engineering directive, for example:

```text
As engineering lead, build a low-power always-on watchdog/reset-monitor block with RTL, verification, middle-end synthesis setup, DFT hooks, backend signoff setup, LSF run manifests, and Chinese final delivery documents.
```

Expected behavior:
- The main agent acts as engineering lead, not a prompt router.
- It creates/refreshes workflow state, WBS, job manifest, decisions, adaptations, and quality gates.
- It follows the phase machine in `workflow/03_workflow_state.json`.
- It launches the five specialist agents automatically.
- It generates artifacts under `rtl/`, `dv/`, `midend/`, `dft/`, `backend/`, `runs/`, and `final/`.
- Intermediate reports under `outputs/` are English.
- Final reports under `final/` are Chinese.

## Signs Of Success

- Old subagents are not the intended path.
- The engineering lead does not ask you to manually call specialist subagents.
- Generated work follows the workbook phases: requirements/planning, frontend design, verification, middle-end, DFT, backend, signoff/final delivery.
- All `bsub` commands match `scripts/lsf/lsf_policy.json`.
- Generated submission scripts create `runs/logs/` before submission or record a blocker.
- Submitted EDA commands source `scripts/lsf/module_setup.sh <role>` so server modules are loaded before tool execution.
- Run manifests honestly report submitted, passed, failed, blocked, or not submitted.
- `final/product_proposal.md` and `final/integration_trace.md` are Chinese.

## Signs Of Failure

- The workflow launches legacy agents instead of the five workbook-derived specialists.
- The workflow stops at proposal text only.
- Middle-end, DFT, or backend jobs are skipped instead of producing scripts/manifests/checklists plus blockers.
- A job claims tools are unavailable without first using or documenting the role module setup.
- Final markdown is English.
- EDA success is claimed without logs, reports, or run manifests.
