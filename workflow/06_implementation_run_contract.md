# Implementation Run Contract

The workflow follows the workbook role model and should generate artifacts during a Cursor engineering-directive run.

Ownership:

| Root | Owner |
|---|---|
| `rtl/**` | `frontend-engineer` |
| `dv/**` | `verification-engineer` |
| `midend/**` | `middle-end-engineer` |
| `dft/**` | `dft-engineer` |
| `backend/**` | `backend-engineer` |
| `runs/**` | submitting role plus engineering lead |
| `final/**` | engineering lead, Chinese only |

LSF defaults:
- frontend smoke and verification regression: `regression` queue, `regr_hosts`
- middle-end, DFT, and backend jobs: `high` queue, `high_hosts`
- 32-bit legacy tools: `centos7` queue, `centos7_hosts`

Submission commands must create `runs/logs/` before calling `bsub`.

Success requires generated artifacts or explicit blockers, plus honest run manifests.
