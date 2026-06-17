# Run Manifests Generated During Cursor Runs

This directory is intentionally for generated run manifests, logs, and reports.

Subagents and the orchestrator should write manifests such as:

- `runs/dv_smoke_manifest.json`
- `runs/synth_manifest.json`
- `runs/dft_manifest.json`

Each manifest should include command, queue, host group, working directory, expected logs/reports, status, LSF job ID when available, and blocker reason when applicable.

Submission commands should create `runs/logs/` before calling `bsub`.

Do not mark a run as passed unless logs or reports were actually checked.
