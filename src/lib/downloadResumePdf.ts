function prepareResumeClone(clonedDoc: Document) {
  const cloned = clonedDoc.getElementById("resume-content");
  if (!cloned) return;

  cloned.classList.remove("glass");
  cloned.style.background = "#111118";
  cloned.style.color = "#f4f4f5";
  cloned.style.backdropFilter = "none";

  cloned.querySelectorAll<HTMLElement>("*").forEach((el) => {
    el.style.backdropFilter = "none";
    el.style.boxShadow = "none";
    el.style.textShadow = "none";
  });
}

function savePdfBlob(pdf: import("jspdf").jsPDF, filename: string) {
  const blob = pdf.output("blob");
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  link.click();
  URL.revokeObjectURL(url);
}

export async function downloadResumePdf(
  element: HTMLElement,
  filename: string
) {
  window.scrollTo(0, 0);
  await new Promise((resolve) => setTimeout(resolve, 150));

  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas-pro"),
    import("jspdf"),
  ]);

  const scale = 1.5;
  const canvas = await html2canvas(element, {
    scale,
    useCORS: true,
    backgroundColor: "#0a0a0f",
    scrollX: 0,
    scrollY: 0,
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
    height: element.scrollHeight,
    width: element.scrollWidth,
    onclone: prepareResumeClone,
  });

  if (!canvas.width || !canvas.height) {
    throw new Error("Failed to capture resume content.");
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Failed to read captured resume.");
  }

  const sample = ctx.getImageData(
    Math.floor(canvas.width / 2),
    Math.floor(canvas.height / 2),
    1,
    1
  ).data;
  if (sample[3] === 0) {
    throw new Error("Resume capture was empty. Please try again.");
  }

  const pdf = new jsPDF({
    unit: "in",
    format: "letter",
    orientation: "portrait",
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 0.4;
  const contentWidth = pageWidth - margin * 2;
  const contentHeight = pageHeight - margin * 2;
  const sliceHeightPx = Math.max(
    1,
    Math.floor((contentHeight * canvas.width) / contentWidth)
  );

  let offsetY = 0;
  let pageIndex = 0;

  while (offsetY < canvas.height) {
    const currentSliceHeight = Math.min(sliceHeightPx, canvas.height - offsetY);
    const pageCanvas = document.createElement("canvas");
    pageCanvas.width = canvas.width;
    pageCanvas.height = currentSliceHeight;

    const pageCtx = pageCanvas.getContext("2d");
    if (!pageCtx) {
      throw new Error("Failed to prepare PDF page.");
    }

    pageCtx.fillStyle = "#0a0a0f";
    pageCtx.fillRect(0, 0, canvas.width, currentSliceHeight);
    pageCtx.drawImage(
      canvas,
      0,
      offsetY,
      canvas.width,
      currentSliceHeight,
      0,
      0,
      canvas.width,
      currentSliceHeight
    );

    const imgData = pageCanvas.toDataURL("image/jpeg", 0.92);
    const pdfSliceHeight = (currentSliceHeight * contentWidth) / canvas.width;

    if (pageIndex > 0) {
      pdf.addPage();
    }

    pdf.addImage(
      imgData,
      "JPEG",
      margin,
      margin,
      contentWidth,
      pdfSliceHeight,
      undefined,
      "FAST"
    );

    offsetY += currentSliceHeight;
    pageIndex += 1;
  }

  if (pageIndex === 0) {
    throw new Error("Failed to build PDF pages.");
  }

  savePdfBlob(pdf, filename);
}
