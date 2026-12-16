/*
 * Er is in dit project geen database: de ideeën staan in het geheugen van de
 * server. Herstart je de server, dan begin je weer met de voorbeeldideeën.
 * Via globalThis overleven ze wel het herladen van de code tijdens npm run dev.
 */

export const CATEGORIEEN = ["lessen", "uitjes", "tools"] as const;
export type Categorie = (typeof CATEGORIEEN)[number];

export type Idee = {
    id: string;
    titel: string;
    categorie: Categorie;
    stemmen: number;
    aangemaaktOp: string;
};

const VOORBEELDEN: [string, Categorie, number][] = [
    ["Een les over testen met AI", "lessen", 7],
    ["Meer live coding in de les", "lessen", 4],
    ["Een gastles van een AI-engineer", "lessen", 9],
    ["Hackathon op vrijdagmiddag", "uitjes", 6],
    ["Samen naar een AI-meetup", "uitjes", 3],
    ["Borrel na de laatste les", "uitjes", 11],
    ["Een gedeelde bibliotheek met prompts voor Cursor", "tools", 5],
    ["Supabase-snippets voor de eindopdracht", "tools", 8],
];

const opslag = globalThis as unknown as { ideeen?: Idee[] };
const ideeen = (opslag.ideeen ??= VOORBEELDEN.map(([titel, categorie, stemmen], i) => ({
    id: String(i + 1),
    titel,
    categorie,
    stemmen,
    aangemaaktOp: new Date(Date.UTC(2026, 0, 1, 9, i)).toISOString(),
})));

export function isCategorie(waarde: string): waarde is Categorie {
    return (CATEGORIEEN as readonly string[]).includes(waarde);
}

/** Doet alsof we een trage database bevragen, zodat je het laden en race conditions kunt zien. */
function wacht() {
    const ms = 300 + Math.random() * 1200;
    return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Alle ideeën, of alleen die van één categorie, met de meeste stemmen bovenaan. */
export async function getIdeeen(categorie: Categorie | null): Promise<Idee[]> {
    await wacht();
    return ideeen
        .filter((idee) => categorie === null || idee.categorie === categorie)
        .sort((a, b) => b.stemmen - a.stemmen || a.aangemaaktOp.localeCompare(b.aangemaaktOp))
        .map((idee) => ({...idee}));
}

export async function stemOp(id: string): Promise<Idee | null> {
    await wacht();
    const idee = ideeen.find((i) => i.id === id);
    if (!idee) {
        return null;
    }
    idee.stemmen += 1;
    return {...idee};
}

export async function voegIdeeToe(titel: string, categorie: Categorie): Promise<Idee> {
    await wacht();
    const idee: Idee = {
        id: crypto.randomUUID(),
        titel,
        categorie,
        stemmen: 0,
        aangemaaktOp: new Date().toISOString(),
    };
    ideeen.push(idee);
    return {...idee};
}
