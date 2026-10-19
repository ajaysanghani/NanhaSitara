import Link from "next/link";
import { audiences } from "@/lib/audiences";
import { getStage, stages } from "@/lib/stages";

const promises = [
  { icon: "💚", label: "Healthy" },
  { icon: "🛡️", label: "Safe" },
  { icon: "📚", label: "Learning" },
  { icon: "🗣️", label: "Heard" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Every child is a little star</p>
        <h1>Help every child grow, from before birth to 18</h1>
        <p className="hero-lead">
          A child grows like a tree: the roots come from home, and the soil is the village,
          school and street around them. Nanha Sitara helps parents and community leaders
          work together at every age.
        </p>
        <div className="hero-actions">
          <a href="#roles" className="btn btn-primary">
            Find your role
          </a>
          <a href="#ages" className="btn btn-secondary">
            Explore by age
          </a>
        </div>
        <ul className="promise-row" aria-label="What every child deserves">
          {promises.map((p) => (
            <li key={p.label}>
              <span aria-hidden="true">{p.icon}</span> {p.label}
            </li>
          ))}
        </ul>
      </section>

      <section id="roles" className="section">
        <h2>Who is this for?</h2>
        <p className="section-lead">Pick your role to see what you can do this month.</p>
        <ul className="role-tabs">
          {audiences.map((a) => (
            <li key={a.id}>
              <a href={`#${a.id}`} className="role-tab">
                <span className="role-icon" aria-hidden="true">
                  {a.icon}
                </span>
                <span>
                  <span className="role-name">{a.role}</span>
                  <span className="role-goal">{a.goal}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {audiences.map((a) => (
        <section key={a.id} id={a.id} className="section audience">
          <div className="audience-head">
            <span className="audience-icon" aria-hidden="true">
              {a.icon}
            </span>
            <div>
              <p className="eyebrow">{a.role}</p>
              <h2>{a.goal}</h2>
            </div>
          </div>
          <p className="analogy">{a.analogy}</p>
          <h3>What you can do</h3>
          <ul className="checklist">
            {a.actions.map((action) => (
              <li key={action}>{action}</li>
            ))}
          </ul>
          <h3>Ages to focus on</h3>
          <ul className="chip-row">
            {a.focusStages.map((slug) => {
              const stage = getStage(slug);
              return stage ? (
                <li key={slug}>
                  <Link href={`/${slug}`} className="chip">
                    {stage.ages}
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
        </section>
      ))}

      <section id="ages" className="section">
        <h2>The growth journey</h2>
        <p className="section-lead">
          Seven stages, each building on the last. Tap a stage for milestones and tips.
        </p>
        <ol className="journey">
          {stages.map((stage, i) => (
            <li key={stage.slug}>
              <Link href={`/${stage.slug}`} className="journey-step">
                <span className="journey-num" aria-hidden="true">
                  {i + 1}
                </span>
                <span>
                  <span className="stage-ages">{stage.ages}</span>
                  <span className="stage-title">{stage.title}</span>
                  <span className="journey-analogy">{stage.analogy}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="section cta">
        <h2>Raising a child takes a village</h2>
        <p>
          Share this guide with a parent, your panchayat, your school or your residents&apos;
          association. Small steps from many adults add up to a big difference for one child.
        </p>
      </section>
    </>
  );
}
