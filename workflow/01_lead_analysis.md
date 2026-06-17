# Engineering Lead Analysis

## Directive Interpretation

The engineering lead receives an engineering directive and turns it into workbook-based chip-design execution across frontend, verification, middle-end, DFT, and backend roles.

## Workbook-Based Work Breakdown

- Requirements/planning: engineering lead owns requirements, WBS, dependency DAG, resources, risks, and quality gates.
- Frontend design: `frontend-engineer` owns RTL, architecture, interfaces, low-power notes, and module smoke setup.
- Verification: `verification-engineer` owns verification plan, testbench, tests, assertions, coverage, regression, and bug templates.
- Middle-end: `middle-end-engineer` owns lint, CDC/RDC, synthesis, SDC, LEC, timing/PPA, and netlist handoff.
- DFT: `dft-engineer` owns scan, MBIST/JTAG/BSCAN planning, ATPG, test-mode timing, coverage, and ATE handoff.
- Backend: `backend-engineer` owns floorplan, power grid, P&R, CTS, STA, DRC/LVS/ERC/ANT, IR/EM, ECO, and signoff package.

## Quality Gates

- Requirements coverage and WBS completeness.
- RTL quality and module smoke readiness.
- Verification plan/test/coverage readiness.
- Lint/CDC/synthesis/LEC setup readiness.
- DFT coverage/test-mode readiness.
- Backend signoff setup readiness.
- Honest run manifests with no fabricated pass/fail status.

## Final Language Policy

Intermediate workflow and subagent deliverables remain English. Final delivery documents under `final/` must be Chinese.
