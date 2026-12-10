
export const meta = {"title": "PDF 与浏览器 · career-ops desk 文档", "description": "career-ops desk 如何设置 PDF 生成，以及如何使用你自己的 Chrome、Edge 或 Brave，而不是下载 Chromium。"};

export default function Content() {
  return (
    <>
    <p className="eyebrow">使用</p>
    <h1>{"PDF 与浏览器"}</h1>
    <p className="lede">career-ops 通过无头浏览器，把为你定制的简历和求职信打印成 PDF。你可以下载一个浏览器，也可以使用你已有的浏览器。</p>
    <h2 id="option-a-download-chromium">方案 A：下载 Chromium<a className="anchor" href="#option-a-download-chromium" aria-label="链接到此节">#</a></h2>
    <p>{"这是默认方案。应用会运行 "}<code>playwright install chromium</code>{"，把它装进 Playwright 常用的每用户缓存目录，并显示进度条。Chromium、它的无头 shell 和 ffmpeg 加起来约 586 MB。"}</p>
    <h2 id="option-b-use-your-browser">方案 B：使用你自己的浏览器<a className="anchor" href="#option-b-use-your-browser" aria-label="链接到此节">#</a></h2>
    <p>{"如果已安装 Brave、Google Chrome、Microsoft Edge 或 Chromium，“PDF browser”一行会显示 "}<strong>{"Use <browser>"}</strong>{"。点击它会："}</p>
    <ul>
      <li>{"把 "}<code>CAREER_OPS_BROWSER_AUTODETECT=1</code>{" 写入你文件夹中的 "}<code>.env</code>，这是 career-ops 自带的相关设置；</li>
      <li>把这一行标记为就绪，无需下载任何内容。</li>
    </ul>
    <p>{"之后 career-ops 会自己找到浏览器，依次检查 Brave、Chrome、Edge 和 Chromium。"}<strong>Download instead</strong>{" 会移除那一行，并回到方案 A。"}</p>
    <h2 id="job-sites-open-in-your-chrome">招聘网站在你的 Chrome 中打开<a className="anchor" href="#job-sites-open-in-your-chrome" aria-label="链接到此节">#</a></h2>
    <p>{"career-ops 会在你已安装、并自动更新的 Google Chrome 中打开第三方招聘页面。应用有意不设置 "}<code>PLAYWRIGHT_BROWSERS_PATH</code>{"，因为一旦设置，就会关掉这一行为。"}</p>
    <h2 id="the-pdf-helper-process">PDF 辅助进程<a className="anchor" href="#the-pdf-helper-process" aria-label="链接到此节">#</a></h2>
    <p>career-ops 会启动一个小型的后台 PDF 进程（<code>generate-pdf.mjs --pdf-server</code>），让重复生成 PDF 更快。它在空闲 30 分钟后会自行退出。这是 career-ops 的设计，所以在 macOS 上，你可能会在退出应用之后短暂地看到它。</p>
    </>
  );
}
