# BRF Glasbruksgatan i Limhamn – hemsida

Statisk hemsida (HTML, CSS och JavaScript) – ingen WordPress, ingen databas.
Den kan läggas upp på vilket webbhotell som helst, eller gratis på GitHub Pages / Netlify.

## Ladda upp

Ladda upp allt i mappen till webbhotellet (one.com), **utom** `.git` och `README.md`.
Glöm inte den dolda filen `.htaccess` – den sköter https, felsidan och omdirigeringar från gamla WordPress-adresser.

## Struktur

| Fil / mapp | Innehåll |
|---|---|
| `index.html` | Startsida |
| `nyheter.html` | Alla nyheter med arkiv per månad |
| `nyinflyttad.html` | Dokument för nyinflyttade |
| `stadgar.html` | Stadgar |
| `blanketter.html` | Blanketter |
| `om-oss.html` | Om föreningen och huset |
| `galleri.html` | Bildgalleri med helskärmsvisning |
| `kontakt.html` | Kontaktuppgifter och karta |
| `integritetspolicy.html` | Integritetspolicy |
| `css/style.css` | All design (färger överst i filen) |
| `data/nyheter/` | **Nyheterna**, en fil per nyhet (redigeras enklast i Pages CMS) |
| `.pages.yml` | Inställningar för Pages CMS (nyhetsformuläret) |
| `js/data.js` | **Dokument och blanketter – här uppdaterar du innehållet** |
| `js/main.js` | Meny, sök, galleri m.m. |
| `bilder/`, `dokument/`, `fonts/` | Bilder, PDF:er och typsnitt |
| `.htaccess` | Serverinställningar för one.com |
| `404.html`, `robots.txt`, `sitemap.xml` | Felsida och filer för sökmotorer |

## Varning: CSP-hashen i `.htaccess`

Alla sidor har i `<head>` raden

```html
<script>document.documentElement.classList.add('js')</script>
```

Säkerhetsinställningen (CSP) i `.htaccess` tillåter bara just den raden, via en
sha256-hash (`'sha256-Du+OJKJSbdUgz5nrHeWWINvez6XKDDU/tyj/5c2uvwo='` i `script-src`).
Ändras så mycket som ett tecken mellan `<script>` och `</script>` blockerar webbläsaren
skriptet utan något synligt fel, och animationer och liknande slutar fungera.

Om raden måste ändras:

1. Ändra raden likadant på **alla** sidor.
2. Räkna om hashen av exakt texten mellan `<script>` och `</script>`, till exempel i Git Bash:
   `printf %s "document.documentElement.classList.add('js')" | openssl dgst -sha256 -binary | base64`
   eller i PowerShell:
   `[Convert]::ToBase64String([Security.Cryptography.SHA256]::Create().ComputeHash([Text.Encoding]::UTF8.GetBytes("document.documentElement.classList.add('js')")))`
3. Byt ut värdet efter `sha256-` i `.htaccess`.
4. Kontrollera efter publicering att webbläsarens konsol (F12) inte visar några CSP-fel.

HTML-kommentaren ovanför raden påverkar inte hashen, bara skriptets innehåll räknas.

## Lägga till en nyhet

Enklast: logga in på [app.pagescms.org](https://app.pagescms.org) med GitHub, öppna repot och välj **Nyheter**.
Klicka på lägg till, fyll i rubrik, datum och text och spara. Pages CMS sparar nyheten som en egen fil i
`data/nyheter/` och gör en commit på `main`, och hemsidan publiceras automatiskt på one.com efter någon minut.
Bilder som laddas upp i texten hamnar i `bilder/nyheter/`.

Vid publiceringen samlar GitHub Action ihop alla filer till `data/nyheter.json`, som hemsidan läser. Den filen finns
bara på servern (den ligger i `.gitignore`). Lokalt i Live Server läses filerna i `data/nyheter/` direkt.
Nyheterna sorteras efter datum, nyast först.

## Lägga till ett dokument eller en blankett

Lägg PDF:en i `dokument/` och lägg till en rad i `newcomerDocs` eller `forms` i `js/data.js`.

## Byta bilder

Använd bara bilder som föreningen har tillstånd att publicera. Galleribilderna (`bilder/galleri-*.webp`) kommer från mäklarfirman
med skriftligt OK (2026-12-18). Delningsbilden för sociala medier är `bilder/delningsbild.jpg` (1200×630). Fler galleribilder läggs till i `galleri.html`.
