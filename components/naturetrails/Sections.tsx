import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import {
  activePickups,
  activeVariants,
  events,
  itineraryFor,
  pickupPath,
  settings,
  trail,
  TRAILS_PATH,
  variantFor,
} from "@/lib/naturetrails/config";
import {
  audiences,
  benefits,
  faqs,
  languageNote,
  otherGroup,
  parkFacts,
  parkFactSources,
  PENDING,
  pickupCopy,
  steps,
  swaps,
} from "@/lib/naturetrails/content";
import { todayInIndia } from "@/lib/naturetrails/form";
import { allPhotos, licenceUrl, photos } from "@/lib/naturetrails/photos";
import type { PickupLocation } from "@/lib/naturetrails/types";
import { BookingForm } from "./BookingForm";
import { BookLink, ShareButtons, WhatsAppLink } from "./Actions";
import s from "./naturetrails.module.css";

export const SITE = "https://nanhasitara.com";

export function Hero({ photo, title, lead, tags }: { photo: string; title: string; lead: string; tags: string[] }) {
  const p = photos[photo];
  return (
    <section id="trails-hero" className={s.hero}>
      {/* The photo fills a tall box on phones, so it is drawn far wider than the screen. */}
      <Image src={p.src} alt={p.alt} fill priority placeholder="blur" sizes="1290px" className={s.heroPhoto} />
      <div className={s.heroText}>
        <h1>{title}</h1>
        <p className={s.heroLead}>{lead}</p>
        <div className={s.heroActions}>
          <BookLink className="btn btn-star">Book your nature trail</BookLink>
          <a href="#walk" className="btn btn-ghost-light">
            Explore the experience
          </a>
        </div>
      </div>
      <ul className={s.heroTags} aria-label="At a glance">
        {tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </section>
  );
}

export function WhyNature() {
  return (
    <section className={`section ${s.why}`}>
      <div>
        <h2>Disconnect from screens. Reconnect with life.</h2>
        <p className="lead">
          Work, school and play have all moved indoors and onto a screen. We walk less, wander less
          and talk face to face less. A morning in the forest gives some of that back.
        </p>
        <blockquote className={s.quote}>
          <p>Technology connects us to information. Nature connects us to life. We need both, in the right balance.</p>
        </blockquote>
      </div>
      <ul className={s.swaps} aria-label="What you swap for a day">
        {swaps.map((x) => (
          <li key={x.from}>
            <span className={s.swapFrom}>{x.from}</span>
            <span className={s.swapTo}>{x.to}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Benefits() {
  return (
    <section className="section">
      <div className="section-head">
        <h2>Six good things a forest offers</h2>
        <p className="lead">Everyone takes home something different. These are the openings a trail creates.</p>
      </div>
      <ul className={s.benefits}>
        {benefits.map((b) => (
          <li key={b.title}>
            <Icon name={b.icon} size={26} />
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Walk({ pickup }: { pickup?: PickupLocation }) {
  const itinerary = itineraryFor(pickup ? variantFor(pickup.id) : undefined);
  return (
    <section id="walk" className="section">
      <div className="section-head">
        <h2>The forest is a living classroom</h2>
        <p className="lead">Here is how a walk unfolds. The details follow the season, the group and park permissions.</p>
      </div>
      <ol className={s.walk}>
        {itinerary.map((step, i) => {
          const p = photos[step.photo];
          return (
            <li key={step.id}>
              <div className={s.walkPhoto}>
                <Image src={p.src} alt={p.alt} fill placeholder="blur" sizes="(min-width: 900px) 560px, 100vw" />
              </div>
              <div className={s.walkText}>
                <span className={s.walkNumber} aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function openWalks(pickupId?: string) {
  const today = todayInIndia();
  return events
    .filter((e) => e.eventStatus === "open" && e.eventDate > today && (!e.registrationDeadline || e.registrationDeadline >= today))
    .map((e) => ({ ...e, pickupId: activeVariants.find((v) => v.id === e.trailVariantId)?.pickupLocationId ?? null }))
    .filter((e) => !pickupId || e.pickupId === pickupId)
    .sort((a, b) => a.eventDate.localeCompare(b.eventDate));
}

const longDate = (d: string) =>
  new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${d}T00:00:00Z`));

export function Audiences() {
  const walks = openWalks();
  const offerFor = (id: string, offer: string) => {
    if (id === "international") return languageNote;
    if (id !== "individual") return offer;
    return walks.length
      ? "Pick a date below, or tell us when you're free."
      : "Dates aren't out yet. Register your interest and we'll write when the next one is set.";
  };
  return (
    <section id="who" className="section">
      <div className="section-head">
        <h2>Who are you bringing?</h2>
        <p className="lead">The forest stays the same. The walk changes with the people in it.</p>
      </div>
      <ul className={s.jump} aria-label="Jump to your group">
        {audiences.map((a) => (
          <li key={a.id}>
            <a href={`#for-${a.id}`} className="chip">
              <Icon name={a.icon} size={18} /> {a.label}
            </a>
          </li>
        ))}
      </ul>
      <div className={s.audiences}>
        {audiences.map((a) => (
          <article key={a.id} id={`for-${a.id}`} className={s.audience} data-tone={a.tone}>
            <p className={s.audienceLabel}>
              <Icon name={a.icon} size={20} /> {a.label}
            </p>
            <h3>{a.headline}</h3>
            <p>{a.text}</p>
            <ul className="checklist">
              {a.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className={s.offer}>
              <strong>{a.offerTitle}:</strong> {offerFor(a.id, a.offer)}
            </p>
            {a.id === "individual" && walks.length ? (
              <ul className={s.dates}>
                {walks.map((w) => (
                  <li key={w.id}>
                    <BookLink preset={{ audience: "individual", pickup: w.pickupId ?? undefined, date: w.eventDate }}>
                      {longDate(w.eventDate)}
                      {w.pickupId ? `, from ${activePickups.find((p) => p.id === w.pickupId)?.name}` : ""}
                    </BookLink>
                  </li>
                ))}
              </ul>
            ) : null}
            <BookLink preset={{ audience: a.id }} className={`btn ${s.audienceCta}`}>
              {a.cta} <Icon name="arrowRight" size={18} />
            </BookLink>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Learning() {
  const p = photos["forest-and-city"];
  return (
    <section className={`section ${s.learning}`}>
      <div className={s.learningPhoto}>
        <Image src={p.src} alt={p.alt} fill placeholder="blur" sizes="(min-width: 1200px) 1120px, 100vw" />
      </div>
      <div className={s.learningBody}>
        <h2>Nature is a classroom without walls</h2>
        <dl className={s.themes}>
          {trail.learningThemes.map((t) => (
            <div key={t.title}>
              <dt>{t.title}</dt>
              <dd>{t.text}</dd>
            </div>
          ))}
        </dl>
        <div className={s.young}>
          <h3>For children and young people</h3>
          <p>
            A forest doesn&apos;t give the answer first. A child has to look, guess, wait and look
            again. That is how curiosity grows into confidence, small challenges into resilience,
            and one good walk into a habit of learning.
          </p>
        </div>
      </div>
    </section>
  );
}

const galleryIds = ["hills-and-lake", "dwarf-kingfisher", "yeoor-path", "spot-swordtail", "dense-forest", "nagla-block"];

export function Gallery() {
  return (
    <section className="section">
      <div className="section-head">
        <h2>The forest next door</h2>
        <p className="lead">Real photographs from the park. What you meet on the day is up to the forest.</p>
      </div>
      <dl className={s.facts}>
        {parkFacts.map((f) => (
          <div key={f.figure}>
            <dt>{f.figure}</dt>
            <dd>{f.text}</dd>
          </div>
        ))}
      </dl>
      <ul className={s.gallery}>
        {galleryIds.map((id) => (
          <li key={id}>
            <figure>
              <Image src={photos[id].src} alt={photos[id].alt} fill placeholder="blur" sizes="(min-width: 900px) 380px, 50vw" />
              <figcaption>{photos[id].caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className={s.source}>
        Park figures:{" "}
        {parkFactSources.map((x, i) => (
          <span key={x.href}>
            {i ? ", " : ""}
            <a href={x.href}>{x.label}</a>
          </span>
        ))}
        .
      </p>
    </section>
  );
}

export function Locations({ except }: { except?: string }) {
  const list = activePickups.filter((p) => p.id !== except);
  return (
    <section id="locations" className="section">
      <div className="section-head">
        <h2>{except ? "Starting somewhere else?" : "Choose your starting point"}</h2>
        <p className="lead">One trail, more than one way in. Pick the side of the forest that is closer to you.</p>
      </div>
      <ul className={s.locations}>
        {list.map((p) => {
          const photo = photos[pickupCopy[p.id].photo];
          return (
            <li key={p.id} className={s.location}>
              <div className={s.locationPhoto}>
                <Image src={photo.src} alt="" fill placeholder="blur" sizes="(min-width: 760px) 560px, 100vw" />
              </div>
              <div className={s.locationText}>
                <h3>
                  <Icon name="mapPin" size={22} /> {p.name}
                </h3>
                <p>{pickupCopy[p.id].lead}</p>
                <Link href={pickupPath(p.slug)} className="btn btn-secondary">
                  Explore {p.name} trail <Icon name="arrowRight" size={18} />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function TripDetails({ pickup }: { pickup: PickupLocation }) {
  const v = variantFor(pickup.id);
  const rows: [string, string | null | undefined][] = [
    ["Meeting point", pickup.address],
    ["Reporting time", pickup.reportingTime],
    ["Departure", pickup.departureTime],
    ["Return", pickup.returnTime],
    ["Transport", pickup.transportDetails],
    ["Duration", trail.duration],
    ["Group size", v?.capacity ? `Up to ${v.capacity} people` : null],
    ["Price", v?.pricing],
  ];
  const known = rows.filter((r): r is [string, string] => Boolean(r[1]));
  const unknown = rows.filter((r) => !r[1]).map((r) => r[0].toLowerCase());
  const walks = openWalks(pickup.id);
  return (
    <section className={`section ${s.trip}`}>
      <div>
        <h2>Starting from {pickup.name}</h2>
        <p className="lead">{pickupCopy[pickup.id].about}</p>
        <p>
          The walk itself is the same one we run from every starting point. Only the pickup changes.{" "}
          <Link href={TRAILS_PATH}>Read the full story of the trail</Link>.
        </p>
      </div>
      <div className="panel">
        <h3 className={s.panelTitle}>Your day at a glance</h3>
        <dl className={s.tripRows}>
          <div>
            <dt>Where</dt>
            <dd>{trail.destination}</dd>
          </div>
          <div>
            <dt>Starts from</dt>
            <dd>{pickup.name}</dd>
          </div>
          {known.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
          {walks.length ? (
            <div>
              <dt>Open walks</dt>
              <dd>{walks.map((w) => longDate(w.eventDate)).join("; ")}</dd>
            </div>
          ) : null}
        </dl>
        {unknown.length ? (
          <p className={s.pendingNote}>
            <strong>{PENDING}:</strong> {unknown.join(", ")}. You see all of it before you decide.
          </p>
        ) : null}
      </div>
    </section>
  );
}

export function Book({ pickup, path }: { pickup?: PickupLocation; path: string }) {
  return (
    <section id="book" className={`section ${s.book}`}>
      <div className={s.bookIntro}>
        <h2>Plan your nature trail</h2>
        <p className="lead">Two minutes now. We take it from there.</p>
        <ol className={s.steps}>
          {steps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong>
              <span>{step.text}</span>
            </li>
          ))}
        </ol>
        {settings.whatsappNumber ? (
          <WhatsAppLink
            number={settings.whatsappNumber}
            message={`Hello NanhaSitara, I'd like to know about the Nature Trails${pickup ? ` from ${pickup.name}` : ""}.`}
            className="btn btn-secondary"
            place="steps"
          />
        ) : null}
      </div>
      <BookingForm
        audiences={[...audiences, otherGroup].map((a) => ({ id: a.id, label: a.label }))}
        pickups={activePickups.map((p) => ({ id: p.id, label: p.name }))}
        variants={activeVariants.map((v) => ({ id: v.id, name: v.name, pickupId: v.pickupLocationId }))}
        initialPickup={pickup?.id}
        from={path}
        closedWeekdays={settings.parkClosedWeekdays}
        whatsappNumber={settings.whatsappNumber}
      />
    </section>
  );
}

const faqGroups = [
  { id: "about", title: "The walk" },
  { id: "groups", title: "Groups" },
  { id: "practical", title: "Practical things" },
] as const;

export function Faqs({ only }: { only?: (typeof faqGroups)[number]["id"][] }) {
  return (
    <section id="questions" className="section">
      <div className="section-head">
        <h2>Questions people ask</h2>
      </div>
      <div className={s.faqs}>
        {faqGroups
          .filter((g) => !only || only.includes(g.id))
          .map((g) => (
            <div key={g.id}>
              <h3>{g.title}</h3>
              {faqs
                .filter((f) => f.group === g.id)
                .map((f) => (
                  <details key={f.q} className={s.faq}>
                    <summary>
                      {f.q}
                      <Icon name="chevronDown" size={20} />
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
            </div>
          ))}
      </div>
    </section>
  );
}

export function Closing({ path, title }: { path: string; title: string }) {
  return (
    <>
      <section className={`band ${s.closing}`}>
        <div>
          <h2>Know someone who needs a forest?</h2>
          <p>Send this to a teacher, a society group or the cousins.</p>
        </div>
        <ShareButtons url={`${SITE}${path}`} title={title} />
      </section>
      <details className={s.credits}>
        <summary>
          Photo credits <Icon name="chevronDown" size={18} />
        </summary>
        <p>All photographs were taken in Sanjay Gandhi National Park and come from Wikimedia Commons. They are resized and cropped.</p>
        <ul>
          {allPhotos.map((p) => (
            <li key={p.id}>
              <a href={p.source}>{p.caption}</a> by {p.author}, <a href={licenceUrl[p.licence]}>{p.licence}</a>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
