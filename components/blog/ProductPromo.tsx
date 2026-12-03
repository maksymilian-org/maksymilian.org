import { ArrowRight, ExternalLink } from "lucide-react";
import { useLocale, useTranslations } from "@/lib/i18n";
import { Link } from "@/i18n/navigation";
import { getProject, pick } from "@/content/projects";
import type { Locale } from "@/i18n/routing";
import { StoreBadges } from "@/components/projects/StoreBadges";

// Product card inside an article: what it is, where to get it, how it was built.
export function ProductPromo({ id, text }: { id: string; text: string }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("projects.labels");
  const project = getProject(id);
  if (!project) return null;
  return (
    <aside className="mt-10 rounded-2xl border border-brand/30 bg-brand/5 p-6">
      <p className="text-lg font-semibold">{pick(project.title, locale)}</p>
      <p className="mt-2 leading-relaxed text-fg/90">{text}</p>
      {project.stores && (
        <div className="mt-5">
          <StoreBadges stores={project.stores} />
        </div>
      )}
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
        {project.links?.map((l) => (
          <a
            key={l.url}
            href={l.url}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 text-brand hover:underline"
          >
            {l.title}
            <ExternalLink className="h-4 w-4" />
          </a>
        ))}
        <Link href={`/projects/${project.id}`} className="inline-flex items-center gap-1.5 text-brand hover:underline">
          {t("caseStudy")}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </aside>
  );
}
