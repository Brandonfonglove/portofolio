import ResumeActions from "@/components/ResumeActions";
import ResumeView from "@/components/ResumeView";
import { personalInfo } from "@/data/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Resume | ${personalInfo.name}`,
  description: `Resume of ${personalInfo.name} — ${personalInfo.title}`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-6 md:px-12">
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
            Resume
          </p>
          <ResumeActions variant="bar" />
        </div>

        <ResumeView />
      </div>
    </div>
  );
}
