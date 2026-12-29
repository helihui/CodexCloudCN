// 互动工具：Codex 云端环境配置生成器 & 上线自检清单

export const PACKAGE_MANAGER_DOMAINS = {
  npm: ['registry.npmjs.org', 'registry.yarnpkg.com'],
  python: ['pypi.org', 'files.pythonhosted.org', 'download.pytorch.org', 'download-r2.pytorch.org'],
  rust: ['crates.io', 'index.crates.io', 'static.crates.io', 'static.rust-lang.org'],
  go: ['proxy.golang.org', 'sum.golang.org'],
  jvm: ['repo.maven.apache.org', 'repo1.maven.org', 'plugins.gradle.org', 'plugins-artifacts.gradle.org', 'services.gradle.org', 'downloads.gradle.org'],
  bazel: ['bcr.bazel.build', 'mirror.bazel.build'],
  github: ['github.com', 'codeload.github.com', 'github-cloud.githubusercontent.com', 'github-cloud.s3.amazonaws.com', 'release-assets.githubusercontent.com'],
  os: ['archive.ubuntu.com', 'security.ubuntu.com', 'ports.ubuntu.com', 'ppa.launchpadcontent.net', 'deb.debian.org', 'security.debian.org'],
  vendors: ['packages.microsoft.com', 'apt.buildkite.com', 'developer.download.nvidia.com', 'deb.nodesource.com'],
  misc: ['buf.build', 'cpan.metacpan.org', 'dl.google.com', 'pkgconfig.freedesktop.org']
};

export const CHECKLIST_GROUPS = [
  {
    title: '一、环境基础与代码仓库',
    items: [
      { id: 'c1', title: '确认账号已连接 GitHub 或 GitLab.com', desc: '云端环境不支持自托管 GitHub Enterprise Server；GitLab.com 需手动创建可复用环境。' },
      { id: 'c2', title: '在「工作位置 > 云端」创建并命名环境', desc: '检查所选代码仓库，确认安装脚本与启动技能符合项目实际需求。' },
      { id: 'c3', title: '确认环境已完成「发布（Publish）」', desc: '未发布（草稿）环境无法供新任务使用；每次修改配置后需重新发布。' },
      { id: 'c4', title: '在仓库根目录准备 AGENTS.md', desc: '写明常用测试、Lint 与构建命令，以及子目录专用的覆盖规则。' }
    ]
  },
  {
    title: '二、变量、网络密钥与访问控制',
    items: [
      { id: 'c5', title: '区分「环境变量」与「HTTP 网络密钥」', desc: '程序直接读取的值用环境变量；HTTPS 443 凭据优先用网络密钥（代理占位符替换，不落盘）。' },
      { id: 'c6', title: '核对网络密钥的允许域名且无同名冲突', desc: '网络密钥键名不得与直接传递的环境变量同名。' },
      { id: 'c7', title: '按最小权限原则配置互联网访问', desc: '关闭不受限制访问，仅开启「软件包管理器」预设及必须的其他允许域名。' },
      { id: 'c8', title: '必要时开启「仅允许 Git 访问选定的代码仓库」', desc: '注意启用后 GitHub 连接器在聊天中不可用，请改用 git clone HTTPS URL。' }
    ]
  },
  {
    title: '三、专用网络与云身份（按需）',
    items: [
      { id: 'c9', title: 'Tailscale 密钥启用「可重复使用」与「临时设备」', desc: '确保新虚拟机可加入网络，任务离线后节点自动清理。' },
      { id: 'c10', title: '配置分流 DNS 与 IPv4 子网路由', desc: '内部域名需解析为 IPv4，TCP 服务（如数据库/SSH）需经由 proxy:8088 CONNECT 代理。' },
      { id: 'c11', title: 'OIDC 连接已在云端配置信任关系并测试正反用例', desc: '新任务中分别测试一条「允许的操作」和一条「被拒绝的操作」。' }
    ]
  },
  {
    title: '四、团队共享与安全合规',
    items: [
      { id: 'c12', title: '共享前检查已准备的文件与归环境所有凭据', desc: '个人凭据不会随环境共享，改用「个人保管库」让成员各自填写。' },
      { id: 'c13', title: 'Enterprise 工作空间已核对智能体安全策略', desc: '确认全局策略、RBAC（在云端使用 Codex / 管理工作空间环境）均已放行。' },
      { id: 'c14', title: '如要求严格零数据保留（ZDR），停用本地计算机访问', desc: '工作云端的本地计算机访问功能不提供严格 ZDR。' }
    ]
  },
  {
    title: '五、集成与验收',
    items: [
      { id: 'c15', title: '启动一个新任务完成端到端构建与测试', desc: '验证依赖下载、私有服务调用和单元测试在无人工干预下通过。' },
      { id: 'c16', title: '确认 HTTP 预览端口或 SSH 访问按需开关', desc: '不需要时移除预览端口以阻断新请求；重要改动及时提交 Git（状态默认仅保留 7 天）。' },
      { id: 'c17', title: '配置 GitHub / GitLab 代码审查规则', desc: '在 AGENTS.md 中添加 ## Code Review Rules，测试 @codex review。' },
      { id: 'c18', title: '如启用 Slack / Linear，验证至少一次委派与回调', desc: 'Slack 仅支持共享且已发布的环境，且不支持 Slack Connect 频道。' }
    ]
  }
];

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderBuilderHtml() {
  return `
    <div class="tool-panel" id="env-builder">
      <h3 style="margin-top:0;">1. 选择基础参数</h3>
      <div class="form-grid">
        <div class="form-field">
          <label for="b-plan">ChatGPT 套餐</label>
          <select id="b-plan">
            <option value="plus">Plus / Edu Plus（2 vCPU / 8 GiB / 8 GiB）</option>
            <option value="pro" selected>Pro / Business / Enterprise / Edu Pro（4 vCPU / 16 GiB / 32 GiB）</option>
          </select>
        </div>
        <div class="form-field">
          <label for="b-repo">代码托管平台</label>
          <select id="b-repo">
            <option value="github">GitHub.com</option>
            <option value="gitlab">GitLab.com</option>
          </select>
        </div>
        <div class="form-field">
          <label for="b-network">公共互联网策略</label>
          <select id="b-network">
            <option value="restricted" selected>受限访问（推荐：软件包管理器预设 + 白名单）</option>
            <option value="unrestricted">允许不受限制地访问互联网</option>
          </select>
        </div>
        <div class="form-field">
          <label for="b-share">可见范围</label>
          <select id="b-share">
            <option value="private">仅自己（私有环境）</option>
            <option value="workspace">工作空间共享（Enterprise / Slack 可用）</option>
          </select>
        </div>
      </div>

      <h3>2. 技术栈与可选能力</h3>
      <div class="checkbox-grid">
        <label class="check-pill"><input type="checkbox" class="b-stack" value="node" checked /> Node.js / pnpm</label>
        <label class="check-pill"><input type="checkbox" class="b-stack" value="python" /> Python / pytest</label>
        <label class="check-pill"><input type="checkbox" class="b-stack" value="go" /> Go</label>
        <label class="check-pill"><input type="checkbox" class="b-stack" value="rust" /> Rust / Cargo</label>
        <label class="check-pill"><input type="checkbox" class="b-stack" value="playwright" /> Playwright 浏览器测试</label>
        <label class="check-pill"><input type="checkbox" id="b-tailscale" /> 启用 Tailscale VPN</label>
        <label class="check-pill"><input type="checkbox" id="b-oidc-aws" /> OIDC（AWS）</label>
        <label class="check-pill"><input type="checkbox" id="b-oidc-gcp" /> OIDC（GCP）</label>
        <label class="check-pill"><input type="checkbox" id="b-secret" checked /> 添加私有网络密钥示例</label>
      </div>

      <div class="form-grid">
        <div class="form-field">
          <label for="b-extra-domains">其他允许的域名（逗号或换行分隔）</label>
          <input type="text" id="b-extra-domains" placeholder="例如：api.example.com, packages.corp.example.com" />
        </div>
        <div class="form-field">
          <label for="b-port">HTTP 预览端口（可选）</label>
          <input type="text" id="b-port" value="3000" placeholder="例如：3000 或 5173" />
        </div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-primary" id="b-copy-all" type="button">复制完整配置方案</button>
        <button class="btn" id="b-download" type="button">下载为 Markdown 文件</button>
      </div>
    </div>

    <div id="builder-output"></div>
  `;
}

export function bindBuilderEvents(container, showToast) {
  const out = container.querySelector('#builder-output');
  if (!out) return;

  let lastMarkdown = '';

  function build() {
    const plan = container.querySelector('#b-plan').value;
    const repo = container.querySelector('#b-repo').value;
    const network = container.querySelector('#b-network').value;
    const share = container.querySelector('#b-share').value;
    const stacks = Array.from(container.querySelectorAll('.b-stack:checked')).map((el) => el.value);
    const tailscale = container.querySelector('#b-tailscale').checked;
    const oidcAws = container.querySelector('#b-oidc-aws').checked;
    const oidcGcp = container.querySelector('#b-oidc-gcp').checked;
    const secret = container.querySelector('#b-secret').checked;
    const extraDomainsRaw = container.querySelector('#b-extra-domains').value;
    const port = container.querySelector('#b-port').value.trim() || '3000';

    const extraDomains = extraDomainsRaw
      .split(/[,\n\s]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const spec = plan === 'plus'
      ? '2 vCPU / 8 GiB 内存 / 8 GiB 磁盘（状态默认保留 7 天）'
      : '4 vCPU / 16 GiB 内存 / 32 GiB 磁盘（状态默认保留 7 天）';

    // 安装脚本
    const installLines = ['#!/usr/bin/env bash', 'set -euo pipefail'];
    const testCmds = [];
    if (stacks.includes('node')) {
      installLines.push('', '# Node.js / pnpm 依赖', 'corepack enable || true', 'pnpm install --frozen-lockfile || npm ci');
      testCmds.push('pnpm test');
    }
    if (stacks.includes('python')) {
      installLines.push('', '# Python 依赖', 'python3 -m pip install --upgrade pip', 'pip install -r requirements.txt');
      testCmds.push('pytest');
    }
    if (stacks.includes('go')) {
      installLines.push('', '# Go 模块依赖', 'go mod download');
      testCmds.push('go test ./...');
    }
    if (stacks.includes('rust')) {
      installLines.push('', '# Rust 依赖预拉取', 'cargo fetch');
      testCmds.push('cargo test');
    }
    if (stacks.includes('playwright')) {
      installLines.push('', '# Playwright 浏览器与系统依赖', 'npx playwright install --with-deps chromium');
      testCmds.push('npx playwright test');
    }
    if (installLines.length === 2) {
      installLines.push('', '# 请根据项目实际情况补充依赖安装命令', 'echo "Ready"');
    }

    // 启动技能
    const startLines = [
      '1. 检查依赖是否已安装，若锁文件更新则重新执行安装脚本。',
      `2. 启动开发服务并监听 ${port} 端口（建议绑定 0.0.0.0 或 localhost）。`,
      `3. 通过健康检查确认 http://localhost:${port} 返回 200。`,
      `4. 提示用户可在任务「HTTP 预览」中打开 ${port} 端口进行验证。`
    ];

    // 允许域名
    const domainSet = new Set();
    if (network === 'restricted') {
      PACKAGE_MANAGER_DOMAINS.github.forEach((d) => domainSet.add(d));
      PACKAGE_MANAGER_DOMAINS.os.forEach((d) => domainSet.add(d));
      if (stacks.includes('node') || stacks.includes('playwright')) PACKAGE_MANAGER_DOMAINS.npm.forEach((d) => domainSet.add(d));
      if (stacks.includes('python')) PACKAGE_MANAGER_DOMAINS.python.forEach((d) => domainSet.add(d));
      if (stacks.includes('go')) PACKAGE_MANAGER_DOMAINS.go.forEach((d) => domainSet.add(d));
      if (stacks.includes('rust')) PACKAGE_MANAGER_DOMAINS.rust.forEach((d) => domainSet.add(d));
      extraDomains.forEach((d) => domainSet.add(d));
      if (secret) domainSet.add('packages.example.com');
    }

    // AGENTS.md 模板
    const agentsMd = [
      '# AGENTS.md',
      '',
      '## Repository Expectations',
      ...(testCmds.length ? testCmds.map((c) => `- 修改代码后请运行 \`${c}\` 验证。`) : ['- 提交前运行项目测试与检查。']),
      '- 重要修改请及时提交到当前分支，避免依赖 7 天虚拟机状态保留。',
      '',
      '## Code Review Rules',
      '',
      '### 安全性与边界',
      '- 禁止将真实令牌、密码或私钥硬编码到源文件或日志中。',
      '- 新增外部 HTTPS 调用时，请确认对应域名已加入云端环境网络允许列表。'
    ].join('\n');

    const checklistLines = [
      `- 虚拟机规格：${spec}`,
      `- 代码仓库：${repo === 'github' ? 'GitHub.com（支持项目自动配置与 Git 仓库访问限制）' : 'GitLab.com（需手动创建可复用环境，不支持项目自动配置）'}`,
      `- 可见范围：${share === 'workspace' ? '共享给工作空间（Slack @ChatGPT 委派必需）' : '仅自己'}`,
      `- 互联网访问：${network === 'unrestricted' ? '不受限制（请额外注意提示词注入风险）' : '受限模式 + 软件包管理器预设'}`
    ];
    if (tailscale) checklistLines.push('- VPN（Tailscale）：创建同时勾选「可重复使用」与「临时设备」的 Auth Key；TCP 服务经 proxy:8088 连接。');
    if (oidcAws) checklistLines.push('- OIDC（AWS）：在「高级 > OIDC」创建连接，配置 IAM Trust Policy 的 Issuer / Audience / Subject。');
    if (oidcGcp) checklistLines.push('- OIDC（GCP）：在「高级 > OIDC」创建连接，配置 Workload Identity Federation 信任条件。');
    if (secret) checklistLines.push('- HTTP 网络密钥：键 `REGISTRY_TOKEN` / 允许域名 `packages.example.com`（仅 443 端口 HTTPS 替换占位符）。');

    lastMarkdown = [
      '# Codex Cloud 环境配置方案',
      '',
      '## 配置摘要',
      ...checklistLines,
      '',
      '## 安装脚本',
      '```bash',
      installLines.join('\n'),
      '```',
      '',
      '## 启动技能',
      startLines.join('\n'),
      '',
      '## 允许的域名清单',
      network === 'unrestricted'
        ? '已选择「允许不受限制地访问互联网」，无需手动配置域名白名单。'
        : Array.from(domainSet).map((d) => `- \`${d}\``).join('\n'),
      '',
      '## 推荐 AGENTS.md',
      '```markdown',
      agentsMd,
      '```'
    ].join('\n');

    out.innerHTML = `
      <div class="callout">
        <div class="callout-title">生成结果摘要</div>
        <ul style="margin:6px 0 0;padding-left:18px;">
          ${checklistLines.map((l) => `<li>${esc(l.replace(/^- /, ''))}</li>`).join('')}
        </ul>
      </div>

      <h3>安装脚本（Install Script）</h3>
      <div class="code-block">
        <div class="code-header"><span>bash</span><button class="copy-btn" data-copy-target="b-install">复制</button></div>
        <pre><code id="b-install">${esc(installLines.join('\n'))}</code></pre>
      </div>

      <h3>启动技能（Startup Skill）</h3>
      <div class="code-block">
        <div class="code-header"><span>text</span><button class="copy-btn" data-copy-target="b-start">复制</button></div>
        <pre><code id="b-start">${esc(startLines.join('\n'))}</code></pre>
      </div>

      <h3>允许的域名清单（Network Allowlist）</h3>
      ${
        network === 'unrestricted'
          ? '<p>当前为不受限制模式。生产环境建议切换为受限模式以降低提示词注入和数据泄露风险。</p>'
          : `<div class="domain-group"><div class="domain-chips">${Array.from(domainSet).map((d) => `<span class="domain-chip">${esc(d)}</span>`).join('')}</div></div>`
      }

      <h3>推荐 AGENTS.md 模板</h3>
      <div class="code-block">
        <div class="code-header"><span>markdown</span><button class="copy-btn" data-copy-target="b-agents">复制</button></div>
        <pre><code id="b-agents">${esc(agentsMd)}</code></pre>
      </div>
    `;
  }

  container.querySelectorAll('select, input').forEach((el) => {
    el.addEventListener('change', build);
    el.addEventListener('input', build);
  });

  container.querySelector('#b-copy-all')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(lastMarkdown);
      showToast('已复制完整 Markdown 配置方案');
    } catch {
      showToast('复制失败，请手动选择文本');
    }
  });

  container.querySelector('#b-download')?.addEventListener('click', () => {
    const blob = new Blob([lastMarkdown], { type: 'text/markdown;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'codex-cloud-setup.md';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('已下载 codex-cloud-setup.md');
  });

  build();
}

const CHECK_KEY = 'codex_cloud_cn_checklist_v1';

export function renderChecklistHtml() {
  return `
    <div class="checklist-summary">
      <div>
        <strong style="font-size:15px;">上线自检进度：<span id="cl-count">0 / 18</span></strong>
        <div style="font-size:12.5px;color:var(--fg-subtle);">勾选状态自动保存在本地浏览器中</div>
      </div>
      <div style="display:flex;align-items:center;gap:12px;flex:1;max-width:340px;">
        <div class="progress-track" style="flex:1;height:8px;">
          <div id="cl-bar" class="progress-fill" style="width:0%"></div>
        </div>
        <button class="btn" id="cl-reset" type="button">重置</button>
      </div>
    </div>
    <div id="cl-groups">
      ${CHECKLIST_GROUPS.map((g) => `
        <div class="checklist-group">
          <h3 style="margin-top:16px;">${esc(g.title)}</h3>
          ${g.items.map((item) => `
            <label class="checklist-item" data-id="${item.id}">
              <input type="checkbox" data-check="${item.id}" />
              <div>
                <div class="checklist-item-title">${esc(item.title)}</div>
                <div class="checklist-item-desc">${esc(item.desc)}</div>
              </div>
            </label>
          `).join('')}
        </div>
      `).join('')}
    </div>
  `;
}

export function bindChecklistEvents(container, showToast) {
  let state = {};
  try {
    state = JSON.parse(localStorage.getItem(CHECK_KEY) || '{}');
  } catch {
    state = {};
  }

  const total = CHECKLIST_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

  function syncUI() {
    let done = 0;
    container.querySelectorAll('[data-check]').forEach((cb) => {
      const id = cb.dataset.check;
      const checked = Boolean(state[id]);
      cb.checked = checked;
      if (checked) done++;
      cb.closest('.checklist-item')?.classList.toggle('done', checked);
    });
    const countEl = container.querySelector('#cl-count');
    const barEl = container.querySelector('#cl-bar');
    if (countEl) countEl.textContent = `${done} / ${total}`;
    if (barEl) barEl.style.width = `${Math.round((done / total) * 100)}%`;
  }

  container.querySelectorAll('[data-check]').forEach((cb) => {
    cb.addEventListener('change', () => {
      state[cb.dataset.check] = cb.checked;
      localStorage.setItem(CHECK_KEY, JSON.stringify(state));
      syncUI();
    });
  });

  container.querySelector('#cl-reset')?.addEventListener('click', () => {
    state = {};
    localStorage.setItem(CHECK_KEY, JSON.stringify(state));
    syncUI();
    showToast('已重置上线自检清单');
  });

  syncUI();
}
