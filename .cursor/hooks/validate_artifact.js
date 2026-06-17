const { validateFileForHook } = require("../../tools/validate_artifacts");

let input = "";
process.stdin.on("data", chunk => {
  input += chunk;
});

process.stdin.on("end", () => {
  try {
    const payload = JSON.parse(input || "{}");
    const result = validateFileForHook(payload.file_path || payload.path || "");

    if (!result.applies || result.errors.length === 0) {
      process.stdout.write(JSON.stringify({ continue: true }));
      return;
    }

    process.stdout.write(JSON.stringify({
      continue: true,
      user_message: `Artifact quality warning: ${result.filePath} has ${result.errors.join("; ")}`
    }));
  } catch (error) {
    process.stdout.write(JSON.stringify({
      continue: true,
      user_message: `Artifact validation hook warning: ${error.message}`
    }));
  }
});
