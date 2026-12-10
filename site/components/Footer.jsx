"use client";
import Link from "./LocaleLink";
import { BASE, REPO } from "@/lib/site";
import { useI18n } from "@/lib/i18n";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Link className="brand" href="/">
              <img src={`${BASE}/assets/img/icon.svg`} alt="" width="34" height="34" />
              <span className="brand-name">career-ops <em>desk</em></span>
            </Link>
            <p>{t("tagline")}</p>
          </div>
          <nav className="footer-cols" aria-label="Footer">
            <div>
              <p className="footer-title">{t("product")}</p>
              <Link href="/download/">{t("download")}</Link>
              <Link href="/#features">{t("features")}</Link>
              <Link href="/roadmap/">{t("changelog")}</Link>
            </div>
            <div>
              <p className="footer-title">{t("docs")}</p>
              <Link href="/docs/">{t("quickStart")}</Link>
              <Link href="/docs/troubleshooting/">{t("troubleshooting")}</Link>
              <Link href="/docs/architecture/">{t("architecture")}</Link>
            </div>
            <div>
              <p className="footer-title">{t("project")}</p>
              <a href={REPO} rel="noopener">{t("source")}</a>
              <Link href="/about/">{t("about")}</Link>
              <Link href="/privacy/">{t("privacy")}</Link>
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
          <a href="#main" className="to-top">{t("backToTop")}</a>
        </div>
      </div>
      <div className="footer-word" aria-hidden="true">desk</div>
    </footer>
  );
}
