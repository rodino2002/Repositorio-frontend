
import type { IPdfDocument } from "./types";
import { normalizeLines, normalizeText } from "./normalize-text";

interface ICoverExtraction {
    titulo: string | null;
    autor: string[] | null;
    curso: string | null;
    ano: number | null;
}

function extractTitle(document: IPdfDocument): string | null {
    const pages = document.pages.slice(0, 3);

    const titlePattern = /TRABALHO\s+DE\s+CONCLUS[AÃ]O\s+DE\s+CURSO\s+([\s\S]*?)(?=\s+(?:ESTUDANTE|LICENCIATURA)\s*:?\s*|\s+\b(?:19|20)\d{2}\b|$)/i;

    for (const page of pages) {
        const text = normalizeText(page.text);
        const match = text.match(titlePattern);

        if (match?.[1]) {
            const title = normalizeText(match[1]);

            if (title.length >= 10) {
                return title;
            }
        }
    }

    return null;
}

export function extractCover(document: IPdfDocument): ICoverExtraction {
    const coverPages = document.pages.slice(0, 3);
    const coverText = coverPages.map((page) => page.text).join("\n");

    // const cover = normalizeLines(document.pages[0]?.text || "");

    // 1. Extrair título através do novo padrão
    const titulo = extractTitle(document);

    // 2. Extrair autor identificado por ESTUDANTE
    let autor: string | null = null;

    const authorMatch = coverText.match(
        /ESTUDANTE\s*:\s*([^\n]+)/i
    );

    if (authorMatch) {
        autor = normalizeText(authorMatch[1]);
    }

    // Alternativa: nome em maiúsculas na folha de rosto
    if (!autor) {
        const secondPage = normalizeLines(document.pages[1]?.text || "");

        autor =
            secondPage.find((line) =>
                /^[A-ZÁÀÂÃÉÊÍÓÔÕÚÜÇ\s]{8,}$/.test(line) &&
                !/^(BENGUELA|RESUMO|MONOGRAFIA|INSTITUTO|DEPARTAMENTO)$/.test(line)
            ) || null;
    }

    // 3. Extrair curso
    let curso: string | null = null;

    const courseMatch = coverText.match(
        /LICENCIATURA(?:\s+EM)?\s*:?\s*([^\n]+)/i
    );

    if (courseMatch) {
        curso = normalizeText(courseMatch[1]);
    }

    // 4. Extrair ano
    let ano: number | null = null;

    const yearMatches = [...coverText.matchAll(/\b(19|20)\d{2}\b/g)];

    if (yearMatches.length) {
        ano = Number(yearMatches[0][0]);
    }

    return {
        titulo,
        autor: autor ? [autor] : null,
        curso,
        ano,
    };
}
