import Link from "next/link";
import { stages } from "@/lib/stages";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>Child development, stage by stage</h1>
        <p>
          Like watching a seed grow into a tree, each stage builds on the last. Pick an age
          to see what to expect and how to support it.
        </p>
      </section>

      <ul className="stage-grid">
        {stages.map((stage) => (
          <li key={stage.slug}>
            <Link href={`/${stage.slug}`} className="stage-card">
              <span className="stage-ages">{stage.ages}</span>
              <span className="stage-title">{stage.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
