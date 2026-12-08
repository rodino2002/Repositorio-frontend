import type { IPdfDocument, IAcademicExtraction } from "./types";
import { extractCover } from "./extract-cover";
import { extractAbstract } from "./extract-abstract";

export function extractMetadata(
    document: IPdfDocument
): IAcademicExtraction {
    const cover = extractCover(document);
    const abstract = extractAbstract(document);

    return {
        titulo: cover.titulo,
        autor: cover.autor,
        curso: cover.curso,
        ano: cover.ano,
        resumo: abstract.resumo,
        palavrasChave: abstract.palavrasChave,
    };
}