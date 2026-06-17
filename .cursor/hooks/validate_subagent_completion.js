const fs = require("fs");
const path = require("path");
const {
  EXPECTED_JOBS,
  REQUIRED_OUTPUT_SECTIONS,
  validateFile
} = require("../../tools/validate_artifacts");

let input = "";
process.stdin.on("data", chunk => {
  input += chunk;
});

process.stdin.on("end", () => {
  try {
    const payload = safeJson(input);
    const agent = extractAgent(payload);

    if (!agent || !(agent in EXPECTED_JOBS)) {
      process.stdout.write(JSON.stringify({ continue: true }));
      return;
    }

    const root = process.cwd();
    const jobPath = path.join(root, EXPECTED_JOBS[agent]);
    if (!fs.existsSync(jobPath)) {
      warn(`${agent} completion warning: job file ${EXPECTED_JOBS[agent]} is missing`);
      return;
    }

    const job = JSON.parse(fs.readFileSync(jobPath, "utf8"));
    const outputPath = path.join(root, job.expected_output);
    const errors = [];

    if (!fs.existsSync(outputPath)) {
      errors.push(`expected output ${job.expected_output} is missing`);
    } else {
      const outputValidation = validateFile(outputPath, root);
      errors.push(...outputValidation.errors);
      const outputText = fs.readFileSync(outputPath, "utf8");
      const hasBlockerText = /\b(blocker|blocked|not_submitted|missing|unavailable)\b/i.test(outputText);
      const missingFiles = (job.expected_generated_files || []).filter(file => !fs.existsSync(path.join(root, file)));
      if (missingFiles.length > 0 && !hasBlockerText) {
        errors.push(`missing generated files without explicit blocker text: ${missingFiles.join(", ")}`);
      }
      for (const section of REQUIRED_OUTPUT_SECTIONS) {
        if (!outputText.includes(section)) {
          errors.push(`missing output section ${section}`);
        }
      }
    }

    if (errors.length === 0) {
      process.stdout.write(JSON.stringify({ continue: true }));
    } else {
      warn(`${agent} completion warning: ${errors.join("; ")}`);
    }
  } catch (error) {
    warn(`Subagent completion hook warning: ${error.message}`);
  }
});

function extractAgent(payload) {
  return payload.agent || payload.subagent || payload.name || payload.agent_name || payload?.subagent?.name;
}

function safeJson(text) {
  try {
    return JSON.parse(text || "{}");
  } catch {
    return {};
  }
}

function warn(message) {
  process.stdout.write(JSON.stringify({
    continue: true,
    user_message: message
  }));
}

