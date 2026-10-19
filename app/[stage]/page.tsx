import Link from "next/link";
import { notFound } from "next/navigation";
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

  return (
    <article className="stage">
      <p className="stage-ages">{stage.ages}</p>
      <h1>{stage.title}</h1>
      <p className="analogy">{stage.analogy}</p>
      <p>{stage.summary}</p>

      <h2>Common milestones</h2>
      <ul>
        {stage.milestones.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>How parents and carers can help</h2>
      <ul>
        {stage.parentTips.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <nav className="stage-nav" aria-label="Other stages">
        {prev ? <Link href={`/${prev.slug}`}>← {prev.title}</Link> : <span />}
        {next ? <Link href={`/${next.slug}`}>{next.title} →</Link> : <span />}
      </nav>
    </article>
  );
}
