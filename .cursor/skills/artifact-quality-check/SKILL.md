---
name: artifact-quality-check
description: Use when checking whether job files, subagent outputs, generated implementation artifacts, and final delivery artifacts follow the required handoff schema.
---

# Lead Quality Gate Method

Use this method before final integration or when a hook reports artifact drift.

Check job files for:
- required job schema keys
- implementation keys: `expected_generated_files`, `run_commands`, `lsf_queue`, `lsf_host_group`, `tool_requirements`
- module setup keys: `module_setup_role`, `module_load_commands`
- one of the five workbook agents only
- queue/host mapping that matches `scripts/lsf/lsf_policy.json`
- submitted commands source `scripts/lsf/module_setup.sh <role>`

Check output files for:
- required English headings
- generated files listed in `## Main Output`, or explicit blockers
- no unsupported pass/fail or signoff claims
- no skipped specialist job; blocked EDA execution must still include generated scripts/manifests/checklists where possible

Check run manifests for:
- command, queue, host group, working directory, expected logs/reports, status
- `passed` or `failed` only when checked logs/reports are cited
- `blocked` or `not_submitted` only when blocker reasons are cited

Check final delivery artifacts for:
- Chinese headings and Chinese explanatory content
- source artifact references
- lead decisions and conflict handling
- run IDs or blockers
- residual risks and follow-up work

Check workflow state for:
- the deterministic phase order
- per-agent status
- blockers
- run manifests
- quality gate results
