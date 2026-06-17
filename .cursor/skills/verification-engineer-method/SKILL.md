---
name: verification-engineer-method
description: Use when the verification engineer creates verification plans, UVM/testbench scaffolds, tests, assertions, coverage, regression scripts, bug records, and verification reports.
paths:
  - "jobs/verification_job.json"
  - "outputs/verification_engineer.md"
---

# Verification Engineer Method

Primary duties:
- Build verification strategy from requirements, RTL, and interface definitions.
- Generate testbench scaffold, directed tests, constrained-random hooks, assertions, coverage model, and regression scripts.
- Execute or prepare regressions through LSF when tools are available.
- Analyze failures, record bug details, and drive closure with frontend.

Quality gates:
- Verification plan maps requirements to tests and coverage.
- Smoke/regression scripts and manifests are generated.
- Coverage targets are explicit.
- Run status is backed by logs/reports or marked blocked/not submitted.
