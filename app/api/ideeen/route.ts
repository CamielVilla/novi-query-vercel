import type {NextRequest} from "next/server";
import {getIdeeen, isCategorie} from "@/lib/ideeen";

// De ideeën en stemmen veranderen steeds: nooit cachen.
export const dynamic = "force-dynamic";

/** GET /api/ideeen of /api/ideeen?categorie=lessen */
export async function GET(request: NextRequest) {
    const categorie = request.nextUrl.searchParams.get("categorie");

    if (categorie !== null && !isCategorie(categorie)) {
        return Response.json({error: "Onbekende categorie."}, {status: 400});
    }

    const ideeen = await getIdeeen(categorie);
    return Response.json({ideeen}, {headers: {"Cache-Control": "no-store"}});
}
