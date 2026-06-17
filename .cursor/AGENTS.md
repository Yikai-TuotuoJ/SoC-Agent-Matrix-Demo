# Cursor Configuration Agent Instructions

## Purpose

This nested AGENTS.md applies to `.cursor/` configuration for the workbook-driven chip-design agent platform demo.

The main Cursor Agent is the engineering lead. The five specialist subagents are derived from the user-provided chip-design role workbook.

## Rule Stack

Cursor rules are ordered as a deterministic control stack:
- `00_lead_identity.mdc`
- `05_workflow_state_machine.mdc`
- `10_artifact_contract.mdc`
- `20_agent_handoff_contract.mdc`
- `30_lsf_run_contract.mdc`
- `40_quality_gate_contract.mdc`
- `90_language_policy.mdc`

Rules define control flow and constraints. Skills define methods. Agent prompts define role ownership.

## Cursor Subagents

Custom subagents live in `.cursor/agents/`:
- `/frontend-engineer`
- `/verification-engineer`
- `/middle-end-engineer`
- `/dft-engineer`
- `/backend-engineer`

The user should not manually invoke these commands during the main demo path. The engineering lead invokes them automatically after receiving an engineering directive.

## Role Skills

Role-specific skills live in `.cursor/skills/`:
- `frontend-engineer-method`
- `verification-engineer-method`
- `middle-end-engineer-method`
- `dft-engineer-method`
- `backend-engineer-method`

Shared skills:
- `soc-feature-workflow`
- `artifact-quality-check`

Skills are method helpers only. They should not redefine the control flow differently from the ordered rule stack.

## Artifact Language Policy

Internal configuration, jobs, workflow artifacts, and intermediate outputs remain English.

Final deliverables under `final/` must be Chinese.

## Maintenance

When role division changes, update:
- root `AGENTS.md`
- `.cursor/AGENTS.md`
- `.cursor/rules/*.mdc`
- `.cursor/agents/*.md`
- `.cursor/skills/*/SKILL.md`
- `jobs/*.json`
- validation expectations

