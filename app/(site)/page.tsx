import Link from "next/link";
import { Constellation } from "@/components/Constellation";
import { Icon, type IconName } from "@/components/Icon";
import { audiences } from "@/lib/audiences";
import { getInvolvedHref } from "@/lib/enquiry";
import { programmes } from "@/lib/programmes";
import { stages } from "@/lib/stages";

const needs: { icon: IconName; label: string; text: string }[] = [
  { icon: "heart", label: "Healthy", text: "Good food, care and checkups from the womb onwards." },
  { icon: "shield", label: "Safe", text: "Free from harm at home, at school and on the street." },
  { icon: "bookOpen", label: "Learning", text: "Reading, counting and curious minds from the early years." },
  { icon: "message", label: "Heard", text: "Children's voices count in families and communities." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div>
          <h1 className="hero-in">Every child is a little star. Help them shine.</h1>
          <p className="hero-lead hero-in">
            Simple, age-by-age guidance for parents, and a clear part to play for the village,
            school, ward, donors and government around every child.
          </p>
          <div className="hero-actions hero-in">
            <a href="#roles" className="btn btn-star">
              Find your role
            </a>
            <a href="#ages" className="btn btn-ghost-light">
              See the seven stages
            </a>
          </div>
        </div>
        <nav aria-label="Stages from pre-birth to 18">
          <Constellation />
        </nav>
      </section>

      <ul className="needs" aria-label="What every child needs">
        {needs.map((n) => (
          <li key={n.label}>
            <span className="needs-icon">
              <Icon name={n.icon} size={20} />
            </span>
            <div>
              <p className="needs-label">{n.label}</p>
              <p className="needs-text">{n.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <section id="roles" className="section">
        <div className="section-head">
          <h2>Where do you fit in?</h2>
          <p className="lead">
            Every adult around a child can help. Pick your role for a short, practical list of
            what to do.
          </p>
        </div>
        <ul className="role-list">
          {audiences.map((a) => (
            <li key={a.id}>
              <Link href={`/for/${a.id}`} className="role-row">
                <span className="role-icon">
                  <Icon name={a.icon} size={22} />
                </span>
                <span>
                  <span className="role-name">{a.role}</span>
                  <span className="role-goal">{a.goal}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="programmes" className="section">
        <div className="section-head">
          <h2>Programmes for the moments that matter</h2>
          <p className="lead">
            Each one joins up what parents do at home with what the community does around them.
          </p>
        </div>
        <ul className="tiles">
          {programmes.map((p) => (
            <li key={p.slug}>
              <Link href={`/programmes/${p.slug}`} className="tile">
                <span className="tile-icon">
                  <Icon name={p.icon} size={24} />
                </span>
                <span className="tile-title">{p.title}</span>
                <span className="tile-text">{p.tagline}</span>
                <span className="tile-meta">{p.ageLabel}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href={getInvolvedHref({ type: "parents", from: "/" })} className="tile tile-invite">
              <span className="tile-icon">
                <Icon name="users" size={24} />
              </span>
              <span className="tile-title">Not sure where to start?</span>
              <span className="tile-text">
                Join a parent circle near you and we&apos;ll help you pick a first step.
              </span>
              <span className="tile-meta">Join a parent circle</span>
            </Link>
          </li>
        </ul>
      </section>

      <section id="ages" className="section">
        <div className="section-head">
          <h2>Seven stages, from before birth to 18</h2>
          <p className="lead">
            Each stage builds on the last. Open one to see the milestones and what helps.
          </p>
        </div>
        <ol className="journey">
          {stages.map((stage, i) => (
            <li key={stage.slug}>
              <Link href={`/${stage.slug}`} className="journey-step">
                <span className="journey-dot" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="journey-title">{stage.title}</span>
                <span className="journey-ages">{stage.ages}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="band">
        <div>
          <h2>Raising a child takes a village</h2>
          <p>Bring a programme to your community, fund one, or give a few hours a month.</p>
        </div>
        <div className="band-actions">
          <Link href={getInvolvedHref({ from: "/" })} className="btn btn-primary">
            Get involved
          </Link>
          <Link href={getInvolvedHref({ type: "volunteer", from: "/" })} className="btn btn-secondary">
            Volunteer with us
          </Link>
        </div>
      </section>
    </>
  );
}
