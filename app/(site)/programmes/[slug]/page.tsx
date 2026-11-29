import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { audiences } from "@/lib/audiences";
import { getInvolvedHref } from "@/lib/enquiry";
import { getProgramme, programmes } from "@/lib/programmes";
import { getStage } from "@/lib/stages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getProgramme(slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProgrammePage({ params }: Props) {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) notFound();

  return (
    <article>
      <Link href="/programmes" className="back-link">
        <Icon name="arrowLeft" size={16} /> All programmes
      </Link>
      <header className="page-head page-head-icon">
        <span className="icon-badge icon-badge-xl">
          <Icon name={p.icon} size={30} />
        </span>
        <div>
          <p className="kicker">{p.ageLabel}</p>
          <h1>{p.title}</h1>
          <p className="lead">{p.tagline}</p>
        </div>
      </header>

      <p className="analogy">{p.analogy}</p>
      <p>{p.summary}</p>

      <div className="two-col">
        <section className="panel">
          <h2>Why it matters</h2>
          <ul className="dot-list">
            {p.why.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="panel">
          <h2>Key practices</h2>
          <ul className="checklist">
            {p.practices.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="inner-section">
        <h2>How each role can help</h2>
        <ul className="role-list role-list-single">
          {audiences
            .filter((a) => p.roles[a.id])
            .map((a) => (
              <li key={a.id}>
                <Link href={`/for/${a.id}`} className="role-row">
                  <span className="role-icon">
                    <Icon name={a.icon} size={22} />
                  </span>
                  <span>
                    <span className="role-name">{a.role}</span>
                    <span className="role-goal role-goal-sm">{p.roles[a.id]}</span>
                  </span>
                </Link>
              </li>
            ))}
        </ul>
        <div className="cta-inline">
          <div>
            <p className="cta-inline-title">Bring {p.title} to your community</p>
            <p className="cta-inline-text">
              Tell us who you are and where you work. We&apos;ll help you plan the first steps.
            </p>
          </div>
          <Link
            href={getInvolvedHref({ programme: p.slug, from: `/programmes/${p.slug}` })}
            className="btn btn-primary"
          >
            Get involved
          </Link>
        </div>
      </section>

      <section className="inner-section">
        <h2>Related ages</h2>
        <ul className="chip-row">
          {p.stages.map((s) => {
            const stage = getStage(s);
            return stage ? (
              <li key={s}>
                <Link href={`/${s}`} className="chip">
                  {stage.title} <span className="chip-sub">{stage.ages}</span>
                </Link>
              </li>
            ) : null;
          })}
        </ul>
      </section>

      {p.note ? (
        <p className="note">
          <Icon name="info" size={18} /> <span>{p.note}</span>
        </p>
      ) : null}
    </article>
  );
}
