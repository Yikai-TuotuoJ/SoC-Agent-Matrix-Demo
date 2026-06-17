# Agent Output

## Agent Role

Verification engineer responsible for verification planning, testbench development, tests, assertions, coverage, regression, bug tracking, and verification reports.

## Inputs Reviewed

- `jobs/verification_job.json`
- `workflow/00_engineering_directive.md`
- `workflow/01_lead_analysis.md`
- `outputs/frontend_engineer.md`

## Assumptions

- RTL may be generated in the same Cursor run.
- Regression execution depends on simulator, license, and `bsub` availability.

## Main Output

This seed output defines the expected verification work package. During a real Cursor run, the verification engineer should generate a verification plan, testbench scaffold, smoke tests, assertions, coverage plan, filelist, regression scripts, and a run manifest.

Expected generated roots include `dv/` and `runs/`.

## Risks

- Coverage closure cannot be claimed without actual coverage reports.
- Bug closure cannot be claimed without reproducible failures and fix confirmation.

## Dependencies

- Frontend engineer provides RTL, architecture, and interface definitions.
- Middle-end engineer may request gate-level simulation support.

## Questions For Engineering Lead

- Should the demo use UVM-style scaffolding or a lighter self-checking SystemVerilog testbench?
- Which simulator and coverage tools are available?

## Evidence / References

- Workbook roles: verification engineer owns verification plan, UVM environment, directed/random tests, coverage, regression, bug tracking, and signoff report.
