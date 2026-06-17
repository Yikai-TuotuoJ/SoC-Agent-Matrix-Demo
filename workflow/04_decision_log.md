# Decision Log

## DEC-001: Workbook Role Model Is Authoritative

Source artifact: user-provided chip-design role workbook

Decision: The demo uses the workbook-defined roles: engineering lead, frontend engineer, verification engineer, middle-end engineer, DFT engineer, and backend engineer.

Reason: The workbook is the requested source of truth for subagent division and responsibilities.

## DEC-002: Engineering Lead Is Main Cursor Agent

Source artifact: `AGENTS.md`

Decision: The master scheduling role is implemented as the main Cursor Agent behavior, not as a slash subagent.

Reason: The demo should let the user type one engineering directive and have the lead coordinate all specialists automatically.

## DEC-003: Five Active Specialist Subagents

Source artifact: `.cursor/agents/`

Decision: The active specialist subagents are `frontend-engineer`, `verification-engineer`, `middle-end-engineer`, `dft-engineer`, and `backend-engineer`.

Reason: These map directly to the workbook's engineering execution roles.

## DEC-004: Register Work Belongs To Frontend

Source artifact: workbook frontend duties and current demo scope

Decision: Register/interface generation is part of frontend design ownership rather than a standalone specialist.

Reason: The workbook does not define a separate register/interface specialist.

## DEC-005: Final Review Is Lead-Owned Quality Gate

Source artifact: workbook scheduler quality-control duties and quality matrix

Decision: Final review is performed by the engineering lead through quality gates, not by a separate reviewer subagent.

Reason: The workbook assigns review organization, compliance checks, action tracking, and final decisions to the scheduler/lead role.

## DEC-006: Final Deliverables Are Chinese

Source artifact: user directive

Decision: Files under `final/` are written in Chinese. Internal workflow, job, prompt, skill, and intermediate output files remain English.

Reason: Final documents are for demo presentation, while internal control files should stay tool-friendly.

## DEC-007: Deterministic Control Stack

Source artifact: deterministic self-loop workflow upgrade

Decision: Rules define the control flow, skills define methods, agent prompts define ownership, and hooks/validators check drift.

Reason: This reduces ambiguity and makes the workflow more self-looped, automated, and deterministic.

## DEC-008: LSF Pre-Submission Log Directory

Source artifact: `scripts/lsf/lsf_policy.json`

Decision: Submission commands must create `runs/logs/` before calling `bsub`.

Reason: `bsub -o runs/logs/...` depends on that directory and should not fail due to a missing local log path.

## DEC-009: Server Module Setup Before EDA Runs

Source artifact: user-provided server module screenshot

Decision: Each LSF job must source `scripts/lsf/module_setup.sh <role>` inside the submitted shell before running role scripts.

Reason: VCS, SpyGlass, Synopsys synthesis/formal tools, ICC2, PrimeTime, and Calibre are available through environment modules. Jobs should load these modules before declaring a tool unavailable.
