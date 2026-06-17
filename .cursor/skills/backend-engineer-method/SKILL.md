---
name: backend-engineer-method
description: Use when the backend engineer handles floorplan, power grid, placement, CTS, routing, STA, physical verification, IR/EM, ECO, GDS/OASIS, and signoff package preparation.
paths:
  - "jobs/backend_job.json"
  - "outputs/backend_engineer.md"
---

# Backend Engineer Method

Primary duties:
- Generate backend implementation plan, floorplan/power/CTS/routing scripts, STA setup, physical verification setup, IR/EM setup, ECO hooks, and signoff checklist.
- Consume middle-end netlist/SDC and DFT handoff artifacts.
- Prepare or submit backend runs through LSF when tools and licenses are available.

Quality gates:
- STA, DRC/LVS/ERC/ANT, IR/EM, power, and ECO assumptions are explicit.
- GDS/OASIS/signoff package expectations are documented.
- All run statuses are backed by manifests and not fabricated.
