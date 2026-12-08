import type { IPdfDocument } from "./types";
import { normalizeText } from "./normalize-text";

interface IAbstractExtraction {
    resumo: string | null;
    palavrasChave: string[] | null;
}

export function extractAbstract(document: IPdfDocument): IAbstractExtraction {
    const fullText = document.pages.map((page) => page.text).join("\n");

    const abstractMatch = fullText.match(
        /(?:^|\s)RESUMO\s+([\s\S]*?)(?=\s*PALAVRAS[\s-]*CHAVE\s*:|$)/i
    );

    const keywordMatch = fullText.match(
        /PALAVRAS[\s-]*CHAVE\s*:\s*([\s\S]*?)(?=\n|ABSTRACT|$)/i
    );

    const resumo = abstractMatch
        ? normalizeText(abstractMatch[1])
        : null;

    const palavrasChave = keywordMatch
        ? keywordMatch[1]
            .split(/[;,]/)
            .map((word) => normalizeText(word))
            .filter(Boolean)
        : null;

    return {
        resumo,
        palavrasChave,
    };
}