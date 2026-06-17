# Agent Output

## Agent Role

DFT engineer responsible for DFT strategy, scan architecture, MBIST/JTAG/BSCAN planning, ATPG setup, test-mode timing, DFT coverage, and ATE handoff.

## Inputs Reviewed

- `jobs/dft_job.json`
- `workflow/00_engineering_directive.md`
- `workflow/01_lead_analysis.md`
- `outputs/frontend_engineer.md`
- `outputs/middle_end_engineer.md`

## Assumptions

- Full scan insertion and ATPG execution require DFT tools and licenses.
- Test-mode constraints depend on middle-end and backend timing contexts.

## Main Output

This seed output defines the expected DFT work package. During a real Cursor run, the DFT engineer should generate DFT strategy, wrapper/check artifacts, test-mode constraints, scan/ATPG scripts, ATE handoff notes, and a run manifest.

Expected generated roots include `dft/` and `runs/`.

## Risks

- Test coverage cannot be claimed without ATPG reports.
- Test power and scan topology need real design and library data.

## Dependencies

- Frontend engineer provides DFT-friendly RTL hooks.
- Middle-end engineer provides netlist and SDC.
- Backend engineer consumes DFT constraints and test-mode timing needs.

## Questions For Engineering Lead

- Are scan, MBIST, JTAG, and BSCAN all required for this directive?
- Which DFT and ATPG tools are available?

## Evidence / References

- Workbook roles: DFT engineer owns DFT strategy, scan chains, MBIST/BSCAN/JTAG, ATPG vectors, test-mode timing, ATE support, coverage, and yield feedback.
