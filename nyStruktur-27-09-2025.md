Yes – nu giver det mening: din portefølje skal ikke kun være en “IT-arkitektur CV-side”, men et levende laboratorium over dit liv og dine projekter, både tekniske og personlige. Det er dér, du differentierer dig fra andre – du viser, hvad du bygger, lærer og eksperimenterer med, og du inviterer folk ind i dit “værksted”.

Så her er et framework og en plan, du kan bruge.

1. Overordnet struktur på siden

Tænk i to niveauer:

Professionel/teknisk del → apps, værktøjer, software, studierelaterede ting.

Personlige eksperimenter → kombucha, surdej, 100 km gåture, bøger du læser, stoicisme.

De skal bindes sammen af en kort introduktion:
"Jeg bygger små og store projekter, både som en del af min uddannelse i IT-arkitektur og for at udforske idéer, disciplin og nysgerrighed i praksis. Dette site er mit laboratorium – et sted hvor kode møder livsprojekter."

2. Framework for projektbeskrivelser

Alle projekter – uanset om det er en app eller en kombucha – skal følge samme skabelon, så din agent nemt kan håndtere det.

Projekt-skabelon (JSON eller markdown format):

{
  "title": "Navn på projektet",
  "type": "software" | "eksperiment" | "livsprojekt",
  "pitch": "En kort sætning der beskriver hvad det er.",
  "status": "aktiv | på pause | færdig",
  "stack": ["React", "Next.js", "MongoDB"], // hvis software
  "story": "En kort beskrivelse (2-3 linjer) om hvorfor projektet eksisterer og hvad du har lært.",
  "links": {
    "live": "https://",
    "github": "https://"
  },
  "lastUpdated": "2025-09-27"
}


Din agent kan så automatisk formatere det ind på hjemmesiden i en ensartet stil.

3. Præsentationsformat på hjemmesiden

Kort cards-layout, hvor hvert projekt vises sådan her:

Titel

Kort pitch (én linje)

Status (aktiv, på pause, færdig)

Knapper (Live / GitHub hvis relevant)

“Læs mere”-knap → åbner en underside eller modal med historien og detaljer

På den måde er forsiden clean, men du kan gå i dybden hvis du vil.

4. Prompt til din agent

Her er en første udgave af en prompt, du kan give din AI-agent (fx Copilot eller n8n):

Du er min portefølje-agent. Din opgave er at hjælpe mig med at holde mit site mikkelhvedegaard.dk opdateret. 
Jeg vil give dig input om projekter (apps, eksperimenter, livsprojekter). For hvert projekt skal du:

1. Strukturere det i JSON efter denne skabelon:
   - title
   - type (software, eksperiment, livsprojekt)
   - pitch (kort sætning)
   - status (aktiv, på pause, færdig)
   - stack (hvis software)
   - story (kort tekst om hvorfor projektet eksisterer og hvad jeg har lært)
   - links (live/GitHub hvis relevant)
   - lastUpdated (dato i format YYYY-MM-DD)

2. Sørg for at formatere teksten kort og præcist (max 2-3 linjer i pitch, 2-3 linjer i story).

3. Når du får flere projekter på én gang, skal du outputte en samlet JSON-array.

4. Output må kun være ren JSON uden forklaringer.

5. Konkrete næste skridt

Lav “Projects” sektionen opdelt i to faner: Software og Eksperimenter.

Opsæt JSON-strukturen i dit repo, så agenten kan smide nye entries ind.

Fjern rod: rens op i nuværende indhold, og flyt bøger/kombucha til fanen Eksperimenter.

Opdater dine vigtigste apps først: CVHjælp, AarhusParking, Datekalender.

Tilføj personlige ting: 100 km projekt, bøger du læser (men uden affiliate-links).

På den måde har du en fleksibel ramme:

Software viser din faglige vækst.

Eksperimenter viser din personlige filosofi og nysgerrighed.

Det hele hænger sammen, fordi det er dit laboratorium.