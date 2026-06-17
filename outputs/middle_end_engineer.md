# Agent Output

## Agent Role

Middle-end engineer responsible for lint, CDC/RDC, synthesis, SDC, LEC/formal equivalence, timing/PPA reporting, netlist handoff, and DFT integration support.

## Inputs Reviewed

- `jobs/middle_end_job.json`
- `workflow/00_engineering_directive.md`
- `workflow/01_lead_analysis.md`
- `outputs/frontend_engineer.md`
- `outputs/verification_engineer.md`

## Assumptions

- Technology libraries and synthesis tools are environment-specific.
- Netlist generation may be blocked in a local demo without tool setup.

## Main Output

This seed output defines the expected middle-end work package. During a real Cursor run, the middle-end engineer should generate lint/CDC/RDC scripts, synthesis scripts, SDC constraints, LEC setup, report templates, and a run manifest.

Expected generated roots include `midend/` and `runs/`.

## Risks

- Synthesis and LEC cannot be claimed without tool reports.
- CDC/RDC quality depends on complete clock/reset intent.

## Dependencies

- Frontend engineer provides RTL and constraints.
- Verification engineer provides baseline simulation tests for GLS.
- DFT engineer consumes netlist and constraints.
- Backend engineer consumes netlist and SDC handoff.

## Questions For Engineering Lead

- Which synthesis, lint, CDC, and LEC tools should be used?
- Are technology libraries and memory/IP views available?

## Evidence / References

- Workbook roles: middle-end engineer owns technology evaluation, lint/CDC/RDC, synthesis, SDC, LEC, timing/PPA reports, DFT integration, and gate-netlist handoff.
