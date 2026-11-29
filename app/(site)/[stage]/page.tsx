import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { programmesForStage } from "@/lib/programmes";
import { getStage, stages } from "@/lib/stages";

type Props = { params: Promise<{ stage: string }> };

export function generateStaticParams() {
  return stages.map((stage) => ({ stage: stage.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { stage: slug } = await params;
  const stage = getStage(slug);
  return stage ? { title: `${stage.title} (${stage.ages})`, description: stage.summary } : {};
}

export default async function StagePage({ params }: Props) {
  const { stage: slug } = await params;
  const stage = getStage(slug);
  if (!stage) notFound();

  const index = stages.findIndex((s) => s.slug === stage.slug);
  const prev = stages[index - 1];
  const next = stages[index + 1];
  const related = programmesForStage(stage.slug);

  return (
    <article>
      <Link href="/#ages" className="back-link">
        <Icon name="arrowLeft" size={16} /> All stages
      </Link>
      <header className="page-head">
        <p className="kicker">
          Stage {index + 1} of {stages.length}, {stage.ages}
        </p>
        <h1>{stage.title}</h1>
      </header>
      <p className="analogy">{stage.analogy}</p>
      <p>{stage.summary}</p>

      <div className="two-col">
        <section className="panel">
          <h2>Common milestones</h2>
          <ul className="dot-list">
            {stage.milestones.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="panel">
          <h2>How parents and carers can help</h2>
          <ul className="checklist">
            {stage.parentTips.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      {related.length > 0 ? (
        <section className="inner-section">
          <h2>Related programmes</h2>
          <ul className="chip-row">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/programmes/${p.slug}`} className="chip">
                  <Icon name={p.icon} size={16} /> {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <nav className="stage-nav" aria-label="Other stages">
        {prev ? (
          <Link href={`/${prev.slug}`} className="btn btn-secondary">
            <Icon name="arrowLeft" size={18} /> {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/${next.slug}`} className="btn btn-secondary">
            {next.title} <Icon name="arrowRight" size={18} />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
