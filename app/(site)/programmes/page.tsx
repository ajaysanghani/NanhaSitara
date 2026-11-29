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
      <header className="page-head page-head-wide">
        <h1>Programmes for the moments that matter</h1>
        <p className="lead">
          Practical steps for parents, village, school and locality leaders, donors and
          government leaders.
        </p>
      </header>
      <ul className="tiles">
        {programmes.map((p) => (
          <li key={p.slug}>
            <Link href={`/programmes/${p.slug}`} className="tile">
              <span className="tile-icon">
                <Icon name={p.icon} size={24} />
              </span>
              <span className="tile-title">{p.title}</span>
              <span className="tile-text">{p.summary}</span>
              <span className="tile-meta">{p.ageLabel}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
