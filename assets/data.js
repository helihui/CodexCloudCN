// CodexCloudCN 结构化中文学习与搭建文档
// 内容整理自 OpenAI / ChatGPT 官方中文文档 (learn.chatgpt.com/zh-Hans/docs/)

export const NAV_GROUPS = [
  {
    title: '快速上手',
    items: ['overview', 'modes']
  },
  {
    title: '搭建云端环境（核心）',
    items: ['create-env', 'customize-setup', 'vm-specs']
  },
  {
    title: '变量、网络与云身份',
    items: ['env-secrets', 'network-access', 'vpn-tailscale', 'oidc-cloud']
  },
  {
    title: '运行协作与定制指令',
    items: ['run-preview-ssh', 'enterprise-share', 'agents-md']
  },
  {
    title: '第三方集成与 CI/CD',
    items: ['github-review', 'gitlab-review', 'slack', 'linear', 'github-action']
  },
  {
    title: '安全、排查与旧版参考',
    items: ['cloud-security', 'troubleshooting', 'legacy-cloud']
  },
  {
    title: '互动搭建工具',
    items: ['builder', 'checklist']
  }
];

export const DOCS = {
  overview: {
    id: 'overview',
    title: '概览与核心价值',
    summary: '从排查缺陷到开发新功能，把编码任务交给 Codex 在云端独立虚拟机中运行，电脑休眠也不中断。',
    sourceLabel: 'Codex 云端',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/cloud',
    html: `
      <h2>为什么使用 Codex 云端</h2>
      <div class="card-grid">
        <div class="info-card">
          <div class="info-card-title">按需选择代码仓库</div>
          <p class="info-card-desc">默认环境可用时无需选择仓库即可启动任务；也可检出已连接的 GitHub 或 GitLab.com 任意有权仓库。</p>
        </div>
        <div class="info-card">
          <div class="info-card-title">后台持续运行</div>
          <p class="info-card-desc">每项任务拥有独立工作空间与虚拟机，即使本机进入睡眠状态，任务依然持续执行。</p>
        </div>
        <div class="info-card">
          <div class="info-card-title">审查差异与交付</div>
          <p class="info-card-desc">在网页端、桌面应用或移动端查看改动文件与检查结果，就绪后直接提交代码或发起 Pull Request。</p>
        </div>
      </div>

      <h2>三步启动第一个云端任务</h2>
      <div class="steps-list">
        <div class="step-card">
          <div class="step-num">1</div>
          <div class="step-body">
            <h4>选择“云端”</h4>
            <p>登录 ChatGPT。在网页版或桌面应用中开始聊天，选择 <strong>Work in（工作位置） &gt; 云端</strong>；在移动端直接打开 <strong>Codex</strong>。</p>
          </div>
        </div>
        <div class="step-card">
          <div class="step-num">2</div>
          <div class="step-body">
            <h4>选择环境</h4>
            <p>若看到<strong>默认环境</strong>，直接选择即可开始，无需绑定代码仓库。Enterprise 工作空间请选择已发布且有权访问的环境。</p>
          </div>
        </div>
        <div class="step-card">
          <div class="step-num">3</div>
          <div class="step-body">
            <h4>发送任务并审查结果</h4>
            <p>可先尝试无仓库任务：“编写一个 Python 脚本，按文件内容查找重复文件，然后用示例文件测试脚本。”随后在同一聊天中继续迭代。</p>
          </div>
        </div>
      </div>

      <h2>推荐搭建学习路径</h2>
      <div class="card-grid">
        <a class="info-card" href="#create-env">
          <div class="info-card-title">1. 创建并发布环境</div>
          <p class="info-card-desc">准备可复用的仓库、依赖、工具与启动技能。</p>
        </a>
        <a class="info-card" href="#env-secrets">
          <div class="info-card-title">2. 环境变量与网络密钥</div>
          <p class="info-card-desc">用代理占位符安全注入 443 端口 HTTPS 凭据。</p>
        </a>
        <a class="info-card" href="#network-access">
          <div class="info-card-title">3. 网络访问与 Tailscale</div>
          <p class="info-card-desc">配置软件包管理器白名单、GitHub 限制与内网 VPN。</p>
        </a>
        <a class="info-card" href="#builder">
          <div class="info-card-title">4. 互动配置生成器</div>
          <p class="info-card-desc">勾选技术栈与安全策略，一键生成搭建方案与 AGENTS.md。</p>
        </a>
      </div>

      <div class="callout">
        <div class="callout-title">提示：关于旧版（Legacy）</div>
        <p><strong>Codex 云端（旧版）</strong> 仍支持代码审查以及部分 Linear / GitHub 集成，但官方计划逐步弃用。新建云端搭建请优先使用本指南介绍的最新版「云端环境」。</p>
      </div>
    `
  },

  modes: {
    id: 'modes',
    title: '运行模式对比',
    summary: '在本地、Git 工作树与云端三种运行位置之间，理解隔离边界与适用场景。',
    sourceLabel: 'Codex 环境模式',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/environments/modes',
    html: `
      <h2>三种运行位置对比</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>模式</th>
              <th>运行位置</th>
              <th>隔离方式</th>
              <th>适用场景</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>本地（Local）</strong></td>
              <td>当前计算机</td>
              <td>直接在当前项目目录中工作</td>
              <td>需要本机进程、本地浏览器登录态、现有内网 VPN 的即时开发</td>
            </tr>
            <tr>
              <td><strong>工作树（Worktree）</strong></td>
              <td>当前计算机</td>
              <td>独立的 Git 工作树副本</td>
              <td>在同一仓库并行跑多个任务，避免互相覆盖工作区改动</td>
            </tr>
            <tr>
              <td><strong>云端（Cloud）</strong></td>
              <td>OpenAI 托管虚拟机</td>
              <td>每项任务独立工作空间</td>
              <td>长耗时任务、跨设备续聊、团队复用标准环境、CI/Slack/Linear 委派</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>环境不会自动继承什么？</h2>
      <div class="callout warn">
        <div class="callout-title">关键心智模型</div>
        <p>云端任务只使用云端环境中可用的文件与服务。<strong>您计算机上的本地文件、正在运行的进程、浏览器登录状态、个人技能与本机 VPN 访问权限，都不会自动转移到云端。</strong></p>
      </div>

      <h2>GitHub 与 GitLab 自动配置差异</h2>
      <ul>
        <li><strong>GitHub.com：</strong>从桌面应用中的项目启动任务且已连接 GitHub 账号时，默认环境可自动使用关联仓库。</li>
        <li><strong>GitLab.com：</strong>不支持项目自动配置，需在网页端或桌面端手动<a href="#create-env">创建可复用环境</a>。</li>
        <li><strong>向运行中任务添加仓库：</strong>属于独立操作，即使在移动端也可让 Codex 克隆环境有权访问的仓库。</li>
      </ul>
    `
  },

  'create-env': {
    id: 'create-env',
    title: '创建并发布环境',
    summary: '在网页端或桌面应用中创建可复用的云端环境，完成依赖安装、校验并发布给后续任务使用。',
    sourceLabel: '云端环境',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/environments/cloud-environments#create-and-publish-an-environment',
    html: `
      <h2>创建可复用环境的 6 个步骤</h2>
      <div class="steps-list">
        <div class="step-card">
          <div class="step-num">1</div>
          <div class="step-body">
            <h4>打开创建入口</h4>
            <p>新任务中选择 <strong>工作位置 &gt; 云端</strong>，展开<strong>选择环境</strong>并点击<strong>创建环境</strong>。（也可通过 <strong>设置 &gt; Codex 云端 &gt; 环境 &gt; 创建环境</strong> 进入。）</p>
          </div>
        </div>
        <div class="step-card">
          <div class="step-num">2</div>
          <div class="step-body">
            <h4>选择代码仓库</h4>
            <p>选择要检出的仓库。按提示连接 GitHub；若有 GitLab 选项，选择您的 GitLab.com 连接并搜索项目。</p>
          </div>
        </div>
        <div class="step-card">
          <div class="step-num">3</div>
          <div class="step-body">
            <h4>启动自动探测与安装</h4>
            <p>点击<strong>开始</strong>。Codex 会自动检查仓库、安装依赖项与工具，并测试基础工作流。</p>
          </div>
        </div>
        <div class="step-card">
          <div class="step-num">4</div>
          <div class="step-body">
            <h4>补充权限与信息</h4>
            <p>按提示授予缺失访问权限，或在对话中指定所需的运行时版本、命令或私有服务配置。</p>
          </div>
        </div>
        <div class="step-card">
          <div class="step-num">5</div>
          <div class="step-body">
            <h4>审查并发布</h4>
            <p>核对环境设置报告、配置项与文件，保存更改后点击<strong>发布（Publish）</strong>。</p>
          </div>
        </div>
        <div class="step-card">
          <div class="step-num">6</div>
          <div class="step-body">
            <h4>启动新任务验证</h4>
            <p>看到<strong>环境已发布</strong>后，点击<strong>启动新任务</strong>并描述首个编码目标以完成端到端验收。</p>
          </div>
        </div>
      </div>

      <h2>“保存”与“发布”的区别</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>操作</th>
              <th>实际效果</th>
              <th>影响范围</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>保存（Save）</strong></td>
              <td>存储配置（部分设置立即对当前配置会话生效）</td>
              <td>草稿状态，新任务尚不可用</td>
            </tr>
            <tr>
              <td><strong>发布 / 重新发布（Publish）</strong></td>
              <td>固化已准备好的文件系统快照</td>
              <td>新启动的任务从此快照起步；已运行任务保留各自状态</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>复用正在运行任务的设置</h2>
      <p>在桌面应用中，如果 <strong>环境 &gt; 云端</strong> 旁出现<strong>编辑</strong>，可以直接在当前聊天调整配置：</p>
      <ol>
        <li>点击<strong>编辑</strong>，检查代码仓库、脚本和访问设置。</li>
        <li>点击<strong>应用到此聊天</strong>，使更改在当前任务生效。</li>
        <li>若想复用到后续任务，选择<strong>保存以供后续聊天使用</strong>，命名后点击<strong>保存环境</strong>。</li>
      </ol>
    `
  },

  'customize-setup': {
    id: 'customize-setup',
    title: '自定义安装与启动',
    summary: '无需手写复杂脚本，通过对话让 Codex 维护安装脚本与启动技能，并掌握状态复用和更新机制。',
    sourceLabel: '自定义安装和启动过程',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/environments/cloud-environments#default-universal-image',
    html: `
      <h2>两个核心配置字段</h2>
      <p>Codex 会自动识别仓库所需的运行时、软件包版本、工具与服务，并将验证通过的配置记录在两个字段中：</p>
      <div class="card-grid">
        <div class="info-card">
          <div class="info-card-title">安装脚本（Install Script）</div>
          <p class="info-card-desc">用于安装依赖项、拉取缓存与准备开发资源的命令。</p>
        </div>
        <div class="info-card">
          <div class="info-card-title">启动技能（Startup Skill）</div>
          <p class="info-card-desc">用于启动服务并检查服务是否就绪的标准化指令。</p>
        </div>
      </div>

      <h2>浏览器操作与 Playwright</h2>
      <ul>
        <li>若工作空间支持<strong>云端浏览器或计算机使用</strong>功能，可直接让 Codex 在云端计算机中操作网站或应用，<strong>无需安装 Playwright</strong>。</li>
        <li>若需要可重复执行的端到端浏览器自动化测试，可安装 Playwright、配套浏览器二进制文件及系统依赖项：</li>
      </ul>
      <div class="code-block">
        <div class="code-header"><span>bash — Playwright 示例</span><button class="copy-btn">复制</button></div>
        <pre><code>npm ci
npx playwright install --with-deps chromium
npx playwright test</code></pre>
      </div>

      <h2>重用和更新已保存状态</h2>
      <ul>
        <li><strong>已发布环境中的新任务：</strong>直接从准备好的文件系统启动，节省依赖安装时间。</li>
        <li><strong>现有任务：</strong>保留自己已保存的文件（含未提交更改和临时安装的工具）。</li>
        <li><strong>代码仓库刷新：</strong>在后台自动执行，保留依赖项缓存，不会重新运行安装或启动命令。</li>
      </ul>
      <p>需要升级环境时：前往 <strong>设置 &gt; Codex 云端 &gt; 环境</strong>，点击目标环境的 <strong>… &gt; 编辑</strong>，描述变更并让 Codex 测试，保存后点击<strong>重新发布</strong>。</p>

      <div class="callout danger">
        <div class="callout-title">重要提醒</div>
        <p>保存任务状态不能替代版本控制。所有重要更改请及时提交（commit）或保存输出产物。</p>
      </div>
    `
  },

  'vm-specs': {
    id: 'vm-specs',
    title: '虚拟机规格与限制',
    summary: '查看各 ChatGPT 套餐对应的云端虚拟机默认配置、状态保留期限及当前已知限制。',
    sourceLabel: '虚拟机规格与当前限制',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/environments/cloud-environments#%E8%99%9A%E6%8B%9F%E6%9C%BA%E8%A7%84%E6%A0%BC',
    html: `
      <h2>默认虚拟机资源规格</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ChatGPT 套餐</th>
              <th>vCPU</th>
              <th>内存</th>
              <th>磁盘空间</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Plus、Edu Plus</td>
              <td>2</td>
              <td>8 GiB</td>
              <td>8 GiB</td>
            </tr>
            <tr>
              <td>Pro、Business、Enterprise</td>
              <td>4</td>
              <td>16 GiB</td>
              <td>32 GiB</td>
            </tr>
            <tr>
              <td>Edu、Edu Pro</td>
              <td>4</td>
              <td>16 GiB</td>
              <td>32 GiB</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><strong>状态保留期限：</strong>从您上次发起一轮对话或恢复任务时算起，已保存的虚拟机状态默认最多保留 <strong>7 天</strong> 供恢复。</p>
      <p>Enterprise 客户可联系 OpenAI 客户团队申请更大规格或自定义虚拟机规格。</p>

      <h2>当前限制清单</h2>
      <ul>
        <li><strong>浏览器与计算机使用：</strong>仅部分云任务支持，是否出现<strong>桌面</strong>查看器取决于应用版本和工作空间配置。</li>
        <li><strong>自托管 GitHub Enterprise Server：</strong>云端环境目前<strong>不支持</strong>。</li>
        <li><strong>个人技能同步：</strong>云任务可使用存储在代码仓库中的技能；本地计算机上的个人技能<strong>不会自动同步</strong>到云端。</li>
      </ul>
    `
  },

  'env-secrets': {
    id: 'env-secrets',
    title: '环境变量与网络密钥',
    summary: '正确区分直接传递的环境变量与代理替换的 HTTP 网络密钥，并用个人保管库管理成员自有凭据。',
    sourceLabel: '环境变量和网络密钥',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/environments/cloud-environments#configure-environment-variables-and-network-secrets',
    html: `
      <h2>环境变量 vs 网络密钥</h2>
      <p>在环境配置中，点击<strong>环境变量</strong>或 <strong>HTTP 密钥</strong>旁边的<strong>管理</strong>进行配置：</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>配置类型</th>
              <th>适用场景</th>
              <th>传递机制与安全性</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>环境变量</strong></td>
              <td>程序必须直接读取的明文配置值（如 <code>APP_MODE=development</code>）</td>
              <td>直接传递给环境中的进程。</td>
            </tr>
            <tr>
              <td><strong>HTTP 网络密钥</strong></td>
              <td>发送给特定 HTTPS 服务的凭据（如私有注册表 Token、API Key）</td>
              <td>程序只看到<strong>占位符</strong>。请求发往允许的目标且使用 <strong>443 端口 HTTPS</strong> 时，代理将其替换为真实值，原始凭据不会出现在本地进程或文件中。</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout warn">
        <div class="callout-title">三条关键规则</div>
        <ul>
          <li>网络密钥的<strong>键名</strong>不能与任何直接传递的环境变量同名。</li>
          <li>保存<strong>归环境所有</strong>的网络密钥时，其允许的目标域名会自动加入受限互联网访问允许列表。</li>
          <li>直接传递的环境变量和<strong>个人值</strong>不会自动添加允许域名。</li>
        </ul>
      </div>

      <h2>个人保管库（Personal Vault）</h2>
      <p>共享环境可以要求每位使用者通过自己的账号提供凭据值。<strong>共享环境时，只会共享键名要求，您的个人凭据绝不会共享。</strong></p>
      <ol>
        <li>打开 <strong>设置 &gt; Codex 云端 &gt; 个人保管库</strong>。</li>
        <li>点击<strong>添加</strong>，选择<strong>类型</strong>（环境变量 / 网络密钥），填写与环境要求匹配的<strong>键</strong>与个人<strong>值</strong>。</li>
        <li>在<strong>适用于</strong>中选择<strong>所有环境</strong>或<strong>选定的环境</strong>，点击<strong>保存</strong>。</li>
      </ol>
      <p><strong>优先级：</strong>为特定环境单独设置的值，优先级高于「所有环境」通用默认值。</p>
    `
  },

  'network-access': {
    id: 'network-access',
    title: '互联网访问与代理',
    summary: '精细控制云端虚拟机可访问的公共互联网域名，查看完整的软件包管理器预设清单及 GitHub 仓库限制方案。',
    sourceLabel: '连接到服务',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/environments/cloud-environments#connect-to-services',
    html: `
      <h2>配置公共互联网范围</h2>
      <ol>
        <li>在环境配置中前往 <strong>网络访问</strong>。</li>
        <li>选择访问策略：
          <ul>
            <li><strong>完全访问：</strong>开启「允许不受限制地访问互联网」（会禁用域名白名单控制）。</li>
            <li><strong>受限访问（推荐）：</strong>关闭「允许不受限制地访问互联网」，按需开启「允许访问软件包管理器域名」，并在「其他允许的域名」中添加所需主机。</li>
          </ul>
        </li>
        <li>保存配置并在环境设置期间测试，最后<strong>发布或重新发布</strong>环境。</li>
      </ol>

      <div class="callout">
        <div class="callout-title">与 VPN 相互独立</div>
        <p>公共互联网设置仅适用于 Tailscale 之外的连接。即使关闭公共互联网访问，已配置的 Tailscale VPN 依然正常工作。另外，允许访问域名不会自动授予该服务的身份认证权限。</p>
      </div>

      <h2>“软件包管理器”预设包含的域名</h2>
      <p>对于已注册的根域名，Codex 也允许对应的 <code>www</code> 主机名；其他子域名必须单独加入允许列表。</p>

      <div class="domain-group">
        <div class="domain-group-title">npm 与 Yarn</div>
        <div class="domain-chips">
          <span class="domain-chip">registry.npmjs.org</span>
          <span class="domain-chip">registry.yarnpkg.com</span>
        </div>
      </div>

      <div class="domain-group">
        <div class="domain-group-title">PyPI 与 PyTorch</div>
        <div class="domain-chips">
          <span class="domain-chip">pypi.org</span>
          <span class="domain-chip">files.pythonhosted.org</span>
          <span class="domain-chip">download.pytorch.org</span>
          <span class="domain-chip">download-r2.pytorch.org</span>
        </div>
      </div>

      <div class="domain-group">
        <div class="domain-group-title">Rust 与 Go</div>
        <div class="domain-chips">
          <span class="domain-chip">crates.io</span>
          <span class="domain-chip">index.crates.io</span>
          <span class="domain-chip">static.crates.io</span>
          <span class="domain-chip">static.rust-lang.org</span>
          <span class="domain-chip">proxy.golang.org</span>
          <span class="domain-chip">sum.golang.org</span>
        </div>
      </div>

      <div class="domain-group">
        <div class="domain-group-title">Maven 与 Gradle</div>
        <div class="domain-chips">
          <span class="domain-chip">repo.maven.apache.org</span>
          <span class="domain-chip">repo1.maven.org</span>
          <span class="domain-chip">plugins.gradle.org</span>
          <span class="domain-chip">plugins-artifacts.gradle.org</span>
          <span class="domain-chip">services.gradle.org</span>
          <span class="domain-chip">downloads.gradle.org</span>
        </div>
      </div>

      <div class="domain-group">
        <div class="domain-group-title">Bazel、Buf 与 CPAN</div>
        <div class="domain-chips">
          <span class="domain-chip">bcr.bazel.build</span>
          <span class="domain-chip">mirror.bazel.build</span>
          <span class="domain-chip">buf.build</span>
          <span class="domain-chip">cpan.metacpan.org</span>
        </div>
      </div>

      <div class="domain-group">
        <div class="domain-group-title">Ubuntu / Debian 与供应商软件仓库</div>
        <div class="domain-chips">
          <span class="domain-chip">archive.ubuntu.com</span>
          <span class="domain-chip">security.ubuntu.com</span>
          <span class="domain-chip">ports.ubuntu.com</span>
          <span class="domain-chip">ppa.launchpadcontent.net</span>
          <span class="domain-chip">deb.debian.org</span>
          <span class="domain-chip">security.debian.org</span>
          <span class="domain-chip">packages.microsoft.com</span>
          <span class="domain-chip">apt.buildkite.com</span>
          <span class="domain-chip">developer.download.nvidia.com</span>
          <span class="domain-chip">deb.nodesource.com</span>
        </div>
      </div>

      <div class="domain-group">
        <div class="domain-group-title">GitHub 源码、归档、发布与 LFS &amp; 其他</div>
        <div class="domain-chips">
          <span class="domain-chip">github.com</span>
          <span class="domain-chip">codeload.github.com</span>
          <span class="domain-chip">github-cloud.githubusercontent.com</span>
          <span class="domain-chip">github-cloud.s3.amazonaws.com</span>
          <span class="domain-chip">release-assets.githubusercontent.com</span>
          <span class="domain-chip">dl.google.com</span>
          <span class="domain-chip">pkgconfig.freedesktop.org</span>
        </div>
      </div>

      <h2>限制对 GitHub 代码仓库的访问</h2>
      <p>在关闭「允许不受限制地访问互联网」后，可开启 <strong>仅允许 Git 访问选定的代码仓库</strong>：</p>
      <ul>
        <li>启用后，该环境中的聊天<strong>无法使用 GitHub 连接器</strong>（即使针对选定仓库）。</li>
        <li>终端中的 <code>git</code> 和 <code>gh</code> 仅能访问选定仓库；请使用 <code>git clone</code> + HTTPS URL，<strong>不要使用 <code>gh repo clone</code></strong>。</li>
        <li>仍可用 <code>gh</code> 查看选定仓库的 PR 和议题，但不支持跨仓库搜索。</li>
      </ul>
    `
  },

  'vpn-tailscale': {
    id: 'vpn-tailscale',
    title: '专用网络（VPN / Tailscale）',
    summary: '通过 Tailscale 将云端虚拟机接入企业内网，访问私有 HTTP、HTTPS、数据库和 SSH 等 TCP 服务。',
    sourceLabel: '专用网络连接（VPN）',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/environments/cloud-environments#connect-to-private-services-with-tailscale',
    html: `
      <h2>配置 Tailscale 接入步骤</h2>
      <ol>
        <li>在 Tailscale 管理控制台生成 Auth Key，<strong>同时勾选</strong>：
          <ul>
            <li><strong>可重复使用（Reusable）：</strong>允许每个新任务虚拟机加入网络。</li>
            <li><strong>临时设备（Ephemeral）：</strong>任务离线后自动移除节点。</li>
          </ul>
        </li>
        <li>在 Codex 环境配置中点击 <strong>Tailscale</strong> 旁边的铅笔图标，填入连接凭据。</li>
        <li>在 Tailscale 中配置所需的 IPv4 子网路由、分流 DNS（Split DNS）或 MagicDNS 与 ACL 访问规则。</li>
        <li>保存配置并<strong>发布或重新发布</strong>环境，启动新任务测试连通性。</li>
      </ol>
      <p>对于经由 Tailscale 访问的目标，<strong>无需</strong>再在 Codex 中另行配置 IP 或域名允许列表。</p>

      <h2>内部 DNS 解析要求</h2>
      <p>使用内部域名时，请在 Tailscale 配置分流 DNS 指向企业内部 DNS 服务器，并使用完全限定主机名（如 <code>api.corp.example.com</code>），确保其解析为经由 Tailscale 路由可达的 <strong>IPv4 地址</strong>。</p>

      <h2>连接数据库 / SSH 等 TCP 服务</h2>
      <div class="callout">
        <div class="callout-title">必读：TCP 必须走 HTTP CONNECT 代理</div>
        <p>TCP 客户端必须通过环境中地址为 <code>proxy:8088</code> 的 HTTP CONNECT 代理建立连接（直连代理或本地转发工具均可）。使用主机名时请保留主机名，交由代理解析 DNS。</p>
      </div>
      <ul>
        <li>TCP 隧道<strong>不会</strong>拦截 TLS，也不会注入网络密钥。客户端必须自行提供凭据并校验 TLS 证书。</li>
        <li>需要替换网络密钥的请求仍须走 HTTPS 代理且仅在 <strong>443 端口</strong>生效。</li>
      </ul>

      <h2>撤销 VPN 连接注意事项</h2>
      <p>从草稿中移除 VPN 配置<strong>不会</strong>撤销已有连接。要彻底让正在运行的任务失去访问权限，请<strong>替换或终止</strong>受影响的环境。</p>
    `
  },

  'oidc-cloud': {
    id: 'oidc-cloud',
    title: 'OIDC 访问云资源',
    summary: '无需长期密钥，通过 OpenID Connect 让云端任务获取 AWS、Google Cloud 与 Azure 的短期访问凭据。',
    sourceLabel: '使用 OIDC 访问云资源',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/environments/cloud-environments#connect-a-cloud-identity',
    html: `
      <h2>配置步骤</h2>
      <ol>
        <li>在已保存环境中打开 <strong>高级 &gt; OIDC</strong> 设置，点击<strong>添加</strong>或<strong>创建连接…</strong>。</li>
        <li>在云提供商侧使用界面显示的 <strong>签发者（Issuer）</strong>、<strong>受众（Audience）</strong> 和 <strong>主体（Subject）/ 声明条件</strong> 配置信任关系并授权。</li>
        <li>确认连接已关联至环境并核对别名。请在网络策略中分别放行身份提供商端点和目标服务域名。</li>
        <li>保存并<strong>重新发布</strong>环境。在新任务中分别测试<strong>一项允许的操作</strong>与<strong>一项被拒绝的操作</strong>。</li>
      </ol>

      <h2>AWS 兼容性</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>服务 / 工作流</th><th>状态</th><th>范围与限制</th></tr></thead>
          <tbody>
            <tr><td>AWS CLI &amp; boto3</td><td><span class="status-pill status-ok">支持</span></td><td>身份验证与凭据续期</td></tr>
            <tr><td>Amazon S3</td><td><span class="status-pill status-ok">支持</span></td><td>对象读写、Terraform 状态、预签名请求</td></tr>
            <tr><td>Amazon ECR</td><td><span class="status-pill status-ok">支持</span></td><td>私有注册表拉取与推送镜像</td></tr>
            <tr><td>AWS CodeArtifact</td><td><span class="status-pill status-ok">支持</span></td><td>npm 与 Python 软件包安装及发布</td></tr>
            <tr><td>Amazon EKS</td><td><span class="status-pill status-ok">支持</span></td><td><code>kubectl</code>、Helm、日志、exec、端口转发</td></tr>
            <tr><td>Amazon ECS</td><td><span class="status-pill status-ok">支持</span></td><td>Fargate exec 与端口转发</td></tr>
            <tr><td>Amazon Bedrock</td><td><span class="status-pill status-ok">支持</span></td><td>仅限 Nova Micro 文本推理与流式输出</td></tr>
            <tr><td>Amazon RDS IAM 登录</td><td><span class="status-pill status-no">暂不支持</span></td><td>PostgreSQL / MySQL IAM 数据库鉴权</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Google Cloud 兼容性</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>服务 / 工作流</th><th>状态</th><th>范围与限制</th></tr></thead>
          <tbody>
            <tr><td><code>gcloud</code> &amp; Cloud Storage</td><td><span class="status-pill status-ok">支持</span></td><td>含 Terraform 状态与可续传上传</td></tr>
            <tr><td>Artifact Registry 容器</td><td><span class="status-pill status-ok">支持</span></td><td>拉取与推送 Docker 镜像（已测单层最大 1 GiB）</td></tr>
            <tr><td>Artifact Registry 软件包</td><td><span class="status-pill status-ok">支持</span></td><td>npm / Python / Maven，上传上限 10 MiB</td></tr>
            <tr><td>GKE</td><td><span class="status-pill status-ok">支持</span></td><td><code>kubectl</code>、部署、日志、exec、端口转发</td></tr>
            <tr><td>IAM / Secret Manager / KMS</td><td><span class="status-pill status-ok">支持</span></td><td>不含服务账号密钥导出</td></tr>
            <tr><td>Cloud SQL IAM 登录</td><td><span class="status-pill status-no">暂不支持</span></td><td>IAM 数据库身份验证</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Azure 兼容性</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>服务 / 工作流</th><th>状态</th><th>范围与限制</th></tr></thead>
          <tbody>
            <tr><td>Azure CLI 与身份配置文件</td><td><span class="status-pill status-ok">支持</span></td><td>身份验证和配置文件选择</td></tr>
            <tr><td>Resource Manager / Blob / ADLS</td><td><span class="status-pill status-no">暂不支持</span></td><td>尚不支持 OIDC 工作流</td></tr>
            <tr><td>Container Registry 拉取/推送</td><td><span class="status-pill status-no">暂不支持</span></td><td>尚不支持镜像拉取与推送</td></tr>
          </tbody>
        </table>
      </div>
    `
  },

  'run-preview-ssh': {
    id: 'run-preview-ssh',
    title: '运行、预览与 SSH',
    summary: '跨设备无缝继续云端任务，通过专用 HTTPS HTTP 预览或 SSH 直接调试正在运行的环境。',
    sourceLabel: '运行和继续任务',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/environments/cloud-environments#how-codex-cloud-tasks-run',
    html: `
      <h2>跨设备继续任务</h2>
      <p>在网页端选择 <strong>工作位置 &gt; 云端</strong>，或在移动端打开 <strong>Codex</strong>，重新打开同一个任务即可无缝接续对话与文件状态。每项任务均在独立工作空间运行，电脑休眠不影响执行。</p>

      <h2>HTTP 预览（浏览器直接访问运行中的应用）</h2>
      <ol>
        <li>请 Codex 启动开发服务器并告知监听端口。</li>
        <li>若端口未出现在列表中，编辑任务环境，在 <strong>HTTP 预览</strong> 下添加端口号并按回车，依次点击 <strong>应用 &gt; 应用到此聊天</strong>。</li>
        <li>在任务面板打开对应端口的专用 HTTPS 链接。<strong>只有您本人可访问该链接</strong>；移除端口即可阻断新请求。</li>
      </ol>

      <h2>SSH 访问</h2>
      <p>若环境已启用 <strong>SSH 访问</strong>，可在桌面应用选择 <strong>SSH &gt; 设置 SSH</strong>，选定配置名称后点击<strong>创建并复制命令</strong>。Codex 会将其写入本地 SSH 配置，随后即可在本地终端或编辑器连接。注意：关闭 SSH 访问后，已有连接可能仍会保持有效。</p>
    `
  },

  'enterprise-share': {
    id: 'enterprise-share',
    title: 'Enterprise 团队共享',
    summary: '在工作空间内共享已发布的云端环境，了解 RBAC 权限、凭据隔离与智能体安全基线。',
    sourceLabel: '在 Enterprise 工作空间内共享',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/environments/cloud-environments#share-an-environment-with-your-workspace',
    html: `
      <h2>共享环境步骤</h2>
      <ol>
        <li>打开环境配置，进入 <strong>隐私 &gt; 谁可以使用</strong>。</li>
        <li>选择您的工作空间（设为<strong>仅自己</strong>则恢复私有）。</li>
        <li>保存更改；若环境尚未发布，请点击<strong>发布</strong>。</li>
      </ol>

      <h2>安全边界与权限控制</h2>
      <ul>
        <li><strong>任务隔离：</strong>同事可基于同一共享环境启动各自任务，但无法查看他人任务或编辑环境配置。</li>
        <li><strong>RBAC 权限：</strong><strong>在云端使用 Codex</strong> 决定谁能运行任务；<strong>管理工作空间环境</strong> 决定谁能创建和编辑共享环境。</li>
        <li><strong>共享前必查：</strong>已准备好的文件、归环境所有凭据、云身份（OIDC）以及 VPN 连接可能会让使用者共同访问对应服务。代码仓库权限与个人连接仍取决于运行任务的账号本身。</li>
        <li><strong>智能体安全策略：</strong>管理员配置的全局策略与各环境自身的域名允许列表同时生效。</li>
      </ul>
    `
  },

  'agents-md': {
    id: 'agents-md',
    title: 'AGENTS.md 定制指令',
    summary: '通过全局与分层项目 AGENTS.md 文件，让云端和本地 Codex 稳定遵循您的测试命令、约定与审查规则。',
    sourceLabel: '使用 AGENTS.md 自定义指令',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/agent-configuration/agents-md',
    html: `
      <h2>指令查找与合并顺序</h2>
      <p>Codex 会在启动时按以下顺序构建指令链（上限 <code>project_doc_max_bytes</code> 默认 <strong>32 KiB</strong>）：</p>
      <ol>
        <li><strong>全局范围：</strong>在 <code>~/.codex</code>（或 <code>CODEX_HOME</code>）中优先读取 <code>AGENTS.override.md</code>，否则读取 <code>AGENTS.md</code>。</li>
        <li><strong>项目范围：</strong>从 Git 根目录沿路径逐级向下查找到当前工作目录；每个目录依次查找 <code>AGENTS.override.md</code> &gt; <code>AGENTS.md</code> &gt; 备用文件名。</li>
        <li><strong>覆盖原则：</strong>越靠近当前工作目录的文件位置越靠后，其规则会覆盖上层规则。</li>
      </ol>

      <h2>推荐仓库根目录模板</h2>
      <div class="code-block">
        <div class="code-header"><span>markdown — AGENTS.md</span><button class="copy-btn">复制</button></div>
        <pre><code># AGENTS.md

## Repository expectations
- 修改代码后请运行 \`pnpm test\` 与 \`pnpm run lint\`。
- 新增公开 API 时同步更新 \`docs/\` 文档。

## Code Review Rules

### 安全性与兼容性
- 禁止在代码、测试快照或日志中写入真实令牌与私钥。
- 不要在未经说明的情况下破坏已发布接口的向后兼容性。</code></pre>
      </div>
    `
  },

  'github-review': {
    id: 'github-review',
    title: 'GitHub PR 代码审查',
    summary: '连接 GitHub 仓库后使用 @codex review 与 @codex security review 自动或手动审查 Pull Request。',
    sourceLabel: 'GitHub 代码审查',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/third-party/github',
    html: `
      <h2>启用与触发方式</h2>
      <ol>
        <li>将 GitHub 代码仓库连接到 Codex（需要推送或管理员权限）。</li>
        <li>打开 <strong>Codex 设置（chatgpt.com/settings/code-review）</strong>，选择仓库并按需开启<strong>自动审查</strong>。</li>
        <li>手动触发：在 PR 评论中输入 <code>@codex review</code>（仅标记 <strong>P0 / P1</strong> 级别高风险问题）。</li>
        <li>安全审查：输入 <code>@codex security review</code>，完成后可在关联任务的<strong>安全报告</strong>选项卡查看完整结果。</li>
      </ol>

      <h2>定向审查技巧</h2>
      <div class="code-block">
        <div class="code-header"><span>PR 评论示例</span><button class="copy-btn">复制</button></div>
        <pre><code>@codex review 请检查数据库迁移中是否存在锁定或数据丢失风险</code></pre>
      </div>

      <h2>编写高效的审查规则</h2>
      <ul>
        <li>将项目专属规则写入 <code>AGENTS.md</code> 的 <code>## Code Review Rules</code> 小节。</li>
        <li>聚焦于影响重大的业务约束、数据边界与副作用，并明确说明「安全的做法/例外」。</li>
        <li>把格式、Lint 等机械性检查留给 CI。</li>
      </ul>
    `
  },

  'gitlab-review': {
    id: 'gitlab-review',
    title: 'GitLab MR 集成（测试版）',
    summary: '在 Codex 云端接入 GitLab.com 或自托管 GitLab 19.0+ 实例，配置服务账户与 Webhook 审查合并请求。',
    sourceLabel: 'GitLab 代码审查',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/third-party/gitlab',
    html: `
      <div class="callout">
        <div class="callout-title">测试版说明</div>
        <p>GitLab 代码审查目前处于测试阶段，适用于所有 ChatGPT 套餐，在 Codex 云端运行。暂不支持桌面应用中的 GitHub 专属仓库操作。</p>
      </div>

      <h2>接入方式选择</h2>
      <ul>
        <li><strong>GitLab.com：</strong>先在 ChatGPT 中连接 GitLab 账户，然后在 Codex 云端为项目创建<strong>项目环境</strong>并开启「允许 GitLab 活动触发 Codex」。</li>
        <li><strong>自托管 GitLab / Dedicated：</strong>由工作空间管理员配置模板并在 <strong>Codex 云端 &gt; 设置 &gt; 连接器</strong> 设置服务账户（自动创建 <code>ChatGPT Codex Connector</code> 或填入具备 <code>api</code> 作用域且有效期 ≥ 30 天的令牌）。</li>
      </ul>

      <h2>Webhook 与版本要求</h2>
      <ul>
        <li>项目与群组 webhook 签名功能要求 <strong>GitLab 19.0+</strong>（自托管 19.0 需确认 <code>webhook_signing_token</code> 已启用；19.1 起默认移除该标志）。</li>
        <li>群组 webhook 覆盖所有子项目，但要求 <strong>GitLab Premium 或 Ultimate</strong> 且连接用户为群组所有者。</li>
        <li>在 MR 评论中输入 <code>@codex review</code>（手动可指出 P0/P1/P2，自动审查聚焦 P0/P1）。</li>
      </ul>
    `
  },

  slack: {
    id: 'slack',
    title: 'Slack 团队协作',
    summary: '在 Slack 频道中 @ChatGPT 直接委派代码仓库任务到 Codex 云端，并接收审批与结果回调。',
    sourceLabel: '在 Slack 中使用 ChatGPT',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/third-party/slack',
    html: `
      <h2>前置条件</h2>
      <ul>
        <li>工作空间已启用云端委派与 Slack 部署。</li>
        <li>必须至少有一个<strong>已发布且共享给工作空间</strong>的云端环境（个人环境不在选择范围内）。</li>
        <li>若启用了基于角色的访问控制（RBAC），服务账号与发起请求的用户都须具备 Codex 云端访问权限。</li>
        <li>仅支持组织内部的公开/私密频道，<strong>不支持 Slack Connect 外部共享频道</strong>。</li>
      </ul>

      <h2>发起与跟进任务</h2>
      <div class="code-block">
        <div class="code-header"><span>Slack 频道消息示例</span><button class="copy-btn">复制</button></div>
        <pre><code>@ChatGPT 请排查 acme/storefront 中的结账功能测试为何失败，并提出修复方案。</code></pre>
      </div>
      <p>在同一消息串中继续 <code>@ChatGPT</code> 并使用同一账号，可复用原任务环境继续工作。审批卡片虽然是私密的，但<strong>最终回复对频道所有成员可见</strong>，切勿在提示词中粘贴密钥。</p>
    `
  },

  linear: {
    id: 'linear',
    title: 'Linear 议题集成',
    summary: '在 Linear 议题中直接分配或 @Codex 发起云端任务，也可通过分流规则自动化及配置本地 MCP。',
    sourceLabel: '在 Linear 中使用 Codex',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/third-party/linear',
    html: `
      <h2>设置步骤</h2>
      <ol>
        <li>在 Codex 中连接 GitHub 并创建对应代码仓库环境。</li>
        <li>前往 <strong>Codex 设置 &gt; connectors</strong>，为工作空间安装 <strong>Codex for Linear</strong>。</li>
        <li>在任意 Linear 议题评论串中提及 <code>@Codex</code> 完成账户关联。</li>
      </ol>

      <h2>委派与自动分流</h2>
      <ul>
        <li><strong>直接分配：</strong>像分配成员一样将议题指派给 Codex。</li>
        <li><strong>评论触发：</strong><code>@Codex 请在 openai/codex 中修复这个问题</code>。</li>
        <li><strong>自动分流：</strong>在 Linear 团队设置中开启 Triage（分流），新增分流规则选择 <strong>委派 &gt; Codex</strong>（会使用议题创建者的账户运行）。</li>
      </ul>

      <h2>本地访问 Linear（MCP）</h2>
      <div class="code-block">
        <div class="code-header"><span>bash — CLI 一键添加</span><button class="copy-btn">复制</button></div>
        <pre><code>codex mcp add linear --url https://mcp.linear.app/mcp</code></pre>
      </div>
      <p>或手动写入 <code>~/.codex/config.toml</code>：</p>
      <div class="code-block">
        <div class="code-header"><span>toml</span><button class="copy-btn">复制</button></div>
        <pre><code>[mcp_servers.linear]
url = "https://mcp.linear.app/mcp"</code></pre>
      </div>
    `
  },

  'github-action': {
    id: 'github-action',
    title: 'GitHub Action 自动化',
    summary: '使用官方 openai/codex-action@v1 在 GitHub Actions CI/CD 流水线中运行非交互式 Codex 任务。',
    sourceLabel: 'Codex GitHub Action',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/github-action',
    html: `
      <h2>PR 自动审查工作流示例</h2>
      <p>先在 GitHub 仓库 Secrets 中保存 <code>OPENAI_API_KEY</code>，然后创建 <code>.github/workflows/codex-review.yml</code>：</p>
      <div class="code-block">
        <div class="code-header"><span>yaml — .github/workflows/codex-review.yml</span><button class="copy-btn">复制</button></div>
        <pre><code>name: Codex pull request review
on:
  pull_request:
    types: [opened, synchronize, reopened]

jobs:
  codex:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    outputs:
      final_message: \${{ steps.run_codex.outputs.final-message }}
    steps:
      - uses: actions/checkout@v5
        with:
          ref: refs/pull/\${{ github.event.pull_request.number }}/merge
          fetch-depth: 0
          persist-credentials: false

      - name: Run Codex
        id: run_codex
        uses: openai/codex-action@v1
        with:
          openai-api-key: \${{ secrets.OPENAI_API_KEY }}
          prompt-file: .github/codex/prompts/review.md
          output-file: codex-output.md

  post_feedback:
    runs-on: ubuntu-latest
    needs: codex
    if: needs.codex.outputs.final_message != ''
    permissions:
      issues: write
      pull-requests: write
    steps:
      - name: Post Codex feedback
        uses: actions/github-script@v7
        with:
          github-token: \${{ github.token }}
          script: |
            await github.rest.issues.createComment({
              owner: context.repo.owner,
              repo: context.repo.repo,
              issue_number: context.payload.pull_request.number,
              body: process.env.CODEX_FINAL_MESSAGE,
            });
        env:
          CODEX_FINAL_MESSAGE: \${{ needs.codex.outputs.final_message }}</code></pre>
      </div>

      <h2>安全检查清单</h2>
      <ul>
        <li>默认保持 <code>safety-strategy: drop-sudo</code>（移除 sudo 权限保护内存机密），多租户运行器切勿设为 <code>unsafe</code>。</li>
        <li>Windows 运行器必须显式设置 <code>safety-strategy: unsafe</code>。</li>
        <li>限制触发账户（<code>allow-users</code> / <code>allow-bots</code>），并对 PR/议题文本中的隐藏注释做提示词注入过滤。</li>
      </ul>
    `
  },

  'cloud-security': {
    id: 'cloud-security',
    title: '云端安全与数据保留',
    summary: '了解托管执行边界、数据加密、各类数据保留规则与企业零数据保留（ZDR）注意事项。',
    sourceLabel: 'ChatGPT 云端安全',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/enterprise/chatgpt-work-cloud-security',
    html: `
      <h2>核心安全原则</h2>
      <ul>
        <li>云任务运行于 OpenAI 管理的共享基础设施虚拟机沙盒内，传输与静态存储均加密。</li>
        <li>默认情况下，Business、Enterprise 与 Edu 工作空间数据<strong>不用于模型训练</strong>。</li>
        <li>云端浏览器、网页搜索、已连接应用、代码/shell 网络访问是四项<strong>彼此独立</strong>的权限控制。</li>
      </ul>

      <h2>数据保留规则速查</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>数据类别</th><th>保留与删除规则</th></tr></thead>
          <tbody>
            <tr><td>工作模式对话</td><td>遵循工作空间对话保留设置；已删除聊天通常 30 天内永久删除。</td></tr>
            <tr><td>托管执行状态和快照</td><td>生命周期独立于对话；结束任务或删除聊天不会立即清除全部快照。</td></tr>
            <tr><td>临时上传文件（Enterprise）</td><td>未存入文件库且无其他策略时，可能在 48 小时后过期。</td></tr>
            <tr><td>合规日志记录</td><td>合规日志平台记录可供访问 30 天。</td></tr>
            <tr><td>已保存的记忆 / 文件库文件</td><td>分别遵循独立控制；删除对话不会自动删除它们。</td></tr>
          </tbody>
        </table>
      </div>

      <div class="callout danger">
        <div class="callout-title">零数据保留（ZDR）提醒</div>
        <p>工作云端的「本地计算机访问」功能<strong>不提供严格的零数据保留</strong>。若组织要求严格 ZDR，请勿启用该功能。</p>
      </div>
    `
  },

  troubleshooting: {
    id: 'troubleshooting',
    title: '故障排查指南',
    summary: '快速定位环境配置失败、软件包下载报错、环境变量/密钥缺失、Tailscale DNS 与未发布状态等问题。',
    sourceLabel: '排查环境配置问题',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/environments/cloud-environments#%E6%8E%92%E6%9F%A5%E7%8E%AF%E5%A2%83%E9%85%8D%E7%BD%AE%E5%92%8C%E8%BF%90%E8%A1%8C%E6%97%B6%E8%AE%BF%E9%97%AE%E9%97%AE%E9%A2%98',
    html: `
      <h2>1. 环境配置失败或缺少工具</h2>
      <ul>
        <li>在配置对话中定位报错命令，直接让 Codex 诊断并重跑（如“安装 pnpm 并运行项目测试”）。</li>
        <li>若初始配置失败，点击<strong>重试</strong>；若需修改源码或锁文件，请先在编码任务里改动后再回到环境配置。</li>
      </ul>

      <h2>2. 软件包下载或 HTTPS 请求失败</h2>
      <ol>
        <li>检查目标精确主机名（以及下载重定向主机）是否在<strong>允许的域名</strong>列表中。</li>
        <li>确认客户端配置的注册表 URL 与凭据本身有效（允许域名不等于授予访问权限）。</li>
        <li>使用网络密钥时，确认其允许域名覆盖目标域名，且走 <strong>443 端口 HTTPS</strong>。</li>
        <li>Enterprise 工作空间请联系管理员同步检查<strong>智能体安全</strong>全局策略。</li>
      </ol>

      <h2>3. 缺少必填值或程序读到占位符</h2>
      <ul>
        <li>如果程序必须在本地读取真实明文，请将其从 <strong>HTTP 密钥</strong> 改为 <strong>环境变量</strong>。</li>
        <li>使用个人保管库时，核对<strong>键名</strong>与环境要求完全一致，并确认<strong>适用于</strong>范围包含当前环境。</li>
      </ul>

      <h2>4. Tailscale VPN 已连接但无法访问服务</h2>
      <ul>
        <li>用 <code>curl</code> 测试时<strong>不要加 <code>--noproxy</code></strong>，确保流量经由环境 HTTP/HTTPS 代理。</li>
        <li>IP 能通但域名不通：检查 Tailscale 分流 DNS 是否指向内网 DNS 服务器，且 FQDN 解析为 IPv4。</li>
      </ul>

      <h2>5. 任务看不到新环境或刚修改的配置</h2>
      <p>在 <strong>设置 &gt; Codex 云端 &gt; 环境</strong> 中检查是否仍带有<strong>未发布</strong>标记。修改后必须点击<strong>重新发布</strong>，且仅对<strong>新启动的任务</strong>生效。</p>
    `
  },

  'legacy-cloud': {
    id: 'legacy-cloud',
    title: '旧版 Codex 云端参考',
    summary: '汇总 Codex 云端（Legacy）容器生命周期、codex-universal 默认镜像、12 小时缓存与安全风险说明。',
    sourceLabel: 'Codex 云端（旧版）',
    sourceUrl: 'https://learn.chatgpt.com/zh-Hans/docs/environments/cloud-environment',
    html: `
      <div class="callout warn">
        <div class="callout-title">弃用提示</div>
        <p>本页仅适用于仍依赖旧版代码审查、Linear/GitHub 集成的环境。新项目请直接采用<a href="#create-env">新版云端环境</a>。</p>
      </div>

      <h2>旧版与新版核心差异</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>维度</th><th>新版云端环境</th><th>旧版 Codex 云端</th></tr></thead>
          <tbody>
            <tr><td>镜像与配置</td><td>对话式探测 + 安装脚本 / 启动技能</td><td><code>openai/codex-universal</code> + 设置/维护脚本</td></tr>
            <tr><td>密钥机制</td><td>环境变量 + HTTP 网络密钥（443 代理替换）</td><td>密钥仅设置脚本阶段可见，智能体启动前移除</td></tr>
            <tr><td>缓存与保留</td><td>发布快照 + 单任务状态默认 7 天</td><td>容器状态最多缓存 12 小时</td></tr>
            <tr><td>网络控制</td><td>软件包管理器预设 + Tailscale VPN + OIDC</td><td>关闭 / 常用依赖项 / 全部，支持限制 HTTP 方法（GET/HEAD/OPTIONS）</td></tr>
          </tbody>
        </table>
      </div>

      <h2>旧版设置脚本注意事项</h2>
      <p>设置脚本与智能体在不同的 Bash 会话中执行，因此 <code>export</code> 不会延续到智能体阶段；如需持久生效，请写入 <code>~/.bashrc</code> 或环境设置面板。</p>

      <h2>警惕提示词注入风险</h2>
      <p>旧版互联网访问文档特别提醒：当智能体读取不可信的网页、Issue 或依赖 README 时，可能遭遇提示词注入（例如诱导执行 <code>git show HEAD | curl -X POST ...</code>）。务必遵循最小域名与 HTTP 方法限制原则。</p>
    `
  },

  builder: {
    id: 'builder',
    title: '互动工具：环境配置生成器',
    summary: '根据你的套餐、技术栈、网络策略、Tailscale 与 OIDC 选项，自动生成可直接复制或下载的 Codex 云端搭建方案与 AGENTS.md 模板。',
    html: `<p>在下方勾选你的项目实际需求，页面将实时生成对应的安装脚本、启动技能、允许域名清单与推荐 <code>AGENTS.md</code>：</p>`
  },

  checklist: {
    id: 'checklist',
    title: '互动工具：上线自检清单',
    summary: '对照 18 项关键检查点逐项验收你的 Codex 云端环境，确保安全、网络、共享与集成全部就绪。',
    html: `<p>完成每一项后勾选确认，进度会自动保存在当前浏览器的本地存储中。</p>`
  }
};
