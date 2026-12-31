"use client";

import { BrandLockup } from "@/components/icons/BrandLockup";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { GitHubIcon, LinkedInIcon, MediumIcon, YouTubeIcon } from "@/components/icons";

import { socialLinks } from "@/lib/social-links";

const socialIcons = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon, Medium: MediumIcon, YouTube: YouTubeIcon };

export default function Footer() {
  const u = useTranslations("ui");
  const integrations = useTranslations("passkeyIntegrations");
  const t = useTranslations("common");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-5 lg:gap-10">
          {/* Brand */}
          <div className="col-span-full lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-semibold text-xl text-gray-900 dark:text-white hover:no-underline mb-4">
              <BrandLockup />
            </Link>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
              {t("footer.tagline")}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map(({ name, href }) => {
                const Icon = socialIcons[name];
                return (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                    aria-label={name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <FooterGroup title={t("footer.product")} links={[
            ["/download#browser", t("badge.browserExtension")],
            ["/download#android", t("badge.android")],
            ["/oracle", "WoT Oracle"],
            ["/features", t("nav.features")],
            ["/projects", t("nav.projects")],
            ["/passkey-integrations", integrations("footerLabel")],
          ]} />
          <FooterGroup title={t("footer.resources")} links={[
            ["/newsletters", t("nav.newsletters")],
            ["/help", t("nav.help")],
            ["/docs", t("nav.docs")],
            ["/blog", u("blog")],
            ["/guides", t("nav.guides")],
            ["/news", t("nav.news")],
          ]} />
          <FooterGroup title={t("footer.company")} links={[
            ["/about", t("nav.about")],
            ["/contact", t("nav.contact")],
            ["/support", t("footer.support")],
            ["/media-kit", t("footer.mediaKit")],
            ["https://github.com/nostr-wot", "GitHub"],
            ["/privacy", t("footer.privacy")],
            ["/terms", t("footer.terms")],
          ]} />
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {t("footer.copyright")}
            </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              © {currentYear} Nostr WoT. {t("footer.allRightsReserved")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({ title, links }: { title: string; links: [href: string, label: string][] }) {
  const linkStyle = "text-gray-600 dark:text-gray-400 text-sm hover:text-primary transition-colors";
  return (
    <div>
      <h2 className="font-semibold text-gray-900 dark:text-white mb-4">{title}</h2>
      <ul className="space-y-2 wrap-anywhere">
        {links.map(([href, label]) => (
          <li key={href}>
            {href.startsWith("https://")
              ? <a href={href} className={linkStyle} target="_blank" rel="noopener noreferrer">{label}</a>
              : <Link href={href} className={linkStyle}>{label}</Link>}
          </li>
        ))}
      </ul>
    </div>
  );
}
