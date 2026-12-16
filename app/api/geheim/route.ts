import {ontsleutelGeheim} from "@/lib/geheim";

export const dynamic = "force-dynamic";

/** GET /api/geheim: laat zien of GEHEIME_CODE goed is ingesteld. */
export async function GET() {
    return Response.json(ontsleutelGeheim(process.env.GEHEIME_CODE), {headers: {"Cache-Control": "no-store"}});
}
