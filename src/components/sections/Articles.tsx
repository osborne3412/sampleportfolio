import { ArrowUpRight } from "lucide-react";
import { articles, sections, ui, type Article } from "@/data/portfolio";
import { isExternal, cn } from "@/lib/utils";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RichText } from "@/components/ui/RichText";
import { Container, SectionHeading } from "@/components/ui/primitives";

export function Articles() {
  if (articles.length === 0) return null;

  return (
    <section id="articles" aria-labelledby="articles-title" className="border-t border-border py-20 sm:py-24">
      <Container>
        <SectionHeading id="articles-title" {...sections.articles} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.title} article={article} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ArticleCard({ article }: { article: Article }) {
  const { title, summary, date, readTime, href, cover } = article;

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-[20px] bg-surface shadow-card has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent",
        href && "transition-shadow duration-300 ease-out hover:shadow-card-hover",
      )}
    >
      <div className="p-2 pb-0">
        <MediaFrame
          media={cover}
          sizes="(min-width: 1024px) 340px, (min-width: 768px) 50vw, 100vw"
          className="rounded-[13px] shadow-chip"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-subtle">
          <RichText text={date} />
          <span aria-hidden>·</span>
          <RichText text={readTime} />
        </p>
        <h3 className="mt-3 text-[18px] font-semibold leading-snug tracking-[-0.015em] text-fg">
          {href ? (
            <a
              href={href}
              {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="outline-none after:absolute after:inset-0 after:content-['']"
            >
              <RichText text={title} />
              {isExternal(href) ? <span className="sr-only"> (opens in a new tab)</span> : null}
            </a>
          ) : (
            <RichText text={title} />
          )}
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          <RichText text={summary} />
        </p>
        {href ? (
          <span aria-hidden className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14px] font-medium text-fg">
            {ui.readArticle}
            <ArrowUpRight className="size-3.5 transition duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </span>
        ) : (
          <span className="mt-auto pt-6 text-[14px] font-medium text-subtle">{ui.comingSoon}</span>
        )}
      </div>
    </article>
  );
}
