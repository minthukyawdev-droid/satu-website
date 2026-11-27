import type { Metadata } from "next";
import { teachings } from "@/lib/content";

export const metadata: Metadata = {
  title: teachings.title,
  description: teachings.intro,
};

export default function TeachingsPage() {
  return (
    <div className="wrap page narrow">
      <p className="kicker">Teachings</p>
      <h1>{teachings.title}</h1>
      <p className="lede">{teachings.intro}</p>
      <div className="prose">
        <section id={teachings.dailyLife.id}>
          <h2>{teachings.dailyLife.title}</h2>
          <p>{teachings.dailyLife.body}</p>
        </section>
        {teachings.items.map((item) => (
          <section key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
