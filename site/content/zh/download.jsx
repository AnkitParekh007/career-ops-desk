import Link from "@/components/LocaleLink";

export const meta = {"title": "下载适用于 macOS 和 Windows 的 career-ops desk", "description": "下载 career-ops desk：适用于 Apple silicon 和 Intel Mac 的 DMG，以及适用于 Windows 10 和 11、仅 3.3 MB 的当前用户安装包。"};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">下载</p>
        <h1 className="split"><span className="split-line"><span>下载应用，</span></span><span className="split-line"><span><em>省去繁琐设置。</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>免费且开源。安装包很小，其余所需内容由应用在设置过程中自行下载。</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap">
        <div className="dl-grid" data-stagger="">
          <article className="dl-card" data-os-card="mac">
            <span className="badge-me">你的系统</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.4-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" />
              </svg>
              <h2>macOS</h2>
            </div>
            <ul>
              <li>macOS 12 Monterey 或更高版本</li>
              <li>提供 Apple silicon（M 系列）和 Intel 两种版本</li>
              <li>拖入“应用程序”即可安装的 DMG</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-apple-silicon.dmg">Apple silicon (M1+)</a>{" "}<a className="btn btn-ghost" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-intel.dmg">Intel Mac</a>{" "}<Link className="btn btn-ghost" href="/docs/install-macos/">安装指南</Link></div>
          </article>
          <article className="dl-card" data-os-card="windows">
            <span className="badge-me">你的系统</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3 5.1 10.4 4v7.1H3zm0 13.8 7.4 1.1v-7H3zM11.3 3.9 21 2.5v8.6h-9.7zm0 16.2 9.7 1.4v-8.6h-9.7z" />
              </svg>
              <h2>Windows</h2>
            </div>
            <ul>
              <li>Windows 10 或 11，64 位</li>
              <li>安装包仅 3.3 MB，只为当前用户安装，无需管理员权限</li>
              <li>如果缺少 Microsoft 的 WebView2 运行时，会自动获取</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-windows-x64-setup.exe">下载 Windows 版</a>{" "}<Link className="btn btn-ghost" href="/docs/install-windows/">安装指南</Link></div>
          </article>
        </div>
        <div className="callout" data-reveal="">
          <div>
            <p><strong>早期预览版。</strong>{"安装包尚未进行代码签名，因此首次打开应用时，macOS 和 Windows 会显示警告。安装指南会告诉你如何绕过它。"}</p>
            <p>{"不确定自己用的是哪种 Mac？打开苹果菜单 → "}<strong>关于本机</strong>{"：如果显示“芯片：Apple M…”，就是 Apple silicon。每个文件及其 SHA-256 校验和都列在"}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">发布页面</a>{"上，你也可以"}<Link href="/docs/build-from-source/">自行构建</Link>。</p>
          </div>
        </div>
        <div className="section-head" style={{"marginTop":"96px"}}>
          <p className="eyebrow" data-reveal="">安装之后</p>
          <h2 className="split"><span className="split-line"><span>设置过程会下载什么</span></span></h2>
        </div>
        <div className="prose" data-reveal="">
          <table>
            <thead>
              <tr>
                <th>项目</th>
                <th>大小</th>
                <th>来源</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Node.js v26.15.0</td>
                <td>~222 MB</td>
                <td>nodejs.org，并用内置于应用中的 SHA-256 校验</td>
              </tr>
              <tr>
                <td>career-ops v1.41.0 + 依赖包</td>
                <td>~800 MB</td>
                <td>GitHub（在固定标签处 git clone）和 npm</td>
              </tr>
              <tr>
                <td>用于生成 PDF 的 Chromium</td>
                <td>~586 MB</td>
                <td>Playwright；如果你使用自己的 Chrome、Edge 或 Brave，则会跳过</td>
              </tr>
              <tr>
                <td>git</td>
                <td>不定</td>
                <td>仅在缺失时下载：macOS 上是 Apple 的命令行工具，Windows 上是 git-scm.com</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    </>
  );
}
