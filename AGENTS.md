# Project Agent Instructions

## Project Goal

This repository demonstrates a workbook-driven multi-agent chip-design workflow.

The master Cursor Agent acts as the engineering lead and company lead. It implements the workbook's scheduler role: requirements analysis, WBS/task decomposition, dependency DAG management, resource/license/LSF coordination, risk management, quality gates, review decisions, and final delivery.

The five active specialist subagents match the workbook:
- `frontend-engineer`
- `verification-engineer`
- `middle-end-engineer`
- `dft-engineer`
- `backend-engineer`

The final demo deliverables under `final/` must be written in Chinese. Internal instructions, workflow files, job files, subagent prompts, skills, and intermediate outputs should remain English for tooling compatibility.

The workflow is deterministic by design:
- rules define lead identity, phase control, artifact schema, handoff, LSF policy, quality gates, and language policy
- skills define reusable execution methods
- agent prompts define role ownership and completion conditions
- hooks and validators warn about drift, run-honesty issues, and queue/host policy mismatches

## One-Shot Engineering Directive Trigger

The intended user experience is:

```text
User types only an engineering directive.
Main Cursor Agent acts as engineering lead.
Lead creates WBS, dependency DAG, jobs, quality gates, and run strategy.
Lead automatically delegates to the five specialist subagents.
Specialists generate implementation artifacts and English intermediate reports.
Lead produces Chinese final delivery report and Chinese integration trace.
```

Do not ask the user to manually invoke `/frontend-engineer`, `/verification-engineer`, `/middle-end-engineer`, `/dft-engineer`, or `/backend-engineer` during the main demo path.

## Workbook Role Model

The user-provided chip-design role workbook is authoritative for role division:
- Engineering lead: requirements, task assignment, progress, quality, resources/licenses, risk, knowledge reuse.
- Frontend engineer: spec understanding, architecture, RTL, low-power design, module simulation, documentation.
- Verification engineer: verification plan, UVM/testbench, tests, assertions, coverage, regression, bug closure.
- Middle-end engineer: technology assumptions, lint/CDC/RDC, synthesis, SDC, LEC, timing/PPA, netlist handoff.
- DFT engineer: DFT strategy, scan, MBIST/JTAG/BSCAN, ATPG, test-mode timing, ATE handoff.
- Backend engineer: floorplan, power grid, placement, CTS, routing, STA, DRC/LVS/ERC/ANT, IR/EM, ECO, GDS/signoff.

## Repository Layout

- `.cursor/agents/` contains the five Cursor specialist subagents.
- `.cursor/rules/` contains engineering lead workflow, artifact, implementation, and quality contracts.
- `.cursor/skills/` contains shared workflow skills and role-specific methods.
- `workflow/` contains directive, lead analysis, manifest, state, decisions, adaptations, and implementation contract.
- `jobs/` contains structured work packages.
- `outputs/` contains English intermediate specialist reports.
- `rtl/` contains frontend-generated RTL/design artifacts.
- `dv/` contains verification-generated testbench/tests/regression artifacts.
- `midend/` contains middle-end lint/CDC/synthesis/LEC/netlist artifacts.
- `dft/` contains DFT-generated scan/ATPG/test artifacts.
- `backend/` contains backend physical implementation/signoff artifacts.
- `scripts/lsf/` contains LSF queue policy and submission conventions.
- `runs/` contains generated run manifests, logs, and reports.
- `final/` contains Chinese final delivery documents.

## Artifact Handoff Contract

Agents communicate through files, not only through chat.

Every job file must include:
- `job_id`
- `agent`
- `input_files`
- `task`
- `expected_output`
- `expected_generated_files`
- `run_commands`
- `lsf_queue`
- `lsf_host_group`
- `module_setup_role`
- `module_load_commands`
- `tool_requirements`
- `required_sections`
- `acceptance_criteria`

Every intermediate output file under `outputs/` must use these English headings:
- `## Agent Role`
- `## Inputs Reviewed`
- `## Assumptions`
- `## Main Output`
- `## Risks`
- `## Dependencies`
- `## Questions For Engineering Lead`
- `## Evidence / References`

Final markdown files under `final/` must be Chinese.

## Engineering Lead Run Contract

For a one-shot engineering directive run, the lead Agent must:
- follow the phase machine in `workflow/03_workflow_state.json`
- derive requirements, WBS, dependency DAG, resource assumptions, and quality gates
- create or refresh the five specialist jobs
- launch the five specialist subagents automatically
- inspect generated artifacts and run manifests
- coordinate LSF submissions according to `scripts/lsf/README.md`
- record blockers rather than fake EDA success
- update workflow state, decision log, and adaptation log
- produce Chinese final delivery report and Chinese integration trace

## Known Pitfalls

- Do not expose the old six-agent demo structure as the intended path.
- Do not stop at proposal documents.
- Do not ask the user to manually invoke specialist slash agents in the main path.
- Do not claim EDA runs passed without checked logs or reports.
- Do not invent LSF job IDs.
- Do not write final deliverables in English.
- Keep internal control files English unless they are under `final/`.
