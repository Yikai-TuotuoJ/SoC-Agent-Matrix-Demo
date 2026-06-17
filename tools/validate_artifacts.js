const fs = require("fs");
const path = require("path");

const REQUIRED_JOB_KEYS = [
  "job_id",
  "agent",
  "input_files",
  "task",
  "expected_output",
  "expected_generated_files",
  "run_commands",
  "lsf_queue",
  "lsf_host_group",
  "module_setup_role",
  "module_load_commands",
  "tool_requirements",
  "required_sections",
  "acceptance_criteria"
];

const REQUIRED_OUTPUT_SECTIONS = [
  "## Agent Role",
  "## Inputs Reviewed",
  "## Assumptions",
  "## Main Output",
  "## Risks",
  "## Dependencies",
  "## Questions For Engineering Lead",
  "## Evidence / References"
];

const REQUIRED_PHASE_ORDER = [
  "directive_intake",
  "lead_planning",
  "frontend_generation",
  "verification_and_midend_generation",
  "dft_generation",
  "backend_generation",
  "quality_gate",
  "chinese_final_delivery"
];

const REQUIRED_FINAL_SECTIONS = {
  "final/product_proposal.md": [
    "# 芯片设计Agent工程交付报告",
    "## 工程指令解读",
    "## 总调度决策",
    "## 角色分工",
    "## 生成实现产物",
    "## 前端RTL交付",
    "## 验证交付",
    "## 中端综合交付",
    "## DFT交付",
    "## 后端物理实现交付",
    "## 运行状态",
    "## 风险与开放问题",
    "## 管理总结"
  ],
  "final/integration_trace.md": [
    "# 集成追踪",
    "## 源产物",
    "## 总调度决策",
    "## Agent交接",
    "## 生成产物",
    "## 运行清单",
    "## 冲突与阻塞",
    "## 解决方案",
    "## 开放问题",
    "## 后续工作",
    "## 流程调整"
  ]
};

const EXPECTED_AGENTS = new Set([
  "frontend-engineer",
  "verification-engineer",
  "middle-end-engineer",
  "dft-engineer",
  "backend-engineer"
]);

const EXPECTED_JOBS = {
  "frontend-engineer": "jobs/frontend_job.json",
  "verification-engineer": "jobs/verification_job.json",
  "middle-end-engineer": "jobs/middle_end_job.json",
  "dft-engineer": "jobs/dft_job.json",
  "backend-engineer": "jobs/backend_job.json"
};

const DEFAULT_LSF_POLICY = {
  "frontend-engineer": {
    queue: "regression",
    host_group: "regr_hosts",
    module_setup_role: "frontend",
    module_load_commands: ["module load vcs/V-2023.12", "module load verdi/V-2023.12-SP2"]
  },
  "verification-engineer": {
    queue: "regression",
    host_group: "regr_hosts",
    module_setup_role: "verification",
    module_load_commands: ["module load vcs/V-2023.12", "module load verdi/V-2023.12-SP2"]
  },
  "middle-end-engineer": {
    queue: "high",
    host_group: "high_hosts",
    module_setup_role: "middle_end",
    module_load_commands: [
      "module load spyglass/V-2023.12-SP2",
      "module load syn/V-2023.12-SP5",
      "module load fm/V-2023.12-SP5",
      "module load verdi/V-2023.12-SP2"
    ]
  },
  "dft-engineer": {
    queue: "high",
    host_group: "high_hosts",
    module_setup_role: "dft",
    module_load_commands: [
      "module load coretools/V-2024.06",
      "module load syn/V-2023.12-SP5",
      "module load spyglass/V-2023.12-SP2",
      "module load verdi/V-2023.12-SP2"
    ]
  },
  "backend-engineer": {
    queue: "high",
    host_group: "high_hosts",
    module_setup_role: "backend",
    module_load_commands: [
      "module load icc2/W-2024.09-SP3",
      "module load prime/W-2024.09-SP5",
      "module load calibre/2024.1",
      "module load verdi/V-2023.12-SP2"
    ]
  }
};

const OLD_AGENT_NAMES = [
  "frontend-arch",
  "register-map",
  "dv-planner",
  "backend-qor",
  "dft-readiness",
  "implementation-reviewer",
  "proposal-reviewer"
];

const ALLOWED_RUN_STATUSES = new Set([
  "prepared",
  "submitted",
  "passed",
  "failed",
  "blocked",
  "not_submitted"
]);

function normalizePath(filePath) {
  return String(filePath || "").replace(/\\/g, "/").replace(/^\.\//, "");
}

function toRepoRelative(filePath, root = process.cwd()) {
  const normalized = normalizePath(filePath);
  const normalizedRoot = normalizePath(root).replace(/\/$/, "");
  if (normalized.startsWith(normalizedRoot + "/")) {
    return normalized.slice(normalizedRoot.length + 1);
  }
  return normalized.replace(/^.*?(jobs|outputs|final|workflow|runs)\//, "$1/");
}

function readText(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function readJson(filePath) {
  return JSON.parse(readText(filePath));
}

function fileExists(root, repoRelative) {
  return fs.existsSync(path.join(root, repoRelative));
}

function hasChinese(text) {
  return /[\u3400-\u9fff]/.test(text);
}

function validateJobFile(filePath) {
  const errors = [];
  let json;
  try {
    json = readJson(filePath);
  } catch (error) {
    return [`invalid JSON: ${error.message}`];
  }

  for (const key of REQUIRED_JOB_KEYS) {
    if (!(key in json)) errors.push(`missing key ${key}`);
  }

  if (!EXPECTED_AGENTS.has(json.agent)) {
    errors.push(`unexpected agent ${json.agent}`);
  }

  if (!Array.isArray(json.input_files) || json.input_files.length === 0) {
    errors.push("input_files must be a non-empty array");
  }
  if (!Array.isArray(json.expected_generated_files) || json.expected_generated_files.length === 0) {
    errors.push("expected_generated_files must be a non-empty array");
  }
  if (!Array.isArray(json.run_commands) || json.run_commands.length === 0) {
    errors.push("run_commands must be a non-empty array");
  }
  if (!Array.isArray(json.required_sections) || json.required_sections.length === 0) {
    errors.push("required_sections must be a non-empty array");
  }
  if (!Array.isArray(json.acceptance_criteria) || json.acceptance_criteria.length === 0) {
    errors.push("acceptance_criteria must be a non-empty array");
  }
  if (!Array.isArray(json.tool_requirements) || json.tool_requirements.length === 0) {
    errors.push("tool_requirements must be a non-empty array");
  }
  if (typeof json.expected_output !== "string" || json.expected_output.length === 0) {
    errors.push("expected_output must be a non-empty string");
  }
  if (typeof json.lsf_queue !== "string" || json.lsf_queue.length === 0) {
    errors.push("lsf_queue must be a non-empty string");
  }
  if (typeof json.lsf_host_group !== "string" || json.lsf_host_group.length === 0) {
    errors.push("lsf_host_group must be a non-empty string");
  }
  if (typeof json.module_setup_role !== "string" || json.module_setup_role.length === 0) {
    errors.push("module_setup_role must be a non-empty string");
  }
  if (!Array.isArray(json.module_load_commands) || json.module_load_commands.length === 0) {
    errors.push("module_load_commands must be a non-empty array");
  }

  const expectedJob = EXPECTED_JOBS[json.agent];
  const actualJob = toRepoRelative(filePath);
  if (expectedJob && actualJob !== expectedJob) {
    errors.push(`agent ${json.agent} should use ${expectedJob}`);
  }

  const policy = DEFAULT_LSF_POLICY[json.agent];
  if (policy) {
    if (json.lsf_queue !== policy.queue) {
      errors.push(`lsf_queue must be ${policy.queue} for ${json.agent}`);
    }
    if (json.lsf_host_group !== policy.host_group) {
      errors.push(`lsf_host_group must be ${policy.host_group} for ${json.agent}`);
    }
    if (json.module_setup_role !== policy.module_setup_role) {
      errors.push(`module_setup_role must be ${policy.module_setup_role} for ${json.agent}`);
    }
    const moduleCommands = json.module_load_commands || [];
    for (const expectedModule of policy.module_load_commands || []) {
      if (!moduleCommands.includes(expectedModule)) {
        errors.push(`module_load_commands missing ${expectedModule}`);
      }
    }
    for (const command of json.run_commands || []) {
      validateBsubCommand(command, policy, errors);
    }
  }

  if ((json.run_commands || []).some(command => /\s-q\s+ai(\s|$)/.test(command))) {
    errors.push("EDA run_commands must not use the ai queue by default");
  }

  if (!(json.expected_generated_files || []).some(file => normalizePath(file).startsWith("runs/"))) {
    errors.push("expected_generated_files must include a runs/ manifest");
  }

  return errors;
}

function validateBsubCommand(command, policy, errors) {
  if (typeof command !== "string" || command.length === 0) {
    errors.push("run_commands entries must be non-empty strings");
    return;
  }
  if (!/\bbsub\b/.test(command)) {
    errors.push(`run command must use bsub: ${command}`);
  }
  if (!new RegExp(`\\s-q\\s+${policy.queue}(\\s|$)`).test(command)) {
    errors.push(`bsub command must use -q ${policy.queue}: ${command}`);
  }
  if (!new RegExp(`\\s-m\\s+${policy.host_group}(\\s|$)`).test(command)) {
    errors.push(`bsub command must use -m ${policy.host_group}: ${command}`);
  }
  if (!command.includes("runs/logs/")) {
    errors.push(`bsub command must write logs under runs/logs/: ${command}`);
  }
  if (!/\bmkdir\s+-p\s+runs\/logs\b/.test(command)) {
    errors.push(`bsub command must create runs/logs before submission: ${command}`);
  }
  if (!command.includes(`source scripts/lsf/module_setup.sh ${policy.module_setup_role}`)) {
    errors.push(`bsub command must source module setup role ${policy.module_setup_role}: ${command}`);
  }
}

function validateMarkdownSections(filePath, sections) {
  const text = readText(filePath);
  return sections.filter(section => !text.includes(section)).map(section => `missing section ${section}`);
}

function validateFinalFile(filePath, repoRelative) {
  const errors = validateMarkdownSections(filePath, REQUIRED_FINAL_SECTIONS[repoRelative] || []);
  const text = readText(filePath);
  if (!hasChinese(text)) {
    errors.push("final markdown must contain Chinese content");
  }
  return errors;
}

function validateWorkflowState(filePath) {
  const errors = [];
  let json;
  try {
    json = readJson(filePath);
  } catch (error) {
    return [`invalid JSON: ${error.message}`];
  }

  if (!Array.isArray(json.phase_order)) {
    errors.push("phase_order must be an array");
  } else if (JSON.stringify(json.phase_order) !== JSON.stringify(REQUIRED_PHASE_ORDER)) {
    errors.push("phase_order does not match the deterministic workflow");
  }

  if (!REQUIRED_PHASE_ORDER.includes(json.current_phase)) {
    errors.push("current_phase must be one of the deterministic phases");
  }

  for (const key of ["phase_gates", "phase_dependencies", "agent_status", "quality_gates"]) {
    if (!json[key] || typeof json[key] !== "object" || Array.isArray(json[key])) {
      errors.push(`${key} must be an object`);
    }
  }

  for (const agent of EXPECTED_AGENTS) {
    if (!json.agent_status || !(agent in json.agent_status)) {
      errors.push(`agent_status missing ${agent}`);
    }
  }

  if (json.final_language !== "Chinese") {
    errors.push("final_language must be Chinese");
  }
  if (json.internal_language !== "English") {
    errors.push("internal_language must be English");
  }

  return errors;
}

function validateRunManifestFile(filePath) {
  const errors = [];
  let json;
  try {
    json = readJson(filePath);
  } catch (error) {
    return [`invalid JSON: ${error.message}`];
  }

  const command = json.command || json.run_command;
  const queue = json.queue || json.lsf_queue;
  const hostGroup = json.host_group || json.lsf_host_group || json.hostGroup;
  const status = json.status;

  if (!command) errors.push("run manifest missing command");
  if (!queue) errors.push("run manifest missing queue");
  if (!hostGroup) errors.push("run manifest missing host_group");
  if (!json.working_directory && !json.cwd) errors.push("run manifest missing working_directory");
  if (!status || !ALLOWED_RUN_STATUSES.has(status)) {
    errors.push(`run manifest status must be one of ${Array.from(ALLOWED_RUN_STATUSES).join(", ")}`);
  }

  if (status === "submitted" && !(json.lsf_job_id || json.job_id)) {
    errors.push("submitted run manifest must include lsf_job_id or job_id");
  }

  if (status === "passed" || status === "failed") {
    const checkedLogs = arrayish(json.checked_logs || json.checked_log_files || json.logs_checked);
    const checkedReports = arrayish(json.checked_reports || json.checked_report_files || json.reports_checked);
    if (checkedLogs.length === 0 && checkedReports.length === 0) {
      errors.push("passed/failed run manifest must cite checked logs or reports");
    }
  }

  if (status === "blocked" || status === "not_submitted") {
    const blockers = arrayish(json.blockers || json.blocker_reason || json.blocker_reasons);
    if (blockers.length === 0) {
      errors.push("blocked/not_submitted run manifest must include blocker reason");
    }
  }

  return errors;
}

function arrayish(value) {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === "string" && value.trim()) return [value.trim()];
  return [];
}

function classify(filePath) {
  const normalized = normalizePath(filePath);
  if (/^jobs\/.*\.json$/.test(normalized)) return "job";
  if (/^outputs\/.*\.md$/.test(normalized)) return "output";
  if (/^final\/.*\.md$/.test(normalized)) return "final";
  if (normalized === "workflow/03_workflow_state.json") return "workflow_state";
  if (/^runs\/.*\.json$/.test(normalized)) return "run_manifest";
  return "other";
}

function validateFile(filePath, root = process.cwd()) {
  const normalized = toRepoRelative(filePath, root);
  const kind = classify(normalized);
  const errors = [];

  if (kind === "other") return { filePath: normalized, applies: false, errors };
  if (!fs.existsSync(filePath)) return { filePath: normalized, applies: true, errors: ["file does not exist"] };

  if (kind === "job") {
    errors.push(...validateJobFile(filePath));
  } else if (kind === "output") {
    errors.push(...validateMarkdownSections(filePath, REQUIRED_OUTPUT_SECTIONS));
  } else if (kind === "final") {
    errors.push(...validateFinalFile(filePath, normalized));
  } else if (kind === "workflow_state") {
    errors.push(...validateWorkflowState(filePath));
  } else if (kind === "run_manifest") {
    errors.push(...validateRunManifestFile(filePath));
  }

  return { filePath: normalized, applies: true, errors };
}

function validateFileForHook(rawFilePath, root = process.cwd()) {
  const repoRelative = toRepoRelative(rawFilePath, root);
  const kind = classify(repoRelative);
  if (kind === "other") return { filePath: repoRelative, applies: false, errors: [] };

  const target = path.isAbsolute(rawFilePath) ? rawFilePath : path.join(root, repoRelative);
  const result = validateFile(target, root);
  result.filePath = repoRelative;
  return result;
}

function listFiles(dir, predicate) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...listFiles(fullPath, predicate));
    } else if (!predicate || predicate(fullPath)) {
      files.push(fullPath);
    }
  }
  return files;
}

function validateStaleNames(root) {
  const activeRoots = [
    "AGENTS.md",
    "README.md",
    ".cursor/AGENTS.md",
    ".cursor/rules",
    ".cursor/agents",
    ".cursor/skills",
    "jobs",
    "workflow"
  ];
  const files = [];
  for (const activeRoot of activeRoots) {
    const fullPath = path.join(root, activeRoot);
    if (!fs.existsSync(fullPath)) continue;
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      files.push(...listFiles(fullPath, file => /\.(md|mdc|json)$/.test(file)));
    } else {
      files.push(fullPath);
    }
  }

  const failures = [];
  for (const file of files) {
    const text = readText(file);
    const found = OLD_AGENT_NAMES.filter(name => text.includes(name));
    if (found.length > 0) {
      failures.push({
        filePath: toRepoRelative(file, root),
        applies: true,
        errors: [`contains stale agent name(s): ${found.join(", ")}`]
      });
    }
  }
  return failures;
}

function validateExpectedJobs(root) {
  const failures = [];
  for (const jobPath of Object.values(EXPECTED_JOBS)) {
    if (!fileExists(root, jobPath)) {
      failures.push({ filePath: jobPath, applies: true, errors: ["expected job file is missing"] });
    }
  }
  return failures;
}

function validateRepo(root = process.cwd()) {
  const files = [
    ...listFiles(path.join(root, "jobs"), file => file.endsWith(".json")),
    ...listFiles(path.join(root, "outputs"), file => file.endsWith(".md")),
    ...listFiles(path.join(root, "runs"), file => file.endsWith(".json")),
    path.join(root, "workflow", "03_workflow_state.json"),
    path.join(root, "final", "product_proposal.md"),
    path.join(root, "final", "integration_trace.md")
  ];

  const results = files
    .filter(file => fs.existsSync(file))
    .map(file => validateFile(file, root));

  return [
    ...validateExpectedJobs(root),
    ...results.filter(result => result.errors.length > 0),
    ...validateStaleNames(root)
  ];
}

if (require.main === module) {
  const failures = validateRepo(process.cwd());
  if (failures.length > 0) {
    for (const failure of failures) {
      console.error(`${failure.filePath}:`);
      for (const error of failure.errors) {
        console.error(`  - ${error}`);
      }
    }
    process.exit(1);
  }
  console.log("Artifact validation passed.");
}

module.exports = {
  REQUIRED_PHASE_ORDER,
  REQUIRED_OUTPUT_SECTIONS,
  REQUIRED_FINAL_SECTIONS,
  EXPECTED_AGENTS,
  EXPECTED_JOBS,
  DEFAULT_LSF_POLICY,
  validateFile,
  validateFileForHook,
  validateJobFile,
  validateWorkflowState,
  validateRunManifestFile,
  validateRepo
};
