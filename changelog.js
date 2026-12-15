// Versjonslogg for Machinery (maskindagboka). Nyeste først. Øverste versjon er den appen viser.
window.CHANGELOG = [
  { v: "49", date: "2026-12-15", items: ["«Hydrolikksystem» heter nå «HPU (hydraulikkpumper og -system)»"] },
  { v: "48", date: "2026-12-15", items: ["Oljeprøvene 21.04.2026 fordelt riktig: hver pod godkjent, HPU (hydraulikksystemet) har feil olje – skal være 46, brukes 68"] },
  { v: "47", date: "2026-12-15", items: ["Motorene: melding om godkjent oljeprøve 21.04.2026"] },
  { v: "46", date: "2026-12-15", items: ["Azipod: oljeprøvene 21.04.2026 – alt godkjent unntatt feil olje på hydraulikken (skal være 46, brukes 68)"] },
  { v: "45", date: "2026-12-15", items: ["Azipod BB og STB: melding under «Om maskinen» om godkjent oljeprøve i vakuumsystemet 21.04.2026"] },
  { v: "44", date: "2026-12-14", items: ["John Deere: slagvolum, ytelseskode, kundenummer og opsjonskoder fra skiltet på motoren"] },
  { v: "43", date: "2026-12-14", items: ["Typeskilt for John Deere havneaggregat"] },
  { v: "42", date: "2026-12-14", items: ["Typeskilt for Scania generator 3"] },
  { v: "41", date: "2026-12-14", items: ["Typeskilt for Scania generator 2. Rettet effekten ved 1800 o/min og typegodkjenningen på generator 1"] },
  { v: "40", date: "2026-12-14", items: ["Typeskilt på maskinene: vises under «Om maskinen» og kan endres i «Rediger maskin». Scania generator 1 er lagt inn fra bilde av skiltet"] },
  { v: "39", date: "2026-12-11", items: ["Meny › Eksporter utførte jobber til Fleo ISM: lager en Excel-fil i samme oppsett som «Vedlikeholdsjobb historikk» fra CCOM. Åpne Fleo ISM › Vedlikehold › Importer historikk og velg fila. ISM hopper over det som er importert før"] },
  { v: "38", date: "2026-12-11", items: ["Utfører du en jobb med en dato utenfor turnusen din, spør appen bare om det var deg eller noen andre. «Noen andre» fører bare datoen, utenom dagboka"] },
  { v: "37", date: "2026-12-11", items: ["Timeteller spørres bare om der den trengs: timestyrte jobber, og loggføringer på maskiner som har timeteller. Dagjobber og utstyr uten teller (kran, lensesystem osv.) viser ikke feltet"] },
  { v: "36", date: "2026-12-11", items: ["Utført av andre: knapp på vedlikeholdsjobber som bare tar datoen. Jobben flyttes frem, men havner ikke i dagboka, utskriften eller Til CCOM – bare i maskinens logg"] },
  { v: "35", date: "2026-12-11", items: ["Varsling på dagjobber: 3 d før ved intervall opptil 14 d, 7 d opptil en måned, 14 d opptil et halvt år, 30 d opptil 2 år, 60 d over det"] },
  { v: "34", date: "2026-12-11", items: ["Varsling på timejobber: 50 t før ved intervall opptil 250 t, 100 t før opptil 1000 t, 200 t før over det"] },
  { v: "33", date: "2026-11-21", items: [
    "Versjonslogg: trykk på versjonsnummeret i Meny for å se hva som er endret",
    "Etter en oppdatering vises det kort hva som er nytt",
    "Fiks: appen virker igjen uten nett og henter oppdateringer selv (ble borte i versjon 28)"
  ]},
  { v: "32", date: "2026-11-20", items: ["Nytt navn: Machinery"] },
  { v: "31", date: "2026-11-20", items: ["Nytt navn og felles mørk stil"] },
  { v: "30", date: "2026-11-13", items: ["Anslåtte timer på utførte jobber følger nye avlesninger"] },
  { v: "29", date: "2026-11-13", items: ["Maskinrunde: posisjon – GPS automatisk ved «Neste dag», eller skriv den inn"] },
  { v: "28", date: "2026-11-13", items: [
    "Dagbok: tidligere turer samles i nedtrekksfaner",
    "Siste dag fra forrige tur vises"
  ]},
  { v: "27", date: "2026-11-11", items: ["Priser fra FilterPro: papirinnsats 2153365, RE62425 (= SN70131), Cummins 5309235"] },
  { v: "26", date: "2026-11-11", items: [
    "Deler kan legges på tidligere føringer",
    "Dagssum i dagboka og Kostnader-oversikt per periode og maskin"
  ]},
  { v: "24", date: "2026-11-11", items: [
    "Utført-vinduet har dato og klokkeslett, så jobber kan føres i ettertid",
    "Papirinnsats på Scania-oljeskift"
  ]},
  { v: "23", date: "2026-11-11", items: ["Deler og oljer fra olje- og filterarket ombord lagt inn i delelista"] },
  { v: "22", date: "2026-11-11", items: ["Motorolje Mobilgard HSD 15W-40 per liter på smøreoljejobbene (35 L Scania, 15 L John Deere)"] },
  { v: "21", date: "2026-11-11", items: [
    "FilterPro-filtre koblet til jobbene på Scania 1–3 og John Deere",
    "Volvo Penta og avvikende katalogfiltre fjernet"
  ]},
  { v: "20", date: "2026-11-11", items: [
    "Priser og filtre fra FilterPro-lista for Ringahav",
    "Flere kategorier i delelista"
  ]},
  { v: "19", date: "2026-11-11", items: [
    "Deler med pris på jobber: velg deler og antall, se sum",
    "Kostnaden føres når jobben er utført",
    "Leverandør og artikkelnummer på deler"
  ]},
  { v: "18", date: "2026-11-10", items: ["Deler-fane: søkbar deleliste for Scania DI13 med kilder, notater og egne deler"] },
  { v: "17", date: "2026-11-10", items: [
    "Bilder i dagboka: hurtigknapp og bilder på føringer",
    "Bildene er med i sikkerhetskopien"
  ]},
  { v: "16", date: "2026-11-10", items: ["Til CCOM: liste over utførte jobber som ikke er ført i CCOM, med jobbnummer og avhuking"] },
  { v: "15", date: "2026-11-09", items: ["Bunkers anslås bakover i tid før første føring"] },
  { v: "14", date: "2026-11-08", items: ["Nytt tema og nytt ikon"] },
  { v: "13", date: "2026-11-08", items: [
    "Timer og bunkers fordeles jevnt mellom avlesninger",
    "Avlesninger beholdes"
  ]},
  { v: "12", date: "2026-11-08", items: ["Utskrift: «Daglig føring» – kompakt, bare det som føres i boka"] },
  { v: "11", date: "2026-11-08", items: ["Dieselforbruk per motor (L/t) brukes i bunkersanslaget"] },
  { v: "10", date: "2026-11-08", items: ["Fiks: Maskiner-fanen kunne blas sideveis"] },
  { v: "9", date: "2026-11-08", items: ["Bunkring og overføring til andre båter som føringer, med i beholdning og utskrift"] },
  { v: "8", date: "2026-11-08", items: ["Utskrift som maskindagboka: én side per dag med driftstimer og beholdning"] },
  { v: "7", date: "2026-11-08", items: ["Bunkersbeholdning i maskinrunden, med anslag og i utskriften"] },
  { v: "6", date: "2026-11-08", items: ["Utskrift: timetabell per dag og faste ukedager for føring i papirboka"] },
  { v: "5", date: "2026-11-08", items: ["Anslåtte timer per dag for motorer og Azipoder i maskinrunden"] },
  { v: "4", date: "2026-11-08", items: ["Jobber-fane med hurtigutfør, og alle maskinavdelingens jobber fra CCOM"] },
  { v: "3", date: "2026-11-08", items: ["Skriv ut eller lagre som PDF, med periodevalg og jobbstatus"] },
  { v: "2", date: "2026-11-08", items: ["Første versjon: dagbok, turnus og jobber etter kjøretimer"] }
];
