# DFT Generated During Cursor Runs

This directory is intentionally for subagent-generated DFT artifacts.

During a one-shot Cursor run, the `dft-readiness` subagent should create files such as:

- `dft/aon_wdog_rstmon_dft_wrapper.sv`
- `dft/checks/dft_static_check.tcl`
- `dft/scripts/run_dft_checks.sh`

DFT checks should use the `high` queue and `high_hosts` host group by default. Do not claim DFT signoff; report check status and blockers.
