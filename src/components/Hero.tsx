import Image from "next/image";
import { ArrowDown, Github, Linkedin, Mail, Phone } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="gradient-bg absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(34,211,238,0.08),transparent_50%)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:px-12">
        <div className="animate-slide-up order-2 md:order-1">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
            Hello, I&apos;m
          </p>
          <h1 className="mb-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            {personalInfo.name}
          </h1>
          <h2 className="mb-6 text-2xl font-semibold text-gradient md:text-3xl">
            {personalInfo.title}
          </h2>
          <p className="mb-8 max-w-lg text-lg text-muted-foreground">
            {personalInfo.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/30"
            >
              Let&apos;s Work Together
            </a>
            <a
              href="/resume"
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary hover:text-primary"
            >
              View Resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            {personalInfo.phone ? (
              <a
                href={`tel:${personalInfo.phone}`}
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="Phone"
              >
                <Phone size={20} />
              </a>
            ) : null}
            {personalInfo.email ? (
              <a
                href={`mailto:${personalInfo.email}`}
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            ) : null}
          </div>
        </div>

        <div className="animate-fade-in order-1 flex justify-center md:order-2">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-primary/40 to-accent/40 blur-2xl" />
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-border shadow-2xl md:h-80 md:w-80 lg:h-96 lg:w-96">
              <Image
                src="/profile.jpg"
                alt={`${personalInfo.name} — ${personalInfo.title}`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 256px, 384px"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 animate-float rounded-2xl glass px-4 py-2 shadow-lg">
              <p className="text-xs font-medium text-muted-foreground">Available for work</p>
              <p className="text-sm font-bold text-accent">Open to opportunities</p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={24} />
      </a>
    </section>
  );
}
