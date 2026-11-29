"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { formatArticleDate, type Article } from "@/data/articles";
import { Card } from "@/components/ui/card";

/**
 * Homepage preview card for one analysis article. The full text lives
 * on the article's own page (/articles/[slug]); the card carries only
 * the date, title, a two-line summary and the read indicator.
 */
export function ArticleCard({ article }: { article: Article }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 350, damping: 26 }}
      className="h-full min-w-0"
    >
      <Link
        href={`/articles/${article.slug}`}
        className="block h-full cursor-pointer"
        aria-label={`${article.title} — read analysis`}
      >
        <Card className="flex h-full flex-col p-4 sm:p-6">
          <p className="font-mono text-xs tabular-nums text-muted">
            {formatArticleDate(article.dateISO)}
          </p>
          <h4 className="mt-2 font-display text-lg leading-snug font-bold tracking-tight break-words text-ink">
            {article.title}
          </h4>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {article.summary}
          </p>
          <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-medium text-accent-hover">
            Read analysis
            <ArrowRight size={16} strokeWidth={1.75} />
          </span>
        </Card>
      </Link>
    </motion.div>
  );
}
