export const normalizeText = (text: string): string => {
    return text.replace(/\s+/g, " ").trim();
};

export const normalizeLines = (text: string): string[] => {
    return text
        .replace(/\r/g, "\n")
        .split("\n")
        .map(normalizeText)
        .filter(Boolean);
};

export const normalizeForSearch = (text: string): string => {
    return normalizeText(text)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
};