
import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

import type { IPdfDocument, IPdfPage, IPdfTextItem } from "./types";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export async function readPdf(file: File): Promise<IPdfDocument> {
  if (
    file.type !== "application/pdf" &&
    !file.name.toLowerCase().endsWith(".pdf")
  ) {
    throw new Error("O ficheiro selecionado não é um PDF válido.");
  }

  const buffer = await file.arrayBuffer();

  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(buffer),
  });

  const pdf = await loadingTask.promise;

  try {
    const pages: IPdfPage[] = [];

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();

      const items: IPdfTextItem[] = [];

      for (const item of content.items) {
        if (!("str" in item)) continue;

        const [x, y] = item.transform.slice(4, 6);

        items.push({
          text: item.str,
          x,
          y,
          width: item.width,
          height: item.height,
          fontName: item.fontName,
        });
      }

      const text = content.items
        .filter((item) => "str" in item)
        .map((item) => {
          return item.str + (item.hasEOL ? "\n" : " ");
        })
        .join("");

      pages.push({
        pageNumber,
        text,
        items,
      });

      page.cleanup();
    }

    return {
      fileName: file.name,
      totalPages: pdf.numPages,
      pages,
      fullText: pages.map((page) => page.text).join("\n\n"),
    };
  } finally {
    await loadingTask.destroy();
  }
}
