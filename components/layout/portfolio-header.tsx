"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { portfolioCopy } from "@/data/portfolio";
import { getAlternateLocale, localizePath, replaceLocaleInPathname, type Locale } from "@/lib/i18n";

import { ThemeToggle } from "./theme-toggle";

const paths = ["/experience", "/stack", "/projects", "/about", "/contact"];

export function PortfolioHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const copy = portfolioCopy[locale];
  const alternate = getAlternateLocale(locale);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const mobileNavigation = window.matchMedia("(max-width: 900px)");

    function handleLayoutChange(event: MediaQueryListEvent) {
      if (!event.matches) setMenuOpen(false);
    }

    mobileNavigation.addEventListener("change", handleLayoutChange);
    return () => mobileNavigation.removeEventListener("change", handleLayoutChange);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  function dismissMenu() {
    closeMenu();
    menuButton.current?.focus();
  }

  return (
    <header className="estrato-header">
      <a className="estrato-skip" href="#main-content">{copy.skip}</a>
      <div className="estrato-wrap estrato-header-inner">
        <Link className="estrato-brand" href={localizePath(locale)} onClick={closeMenu}>
          <Image alt="" height={34} src="/estrato.svg" width={34} />
          <span>Javier Sánchez Lancha</span>
        </Link>
        <nav aria-label={locale === "es" ? "Principal" : "Main"} className="estrato-desktop-nav">
          {paths.map((path, index) => {
            const href = localizePath(locale, path);
            return <Link aria-current={pathname === href ? "page" : undefined} data-active={pathname?.startsWith(href + "/") || undefined} href={href} key={path}>{copy.nav[index]}</Link>;
          })}
        </nav>
        <div className="estrato-header-controls">
          <div aria-label={copy.languages} className="estrato-languages" role="group">
            <span aria-current="true" lang={locale}>{locale.toUpperCase()}</span>
            <Link href={replaceLocaleInPathname(pathname, alternate)} hrefLang={alternate} lang={alternate} aria-label={alternate === "en" ? "English" : "Español"} onClick={closeMenu}>{alternate.toUpperCase()}</Link>
          </div>
          <ThemeToggle locale={locale} />
          <div
            className="estrato-mobile-nav"
            data-open={menuOpen || undefined}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && menuOpen) {
                event.preventDefault();
                dismissMenu();
              }
            }}
          >
            <button
              aria-controls="portfolio-mobile-navigation"
              aria-expanded={menuOpen}
              className="estrato-menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              ref={menuButton}
              type="button"
            >
              <span aria-hidden="true" className="estrato-menu-icon">
                <span />
                <span />
                <span />
              </span>
              <span className="sr-only">{copy.menu}</span>
            </button>
            <div
              aria-hidden="true"
              className="estrato-menu-scrim"
              onPointerDown={(event) => event.preventDefault()}
              onPointerUp={dismissMenu}
            />
            <nav aria-label={locale === "es" ? "Principal" : "Main"} id="portfolio-mobile-navigation" inert={!menuOpen}>
              {paths.map((path, index) => {
                const href = localizePath(locale, path);
                return <Link aria-current={pathname === href ? "page" : undefined} data-active={pathname?.startsWith(href + "/") || undefined} href={href} key={path} onClick={closeMenu}>{copy.nav[index]}</Link>;
              })}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
