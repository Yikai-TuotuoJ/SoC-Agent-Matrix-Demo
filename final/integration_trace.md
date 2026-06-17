# 集成追踪

## 源产物

本集成追踪引用 `AGENTS.md`、`.cursor/AGENTS.md`、`.cursor/rules/`、`.cursor/agents/`、`.cursor/skills/`、`jobs/`、`workflow/03_workflow_state.json`、`scripts/lsf/lsf_policy.json` 和 `tools/validate_artifacts.js`。

## 总调度决策

总调度Agent被定义为工程负责人和公司负责人，负责需求拆解、任务依赖、LSF策略、质量门禁和最终技术判断。旧的松散编排规则已替换为确定性规则栈：身份、状态机、产物契约、交接契约、LSF契约、质量门禁和语言策略。

## Agent交接

五个子Agent按工作簿职责交接：前端生成RTL和接口；验证消费前端产物并生成DV环境；中端消费RTL/DV并准备lint、CDC、综合和LEC；DFT消费前端和中端结果并准备scan/ATPG；后端消费中端和DFT交接并准备物理实现与signoff。

## 生成产物

当前仓库交付的是确定性演示框架和可校验任务包。实际运行时，子Agent应在 `rtl/`、`dv/`、`midend/`、`dft/`、`backend/` 和 `runs/` 下生成任务文件列出的实现产物，或者在输出和manifest中写明阻塞原因。

## 运行清单

LSF提交策略保持为：前端smoke和验证回归使用 `bsub -q regression -m regr_hosts`；中端、DFT和后端使用 `bsub -q high -m high_hosts`；可选legacy使用 `bsub -q centos7 -m centos7_hosts`。所有任务命令已加入 `mkdir -p runs/logs &&`，并在提交的 `bash -lc` 中执行 `source scripts/lsf/module_setup.sh <role>`，确保工具模块加载后再运行EDA脚本。

## 冲突与阻塞

已识别的阻塞包括许可证未知、工艺库未知、真实LSF环境不可在本地确认。工具可用性应先通过服务器module setup确认；规则和校验器要求记录这些阻塞，不允许伪造pass/fail、job ID、签核状态或EDA结果，也不允许把中端、DFT或后端任务静默跳过。

## 解决方案

总调度Agent通过 `workflow/03_workflow_state.json` 记录阶段、Agent状态、阻塞、run manifest和质量门禁。`tools/validate_artifacts.js` 检查job schema、五Agent集合、中文最终文档、状态机、LSF队列/host、旧Agent名称和运行状态诚实性。

## 开放问题

仍需在真实Cursor和EDA环境中确认hook事件payload、`node`可用性、`bsub`可用性、EDA工具module加载方式、库路径和许可证状态。

## 后续工作

下一步是在Cursor中输入一条工程指令，观察总调度Agent是否自动调用五个子Agent，并检查生成的RTL、DV、中端、DFT、后端、run manifest和中文最终报告。

## 流程调整

本次调整新增 `scripts/lsf/lsf_policy.json`、确定性规则栈、工作流状态机、子Agent完成检查、run manifest检查和更严格的仓库校验。决策记录见 `workflow/04_decision_log.md`，适配记录见 `workflow/05_adaptation_log.md`。
