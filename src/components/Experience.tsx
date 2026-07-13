import { Briefcase, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-muted/30">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
            Career
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">Work Experience</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            A timeline of my professional journey across Samsara, WePay, UC
            Berkeley, and beyond — building integrations, backend systems, and
            mentoring the next generation of engineers.
          </p>
        </div>

        <div className="relative space-y-8">
          <div className="absolute left-[19px] top-2 hidden h-[calc(100%-2rem)] w-px bg-border md:block" />

          {experience.map((job) => (
            <article
              key={job.id}
              className="relative md:pl-12"
            >
              <div className="absolute left-0 top-6 hidden h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-background md:flex">
                <Briefcase size={16} className="text-primary" />
              </div>

              <div className="glass rounded-2xl p-6 transition-all hover:border-primary/30 md:p-8">
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold">{job.role}</h3>
                    <p className="text-lg font-medium text-primary">
                      {job.company}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
                    {job.period}
                  </span>
                </div>

                <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin size={14} />
                  {job.location}
                </div>

                <p className="mb-4 text-muted-foreground">{job.description}</p>

                <ul className="mb-4 space-y-2">
                  {job.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {job.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
