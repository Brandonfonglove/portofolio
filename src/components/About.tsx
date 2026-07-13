import { MapPin } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import ResumeActions from "@/components/ResumeActions";

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
            About Me
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">
            {personalInfo.aboutHeading}
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <p className="text-lg leading-relaxed text-muted-foreground">
              {personalInfo.bio}
            </p>
            <div className="mt-6 flex items-center gap-2 text-muted-foreground">
              <MapPin size={18} className="text-primary" />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          <div className="glass rounded-2xl p-6">
            <h3 className="mb-4 text-lg font-semibold">Quick Facts</h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Experience</dt>
                <dd className="font-medium">{personalInfo.quickFacts.experience}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Specialization</dt>
                <dd className="font-medium">{personalInfo.quickFacts.specialization}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Focus</dt>
                <dd className="font-medium">{personalInfo.quickFacts.focus}</dd>
              </div>
            </dl>
            <div className="mt-6">
              <ResumeActions />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}