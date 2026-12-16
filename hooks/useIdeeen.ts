"use client";

import type {Categorie, Idee} from "@/lib/ideeen";
import {useQuery} from "@tanstack/react-query";

/**
 * Haalt de ideeën op bij `/api/ideeen`, eventueel voor één categorie.
 *
 * Bij elke nieuwe categorie wordt de vorige aanvraag afgebroken (AbortController).
 * Klikt iemand snel op meerdere categorieën, dan kan een trage oude response
 * anders nog binnenkomen na een snellere nieuwe, en zie je de verkeerde lijst.
 *
 * De laadstatus wordt afgeleid: hoort het resultaat nog niet bij de gekozen
 * categorie, dan zijn we aan het laden. Direct setState aanroepen in het effect
 * keurt de lint-regel van React af.
 *
 * TODO (React Query): vervang deze hook door useQuery.
 */

export function useIdeeen(categorie: Categorie | null) {
    return useQuery({
        queryKey: ["ideeen", categorie],
        queryFn: async ({signal}) => {
            const params = categorie ? `?${new URLSearchParams({categorie})}` : "";
            const response = await fetch(`/api/ideeen${params}`, {signal});
            if (!response.ok) throw new Error(`Status ${response.status}`);

            const data: { ideeen: Idee[] } = await response.json();
            return data.ideeen;
        },
    });
}
