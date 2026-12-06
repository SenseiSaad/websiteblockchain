import { ArrowUp } from 'lucide-react'
import { footer, site } from '../data/site'
import { Logo } from '../components/Logo'

export function Footer() {
  return (
    <footer className="on-panel bg-panel text-panel-text">
      <div className="shell py-10 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-panel-muted">
              {footer.line}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1">
            {site.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex min-h-[44px] items-center text-[14px] text-panel-muted transition-colors hover:text-panel-text"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-[44px] items-center text-[14px] text-panel-muted transition-colors hover:text-panel-text"
            >
              {site.email}
            </a>
          </nav>

          <a
            href="#top"
            className="group inline-flex min-h-[44px] items-center gap-2 self-start rounded-control border border-panel-line px-4 text-[14px] text-panel-text transition-colors hover:bg-panel-raised"
          >
            Back to top
            <ArrowUp
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-panel-line pt-5 text-[12px] text-panel-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.brand}. All rights reserved.
          </p>
          <p>{footer.note}</p>
        </div>
      </div>
    </footer>
  )
}