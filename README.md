# Klossar

Læringsapp for barn på 1.–7. trinn, på nynorsk og bokmål. Tidleg prototype.
Vanleg nettapp utan byggjesteg, reklame eller sporing. Klossane barnet samlar, blir lagra på eininga til barnet.

- `public/tekst.js`: all tekst i appen, på begge målformer
- `public/innhald/trinn-1.json` til `trinn-7.json`: oppgåvene for kvart trinn
- `public/stil.css`: utsjånad, med fargane øvst
- `public/app.js`: teikningar, spel og logikk

Køyr lokalt: `npx serve public`. Sjekk oppgåvefilene: `node test/valider.mjs`.

## Cloudflare
Repoet er sett opp som ein Worker med statiske filer (`wrangler.jsonc`). Når det er kopla til Workers Builds, blir kvar push til `main` lagt ut automatisk.

Skrifta Andika er laga for barn som lærer å lese. Ho har OFL-lisens, sjå `public/skrift/`.
