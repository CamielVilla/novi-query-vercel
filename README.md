# Ideeënbord: startversie

Een ideeënbord voor de opleiding: iedereen kan een idee toevoegen en op ideeën stemmen. De backend is klaar; de frontend bouw je zelf.

Er is geen database: de ideeën staan in het geheugen van de server. Herstart je de server, dan begin je weer met de voorbeeldideeën. De server doet expres een beetje traag (0,3 tot 1,5 seconde), zodat je het laden en race conditions kunt zien.

## Starten

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. De code voor `GEHEIME_CODE` in `.env.local` krijg je van je docent.

## Wat er al is

Pas deze bestanden niet aan:

| Wat | Waar | Gebruik |
| --- | --- | --- |
| Ideeën ophalen | `app/api/ideeen/route.ts` | `GET /api/ideeen` of `GET /api/ideeen?categorie=lessen` geeft `{ ideeen: Idee[] }` |
| Geheim controleren | `app/api/geheim/route.ts` | `GET /api/geheim` geeft `{ ontgrendeld: true, boodschap }` of `{ ontgrendeld: false, melding }` |
| Stemmen | `app/actions.ts` | Server Action `stemOpIdee(id)` geeft het bijgewerkte idee terug, of gooit een error |
| Idee toevoegen | `app/actions.ts` | Server Action `voegIdeeToeAction(vorigResultaat, formData)` voor `useActionState`, met de velden `titel` en `categorie` |
| Types en categorieën | `lib/ideeen.ts` | `Idee`, `Categorie` en `CATEGORIEEN` |

De frontend bestaat nu alleen uit de lijst met ideeën en een filter per categorie (`components/IdeeenBord.tsx`). De ideeën worden opgehaald met een eigen hook met `useEffect` (`hooks/useIdeeen.ts`).

Probeer eerst: klik op een categorie en daarna terug op "alle". Elke keer zie je opnieuw "Ideeën worden geladen", want er is geen cache.

## Deel 1: over naar React Query

De plekken die je aanpast zijn gemarkeerd met `TODO (React Query)`.

1. Installeer React Query (officieel TanStack Query): `npm install @tanstack/react-query`.
2. Maak `app/providers.tsx`: een Client Component die met `useState` een `QueryClient` aanmaakt en `{children}` in een `QueryClientProvider` zet. Gebruik de provider in `app/layout.tsx`.
3. Herschrijf `useIdeeen(categorie)` met `useQuery`, met `queryKey: ["ideeen", categorie]` en `signal` in de `fetch`. Gebruik in `IdeeenBord` `isPending`, `isError` en `data`.
4. Optioneel, maar handig: installeer de Devtools met `npm install @tanstack/react-query-devtools` en zet `<ReactQueryDevtools initialIsOpen={false}/>` in de provider, onder `{children}`. Rechtsonder verschijnt dan een logo; daarmee zie je welke queries er in de cache staan.

## Deel 2: de frontend genereren met Cursor

Laat Cursor de rest van de frontend bouwen. Eisen:

1. Een stemknop bij elk idee. Gebruik `useMutation` met `stemOpIdee` als `mutationFn`, en laat na het stemmen alle ideeënlijsten verversen met `invalidateQueries({ queryKey: ["ideeen"] })`.
2. Een formulier om een idee toe te voegen, met `voegIdeeToeAction` en `useActionState`. Ververs na een geslaagde toevoeging de ideeënlijsten.
3. Een melding die laat zien of het geheim ontgrendeld is. Haal `/api/geheim` op met `useQuery`.
4. Een eigen ontwerp: kleuren, layout en extra's mag je zelf bedenken.

Regels:

- Pas de backend niet aan: `lib/`, `app/api/` en `app/actions.ts` blijven zoals ze zijn.
- Gebruik geen `NEXT_PUBLIC_` voor `GEHEIME_CODE`: de code mag nooit in de browser terechtkomen.
- Je moet elke regel die Cursor schrijft kunnen uitleggen. Vraag Cursor om uitleg als je iets niet snapt.

Tip: geef Cursor deze README en de bestanden uit de tabel hierboven mee als context, en laat hem eerst een plan maken voordat hij code schrijft.

## Deel 3: deployen op Vercel

1. Draai lokaal `npm run build` en los eventuele fouten op.
2. Zet het project in een eigen GitHub-repository. Controleer dat `.env.local` er niet in staat.
3. Importeer de repository in Vercel en deploy.
4. Open je URL: de melding zegt dat `GEHEIME_CODE` niet is ingesteld.
5. Voeg in Vercel bij Settings, Environment Variables `GEHEIME_CODE` toe, en deploy opnieuw. Een environment variable werkt pas na een nieuwe deploy.
6. Zie je het geheim? Laat het aan je docent zien.

Let op: op Vercel kan de server na een tijdje opnieuw opstarten. De ideeën en stemmen gaan dan terug naar de voorbeelden, want er is geen database.

## Controleren

- Klik heen en terug tussen twee categorieën: de lijst staat er meteen, uit de cache.
- Klik snel op een paar categorieën achter elkaar: je ziet altijd de lijst van de laatste.
- Stem op een idee: het aantal stemmen gaat omhoog en de volgorde klopt, ook in de andere categorieën.
- Voeg een idee toe: het verschijnt in de lijst.
- Online zie je het geheim.
# novi-query-vercel
