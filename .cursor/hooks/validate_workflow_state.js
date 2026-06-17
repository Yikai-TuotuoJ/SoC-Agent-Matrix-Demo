const path = require("path");
const { validateWorkflowState } = require("../../tools/validate_artifacts");

const workflowStatePath = path.join(process.cwd(), "workflow", "03_workflow_state.json");

try {
  const errors = validateWorkflowState(workflowStatePath);
  if (errors.length === 0) {
    process.stdout.write(JSON.stringify({ continue: true }));
  } else {
    process.stdout.write(JSON.stringify({
      continue: true,
      user_message: `Workflow state warning: ${errors.join("; ")}`
    }));
  }
} catch (error) {
  process.stdout.write(JSON.stringify({
    continue: true,
    user_message: `Workflow state hook warning: ${error.message}`
  }));
}

