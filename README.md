# Klossar

Læringsapp for barn på 1.–7. trinn, på nynorsk og bokmål. Tidleg prototype.
Vanleg nettapp utan byggjesteg, reklame eller sporing. Figur, kallenamn og klossar blir berre lagra på eininga til barnet.

- **Fleire barn:** opptil seks barn på same eining, kvart med sitt trinn og slott.
- **Repetisjon:** oppgåver barnet bommar på, kjem att neste dag og igjen etter to veker.
- **Dagens tre:** tre korte rundar i ulike fag, så er barnet ferdig for i dag.
- **Kroppsøving:** rørsler barnet gjer sjølv, med nedteljing, og oppgåver om tryggleik, reglar og friluftsliv.
- **Lærarlenkjer:** `#o-<trinn>-<nn|nb>-<oppgåvesett>` opnar eitt sett utan å lagre noko. Vaksne finn lenkjer og QR-kodar under «For vaksne».


- `public/tekst.js`: all tekst i appen, på begge målformer
- `public/innhald/trinn-1.json` til `trinn-7.json`: oppgåvene for kvart trinn
- `public/stil.css`: utsjånad, med fargane øvst
- `public/app.js`: teikningar, spel og logikk
- `public/qr.js`: QR-kodar, [qrcode-generator 1.4.4](https://www.npmjs.com/package/qrcode-generator) (MIT)

Køyr lokalt: `npx serve public`. Sjekk oppgåvefilene: `node test/valider.mjs`.

## Cloudflare
Repoet er sett opp som ein Worker med statiske filer (`wrangler.jsonc`). Når det er kopla til Workers Builds, blir kvar push til `main` lagt ut automatisk.

Skrifta Andika er laga for barn som lærer å lese. Ho har OFL-lisens, sjå `public/skrift/`.
