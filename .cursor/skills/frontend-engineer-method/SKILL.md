---
name: frontend-engineer-method
description: Use when the frontend engineer performs spec understanding, architecture, RTL, low-power design, module simulation, interface documentation, and design handoff.
paths:
  - "jobs/frontend_job.json"
  - "outputs/frontend_engineer.md"
---

# Frontend Engineer Method

Primary duties:
- Interpret engineering directive, functional spec, system architecture, and constraints.
- Design module hierarchy, interfaces, timing/reset/clock behavior, datapath, control logic, and FSMs.
- Generate high-quality synthesizable RTL.
- Generate architecture notes, interface definitions, SDC starter constraints, low-power notes, and design change records.
- Support verification bug feedback and ECO iteration.

Quality gates:
- RTL style is synthesizable and reviewable.
- Interfaces are unambiguous.
- Reset, clock, low-power, and testability assumptions are explicit.
- Generated files or blockers are listed in the output.
