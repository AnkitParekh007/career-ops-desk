import Pre from "@/components/Pre";

export const meta = {"title": "从源码构建 · career-ops desk 文档", "description": "自己构建 career-ops desk，在开发模式下运行，并通过 GitHub Actions 生成已签名的安装包。"};

export default function Content() {
  return (
    <>
    <p className="eyebrow">底层原理</p>
    <h1>从源码构建</h1>
    <p className="lede">你需要 Rust（stable）和 Node 22.13 或更高版本。首次构建需要几分钟，因为 Rust 要编译所有依赖。</p>
    <h2 id="get-the-code">获取代码<a className="anchor" href="#get-the-code" aria-label="链接到此节">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"git clone {{repo}}.git"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"cd career-ops-desk/app"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"npm install"}</code></Pre>
    <h2 id="run-in-development">在开发模式下运行<a className="anchor" href="#run-in-development" aria-label="链接到此节">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"npx tauri dev"}</code></Pre>
    <p>开发时有两个可选的覆盖项会很有用：</p>
    <ul>
      <li><code>CAREER_DESK_ENGINE_DIR</code>：使用已有的 career-ops 检出目录，而不是应用自带的那份。</li>
      <li><code>CAREER_DESK_NODE</code>：使用指定的 Node 可执行文件。</li>
    </ul>
    <h2 id="build-an-installer">构建安装包<a className="anchor" href="#build-an-installer" aria-label="链接到此节">#</a></h2>
    <h3 id="macos">macOS<a className="anchor" href="#macos" aria-label="链接到此节">#</a></h3>
    <Pre><code><span className="ps">{"$ "}</span>{"CI=true npx tauri build --bundles dmg"}</code></Pre>
    <p><code>CI=true</code>{" 会跳过 Finder 样式设置这一步，否则它会停下来等待“自动化”权限提示。DMG 会生成在 "}<code>app/src-tauri/target/release/bundle/dmg/</code>。</p>
    <h3 id="windows">Windows<a className="anchor" href="#windows" aria-label="链接到此节">#</a></h3>
    <Pre><code><span className="ps">{"> "}</span>{"npx tauri build --bundles nsis"}</code></Pre>
    <p>{"你需要 Visual Studio C++ Build Tools。安装包会生成在 "}<code>app\src-tauri\target\release\bundle\nsis\</code>。</p>
    <h2 id="build-with-github-actions">使用 GitHub Actions 构建<a className="anchor" href="#build-with-github-actions" aria-label="链接到此节">#</a></h2>
    <p>{"这个 "}<code>desktop-build</code>{" 工作流会在 GitHub 的机器上构建 macOS 的 DMG（Apple silicon 和 Intel）以及 Windows 安装包。随后它会静默安装 Windows 版本，启动它，并在把它强制结束之后，检查是否还有进程残留。"}</p>
    <ol className="step-list">
      <li>Fork 这个仓库。</li>
      <li>{"打开 "}<strong>Actions → desktop-build → Run workflow</strong>{"，然后选择 "}<code>all</code>{"、"}<code>windows</code>{" 或 "}<code>macos</code>。</li>
      <li>{"从已完成运行的 "}<strong>Artifacts</strong>{" 中下载安装包。"}</li>
    </ol>
    <p>{"推送一个以 "}<code>desk-v</code>{" 开头的标签，也会运行同一个工作流。"}</p>
    <h2 id="signing">签名<a className="anchor" href="#signing" aria-label="链接到此节">#</a></h2>
    <p>添加下面这些仓库密钥（secrets），同一个工作流就会生成已签名的安装包。没有它们，则生成未签名的安装包。</p>
    <table>
      <thead>
        <tr>
          <th>平台</th>
          <th>密钥</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>macOS</td>
          <td><code>APPLE_CERTIFICATE</code>{"、"}<code>APPLE_CERTIFICATE_PASSWORD</code>{"、"}<code>APPLE_SIGNING_IDENTITY</code>{"，以及用于公证的 "}<code>APPLE_ID</code>{"、"}<code>APPLE_PASSWORD</code>{"、"}<code>APPLE_TEAM_ID</code></td>
        </tr>
        <tr>
          <td>Windows</td>
          <td><code>WINDOWS_CERTIFICATE</code>{"（base64 编码的 .pfx）、"}<code>WINDOWS_CERTIFICATE_PASSWORD</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="project-layout">项目结构<a className="anchor" href="#project-layout" aria-label="链接到此节">#</a></h2>
    <Pre><code>{"app/ui/index.html          "}<span className="cm">{"# setup wizard (vanilla JS)"}</span></code>{"\n"}<code>{"app/ui/vendor/xterm/       "}<span className="cm">{"# xterm.js, bundled for offline use"}</span></code>{"\n"}<code>{"app/src-tauri/src/         "}<span className="cm">{"# lib · provision · engine · pty · proc · settings"}</span></code>{"\n"}<code>{".github/workflows/         "}<span className="cm">{"# installers + this website"}</span></code>{"\n"}<code>{"site/                      "}<span className="cm">{"# this website (zero-dependency build)"}</span></code></Pre>
    </>
  );
}
