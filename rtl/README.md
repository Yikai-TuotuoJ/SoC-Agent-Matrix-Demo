# RTL Generated During Cursor Runs

This directory is intentionally for subagent-generated RTL.

The setup step should not pre-bake the final SystemVerilog implementation here. During a one-shot Cursor run, the `frontend-arch` and `register-map` subagents should create files such as:

- `rtl/aon_wdog_rstmon_pkg.sv`
- `rtl/aon_wdog_rstmon_regs_pkg.sv`
- `rtl/aon_wdog_rstmon.sv`

Success means the generated RTL matches the market need, register map, DV expectations, DFT hooks, and synthesis filelist.
