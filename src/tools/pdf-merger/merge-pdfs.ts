import { PDFDocument } from "pdf-lib";

export async function mergePdfFiles(files: File[]): Promise<Uint8Array> {
  if (files.length === 0) {
    throw new Error("Ajoutez au moins un fichier PDF.");
  }

  const mergedPdf = await PDFDocument.create();

  for (const file of files) {
    const bytes = await file.arrayBuffer();
    const pdf = await PDFDocument.load(bytes);
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());

    copiedPages.forEach((page) => {
      mergedPdf.addPage(page);
    });
  }

  return mergedPdf.save();
}
