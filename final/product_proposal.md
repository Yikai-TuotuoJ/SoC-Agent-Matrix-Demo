# 芯片设计Agent工程交付报告

## 工程指令解读

本演示将用户的一条工程指令解释为低功耗 always-on watchdog/reset-monitor 模块的端到端芯片设计任务。总调度Agent以工程负责人身份完成需求拆解、任务分配、依赖管理、LSF运行策略、质量门禁和最终交付。

## 总调度决策

总调度Agent采用固定状态机推进流程：`directive_intake`、`lead_planning`、`frontend_generation`、`verification_and_midend_generation`、`dft_generation`、`backend_generation`、`quality_gate`、`chinese_final_delivery`。规则负责控制流，技能负责方法，子Agent提示词负责职责边界。

## 角色分工

本流程只使用五个工作簿定义的专业子Agent：`frontend-engineer`、`verification-engineer`、`middle-end-engineer`、`dft-engineer`、`backend-engineer`。寄存器和接口定义归前端负责，最终评审归总调度Agent质量门禁负责。

## 生成实现产物

预期实现产物分布在 `rtl/`、`dv/`、`midend/`、`dft/`、`backend/`、`runs/` 和 `scripts/lsf/`。当前仓库提供确定性的任务、规则、模板、校验器和LSF提交策略；实际RTL、验证、DFT、中端和后端文件应在Cursor收到工程指令后由对应子Agent生成。

## 前端RTL交付

前端任务由 `jobs/frontend_job.json` 定义，目标产物包括 RTL package、寄存器 package、顶层模块、接口文档、低功耗约束、模块级 smoke 脚本和 `runs/frontend_module_manifest.json`。

## 验证交付

验证任务由 `jobs/verification_job.json` 定义，目标产物包括验证计划、testbench、smoke test、SVA、覆盖率计划、filelist、回归脚本和 `runs/verification_regression_manifest.json`。

## 中端综合交付

中端任务由 `jobs/middle_end_job.json` 定义，目标产物包括 lint/CDC/RDC、综合、SDC、LEC、报告模板和 `runs/middle_end_manifest.json`。若工艺库或许可证不可用，必须记录阻塞原因，不能声明综合通过。

## DFT交付

DFT任务由 `jobs/dft_job.json` 定义，目标产物包括DFT策略、scan/test-mode wrapper、test-mode SDC、scan/ATPG脚本、ATE交接说明和 `runs/dft_manifest.json`。

## 后端物理实现交付

后端任务由 `jobs/backend_job.json` 定义，目标产物包括floorplan计划、place/route脚本、STA脚本、物理验证脚本、IR/EM脚本、signoff checklist、ECO流程和 `runs/backend_manifest.json`。

## 运行状态

LSF策略已固化到 `scripts/lsf/lsf_policy.json`。前端和验证使用 `regression` 队列及 `regr_hosts`；中端、DFT和后端使用 `high` 队列及 `high_hosts`；可选32位legacy流程使用 `centos7` 队列及 `centos7_hosts`。所有提交命令必须先执行 `mkdir -p runs/logs`，并在LSF shell中执行 `source scripts/lsf/module_setup.sh <role>` 加载服务器模块，再调用具体EDA脚本。没有日志、报告或真实job ID时，不允许声明运行通过或失败。

## 风险与开放问题

主要风险包括许可证、工艺库、低功耗策略、复位控制协议、DFT可控性、后端物理约束和实际LSF环境不可用。若这些事实缺失，子Agent必须生成脚本和manifest，并将运行状态标记为 `blocked` 或 `not_submitted`。不能在未尝试或未记录模块加载路径的情况下简单跳过中端、DFT或后端任务。

## 管理总结

本次升级把演示从松散编排改为确定性自循环流程。成功标志是用户只输入工程指令，总调度Agent自动派发五个子Agent，生成实现产物和运行清单，并以中文输出最终工程交付报告和集成追踪。
