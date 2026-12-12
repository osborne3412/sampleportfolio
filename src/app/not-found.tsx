import { ArrowLeft } from "lucide-react";
import { ui } from "@/data/portfolio";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="label-mono text-subtle">{ui.notFound.eyebrow}</p>
      <h1 className="mt-4 text-[36px] font-semibold tracking-[-0.03em] text-fg sm:text-[44px]">
        {ui.notFound.title}
      </h1>
      <p className="mt-3 max-w-[48ch] text-[15px] text-muted">
        {ui.notFound.text}
      </p>
      <ButtonLink href="/" variant="secondary" className="mt-8">
        <ArrowLeft aria-hidden />
        {ui.notFound.cta}
      </ButtonLink>
    </Container>
  );
}
