# Klossar

Læringsapp for barn på 1.–7. trinn, på nynorsk og bokmål. Tidleg prototype.
Vanleg nettapp utan byggjesteg, reklame eller sporing. Alt blir lagra på eininga til barnet, om ikkje ein vaksen slår på lagring på nett.

- **Fleire barn:** opptil seks barn på same eining, kvart med sitt trinn og slott.
- **Repetisjon:** oppgåver barnet bommar på, kjem att neste dag og igjen etter to veker.
- **Hjelp steg for steg:** «Hjelp» viser eitt steg om gongen. Så blir oppgåva gjort lettare, og til slutt kan barnet få sjå svaret. Stega er gratis. Ei oppgåve der svaret er vist, kjem att neste dag.
- **Vanskegrad som følgjer barnet:** lettare eller vanskelegare oppgåver undervegs, ut frå kva barnet klarer. Oppgåver i filene har `niva` 1, 2 eller 3. Passar ei oppgåve dårleg, tek ei frå eit anna sett i same fag plassen.
- **Reknetrening:** gongetabellen og hovudrekning i rundar på ti, utan klokke, og eit kart over det barnet kan.
- **Byggjeverda:** kvar oppgåve gir éin kloss, og barnet byggjer fritt på tre byggjeplassar.
- **Spel saman:** fire små oppgåver eitt barn og ein vaksen løyser i lag.
- **Dagens tre:** tre korte rundar i ulike fag, så er barnet ferdig for i dag.
- **Kroppsøving:** rørsler barnet gjer sjølv, med nedteljing, og oppgåver om tryggleik, reglar og friluftsliv.
- **Lesetekstar:** fire tekstar med spørsmål på kvart trinn, forteljingar og sakprosa. Barnet kan opne teksten att frå kvart spørsmål.
- **KRLE, musikk, mat og helse, kunst og handverk** på alle trinna, bygd på gjeldande læreplanar.
- **Verda:** flagg, land og hovudstader for 196 land, delt i seks verdsdelar. Dei mest kjende landa kjem først.
- **Framgang:** kva barnet får til i kvart fag, og kva det har svart feil på, med knapp for å øve på feila.
- **Lagring på nett:** valfritt, med ein kode i staden for konto.
- **Lærarmodus:** klassar med ein kode til kvar elev, oversikt over framgang, og kva som er vanskeleg for klassen.
- **Innhald:** minst 30 oppgåver i kvart fag på kvart trinn, på nynorsk og bokmål.
- **Læreplanmål:** lærarmodus viser kva kompetansemål kvart oppgåvesett øver på, og kva mål som manglar oppgåver.
- **Lærarlenkjer:** `#o-<trinn>-<nn|nb>-<oppgåvesett>` opnar eitt sett utan å lagre noko. Vaksne finn lenkjer og QR-kodar under «For vaksne».
- **Bruk utan nett:** alt blir lagra på eininga etter at appen har vore opna éin gong med nett.
- **Oppgåveark:** oppgåver til utskrift med fasit, for alle fag og trinn.
- **Tekst og skjerm:** større tekst og rolegare skjerm, valt for kvart barn.

- `public/tekst.js`: all tekst i appen, på begge målformer
- `public/innhald/trinn-1.json` til `trinn-7.json`: oppgåvene for kvart trinn
- `public/hjelp.js`: hjelp til spela appen lagar sjølv. Test: `node test/hjelp.mjs`
- `public/engelsk.js`: merkjer engelsk tekst i engelskfaget, så skjermlesarar uttalar han rett. Test: `node test/engelsk.mjs`
- `public/innhald/fag-1.json` til `fag-7.json`: lesetekstane (sett med feltet `tekst`) og KRLE, musikk, mat og helse, kunst og handverk
- `public/innhald/maal.json` og `maal-fag.json`: kompetansemåla i læreplanane, med korte omskrivingar og kodane til Udir. Kvart oppgåvesett har kodane det øver på i `kompetansemaal.km`
- `public/innhald/land.json` og `public/flagg/`: land og flagg
- `src/worker.js`: lagringa på nett, `/api/`
- `public/stil.css`: utsjånad, med fargane øvst
- `public/app.js`: teikningar, spel og logikk
- `public/skule.js`: oppgåveark, personvern, tilgjenge, og tekst og skjerm
- `public/sw.js`: bruk utan nett. Nye filer i `public/` må inn i lista øvst, og valideringa seier frå om ei manglar.
- `public/leik.js`, `leik.css` og `innhald/saman.json`: vanskegrad, reknetrening, byggjeverda og «Spel saman». Test: `node test/leik.mjs`
- `public/qr.js`: QR-kodar, [qrcode-generator 1.4.4](https://www.npmjs.com/package/qrcode-generator) (MIT)

Køyr lokalt: `npx wrangler dev --var LOKAL:1` (med lagring) eller `npx serve public` (utan). Sjekk innhaldet: `node test/valider.mjs`. Test lagringa: start `npx wrangler dev --port 8787 --var LOKAL:1`, og køyr `node test/api.mjs`.

## Universell utforming
Appen skal følgje WCAG 2.1 på nivå A og AA, og testen skal gi 0 feil: `npm i --no-save playwright axe-core`, start `npx wrangler dev --port 8787 --var LOKAL:1`, og køyr `node test/uu.mjs`. Han opnar alle skjermar og dialogar i fleire storleikar og spelar gjennom alle oppgåvene på begge målformer. Ta med `--raskt` når du berre har endra utsjånaden.

## Lagring og personvern
- Kvart barn har ein tilfeldig kode på 12 teikn (60 bit), og kvar klasse ein på 16. Databasen har berre SHA-256 av koden, så ein tapt kode kan ikkje finnast att.
- Det som blir lagra: trinn, målform, figur, klossar, det barnet har bygd, vanskegrad, svar og siste dag i bruk. Namn, e-post og IP-adresse blir ikkje lagra. Workeren kastar alle felt han ikkje kjenner.
- Namn som læraren skriv inn, blir verande på eininga til læraren.
- Alt som ikkje er brukt på 400 dagar, blir sletta neste gong nokon brukar lagringa. Foreldre og lærarar kan slette når dei vil.
- Alt ligg i eitt Durable Object som er låst til EU (`jurisdiction('eu')` i `src/worker.js`). `LOKAL` slår av låsen på eiga maskin, fordi det lokale verktøyet ikkje støttar han. Set aldri `LOKAL` i Cloudflare.
- Det som låg i den gamle D1-databasen, blir kopiert over første gongen. Den gamle databasen blir ikkje sletta av appen.
- Før skular tek appen i bruk: fyll ut `ANSVARLEG` øvst i `public/skule.js`. Då trengst også risikovurdering og databehandlaravtale.

## Cloudflare
Repoet er sett opp som ein Worker med statiske filer og eit Durable Object til lagring (`wrangler.jsonc`). Når det er kopla til Workers Builds, blir kvar push til `main` lagt ut automatisk på <https://blokker.olemart.in>. Tabellane blir laga ved første bruk.

Flagga er frå [flag-icons 7.10.0](https://github.com/lipis/flag-icons) (MIT). Landnamna byggjer på Unicode CLDR.
Skrifta Andika er laga for barn som lærer å lese. Ho har OFL-lisens, sjå `public/skrift/`.
