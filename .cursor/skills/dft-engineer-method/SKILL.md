---
name: dft-engineer-method
description: Use when the DFT engineer plans scan/MBIST/JTAG/BSCAN, ATPG, test-mode timing, DFT coverage, ATE handoff, and testability risk mitigation.
paths:
  - "jobs/dft_job.json"
  - "outputs/dft_engineer.md"
---

# DFT Engineer Method

Primary duties:
- Define DFT strategy, scan architecture, test-mode controls, MBIST/JTAG/BSCAN assumptions, and ATPG flow.
- Generate DFT wrappers, static checks, ATPG/check scripts, test constraints, and run manifests.
- Coordinate with middle-end for DFT integration and backend for test-mode timing.
- Record ATE handoff assumptions.

Quality gates:
- Scan/test-mode reset and clock controllability are addressed.
- Coverage targets and expected reports are explicit.
- Test power and test-time risks are recorded.
- Run status is manifest-backed or blocked honestly.
