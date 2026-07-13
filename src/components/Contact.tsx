"use client";

import { useState } from "react";
import { Send, MapPin, Github, Linkedin, Phone, MessageCircle } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setStatus("success");
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to send message."
      );
    }
  };

  return (
    <section id="contact" className="section-padding bg-muted/30">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
            Contact
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">Let&apos;s Connect</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Fill out the form and your message will be sent directly to my
            Telegram — I&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="glass rounded-2xl p-6 lg:col-span-2 lg:p-8">
            <h3 className="mb-6 text-lg font-semibold">Get in touch</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone size={18} className="text-primary" />
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="text-sky-400 underline decoration-sky-500/40 underline-offset-4 transition-colors hover:text-sky-300"
                >
                  {personalInfo.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <MessageCircle size={18} className="text-primary" />
                <a
                  href={personalInfo.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 underline decoration-sky-500/40 underline-offset-4 transition-colors hover:text-sky-300"
                >
                  {personalInfo.telegram}
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Linkedin size={18} className="text-primary" />
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 underline decoration-sky-500/40 underline-offset-4 transition-colors hover:text-sky-300"
                >
                  {personalInfo.linkedinDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Github size={18} className="text-primary" />
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 underline decoration-sky-500/40 underline-offset-4 transition-colors hover:text-sky-300"
                >
                  {personalInfo.githubDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <MapPin size={18} className="text-primary" />
                {personalInfo.location}
              </li>
            </ul>

            <div className="mt-8">
              <p className="mb-3 text-sm text-muted-foreground">Follow me</p>
              <div className="flex gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-muted p-3 text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-muted p-3 text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={personalInfo.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-muted p-3 text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label="Telegram"
                >
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-6 lg:col-span-3 lg:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  disabled={status === "sending"}
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-muted/50 px-4 py-3 text-sm outline-none transition-colors focus:border-primary disabled:opacity-60"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  disabled={status === "sending"}
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-muted/50 px-4 py-3 text-sm outline-none transition-colors focus:border-primary disabled:opacity-60"
                  placeholder="you@email.com"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                disabled={status === "sending"}
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                className="w-full resize-none rounded-xl border border-border bg-muted/50 px-4 py-3 text-sm outline-none transition-colors focus:border-primary disabled:opacity-60"
                placeholder="Tell me about your project..."
              />
            </div>

            {status === "error" && (
              <p className="mt-4 text-sm text-red-400">{errorMessage}</p>
            )}

            {status === "success" && (
              <p className="mt-4 text-sm text-sky-400">
                Message sent! I&apos;ll get back to you on Telegram soon.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/25 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
            >
              <Send size={16} />
              {status === "sending"
                ? "Sending..."
                : status === "success"
                  ? "Message Sent!"
                  : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
