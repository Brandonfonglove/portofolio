import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
            Learning
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">Education</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            My academic background at UC Berkeley and Kent School that shaped
            my path in software engineering and teaching.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu) => (
            <article
              key={edu.id}
              className="glass group rounded-2xl p-6 transition-all hover:border-primary/30 md:p-8"
            >
              <div className="mb-4 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{edu.degree}</h3>
                  <p className="font-medium text-primary">{edu.institution}</p>
                </div>
              </div>

              <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {edu.location}
                </span>
                <span className="rounded-full bg-accent/10 px-3 py-0.5 text-xs font-medium text-accent">
                  {edu.period}
                </span>
              </div>

              <p className="mb-4 text-sm text-muted-foreground">
                {edu.description}
              </p>

              <ul className="space-y-2">
                {edu.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {achievement}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
