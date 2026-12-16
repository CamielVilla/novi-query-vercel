"use server";

import {isCategorie, stemOp, voegIdeeToe, type Idee} from "@/lib/ideeen";

/**
 * Server Actions voor het wijzigen van data. Alle invoer wordt hier
 * gecontroleerd: een Server Action is een publiek endpoint.
 */

export async function stemOpIdee(id: string): Promise<Idee> {
    const idee = await stemOp(id);
    if (!idee) {
        throw new Error("Dit idee bestaat niet (meer).");
    }
    return idee;
}

export type ToevoegResultaat =
    | { status: "idle" }
    | { status: "success"; idee: Idee }
    | { status: "error"; melding: string; titel?: string };

export async function voegIdeeToeAction(_vorig: ToevoegResultaat, formData: FormData): Promise<ToevoegResultaat> {
    const titel = String(formData.get("titel") ?? "").trim();
    const categorie = String(formData.get("categorie") ?? "");

    if (titel.length < 3 || titel.length > 120) {
        return {status: "error", melding: "Een idee is 3 tot 120 tekens lang.", titel};
    }
    if (!isCategorie(categorie)) {
        return {status: "error", melding: "Kies een categorie.", titel};
    }

    const idee = await voegIdeeToe(titel, categorie);
    return {status: "success", idee};
}
