import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { audiences, getAudience } from "@/lib/audiences";
import { getEnquiryForm, getInvolvedHref } from "@/lib/enquiry";
import { programmesForAudience } from "@/lib/programmes";
import { getStage } from "@/lib/stages";

type Props = { params: Promise<{ role: string }> };

export function generateStaticParams() {
  return audiences.map((a) => ({ role: a.id }));
}

export async function generateMetadata({ params }: Props) {
  const { role } = await params;
  const a = getAudience(role);
  return a ? { title: `${a.goal} · For ${a.role.toLowerCase()}`, description: a.analogy } : {};
}

export default async function RolePage({ params }: Props) {
  const { role } = await params;
  const a = getAudience(role);
  if (!a) notFound();
  const form = getEnquiryForm(a.id);

  return (
    <article>
      <Link href="/#roles" className="back-link">
        <Icon name="arrowLeft" size={16} /> All roles
      </Link>
      <header className="page-head page-head-icon">
        <span className="icon-badge icon-badge-xl">
          <Icon name={a.icon} size={30} />
        </span>
        <div>
          <p className="eyebrow">For {a.role.toLowerCase()}</p>
          <h1>{a.goal}</h1>
        </div>
      </header>

      <p className="analogy">{a.analogy}</p>

      <section className="panel">
        <h2>What you can do</h2>
        <ul className="checklist">
          {a.actions.map((action) => (
            <li key={action}>{action}</li>
          ))}
        </ul>
      </section>

      {form ? (
        <div className="cta-inline">
          <div>
            <p className="cta-inline-title">{form.cta}</p>
            <p className="cta-inline-text">{form.intro}</p>
          </div>
          <Link href={getInvolvedHref({ type: a.id, from: `/for/${a.id}` })} className="btn btn-primary">
            Get started <Icon name="arrowRight" size={18} />
          </Link>
        </div>
      ) : null}

      <section className="section">
        <h2>Programmes for you</h2>
        <ul className="card-grid">
          {programmesForAudience(a.id).map((p) => (
            <li key={p.slug}>
              <Link href={`/programmes/${p.slug}`} className="card card-link">
                <span className="icon-badge">
                  <Icon name={p.icon} size={20} />
                </span>
                <span className="card-title">{p.title}</span>
                <span className="card-text">{p.roles[a.id]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Ages to focus on</h2>
        <ul className="chip-row">
          {a.focusStages.map((s) => {
            const stage = getStage(s);
            return stage ? (
              <li key={s}>
                <Link href={`/${s}`} className="chip">
                  {stage.title} · {stage.ages}
                </Link>
              </li>
            ) : null;
          })}
        </ul>
      </section>
    </article>
  );
}
