# LSF Queue Policy

This directory defines how the Cursor orchestrator and subagents should prepare or submit EDA runs.

The queue information comes from the project screenshot:

| Queue | Purpose | Host group | Notes |
|---|---|---|---|
| `interactive` | daily short checks | default day/night host policy | 20G/job, interactive allowed |
| `ai` | Cursor or agent usage | `ai_hosts` / `hpc04` | not for EDA jobs by default |
| `high` | synthesis, backend, DFT checks | `high_hosts` | 100G/job, interactive allowed |
| `regression` | regression and simulation | `regr_hosts` | 20G/job, non-interactive |
| `centos7` | 32-bit legacy tools | `centos7_hosts` | interactive allowed |

Host groups:

| Host group | Members | Intended use |
|---|---|---|
| `hpc_day_hosts` | `hpc01 hpc02 hpc03 hpc05` | daytime general jobs, avoid AI host |
| `hpc_night_hosts` | `hpc01 hpc02 hpc03 hpc04 hpc05` | nighttime general jobs |
| `high_hosts` | `hpc01 hpc02 hpc03 hpc05` | high-performance synthesis/DFT |
| `regr_hosts` | `hpc01 hpc02 hpc03 hpc05` | regression/simulation |
| `centos7_hosts` | `centos7` | 32-bit legacy tools |
| `ai_hosts` | `hpc04` | AI/Cursor usage |

## Default Commands

Simulation smoke:

```sh
mkdir -p runs/logs && bsub -q regression -m regr_hosts -J soc_demo_sim_smoke -o runs/logs/%J.sim_smoke.log "bash -lc 'source scripts/lsf/module_setup.sh verification && bash dv/scripts/run_smoke.sh'"
```

Regression:

```sh
mkdir -p runs/logs && bsub -q regression -m regr_hosts -J soc_demo_regression -o runs/logs/%J.regression.log "bash -lc 'source scripts/lsf/module_setup.sh verification && bash dv/scripts/run_regression.sh'"
```

Middle-end synthesis/QoR:

```sh
mkdir -p runs/logs && bsub -q high -m high_hosts -J soc_demo_midend -o runs/logs/%J.midend.log "bash -lc 'source scripts/lsf/module_setup.sh middle_end && bash midend/scripts/run_synth.sh'"
```

DFT checks:

```sh
mkdir -p runs/logs && bsub -q high -m high_hosts -J soc_demo_dft -o runs/logs/%J.dft.log "bash -lc 'source scripts/lsf/module_setup.sh dft && bash dft/scripts/run_scan_check.sh'"
```

Backend implementation:

```sh
mkdir -p runs/logs && bsub -q high -m high_hosts -J soc_demo_backend -o runs/logs/%J.backend.log "bash -lc 'source scripts/lsf/module_setup.sh backend && bash backend/scripts/run_place_route.sh'"
```

32-bit legacy tool run:

```sh
mkdir -p runs/logs && bsub -q centos7 -m centos7_hosts -J soc_demo_legacy -o runs/logs/%J.legacy.log "bash -lc 'source scripts/lsf/module_setup.sh legacy && bash scripts/lsf/run_legacy.sh'"
```

## Rules For Agents

- Prefer preparing scripts and manifests before submission.
- Generated submission scripts must create `runs/logs/` before calling `bsub`.
- Submitted commands must source `scripts/lsf/module_setup.sh <role>` inside the LSF shell before running EDA scripts.
- Submit with `bsub` only when the environment provides `bsub` and tool setup is known.
- Do not mark a job as skipped just because execution is blocked. Still generate scripts, manifests, constraints, checklists, and blocker notes that do not require the missing tool/library/netlist.
- Never report success from a submitted job until logs/reports are checked.
- If tools are missing, mark the run manifest `blocked` or `not_submitted`.
- Keep queue and host-group choices aligned with `scripts/lsf/lsf_policy.json`.

## Module Setup

The server module list from the demo environment is captured in `scripts/lsf/module_setup.sh`.

Use these role names:

| Role | Setup command |
|---|---|
| frontend | `source scripts/lsf/module_setup.sh frontend` |
| verification | `source scripts/lsf/module_setup.sh verification` |
| middle-end | `source scripts/lsf/module_setup.sh middle_end` |
| DFT | `source scripts/lsf/module_setup.sh dft` |
| backend | `source scripts/lsf/module_setup.sh backend` |
| legacy | `source scripts/lsf/module_setup.sh legacy` |
