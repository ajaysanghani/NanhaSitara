import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { programmes } from "@/lib/programmes";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Nutrition for Mothers, Garbha Sanskar, Mobile Mukt Childhood, Foundational Learning and Conscious Parenting.",
};

export default function ProgrammesPage() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">Programmes</p>
        <h1>Focused programmes for the moments that matter</h1>
        <p className="lead">
          Practical steps for parents, village, school and locality leaders, donors and
          government leaders.
        </p>
      </header>
      <ul className="card-grid">
        {programmes.map((p) => (
          <li key={p.slug}>
            <Link href={`/programmes/${p.slug}`} className="card card-link">
              <span className="icon-badge icon-badge-lg">
                <Icon name={p.icon} size={24} />
              </span>
              <span className="card-meta">{p.ageLabel}</span>
              <span className="card-title">{p.title}</span>
              <span className="card-text">{p.summary}</span>
              <span className="card-more">
                Learn more <Icon name="arrowRight" size={16} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
