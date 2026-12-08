
export interface IPdfTextItem {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontName: string;
}

export interface IPdfPage {
  pageNumber: number;
  text: string;
  items: IPdfTextItem[];
}

export interface IPdfDocument {
  fileName: string;
  totalPages: number;
  pages: IPdfPage[];
  fullText: string;
}

export interface IAcademicExtraction {
  titulo: string | null;
  autor: string[] | null;
  resumo: string | null;
  palavrasChave: string[] | null;
  curso: string | null;
  ano: number | null;
}
