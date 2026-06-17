# Agent Output

## Agent Role

Frontend design engineer responsible for specification understanding, architecture, RTL, low-power design, module simulation, and design handoff.

## Inputs Reviewed

- `jobs/frontend_job.json`
- `workflow/00_engineering_directive.md`
- `workflow/01_lead_analysis.md`

## Assumptions

- The directive will be refined during the Cursor run.
- Generated RTL is demo-quality unless lint/simulation reports prove otherwise.
- Register/interface artifacts are owned inside frontend delivery for this platform model.

## Main Output

This seed output defines the expected frontend work package. During a real Cursor run, the frontend engineer should generate RTL, architecture documentation, interface specification, low-power notes, base constraints, a local smoke script, and a run manifest.

Expected generated roots include `rtl/` and `runs/`.

## Risks

- Reset and clock strategy may require product-specific decisions.
- Low-power intent may require UPF/CPF policy not available in the local demo.

## Dependencies

- Verification engineer consumes RTL and interface definitions.
- Middle-end engineer consumes RTL and SDC starter constraints.
- DFT engineer consumes testability hooks and reset/clock intent.

## Questions For Engineering Lead

- Which bus protocol should be selected if the directive does not specify one?
- Which simulator should be used in the target environment?

## Evidence / References

- Workbook roles: frontend engineer owns spec understanding, architecture, RTL coding, module simulation, low-power design, and documentation.
