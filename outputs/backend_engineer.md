# Agent Output

## Agent Role

Backend physical implementation engineer responsible for floorplan, power grid, placement, CTS, routing, STA, DRC/LVS/ERC/ANT, IR/EM, ECO, and signoff package preparation.

## Inputs Reviewed

- `jobs/backend_job.json`
- `workflow/00_engineering_directive.md`
- `workflow/01_lead_analysis.md`
- `outputs/middle_end_engineer.md`
- `outputs/dft_engineer.md`

## Assumptions

- Physical implementation depends on technology files, physical libraries, floorplan constraints, and licenses.
- In a local demo, backend execution may produce scripts and blocked manifests rather than real signoff reports.

## Main Output

This seed output defines the expected backend work package. During a real Cursor run, the backend engineer should generate floorplan plans, P&R scripts, STA setup, physical verification scripts, power/IR scripts, ECO flow notes, signoff checklist, and a run manifest.

Expected generated roots include `backend/` and `runs/`.

## Risks

- DRC/LVS/STA/IR signoff cannot be claimed without real tool reports.
- Backend quality depends on middle-end netlist/SDC and DFT handoff completeness.

## Dependencies

- Middle-end engineer provides netlist, SDC, timing/PPA reports.
- DFT engineer provides DFT netlist/test constraints.
- Engineering lead resolves ECO priority and signoff gates.

## Questions For Engineering Lead

- Which P&R, STA, physical verification, and power tools are available?
- Are physical libraries and technology files available in this environment?

## Evidence / References

- Workbook roles: backend engineer owns floorplan, power network, placement, CTS, routing, STA, DRC/LVS/ERC/ANT, power/IR, ECO, GDS/OASIS, and signoff package.
