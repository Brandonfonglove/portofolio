import { personalInfo, experience, education, resumeSkills } from "@/data/portfolio";

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 border-b border-sky-500/40 pb-2 text-sm font-bold uppercase tracking-widest text-sky-400">
      {children}
    </h2>
  );
}

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="group rounded-xl border border-sky-500/20 bg-sky-950/20 p-4 transition-all hover:border-sky-400/40 hover:shadow-lg hover:shadow-sky-500/10">
      <div className="mb-2.5 flex items-center justify-between text-sm">
        <span className="font-semibold text-sky-100">{name}</span>
        <span className="rounded-full bg-sky-500/20 px-2.5 py-0.5 text-xs font-bold text-sky-300">
          {level}%
        </span>
      </div>
      <div className="relative h-3 overflow-hidden rounded-full bg-sky-950/50 ring-1 ring-sky-500/20">
        <div
          className="relative h-full rounded-full bg-gradient-to-r from-sky-600 via-sky-400 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.55)] transition-all duration-700 ease-out group-hover:shadow-[0_0_16px_rgba(56,189,248,0.75)]"
          style={{ width: `${level}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </div>
    </div>
  );
}

function ContactLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sky-400 underline decoration-sky-500/40 underline-offset-4 transition-colors hover:text-sky-300 hover:decoration-sky-300"
    >
      {children}
    </a>
  );
}

export default function ResumeView() {
  return (
    <article id="resume-content" className="glass rounded-2xl p-8 md:p-12">
      <header className="mb-8 border-b border-border pb-6 text-center">
        <h1 className="text-3xl font-bold text-foreground md:text-4xl">
          {personalInfo.name}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">{personalInfo.title}</p>
        <p className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <span>{personalInfo.location}</span>
          <span className="text-border">·</span>
          <a
            href={`tel:${personalInfo.phone}`}
            className="text-sky-400 underline decoration-sky-500/40 underline-offset-4 transition-colors hover:text-sky-300"
          >
            {personalInfo.phoneDisplay}
          </a>
          <span className="text-border">·</span>
          <ContactLink href={personalInfo.linkedin}>
            {personalInfo.linkedinDisplay}
          </ContactLink>
          <span className="text-border">·</span>
          <ContactLink href={personalInfo.github}>
            {personalInfo.githubDisplay}
          </ContactLink>
        </p>
      </header>

      <section className="mb-8">
        <SectionHeading>Summary</SectionHeading>
        <p className="leading-relaxed text-muted-foreground">{personalInfo.bio}</p>
      </section>

      <section className="mb-8">
        <SectionHeading>Experience</SectionHeading>
        <div className="space-y-6">
          {experience.map((job) => (
            <div key={job.id}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-bold">{job.role}</h3>
                  <p className="text-sm italic text-muted-foreground">
                    {job.company} | {job.location}
                  </p>
                </div>
                <span className="shrink-0 text-sm italic text-muted-foreground">
                  {job.period}
                </span>
              </div>
              <ul className="mt-2 space-y-1">
                {job.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <SectionHeading>Education</SectionHeading>
        <div className="space-y-4">
          {education.map((edu) => (
            <div key={edu.id}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-bold">{edu.degree}</h3>
                  <p className="text-sm italic text-muted-foreground">
                    {edu.institution} | {edu.location}
                  </p>
                </div>
                <span className="shrink-0 text-sm italic text-muted-foreground">
                  {edu.period}
                </span>
              </div>
              <ul className="mt-2 space-y-1">
                {edu.achievements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading>Technical Skills</SectionHeading>
        <div className="grid gap-4 sm:grid-cols-2">
          {resumeSkills.map((skill) => (
            <SkillBar key={skill.name} name={skill.name} level={skill.level} />
          ))}
        </div>
      </section>
    </article>
  );
}
