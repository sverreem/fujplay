<p align="center"><img src="build/icon.png" width="140" alt="FujPlay"></p>

# FujPlay

Små hurtigspill for Windows:

1. **Reaksjonstid** – trykk så fort du kan når feltet blir grønt.
2. **Stopp på tiden** – stopp klokka på nøyaktig riktig sekund.
3. **Klikk-rush** – flest mulig trykk før tiden er ute.
4. **Stopp i sonen** – stopp streken i det grønne feltet, som blir mindre for hvert treff.
5. **Husk rekkefølgen** – gjenta fargene i riktig rekkefølge, én til for hver runde.

## Last ned

<p align="center">
  <a href="https://github.com/sverreem/fujplay/releases/latest/download/FujPlay-Setup.exe"><img src="docs/last-ned-windows.svg" alt="Last ned FujPlay for Windows" width="600"></a>
</p>

<p align="center">Windows 10 og 11 · 64-bit · Oppdaterer seg selv automatisk</p>

> Hvis Windows viser «Windows beskyttet PCen», trykk **Mer info** og så **Kjør likevel**.

## Utvikling

```bash
npm install
npm start
```

## Lage en ny versjon (som brukerne får automatisk)

1. Gjør endringene (spillene ligger i `app/index.html`).
2. Øk versjonen i `package.json`, for eksempel fra `1.0.0` til `1.1.0`.
3. Commit og push til `main`.

GitHub Actions bygger da `FujPlay-Setup.exe` på Windows og legger den i Releases.
Alle som har FujPlay installert får oppdateringen automatisk.

## Nettside

Nettsiden ligger i `docs/` og publiseres med GitHub Pages
(Settings → Pages → Source: **GitHub Actions**).
