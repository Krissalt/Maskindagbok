# Machinery

Machinery (tidligere Maskindagbok) er en enkel maskindagbok for mobil. Ingen innlogging – alt lagres på telefonen og virker uten nett.

**Åpne appen:** https://krissalt.github.io/Maskindagbok/

Legg den på hjemskjermen: åpne lenken på mobilen → meny → «Installer app» / «Legg til på startsiden».

## Funksjoner
- **Dagbok** som forside, med dato og klokkeslett, gruppert per dag
- **Hurtigknapper:** fylt olje, hendelse, vedlikehold, service – lagres med ett trykk, fyll inn senere
- **«Neste dag»** fører maskinrunde kl. 07:00, følger turnusen (dag 1 av 14 osv.)
- **Maskiner med timeteller** og jobber etter kjøretimer (Scania-generatorene og John Deere fra CCOM)
- **Varselbjelle** for jobber som er forfalt eller forfaller snart (timejobber: 50 t før ved intervall opptil 250 t, 100 t opptil 1000 t, 200 t over det; dagjobber: 3/7/14/30/60 d etter intervall)
- **«✓ Utført»** på jobb – husker det du skrev som knapper til neste gang
- **🗑️ Fjernet** (Meny): innføringer, jobber, deler og maskiner som fjernes kan hentes tilbake. Først «Slett for godt» der tar dem bort
- **Sikkerhetskopi** (JSON, med bilder) og eksport til CSV/Excel og Fleo ISM

## Lagring
Dagboka ligger i IndexedDB på telefonen (databasen `maskindagbok`), bildene i `maskindagbok-bilder`.
localStorage brukes bare til små valg (`maskindagbok.`-nøkler). Eldre versjoner lagret dagboka i
localStorage; den flyttes over av seg selv første gang appen åpnes.

## Utvikling
Ingen byggesteg. Alt ligger i `index.html`; ikonene ligger i `icons/`.

Ny versjon:
1. Legg til en ny oppføring øverst i `versjoner.js` (versjonsnummer, dato, hva som er endret). Appen viser det øverste nummeret.
2. Sett samme nummer i `VERSION` øverst i `sw.js`, så telefonen henter den nye versjonen. `sw.js` må aldri være tom – da virker ikke appen uten nett.

Test lokalt: `python -m http.server 8790` og åpne http://localhost:8790/.

Publiseres med GitHub Pages fra `main` (`.nojekyll` gjør at alle filer serveres som de er).
