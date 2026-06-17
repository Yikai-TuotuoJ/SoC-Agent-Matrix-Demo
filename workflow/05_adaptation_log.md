# Adaptation Log

## ADAPT-001: Replaced Prior Demo Roles

Change: Removed the previous role set and replaced it with workbook-derived specialist agents.

Affected areas:
- `.cursor/agents/`
- `.cursor/skills/`
- `jobs/`
- `outputs/`
- `workflow/02_job_manifest.json`

## ADAPT-002: Added Middle-End And Backend Roots

Change: Added `midend/` for lint/CDC/synthesis/LEC/netlist artifacts and `backend/` for physical implementation/signoff artifacts.

Reason: The workbook separates middle-end and backend responsibilities.

## ADAPT-003: Removed Separate Review Subagent

Change: Final review became an engineering-lead quality gate.

Reason: The workbook's scheduler role owns quality control, review organization, action tracking, and final delivery decisions.

## ADAPT-004: Final Language Policy

Change: Final deliverables under `final/` are Chinese; internal and intermediate artifacts remain English.

Reason: User requested Chinese final demo documents while keeping internal instructions and deliverables English.

## ADAPT-005: Updated Validation

Change: Validator now expects Chinese final headings and workbook-aligned job/output structures.

Reason: Static checks must reflect the new demo contract.

## ADAPT-006: Deterministic Self-Loop Control Stack

Change: Replaced the loose rule bundle with ordered lead identity, phase machine, artifact, handoff, LSF, quality, and language rules.

Reason: The workflow should be self-looped and deterministic enough that the lead can run from one engineering directive without manual specialist invocation.

## ADAPT-007: LSF Run-Honesty Hardening

Change: Added machine-readable LSF policy, required `mkdir -p runs/logs` before `bsub`, and expanded validator/hook checks for queue, host group, and pass/fail evidence.

Reason: The demo must preserve the required LSF submission mapping while avoiding fake run status.

## ADAPT-008: Added Server Module Setup

Change: Added `scripts/lsf/module_setup.sh`, module setup fields in every job, and validator checks that submitted commands source the role setup before running EDA scripts.

Reason: The server exposes EDA tools through modules, so middle-end, DFT, and backend jobs should load modules before being marked blocked for missing tools.
