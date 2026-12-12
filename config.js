// 作业三 · 配置（公开信息，可以提交到 GitHub）
// ⚠ 这里只能放「项目码」。下载密钥、任何 API key 都不能写进前端代码。
window.CONFIG = {
  LAB: 'https://attention-lab-production.up.railway.app',  // 课程大模型代理所在的服务器
  PROJECT: 'DKJNC9',      // ← 改成你在 /hw3 页面得到的 6 位项目码
  VERSION: 'v2',          // V1 已完成；针对 K10 补充 W10 p.25 的人类工作记忆与 LLM 上下文窗口比较
  TEMPERATURE: 0.3,       // 0–1.5：越低越稳定，答知识题建议 0.2–0.5
  MAX_TOKENS: 1200,       // 单次回答上限（≤ 2000）
  KEEP_TURNS: 6,          // 多轮对话只把最近 6 轮发给模型（记忆窗口）
};
