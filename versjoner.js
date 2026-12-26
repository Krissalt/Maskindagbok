// Versjonslogg for Machinery (maskindagboka). Nyeste først – den øverste er versjonen appen viser.
// Ved en ny versjon: legg til en oppføring øverst, og sett samme nummer i VERSION i sw.js.
window.VERSJONER = [
  { v: "52", dato: "2026-12-25", endringer: ["📍 Maskinrunde: stedsnavn fra Kartverket foran GPS-posisjonen, f.eks. «ved Skorpo (1,2 km)». Uten nett hentes navnet når du er på nett igjen"] },
  { v: "51", dato: "2026-12-19", endringer: ["Fiks: Dagbok-fanen viser dagboka igjen etter at du har vært i en annen fane"] },
  { v: "50", dato: "2026-12-18", endringer: ["Dagboka lagres nå i IndexedDB med mye mer plass (flyttes over av seg selv første gang)", "🗑️ Fjernet (Meny): det du fjerner kan hentes tilbake, og «Angre» rett etter at du har fjernet noe", "Ny versjon tas i bruk først når du ikke står midt i en innføring", "Bildene lagres på en måte som også tåler Safari på iPhone", "Playbook-stilen: samme farger og navn som Playbook og Notemappe, eget ikon for Android"] },
  { v: "49", dato: "2026-12-15", endringer: ["«Hydrolikksystem» heter nå «HPU (hydraulikkpumper og -system)»"] },
  { v: "48", dato: "2026-12-15", endringer: ["Oljeprøvene 21.04.2026 fordelt riktig: hver pod godkjent, HPU (hydraulikksystemet) har feil olje – skal være 46, brukes 68"] },
  { v: "47", dato: "2026-12-15", endringer: ["Motorene: melding om godkjent oljeprøve 21.04.2026"] },
  { v: "46", dato: "2026-12-15", endringer: ["Azipod: oljeprøvene 21.04.2026 – alt godkjent unntatt feil olje på hydraulikken (skal være 46, brukes 68)"] },
  { v: "45", dato: "2026-12-15", endringer: ["Azipod BB og STB: melding under «Om maskinen» om godkjent oljeprøve i vakuumsystemet 21.04.2026"] },
  { v: "44", dato: "2026-12-14", endringer: ["John Deere: slagvolum, ytelseskode, kundenummer og opsjonskoder fra skiltet på motoren"] },
  { v: "43", dato: "2026-12-14", endringer: ["Typeskilt for John Deere havneaggregat"] },
  { v: "42", dato: "2026-12-14", endringer: ["Typeskilt for Scania generator 3"] },
  { v: "41", dato: "2026-12-14", endringer: ["Typeskilt for Scania generator 2. Rettet effekten ved 1800 o/min og typegodkjenningen på generator 1"] },
  { v: "40", dato: "2026-12-14", endringer: ["Typeskilt på maskinene: vises under «Om maskinen» og kan endres i «Rediger maskin». Scania generator 1 er lagt inn fra bilde av skiltet"] },
  { v: "39", dato: "2026-12-11", endringer: ["Meny › Eksporter utførte jobber til Fleo ISM: lager en Excel-fil i samme oppsett som «Vedlikeholdsjobb historikk» fra CCOM. Åpne Fleo ISM › Vedlikehold › Importer historikk og velg fila. ISM hopper over det som er importert før"] },
  { v: "38", dato: "2026-12-11", endringer: ["Utfører du en jobb med en dato utenfor turnusen din, spør appen bare om det var deg eller noen andre. «Noen andre» fører bare datoen, utenom dagboka"] },
  { v: "37", dato: "2026-12-11", endringer: ["Timeteller spørres bare om der den trengs: timestyrte jobber, og loggføringer på maskiner som har timeteller. Dagjobber og utstyr uten teller (kran, lensesystem osv.) viser ikke feltet"] },
  { v: "36", dato: "2026-12-11", endringer: ["Utført av andre: knapp på vedlikeholdsjobber som bare tar datoen. Jobben flyttes frem, men havner ikke i dagboka, utskriften eller Til CCOM – bare i maskinens logg"] },
  { v: "35", dato: "2026-12-11", endringer: ["Varsling på dagjobber: 3 d før ved intervall opptil 14 d, 7 d opptil en måned, 14 d opptil et halvt år, 30 d opptil 2 år, 60 d over det"] },
  { v: "34", dato: "2026-12-11", endringer: ["Varsling på timejobber: 50 t før ved intervall opptil 250 t, 100 t før opptil 1000 t, 200 t før over det"] },
  { v: "33", dato: "2026-11-21", endringer: [
    "Versjonslogg: trykk på versjonsnummeret i Meny for å se hva som er endret",
    "Etter en oppdatering vises det kort hva som er nytt",
    "Fiks: appen virker igjen uten nett og henter oppdateringer selv (ble borte i versjon 28)"
  ]},
  { v: "32", dato: "2026-11-20", endringer: ["Nytt navn: Machinery"] },
  { v: "31", dato: "2026-11-20", endringer: ["Nytt navn og felles mørk stil"] },
  { v: "30", dato: "2026-11-13", endringer: ["Anslåtte timer på utførte jobber følger nye avlesninger"] },
  { v: "29", dato: "2026-11-13", endringer: ["Maskinrunde: posisjon – GPS automatisk ved «Neste dag», eller skriv den inn"] },
  { v: "28", dato: "2026-11-13", endringer: [
    "Dagbok: tidligere turer samles i nedtrekksfaner",
    "Siste dag fra forrige tur vises"
  ]},
  { v: "27", dato: "2026-11-11", endringer: ["Priser fra FilterPro: papirinnsats 2153365, RE62425 (= SN70131), Cummins 5309235"] },
  { v: "26", dato: "2026-11-11", endringer: [
    "Deler kan legges på tidligere føringer",
    "Dagssum i dagboka og Kostnader-oversikt per periode og maskin"
  ]},
  { v: "24", dato: "2026-11-11", endringer: [
    "Utført-vinduet har dato og klokkeslett, så jobber kan føres i ettertid",
    "Papirinnsats på Scania-oljeskift"
  ]},
  { v: "23", dato: "2026-11-11", endringer: ["Deler og oljer fra olje- og filterarket ombord lagt inn i delelista"] },
  { v: "22", dato: "2026-11-11", endringer: ["Motorolje Mobilgard HSD 15W-40 per liter på smøreoljejobbene (35 L Scania, 15 L John Deere)"] },
  { v: "21", dato: "2026-11-11", endringer: [
    "FilterPro-filtre koblet til jobbene på Scania 1–3 og John Deere",
    "Volvo Penta og avvikende katalogfiltre fjernet"
  ]},
  { v: "20", dato: "2026-11-11", endringer: [
    "Priser og filtre fra FilterPro-lista for Ringahav",
    "Flere kategorier i delelista"
  ]},
  { v: "19", dato: "2026-11-11", endringer: [
    "Deler med pris på jobber: velg deler og antall, se sum",
    "Kostnaden føres når jobben er utført",
    "Leverandør og artikkelnummer på deler"
  ]},
  { v: "18", dato: "2026-11-10", endringer: ["Deler-fane: søkbar deleliste for Scania DI13 med kilder, notater og egne deler"] },
  { v: "17", dato: "2026-11-10", endringer: [
    "Bilder i dagboka: hurtigknapp og bilder på føringer",
    "Bildene er med i sikkerhetskopien"
  ]},
  { v: "16", dato: "2026-11-10", endringer: ["Til CCOM: liste over utførte jobber som ikke er ført i CCOM, med jobbnummer og avhuking"] },
  { v: "15", dato: "2026-11-09", endringer: ["Bunkers anslås bakover i tid før første føring"] },
  { v: "14", dato: "2026-11-08", endringer: ["Nytt tema og nytt ikon"] },
  { v: "13", dato: "2026-11-08", endringer: [
    "Timer og bunkers fordeles jevnt mellom avlesninger",
    "Avlesninger beholdes"
  ]},
  { v: "12", dato: "2026-11-08", endringer: ["Utskrift: «Daglig føring» – kompakt, bare det som føres i boka"] },
  { v: "11", dato: "2026-11-08", endringer: ["Dieselforbruk per motor (L/t) brukes i bunkersanslaget"] },
  { v: "10", dato: "2026-11-08", endringer: ["Fiks: Maskiner-fanen kunne blas sideveis"] },
  { v: "9", dato: "2026-11-08", endringer: ["Bunkring og overføring til andre båter som føringer, med i beholdning og utskrift"] },
  { v: "8", dato: "2026-11-08", endringer: ["Utskrift som maskindagboka: én side per dag med driftstimer og beholdning"] },
  { v: "7", dato: "2026-11-08", endringer: ["Bunkersbeholdning i maskinrunden, med anslag og i utskriften"] },
  { v: "6", dato: "2026-11-08", endringer: ["Utskrift: timetabell per dag og faste ukedager for føring i papirboka"] },
  { v: "5", dato: "2026-11-08", endringer: ["Anslåtte timer per dag for motorer og Azipoder i maskinrunden"] },
  { v: "4", dato: "2026-11-08", endringer: ["Jobber-fane med hurtigutfør, og alle maskinavdelingens jobber fra CCOM"] },
  { v: "3", dato: "2026-11-08", endringer: ["Skriv ut eller lagre som PDF, med periodevalg og jobbstatus"] },
  { v: "2", dato: "2026-11-08", endringer: ["Første versjon: dagbok, turnus og jobber etter kjøretimer"] }
];
