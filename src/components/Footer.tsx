import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row md:px-12">
        <p className="text-sm text-muted-foreground">
          &copy; {year} {personalInfo.name}. Built with Next.js & Tailwind CSS.
        </p>
        <p className="text-sm text-muted-foreground">
          Designed & developed with passion
        </p>
      </div>
    </footer>
  );
}
