import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="flex min-w-0 flex-col items-start gap-4 py-12">
      <Logo size={48} />
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
        Page not found
      </h2>
      <p className="max-w-[68ch] text-sm leading-relaxed text-muted">
        The page you asked for is not part of this edition of RoboIndex. The
        ranking, segments and methodology pages are listed in the sidebar.
      </p>
      <Link href="/">
        <Button variant="primary">Back to overview</Button>
      </Link>
    </div>
  );
}
