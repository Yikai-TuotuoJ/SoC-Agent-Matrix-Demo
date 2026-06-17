const path = require("path");
const {
  validateFileForHook,
  validateRunManifestFile
} = require("../../tools/validate_artifacts");

let input = "";
process.stdin.on("data", chunk => {
  input += chunk;
});

process.stdin.on("end", () => {
  try {
    const payload = safeJson(input);
    const filePath = payload.file_path || payload.path || "";

    if (filePath) {
      const result = validateFileForHook(filePath);
      if (!result.applies || result.errors.length === 0) {
        process.stdout.write(JSON.stringify({ continue: true }));
      } else {
        process.stdout.write(JSON.stringify({
          continue: true,
          user_message: `Run manifest warning: ${result.filePath} has ${result.errors.join("; ")}`
        }));
      }
      return;
    }

    process.stdout.write(JSON.stringify({ continue: true }));
  } catch (error) {
    process.stdout.write(JSON.stringify({
      continue: true,
      user_message: `Run manifest hook warning: ${error.message}`
    }));
  }
});

function safeJson(text) {
  try {
    return JSON.parse(text || "{}");
  } catch {
    return {};
  }
}

