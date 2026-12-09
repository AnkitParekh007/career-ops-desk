import Link from "next/link";
import { BASE, REPO } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Link className="brand" href="/">
              <img src={`${BASE}/assets/img/icon.svg`} alt="" width="34" height="34" />
              <span className="brand-name">career-ops <em>desk</em></span>
            </Link>
            <p>A desktop home for career-ops. Click through setup, sign in, and get to work without opening a terminal.</p>
          </div>
          <nav className="footer-cols" aria-label="Footer">
            <div>
              <p className="footer-title">Product</p>
              <Link href="/download/">Download</Link>
              <Link href="/#features">Features</Link>
              <Link href="/roadmap/">Roadmap &amp; changelog</Link>
            </div>
            <div>
              <p className="footer-title">Docs</p>
              <Link href="/docs/">Quick start</Link>
              <Link href="/docs/troubleshooting/">Troubleshooting</Link>
              <Link href="/docs/architecture/">Architecture</Link>
            </div>
            <div>
              <p className="footer-title">Project</p>
              <a href={REPO} rel="noopener">Source on GitHub</a>
              <Link href="/about/">About</Link>
              <Link href="/privacy/">Privacy</Link>
            </div>
          </nav>
        </div>
        <p className="footer-note">
          career-ops desk is an independent, community project. It is <strong>not</strong> an official career-ops product and is not endorsed by its maintainers.{" "}
          <a href="https://github.com/career-ops-hq/career-ops" rel="noopener">career-ops</a> is MIT-licensed and its name and brand belong to its maintainer.
          Permission to use the name is <a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">being requested</a>.
        </p>
        <div className="footer-bottom">
          <span>MIT licence · © 2026 Ankit Parekh</span>
          <a href="#main" className="to-top">Back to top ↑</a>
        </div>
      </div>
      <div className="footer-word" aria-hidden="true">desk</div>
    </footer>
  );
}
