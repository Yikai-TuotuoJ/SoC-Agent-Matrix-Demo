# DV Generated During Cursor Runs

This directory is intentionally for subagent-generated verification artifacts.

During a one-shot Cursor run, the `dv-planner` subagent should create files such as:

- `dv/tb/tb_aon_wdog_rstmon.sv`
- `dv/tests/wdog_smoke_test.sv`
- `dv/filelist.f`
- `dv/scripts/run_smoke.sh`
- `dv/scripts/run_regression.sh`

Simulation commands should use the `regression` queue and `regr_hosts` host group by default. If `bsub` or the simulator is unavailable, the subagent must create a run manifest with status `blocked` or `not_submitted`.
