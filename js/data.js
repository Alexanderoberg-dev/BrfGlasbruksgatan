/* ==========================================================
   INNEHÅLL – dokument, blanketter och sökindex.

   NYHETERNA ligger INTE här längre, utan som egna filer i data/nyheter/.
   Enklast är att lägga in nyheter via Pages CMS (app.pagescms.org),
   som sparar en fil per nyhet. main.js läser in dem och visar
   nyheterna på startsidan (de 3 senaste) och på sidan Nyheter.
   ========================================================== */

window.BRF = {
  /* Dokument för nyinflyttade (sidan Nyinflyttad) */
  newcomerDocs: [
    { title: "Trivselregler", desc: "Det som gäller för alla som bor i huset: hänsyn, trapphus, husdjur, gården och mer.", file: "dokument/trivselregler-11.pdf" },
    { title: "Välkomstbrev till medlemmar", desc: "Bra att veta som ny medlem i föreningen.", file: "dokument/Valkomstbrev-hemsida-1.pdf" },
    { title: "Information internet/tv", desc: "Uppkoppling, bredband och tv i lägenheten.", file: "dokument/internet-tv-info-2.pdf" },
    { title: "Brandskyddsregler", desc: "Så förebygger vi brand och agerar om det brinner.", file: "dokument/brandskyddsregler-3.pdf" },
    { title: "Regler tvättstuga/torkrum", desc: "Bokning, städning och ordningsregler.", file: "dokument/Regler-tvattstuga-5.pdf" },
    { title: "Användning av föreningens grill", desc: "Regler för grillplatsen på gården.", file: "dokument/Anvandning-av-grill-4.pdf" },
    { title: "Information fastighetens ventilation", desc: "Hur ventilationen fungerar och vad du ska tänka på.", file: "dokument/information-ventilation-6.pdf" },
    { title: "Info vid renovering av lägenhet", desc: "Vad som kräver tillstånd och hur du går tillväga.", file: "dokument/renovering-av-lagenhet-7.pdf" },
    { title: "Skötselråd efter relining", desc: "Så sköter du avloppen efter reliningen.", file: "dokument/skotselrad-relining-8.pdf" },
    { title: "Sophantering", desc: "Sortering och var soporna ska lämnas.", file: "dokument/sophantering-9.pdf" },
    { title: "Vid akuta händelser", desc: "Vem du kontaktar vid vattenläcka, stopp, inbrott m.m.", file: "dokument/akuta-handelser-10.pdf" }
  ],

  /* Blanketter (sidan Blanketter) */
  forms: [
    { tag: "Medlemskap", title: "Ansökan om medlemskap", desc: "För dig som köpt en bostadsrätt i föreningen och ska ansöka om medlemskap.", file: "dokument/Ansokan-om-medlemskap.pdf" },
    { tag: "Andrahand", title: "Ansökan om andrahandsuthyrning", desc: "Andrahandsuthyrning måste godkännas av styrelsen i förväg.", file: "dokument/Andrahandsuthyrningsblankett.pdf" },
    { tag: "Andrahand", title: "Avsluta andrahandsuthyrning i förtid", desc: "Används om en godkänd andrahandsuthyrning ska avslutas tidigare än planerat.", file: "dokument/Avsluta-andrahandsuthyrning-i-fortid.pdf" },
    { tag: "Medlemskap", title: "Ansökan om utträde", desc: "För dig som säljer din bostadsrätt och lämnar föreningen.", file: "dokument/Ansokan-om-uttrade.pdf" },
    { tag: "Renovering", title: "Ansökan om renovering", desc: "Ansök om godkännande innan du renoverar. Lämna i styrelsens brevlåda eller skanna och mejla till styrelsen.", file: "dokument/Ansokan-om-renovering-1.pdf" }
  ],

  /* Sidor som ska gå att söka efter */
  pages: [
    { title: "Startsida", url: "/", text: "välkommen bostadsrättsförening gamla limhamn malmö" },
    { title: "Nyheter", url: "/nyheter", text: "nyheter information från styrelsen arkiv" },
    { title: "Boka tvättstuga och övernattningslägenhet", url: "/nyinflyttad#bokning", text: "boka bokning tvättstuga tvättid tvätta tvättmaskin torktumlare torkrum bokningstavla bokningspanel panel webben webbokning safeteam tagg taggen pinkod inloggning logga in källare övernattningslägenhet övernattningsrum gästlägenhet gästrum övernatta gäster besök lokal lokaler hyra pris 300 kr natt" },
    { title: "Nyinflyttad", url: "/nyinflyttad", text: "ny medlem inflyttning välkomstbrev regler trivselregler ordningsregler husdjur katt hund cykel störningar tvättstuga grill sopor ventilation brand akut internet tv" },
    { title: "Övernattningslägenhet", url: "/overnattning", text: "övernattningslägenhet övernattningsrum övernatta gästlägenhet gästrum gäster besök släkt släktingar vänner sova över hyra boka bokning lokal nyrenoverad pris 300 kr natt" },
    { title: "Vanliga frågor", url: "/vanliga-fragor", text: "vanliga frågor faq frågor och svar hjälp andrahand andrahandsuthyrning hyra ut renovering renovera bygga om tillstånd köksfläkt kolfilter ansvar brandvarnare försäkring bostadsrättstillägg felanmälan akut vattenläcka element kallt lampa trapphus tvättstuga tvättid tagg pinkod övernattningslägenhet sopor sortering återvinning grovsopor grill cykel cyklar barnvagn förråd källarförråd parkering boendeparkering husdjur katt hund tyst störningar tagg taggar borttappad tappat ny tagg nyckel nycklar låssmed brevlåda namnskylt namn dörr hemförsäkring strömavbrott rökning avgift månadsavgift ingår internet tv telia router el elavtal fjärrvärme avier motion styrelsen sälja" },
    { title: "In English – summary for residents", url: "/english", text: "english in english engelska på engelska engelsk sammanfattning translation översättning international summary residents tenants emergency fault report contact board laundry laundry room booking guest apartment waste recycling house rules pets noise" },
    { title: "Stadgar", url: "/stadgar", text: "stadgar regler trivselregler ordningsregler föreningen förhandsgranska läsa" },
    { title: "Blanketter", url: "/blanketter", text: "blanketter ansökan medlemskap andrahand uthyrning utträde renovering" },
    { title: "Om oss", url: "/om-oss", text: "om föreningen fastigheten huset lägenheter styrelsen ordförande vice ordförande kassör sekreterare alexander cecilia milana gula fasaden byggår 1950 1950-talet gård grill" },
    { title: "Ekonomi", url: "/ekonomi", text: "ekonomi årsredovisning årsredovisningar bokslut nyckeltal avgift månadsavgift årsavgift avgiftshöjning höjning lån skuld ränta räntekänslighet soliditet sparande underhållsplan underhållsfond sustend energideklaration energiklass budget" },
    { title: "Föreningsstämma", url: "/stamma", text: "föreningsstämma stämma årsstämma årsmöte extrastämma extra stämma kallelse dagordning motion motioner förslag rösta röst röstning omröstning ombud fullmakt biträde stadgeändring nya stadgar valberedning ansvarsfrihet" },
    { title: "Mäklarinformation", url: "/maklare", text: "mäklare mäklarinfo mäklarinformation mäklarbild köpa sälja lägenhet bostadsrätt överlåtelse överlåtelseavgift pantsättning pantsättningsavgift juridisk person delat ägande andrahand medlemskap organisationsnummer ekonomi avgift årsredovisning förvaltare bredablick bank" },
    { title: "Galleri", url: "/galleri", text: "bilder foton galleri" },
    { title: "Felanmälan", url: "/kontakt#felanmalan", text: "felanmälan fel trasig akut jour vattenläcka stopp avlopp ström bredablick förvaltare ansvar underhåll rörmokare elektriker låssmed" },
    { title: "Kontakta oss", url: "/kontakt", text: "kontakt kontaktformulär formulär meddelande mejl e-post styrelsen ordförande adress karta felanmälan" },
    { title: "Mina sidor – PHM Digital (logga in)", url: "https://phmdigital.se/", text: "logga in inloggning bankid mina sidor phm digital avi avier förvaltare app", ext: true },
    { title: "Integritetspolicy", url: "/integritetspolicy", text: "integritet personuppgifter gdpr kakor cookies" }
  ]
};
