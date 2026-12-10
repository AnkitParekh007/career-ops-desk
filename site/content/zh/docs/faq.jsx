import Link from "@/components/LocaleLink";

export const meta = {"title": "常见问题 · career-ops desk 文档", "description": "关于 career-ops desk 的常见问题解答。"};

export default function Content() {
  return (
    <>
    <p className="eyebrow">使用</p>
    <h1>常见问题</h1>
    <p className="lede">{"快速解答。如果这里没有你的问题，请"}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues" rel="noopener">到 GitHub 上提问</a>。</p>
    <h2 id="is-this-official-career-ops">这是 career-ops 的官方应用吗？<a className="anchor" href="#is-this-official-career-ops" aria-label="链接到此节">#</a></h2>
    <p>{"不是。它是一个独立的、采用 MIT 许可的项目，原样运行 career-ops。我们已"}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">向 career-ops 的维护者提出了这个项目</a>。</p>
    <h2 id="does-it-change-how-career-ops-works">它会改变 career-ops 的工作方式吗？<a className="anchor" href="#does-it-change-how-career-ops-works" aria-label="链接到此节">#</a></h2>
    <p>不会。你用到的就是 career-ops 自己的网页界面，功能和文件都完全一样。应用只负责安装、启动和停止它。</p>
    <h2 id="which-career-ops-version-does-it-use">它使用哪个版本的 career-ops？<a className="anchor" href="#which-career-ops-version-does-it-use" aria-label="链接到此节">#</a></h2>
    <p>{"一个固定的发布版本，目前是 "}<code>career-ops-v1.41.0</code>。固定版本意味着每次安装得到的都是与应用一起测试过的版本。应用内更新是下一个里程碑。</p>
    <h2 id="can-i-use-my-existing-career-ops-folder">我可以使用已有的 career-ops 文件夹吗？<a className="anchor" href="#can-i-use-my-existing-career-ops-folder" aria-label="链接到此节">#</a></h2>
    <p>{"可以。在 "}<strong>Your files</strong>{" 这一步选择它即可。参见"}<Link href="/docs/your-files/">你的文件</Link>。</p>
    <h2 id="do-i-need-an-ai-subscription">我需要订阅 AI 服务吗？<a className="anchor" href="#do-i-need-an-ai-subscription" aria-label="链接到此节">#</a></h2>
    <p>评分和定制简历需要用到某个 AI CLI。很多 CLI 都有免费额度，career-ops 也支持本地模型。扫描和跟踪表则不需要它们。</p>
    <h2 id="is-my-data-sent-anywhere">我的数据会被发送到别处吗？<a className="anchor" href="#is-my-data-sent-anywhere" aria-label="链接到此节">#</a></h2>
    <p>{"应用本身不会。career-ops 会抓取职位信息，你的 AI CLI 会与它的服务商通信，这和不使用本应用时完全一样。参见"}<Link href="/privacy/">隐私</Link>。</p>
    <h2 id="why-the-security-warning-when-i-open-it">为什么打开时会出现安全警告？<a className="anchor" href="#why-the-security-warning-when-i-open-it" aria-label="链接到此节">#</a></h2>
    <p>{"这些构建版本还没有进行代码签名。请按照 "}<Link href="/docs/install-macos/">macOS</Link>{" 或 "}<Link href="/docs/install-windows/">Windows</Link>{" 的指南操作。"}</p>
    <h2 id="does-it-work-on-linux">它能在 Linux 上运行吗？<a className="anchor" href="#does-it-work-on-linux" aria-label="链接到此节">#</a></h2>
    <p>暂时不能。Tauri 支持 Linux，所以这是可能的，但目前还没有构建或测试过。</p>
    <h2 id="why-is-it-1-6-gb-after-setup">为什么设置完成后占用 1.6 GB？<a className="anchor" href="#why-is-it-1-6-gb-after-setup" aria-label="链接到此节">#</a></h2>
    <p>Node.js（~222 MB）、career-ops 及其依赖包和构建好的网页界面（~800 MB），以及 Chromium（~586 MB）。使用你自己的浏览器来生成 PDF，可以节省约 586 MB。</p>
    <h2 id="how-do-i-uninstall">如何卸载？<a className="anchor" href="#how-do-i-uninstall" aria-label="链接到此节">#</a></h2>
    <p>{"请参见 "}<Link href="/docs/install-macos/#uninstall">macOS</Link>{" 或 "}<Link href="/docs/install-windows/#uninstall">Windows</Link>{" 的卸载一节。"}</p>
    </>
  );
}
