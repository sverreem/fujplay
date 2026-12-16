<p align="center"><img src="build/icon.png" width="140" alt="FujPlay"></p>

# FujPlay

Små hurtigspill for Windows:

1. **Reaksjonstid** – trykk så fort du kan når feltet blir grønt.
2. **Stopp på tiden** – stopp klokka på nøyaktig riktig sekund.
3. **Klikk-rush** – flest mulig trykk før tiden er ute.

## Last ned

Gå til [Releases](../../releases/latest) og last ned `FujPlay-Setup-x.y.z.exe`.
Appen oppdaterer seg selv når en ny versjon kommer.

## Utvikling

```bash
npm install
npm start
```

## Lage en ny versjon (som brukerne får automatisk)

1. Gjør endringene (spillene ligger i `app/index.html`).
2. Øk versjonen i `package.json`, for eksempel fra `1.0.0` til `1.1.0`.
3. Commit og push til `main`.

GitHub Actions bygger da `FujPlay-Setup-x.y.z.exe` på Windows og legger den i Releases.
Alle som har FujPlay installert får oppdateringen automatisk.

## Nettside

Nettsiden ligger i `docs/` og publiseres med GitHub Pages
(Settings → Pages → Source: **GitHub Actions**).
