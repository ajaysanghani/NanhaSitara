import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { GroupDrawing, HeadCount, SkyBadge, SleepingPhone, SpecimenDrawing } from "@/components/naturetrails/Drawings";
import { JungleHero } from "@/components/naturetrails/JungleHero";
import s from "@/components/naturetrails/naturetrails.module.css";
import { getInvolvedHref } from "@/lib/enquiry";
import { NATURE_TRAILS_PATH, day, groups, lessons, packing, reasons, references, swaps } from "@/lib/naturetrails";

export const metadata: Metadata = {
  title: "Nature Trails: a jungle tour for ages 12 to 18",
  description:
    "A phone-free national park tour for 12 to 18 year olds and their parents, in groups of 10 to 20. Go with your school, housing society or friend circle.",
  alternates: { canonical: NATURE_TRAILS_PATH },
};

function Cite({ n }: { n: number }) {
  return (
    <sup>
      <a href={`#ref-${n}`} aria-label={`Reference ${n}`}>
        {n}
      </a>
    </sup>
  );
}

export default function NatureTrailsPage() {
  return (
    <div className={s.page}>
      <section className={s.hero}>
        <div className={s.heroText}>
          <p className={s.place}>Nature Trails: a jungle tour in a national park</p>
          <h1>Discover nature. Learn all the good things.</h1>
          <p className={s.heroLead}>
            Teens and parents walk the forest together, with their phones switched off.
          </p>
          <div className={s.heroActions}>
            <a href="#go" className="btn btn-star">
              Plan a trail
            </a>
            <a href="#day" className="btn btn-ghost-light">
              See the day
            </a>
          </div>
        </div>
        <JungleHero />
      </section>

      <dl className={s.facts}>
        <div>
          <dt>Made for</dt>
          <dd>Ages 12 to 18</dd>
        </div>
        <div>
          <dt>Who comes</dt>
          <dd>Kids and parents together</dd>
        </div>
        <div>
          <dt>Group size</dt>
          <dd>10 to 20 people</dd>
        </div>
      </dl>

      <section className={`section ${s.unplug}`}>
        <SleepingPhone />
        <div>
          <h2>Let the phone sleep. Wake everything else.</h2>
          <p className="lead">
            A phone is like a torch in your eyes: put it down and you start to see in the dark.
          </p>
          <ul className={s.swaps}>
            {swaps.map((swap) => (
              <li key={swap.from}>
                <span className={s.swapFrom}>{swap.from}</span>
                <span className={s.swapTo}>{swap.to}</span>
              </li>
            ))}
          </ul>
          <p className={s.aside}>
            Parks are asking for this too. At Corbett, visitors hand in their phones before a safari.
            <Cite n={5} />
          </p>
        </div>
      </section>

      <section id="day" className="section">
        <div className="section-head">
          <h2>One day on the trail</h2>
          <p className="lead">An example. Timings change with the park and the season.</p>
        </div>
        <div style={{ position: "relative" }}>
          <svg className={s.trailLine} viewBox="0 0 100 600" preserveAspectRatio="none" aria-hidden="true">
            <path d="M50,0 C110,40 110,80 50,120 S-10,200 50,240 S110,320 50,360 S-10,440 50,480 S110,560 50,600" />
          </svg>
          <ol className={s.trail}>
            {day.map((stop) => (
              <li key={stop.time} className={s.stop}>
                <SkyBadge sky={stop.sky} />
                <div className={s.stopText}>
                  <p className={s.time}>{stop.time}</p>
                  <h3>{stop.title}</h3>
                  <p>{stop.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Six things the forest teaches</h2>
          <p className="lead">The jungle is a classroom without a bell. Here is what to look for.</p>
        </div>
        <ul className={s.notes}>
          {lessons.map((l) => (
            <li key={l.specimen}>
              <SpecimenDrawing specimen={l.specimen} />
              <h3>{l.title}</h3>
              <p>{l.see}</p>
              <p className={s.learn}>{l.learn}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`section ${s.why}`}>
        <div className="section-head">
          <h2>Why step outside together?</h2>
        </div>
        <ul className={s.reasons}>
          {reasons.map((r) => (
            <li key={r.figure}>
              <p className={s.figure}>{r.figure}</p>
              <div>
                <h3>{r.title}</h3>
                <p>
                  {r.text}
                  <Cite n={r.ref} />
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className={s.whyEnd}>
          A 2019 review of the research also concluded that time in nature helps children learn, with
          better attention, less stress and more interest.
          <Cite n={4} />
        </p>
      </section>

      <section id="go" className="section">
        <div className="section-head">
          <h2>Gather your group</h2>
          <p className="lead">Pick how you know each other. We&apos;ll help you plan the rest.</p>
        </div>
        <div className={s.count}>
          <HeadCount />
          <p>Start with 10 people. Stop at 20, so the forest stays quiet and everyone is heard.</p>
        </div>
        <ul className={s.groups}>
          {groups.map((g) => (
            <li key={g.scene}>
              <Link
                href={getInvolvedHref({ type: g.type, topic: "nature-trails", from: NATURE_TRAILS_PATH })}
                className={s.group}
              >
                <GroupDrawing scene={g.scene} />
                <span className={s.groupTitle}>{g.title}</span>
                <span className={s.groupText}>{g.text}</span>
                <span className={s.groupCta}>
                  {g.cta} <Icon name="arrowRight" size={18} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`section ${s.last}`}>
        <div>
          <h2>What to bring</h2>
          <ul className="checklist">
            {packing.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>References</h2>
          <ol className={s.refs}>
            {references.map((r, i) => (
              <li key={r.href} id={`ref-${i + 1}`}>
                <a href={r.href}>{r.text}</a>
                <span>{r.source}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
