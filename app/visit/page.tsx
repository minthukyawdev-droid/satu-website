import type { Metadata } from "next";
import { visit } from "@/lib/content";

export const metadata: Metadata = {
  title: visit.title,
  description: visit.intro,
};

export default function VisitPage() {
  return (
    <div className="wrap page narrow">
      <p className="kicker">Visit</p>
      <h1>Plan a visit</h1>
      <p className="lede">{visit.intro}</p>
      <dl className="facts facts-block">
        {visit.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <div className="prose">
        {visit.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
