import { GithubIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { siteSettings } from "@/data/site";
import type { Locale } from "@/lib/i18n";

const profiles = [
  { label: "LinkedIn", href: siteSettings.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", href: siteSettings.github, Icon: GithubIcon },
];

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="estrato-footer">
      <div className="estrato-wrap estrato-footer-inner">
        <small className="estrato-footer-copyright">© 2026 {siteSettings.name}</small>

        <nav aria-label={locale === "es" ? "Perfiles profesionales" : "Professional profiles"} className="estrato-footer-socials">
          {profiles.map(({ label, href, Icon }) => (
            <a aria-label={label} href={href} key={label}>
              <Icon className="estrato-footer-social-icon" />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
