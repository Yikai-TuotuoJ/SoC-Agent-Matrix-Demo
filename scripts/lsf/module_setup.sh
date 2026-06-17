#!/usr/bin/env bash
set -euo pipefail

role="${1:-}"

if ! type module >/dev/null 2>&1; then
  if [ -f /etc/profile ]; then
    # Many LSF shells expose Environment Modules after the site profile is sourced.
    # Keep this non-fatal so the run script can report a clear blocker later.
    source /etc/profile || true
  fi
fi

if ! type module >/dev/null 2>&1; then
  echo "ERROR: module command is not available in this shell." >&2
  exit 2
fi

case "$role" in
  frontend)
    module load vcs/V-2023.12
    module load verdi/V-2023.12-SP2
    ;;
  verification)
    module load vcs/V-2023.12
    module load verdi/V-2023.12-SP2
    ;;
  middle_end)
    module load spyglass/V-2023.12-SP2
    module load syn/V-2023.12-SP5
    module load fm/V-2023.12-SP5
    module load verdi/V-2023.12-SP2
    ;;
  dft)
    module load coretools/V-2024.06
    module load syn/V-2023.12-SP5
    module load spyglass/V-2023.12-SP2
    module load verdi/V-2023.12-SP2
    ;;
  backend)
    module load icc2/W-2024.09-SP3
    module load prime/W-2024.09-SP5
    module load calibre/2024.1
    module load verdi/V-2023.12-SP2
    ;;
  legacy)
    module load gcc/11.2.0
    module load perl/5.26.3
    ;;
  *)
    echo "Usage: source scripts/lsf/module_setup.sh {frontend|verification|middle_end|dft|backend|legacy}" >&2
    exit 2
    ;;
esac

