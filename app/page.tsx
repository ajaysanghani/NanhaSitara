import Link from "next/link";
import { Constellation } from "@/components/Constellation";
import { Icon, type IconName } from "@/components/Icon";
import { audiences } from "@/lib/audiences";
import { getInvolvedHref } from "@/lib/enquiry";
import { programmes } from "@/lib/programmes";
import { stages } from "@/lib/stages";

const promises: { icon: IconName; label: string; text: string }[] = [
  { icon: "heart", label: "Healthy", text: "Good nutrition, care and checkups from the womb onwards." },
  { icon: "shield", label: "Safe", text: "Free from harm at home, school and on the street." },
  { icon: "bookOpen", label: "Learning", text: "Reading, counting and curious minds from the early years." },
  { icon: "message", label: "Heard", text: "Children's voices count in families and communities." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow hero-in">Child development, pre-birth to 18</p>
          <h1 className="hero-in">Every child is a little star. Help them shine.</h1>
          <p className="lead hero-in">
            A child grows like a tree: the roots come from home, and the soil is the village,
            school and street around them. Nanha Sitara gives parents and community leaders a
            shared, practical guide for every stage, with clear roles for the donors and
            government leaders who make it possible at scale.
          </p>
          <div className="hero-actions hero-in">
            <a href="#programmes" className="btn btn-primary">
              Explore programmes <Icon name="arrowRight" size={18} />
            </a>
            <a href="#roles" className="btn btn-secondary">
              Find your role
            </a>
          </div>
        </div>
        <div className="hero-art">
          <Constellation />
        </div>
      </section>

      <section className="promise-band reveal" aria-label="What every child deserves">
        <ul className="promise-grid">
          {promises.map((p) => (
            <li key={p.label}>
              <span className="icon-badge">
                <Icon name={p.icon} size={20} />
              </span>
              <div>
                <p className="promise-label">{p.label}</p>
                <p className="promise-text">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="programmes" className="section">
        <div className="section-head reveal">
          <p className="eyebrow">Programmes</p>
          <h2>Focused programmes for the moments that matter</h2>
          <p className="lead">
            Each programme brings together what parents can do at home and what villages,
            schools, localities, donors and government can do around them.
          </p>
        </div>
        <ul className="card-grid">
          {programmes.map((p) => (
            <li key={p.slug} className="reveal">
              <Link href={`/programmes/${p.slug}`} className="card card-link">
                <span className="icon-badge icon-badge-lg">
                  <Icon name={p.icon} size={24} />
                </span>
                <span className="card-meta">{p.ageLabel}</span>
                <span className="card-title">{p.title}</span>
                <span className="card-text">{p.tagline}</span>
                <span className="card-more">
                  Learn more <Icon name="arrowRight" size={16} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="roles" className="section">
        <div className="section-head reveal">
          <p className="eyebrow">Who it&apos;s for</p>
          <h2>Built for everyone who shapes a childhood</h2>
        </div>
        <ul className="card-grid card-grid-2">
          {audiences.map((a) => (
            <li key={a.id} className="reveal">
              <Link href={`/for/${a.id}`} className="card card-link card-row">
                <span className="icon-badge icon-badge-lg">
                  <Icon name={a.icon} size={24} />
                </span>
                <span>
                  <span className="card-meta">{a.role}</span>
                  <span className="card-title">{a.goal}</span>
                  <span className="card-text">{a.analogy}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="ages" className="section">
        <div className="section-head reveal">
          <p className="eyebrow">Growth journey</p>
          <h2>Seven stages, each building on the last</h2>
        </div>
        <ol className="journey">
          {stages.map((stage, i) => (
            <li key={stage.slug} className="reveal">
              <Link href={`/${stage.slug}`} className="card card-link journey-step">
                <span className="journey-num" aria-hidden="true">
                  {i + 1}
                </span>
                <span>
                  <span className="card-meta">{stage.ages}</span>
                  <span className="card-title">{stage.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="cta reveal">
        <h2>Raising a child takes a village</h2>
        <p>
          Share Nanha Sitara with a parent, your panchayat, your school, your residents&apos;
          association, a funder or your district office. Small steps from many adults add up to a big difference for one child.
        </p>
        <div className="cta-actions">
          <Link href={getInvolvedHref({ from: "/" })} className="btn btn-light">
            Get involved <Icon name="arrowRight" size={18} />
          </Link>
          <Link href={getInvolvedHref({ type: "volunteer", from: "/" })} className="btn btn-outline-light">
            Volunteer with us
          </Link>
        </div>
      </section>
    </>
  );
}
