import { ArrowUp } from "lucide-react";
import { site, ui } from "@/data/portfolio";
import { Container, StatusDot } from "@/components/ui/primitives";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-5 py-8">
        <div className="flex items-start gap-2.5 tabular-nums text-[11px] uppercase leading-relaxed tracking-[0.06em] text-muted">
          <StatusDot className="mt-[5px] shrink-0" />
          <span>{site.relocationNote}</span>
        </div>
        <div className="flex items-center justify-between gap-6 border-t border-border pt-5 text-[13px] text-subtle">
          <p>
            © {site.name} · {site.footerCredit}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded text-muted transition-colors hover:text-fg"
          >
            <ArrowUp className="size-3.5" aria-hidden />
            {ui.backToTop}
          </a>
        </div>
      </Container>
    </footer>
  );
}
