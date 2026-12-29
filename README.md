# CodexCloudCN — Codex 云端中文学习与搭建指南

基于 [OpenAI / ChatGPT 官方中文文档](https://learn.chatgpt.com/zh-Hans/docs/cloud) 整理的 **Codex 云端（Codex Cloud）** 系统化中文学习与搭建网站。

- **GitHub 仓库**：[https://github.com/helihui/CodexCloudCN](https://github.com/helihui/CodexCloudCN)
- **GitHub Pages**：[https://helihui.github.io/CodexCloudCN/](https://helihui.github.io/CodexCloudCN/)（已启用 `main` 分支根目录自动部署）

## AI 学习交流

微信扫码加入 **AI 学习交流**，获取更多 Codex / AI 工程化实战资料：

<p align="center">
  <img src="./assets/ai-learning-qr.png" alt="AI 学习交流微信二维码" width="220" />
</p>

## 网站内容模块

1. **快速入门**：Codex 云端概览、三步启动、本地 / 工作树 / 云端运行模式对比。
2. **搭建云端环境**：创建并发布环境、自定义安装脚本与启动技能、状态复用与重新发布、虚拟机规格与限制。
3. **变量、网络与云身份**：环境变量 vs HTTP 网络密钥、个人保管库、互联网访问与软件包管理器预设域名表、Tailscale 专用网络（VPN & TCP `proxy:8088`）、AWS / GCP / Azure OIDC 兼容矩阵。
4. **运行协作与定制指令**：网页/桌面/移动端续聊、HTTP 预览端口、SSH 连接、Enterprise 团队共享、`AGENTS.md` 分层指令链。
5. **第三方集成与 CI/CD**：GitHub PR 代码审查、GitLab MR 集成（测试版）、Slack `@ChatGPT` 委派、Linear 议题与 MCP、GitHub Action (`openai/codex-action@v1`)。
6. **安全、排查与旧版参考**：云端安全与数据保留规则、常见故障排查手册、旧版 Codex 云端（Legacy）参考。
7. **互动搭建工具**：
   - **环境配置生成器**：按套餐、技术栈、网络策略、Tailscale、OIDC 和环境变量/网络密钥自动生成安装脚本、域名允许列表与 `AGENTS.md` 模板。
   - **上线自检清单**：18 项搭建验收清单，进度自动保存在浏览器 `localStorage`。

## 本地运行

项目为纯静态现代前端（零构建依赖），克隆后直接用任意静态文件服务器打开即可：

```bash
git clone https://github.com/helihui/CodexCloudCN.git
cd CodexCloudCN

# 使用 Python 预览
python -m http.server 8080

# 或使用 Node.js 预览
npx serve .
```

然后访问 `http://localhost:8080`。

## 官方文档参考来源

- [Codex 云端](https://learn.chatgpt.com/zh-Hans/docs/cloud)
- [云端环境](https://learn.chatgpt.com/zh-Hans/docs/environments/cloud-environments)
- [Codex 环境模式](https://learn.chatgpt.com/zh-Hans/docs/environments/modes)
- [使用 AGENTS.md 自定义指令](https://learn.chatgpt.com/zh-Hans/docs/agent-configuration/agents-md)
- [使用 Codex 审查 GitHub Pull Request](https://learn.chatgpt.com/zh-Hans/docs/third-party/github)
- [使用 Codex 审查 GitLab 合并请求](https://learn.chatgpt.com/zh-Hans/docs/third-party/gitlab)
- [在 Slack 中使用 ChatGPT](https://learn.chatgpt.com/zh-Hans/docs/third-party/slack)
- [在 Linear 中使用 Codex](https://learn.chatgpt.com/zh-Hans/docs/third-party/linear)
- [Codex GitHub Action](https://learn.chatgpt.com/zh-Hans/docs/github-action)
- [ChatGPT 云端安全](https://learn.chatgpt.com/zh-Hans/docs/enterprise/chatgpt-work-cloud-security)
- [Codex 云端（旧版）](https://learn.chatgpt.com/zh-Hans/docs/environments/cloud-environment)
- [Codex 云端（旧版）：互联网访问](https://learn.chatgpt.com/zh-Hans/docs/cloud/internet-access)
