import { ArrowUpRight, FileText } from "lucide-react";
import { contact, site, ui } from "@/data/portfolio";
import { buttonClasses } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Container, Eyebrow, StatusDot } from "@/components/ui/primitives";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[12px] border border-border bg-surface">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid mask-fade-b" />
          <div className="relative px-6 py-12 sm:px-12 sm:py-16">
            <Eyebrow className="mb-5 flex items-center gap-2">
              <StatusDot />
              {contact.eyebrow} · {site.availability.label}
            </Eyebrow>

            <h2
              id="contact-title"
              className="max-w-[30ch] text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-fg text-balance sm:text-[36px] lg:text-[40px]"
            >
              {contact.headline.lead}{" "}
              <span className="text-accent">{contact.headline.emphasis}</span>
            </h2>

            <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-muted">
              {contact.description}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <CopyEmailButton email={site.email} />

              <div className="flex flex-wrap gap-2">
                <a
                  href={site.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses({ variant: "secondary", className: "h-11" })}
                >
                  <GitHubIcon />
                  GitHub
                  <ArrowUpRight className="text-subtle" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses({ variant: "secondary", className: "h-11" })}
                >
                  <LinkedInIcon />
                  LinkedIn
                  <ArrowUpRight className="text-subtle" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a
                  href={site.resume}
                  download
                  className={buttonClasses({ variant: "secondary", className: "h-11" })}
                >
                  <FileText aria-hidden />
                  {ui.resume}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
