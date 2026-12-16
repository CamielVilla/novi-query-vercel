"use client";

import {useState} from "react";
import {useIdeeen} from "@/hooks/useIdeeen";
import {CATEGORIEEN, type Categorie} from "@/lib/ideeen";

/**
 * Client Component: de gekozen categorie is client state (useState),
 * de ideeën zijn server state.
 */
export default function IdeeenBord() {
    const [categorie, setCategorie] = useState<Categorie | null>(null);
    // TODO (React Query): gebruik isPending, isError en data van de query.
    const ideeen = useIdeeen(categorie);

    return (
        <section className="card">
            <h2>Ideeën</h2>

            <div className="filters">
                <button type="button" aria-pressed={categorie === null} onClick={() => setCategorie(null)}>
                    alle
                </button>
                {CATEGORIEEN.map((c) => (
                    <button key={c} type="button" aria-pressed={categorie === c} onClick={() => setCategorie(c)}>
                        {c}
                    </button>
                ))}
            </div>

            {ideeen.isPending && <p>Ideeën worden geladen…</p>}
            {ideeen.isError && <p className="fout">De ideeën konden niet worden geladen.</p>}
            {ideeen.data && (
                <ul className="ideeen">
                    {ideeen.data.map((idee) => (
                        <li key={idee.id}>
                            <div>
                                <strong>{idee.titel}</strong>
                                <span className="label">{idee.categorie}</span>
                            </div>
                            <span>▲ {idee.stemmen}</span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
