
export const meta = {"title": "你的文件 · career-ops desk 文档", "description": "career-ops desk 把你的简历、跟踪表、报告和 PDF 存放在哪里，以及如何移动、备份或复用这个文件夹。"};

export default function Content() {
  return (
    <>
    <p className="eyebrow">使用</p>
    <h1>你的文件</h1>
    <p className="lede">所有属于你的内容都放在你选择的同一个文件夹里。应用和 career-ops 的更新绝不会碰它。</p>
    <h2 id="two-kinds-of-files">两类文件<a className="anchor" href="#two-kinds-of-files" aria-label="链接到此节">#</a></h2>
    <p>{"career-ops 把"}<strong>你的数据</strong>{"与"}<strong>它自己的代码</strong>{"分开（见其"}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">数据约定</a>）。应用在磁盘上也把它们分开存放：</p>
    <table>
      <thead>
        <tr>
          <th>你的文件夹</th>
          <th>应用文件夹</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>cv.md</code>{"、"}<code>config/</code>{"、"}<code>data/</code>{"、"}<code>reports/</code>{"、"}<code>output/</code>{"、"}<code>.env</code>{" …"}</td>
          <td>{"Node.js、career-ops 的检出目录及其依赖包、"}<code>settings.json</code></td>
        </tr>
        <tr>
          <td>请备份这个</td>
          <td>可以随时删除并重新安装</td>
        </tr>
      </tbody>
    </table>
    <h2 id="how-it-works">工作原理<a className="anchor" href="#how-it-works" aria-label="链接到此节">#</a></h2>
    <p>{"应用启动的每一个 career-ops 进程，都会把 "}<code>CAREER_OPS_ROOT</code>{" 设置为你的文件夹，这是 career-ops 为此提供的开关。应用还会在检出目录中写入 career-ops 的标记文件，这样在那里启动的 AI CLI 会话也会使用同一个文件夹。"}</p>
    <h2 id="already-using-career-ops">已经在用 career-ops？<a className="anchor" href="#already-using-career-ops" aria-label="链接到此节">#</a></h2>
    <p>{"在 "}<strong>Your files</strong>{" 这一步，点击 "}<strong>Choose another folder…</strong>{"，选择你已在使用的文件夹。其中的所有内容都会显示在应用里。"}</p>
    <div className="callout">
      <p>{"请选择应用自带 career-ops 副本"}<em>之外</em>{"的文件夹。应用会拒绝那个位置，因此更新绝不会覆盖你的数据。"}</p>
    </div>
    <h2 id="back-up-sync">{"备份与同步"}<a className="anchor" href="#back-up-sync" aria-label="链接到此节">#</a></h2>
    <p>它就是一个普通文件夹，所以 Time Machine、文件历史记录、iCloud Drive、OneDrive 或 git 都可以使用。如果你在多台机器之间同步它，请避免同时在两台机器上运行 career-ops。</p>
    <h2 id="the-env-file">{"关于 "}<code>.env</code>{" 文件"}<a className="anchor" href="#the-env-file" aria-label="链接到此节">#</a></h2>
    <p>{"应用只会把 career-ops 自己的设置写入你文件夹中的 "}<code>.env</code>：</p>
    <ul>
      <li><code>CAREER_OPS_CLI</code>{"：你选择的 AI 助手（由 "}<code>remember-cli.mjs</code>{" 写入）。"}</li>
      <li><code>CAREER_OPS_BROWSER_AUTODETECT=1</code>：仅当你选择使用自己的浏览器生成 PDF 时才会写入。</li>
    </ul>
    </>
  );
}
