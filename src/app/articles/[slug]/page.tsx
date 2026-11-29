import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { articles, formatArticleDate, getArticle } from "@/data/articles";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "Article not found — RoboIndex" };
  return {
    title: `${a.title} · RoboIndex Analysis`,
    description: a.summary,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const index = articles.findIndex((a) => a.slug === slug);
  const prev = index > 0 ? articles[index - 1] : undefined;
  const next = index < articles.length - 1 ? articles[index + 1] : undefined;

  return (
    <div className="flex min-w-0 flex-col gap-6 sm:gap-8">
      <Link
        href="/#analysis"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted underline-offset-4 transition-colors duration-200 hover:text-ink"
      >
        <ArrowLeft size={16} strokeWidth={1.75} />
        All analysis
      </Link>

      {/* Header */}
      <div className="min-w-0">
        <p className="font-mono text-xs tabular-nums text-muted">
          {formatArticleDate(article.dateISO)}
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight break-words text-ink sm:text-3xl">
          {article.title}
        </h2>
        <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-muted">
          {article.summary}
        </p>
      </div>

      {/* Metrics strip */}
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
        {article.metrics.map((metric) => (
          <div key={metric.label} className="min-w-0 bg-card px-4 py-4">
            <dt className="text-xs text-muted">{metric.label}</dt>
            <dd
              className="mt-1 font-mono text-base font-semibold tracking-tight break-words tabular-nums text-ink"
              title={metric.value}
            >
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Body */}
      <div className="flex min-w-0 flex-col gap-4">
        {article.body.map((paragraph, i) => (
          <p
            key={i}
            className="max-w-[68ch] text-[15px] leading-relaxed text-muted"
          >
            {paragraph}
          </p>
        ))}
      </div>

      {/* Source */}
      <div className="min-w-0 border-t border-line pt-4">
        <p className="text-xs font-semibold tracking-wider text-muted uppercase">
          Source
        </p>
        <ul className="mt-2 flex flex-col gap-2">
          {article.sources.map((source) => (
            <li key={source.url} className="min-w-0">
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium break-words text-accent-hover underline-offset-4 hover:underline"
              >
                {source.label}
                <ArrowUpRight size={14} strokeWidth={1.75} className="shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Prev / next */}
      <nav
        aria-label="More analysis"
        className="flex min-w-0 flex-wrap items-stretch justify-between gap-4"
      >
        {prev ? (
          <Link
            href={`/articles/${prev.slug}`}
            className="group flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-line bg-card p-4 transition-colors duration-200 hover:border-ink/40 sm:max-w-xs"
          >
            <ArrowLeft
              size={18}
              strokeWidth={1.75}
              className="shrink-0 text-muted transition-colors group-hover:text-ink"
            />
            <span className="min-w-0">
              <span className="block font-mono text-xs tabular-nums text-muted">
                {formatArticleDate(prev.dateISO)} · Newer
              </span>
              <span className="block truncate font-display text-base font-bold tracking-tight text-ink">
                {prev.title}
              </span>
            </span>
          </Link>
        ) : (
          <span className="hidden sm:block sm:max-w-xs sm:flex-1" />
        )}
        {next ? (
          <Link
            href={`/articles/${next.slug}`}
            className="group flex min-w-0 flex-1 items-center justify-end gap-3 rounded-xl border border-line bg-card p-4 text-right transition-colors duration-200 hover:border-ink/40 sm:max-w-xs"
          >
            <span className="min-w-0">
              <span className="block font-mono text-xs tabular-nums text-muted">
                {formatArticleDate(next.dateISO)} · Older
              </span>
              <span className="block truncate font-display text-base font-bold tracking-tight text-ink">
                {next.title}
              </span>
            </span>
            <ArrowRight
              size={18}
              strokeWidth={1.75}
              className="shrink-0 text-muted transition-colors group-hover:text-ink"
            />
          </Link>
        ) : (
          <span className="hidden sm:block sm:max-w-xs sm:flex-1" />
        )}
      </nav>
    </div>
  );
}
