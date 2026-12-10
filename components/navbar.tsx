import Link from "next/link"

import { DownloadButton } from "@/components/download-button"
import { LogoMark } from "@/components/logo-mark"
import { MobileMenu } from "@/components/mobile-menu"
import { ThemeToggle } from "@/components/theme-toggle"
import { NAV_LINKS, navLinkClass } from "@/lib/nav"
import { APP_NAME } from "@/lib/site"
import { container, focusRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

// Componente de servidor: solo el conmutador de tema y el menú móvil son cliente.
export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-background/75 backdrop-blur-md supports-backdrop-filter:bg-background/65">
      <nav
        aria-label="Principal"
        className={cn(
          container,
          "flex h-16 items-center justify-between gap-4"
        )}
      >
        <Link
          href="/"
          prefetch={false}
          className={cn(
            "flex items-center gap-2.5 rounded-lg px-1 py-1 text-ink",
            focusRing
          )}
        >
          <LogoMark className="size-9" />
          <span className="font-heading text-lg font-semibold">{APP_NAME}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={navLinkClass}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <DownloadButton />
        </div>

        <MobileMenu />
      </nav>
    </header>
  )
}
