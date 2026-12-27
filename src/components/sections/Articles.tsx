import { ArrowUpRight } from "lucide-react";
import { articles, sections, ui, type Article } from "@/data/portfolio";
import { isExternal, cn } from "@/lib/utils";
import { RichText } from "@/components/ui/RichText";
import { Container, SectionHeading } from "@/components/ui/primitives";

/** Compact index: heading on the left, one row per article on the right. */
export function Articles() {
  if (articles.length === 0) return null;

  return (
    <section id="articles" aria-labelledby="articles-title" className="border-t border-border py-16 sm:py-20">
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-x-16 lg:grid-cols-[300px_minmax(0,1fr)]">
        <SectionHeading id="articles-title" {...sections.articles} />
        <ol className="divide-y divide-border border-y border-border">
          {articles.map((article) => (
            <ArticleRow key={article.title} article={article} />
          ))}
        </ol>
      </Container>
    </section>
  );
}

function ArticleRow({ article: { title, summary, date, readTime, href } }: { article: Article }) {
  const external = isExternal(href);

  return (
    <li
      className={cn(
        "group relative flex items-center gap-6 py-4 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent",
        href && "transition-[padding] duration-200 ease-out hover:pl-2",
      )}
    >
      <div className="min-w-0 flex-1">
        <h3 className="text-[16px] font-medium leading-snug tracking-[-0.01em] text-fg">
          {href ? (
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="outline-none after:absolute after:inset-0 after:content-['']"
            >
              <RichText text={title} />
              {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
            </a>
          ) : (
            <RichText text={title} />
          )}
        </h3>
        <p className="mt-1 truncate text-[14px] text-muted">
          <RichText text={summary} />
        </p>
      </div>
      <p className="hidden shrink-0 text-right text-[13px] leading-relaxed text-subtle sm:block">
        <RichText text={date} />
        <br />
        <RichText text={readTime} />
      </p>
      {href ? (
        <ArrowUpRight
          aria-hidden
          className="size-4 shrink-0 text-subtle transition duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      ) : (
        <span className="shrink-0 text-[13px] text-subtle">{ui.comingSoon}</span>
      )}
    </li>
  );
}
