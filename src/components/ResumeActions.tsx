"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

interface ResumeActionsProps {
  variant?: "bar" | "inline";
}

function prepareResumeClone(clonedDoc: Document) {
  const cloned = clonedDoc.getElementById("resume-content");
  if (!cloned) return;

  cloned.classList.remove("glass");
  cloned.style.background = "#111118";
  cloned.style.backdropFilter = "none";

  cloned.querySelectorAll<HTMLElement>("*").forEach((el) => {
    el.style.backdropFilter = "none";
    el.style.boxShadow = "none";
  });
}

async function downloadResumePdf(element: HTMLElement, filename: string) {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas-pro"),
    import("jspdf"),
  ]);

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#0a0a0f",
    onclone: prepareResumeClone,
  });

  const imgData = canvas.toDataURL("image/jpeg", 0.98);
  const pdf = new jsPDF({
    unit: "in",
    format: "letter",
    orientation: "portrait",
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 0.4;
  const contentWidth = pageWidth - margin * 2;
  const imgHeight = (canvas.height * contentWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = margin;

  pdf.addImage(imgData, "JPEG", margin, position, contentWidth, imgHeight);
  heightLeft -= pageHeight - margin * 2;

  while (heightLeft > 0) {
    position = margin - (imgHeight - heightLeft);
    pdf.addPage();
    pdf.addImage(imgData, "JPEG", margin, position, contentWidth, imgHeight);
    heightLeft -= pageHeight - margin * 2;
  }

  pdf.save(filename);
}

export default function ResumeActions({ variant = "inline" }: ResumeActionsProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleDownloadPdf = async () => {
    const element = document.getElementById("resume-content");
    if (!element) {
      setErrorMessage("Resume content not found. Please refresh and try again.");
      return;
    }

    setIsDownloading(true);
    setErrorMessage("");

    try {
      await downloadResumePdf(element, personalInfo.resumeFileName);
    } catch (error) {
      console.error("PDF download error:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Failed to generate PDF. Please try again."
      );
    } finally {
      setIsDownloading(false);
    }
  };

  if (variant === "bar") {
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloading}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/25 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Download size={16} />
            {isDownloading ? "Generating PDF..." : "Download PDF"}
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-all hover:border-primary hover:text-primary"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>
        </div>
        {errorMessage && (
          <p className="text-sm text-red-400">{errorMessage}</p>
        )}
      </div>
    );
  }

  return (
    <Link
      href={personalInfo.resumeUrl}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/25"
    >
      <ExternalLink size={16} />
      View Resume
    </Link>
  );
}
