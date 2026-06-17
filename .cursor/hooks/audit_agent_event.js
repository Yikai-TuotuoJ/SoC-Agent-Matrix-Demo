const fs = require("fs");
const path = require("path");

const eventType = process.argv[2] || "event";
let input = "";

process.stdin.on("data", chunk => {
  input += chunk;
});

process.stdin.on("end", () => {
  const logDir = path.join(".cursor", "hooks", "state");
  const logPath = path.join(logDir, "agent-events.jsonl");
  fs.mkdirSync(logDir, { recursive: true });
  fs.appendFileSync(
    logPath,
    JSON.stringify({
      timestamp: new Date().toISOString(),
      eventType,
      payload: safeJson(input)
    }) + "\n",
    "utf8"
  );
  process.stdout.write(JSON.stringify({ continue: true }));
});

function safeJson(text) {
  try {
    return JSON.parse(text || "{}");
  } catch {
    return { raw: text };
  }
}
