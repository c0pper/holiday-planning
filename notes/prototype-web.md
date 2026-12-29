# Prototipo web — landing in stile Tube

Stato: prototipo React funzionante (Vite), approvato lo schema v7 e pubblicato su GitHub Pages: https://c0pper.github.io/holiday-planning/

## Decisioni recepite

- Interfaccia ispirata alla Tube di Londra: wordmark testuale "Viaggio 2027", linea rossa con tacche delle fermate per l'itinerario, tariffe con barre colorate come linee della metro, didascalie foto in stile targhetta di stazione, bottone blu/giallo "Way out".
- Niente toni da marketing ("tutto trasparente", "zero sorprese") né bottoni di prenotazione/voto date: restano "Guarda il piano" e "Scrivimi".
- Logo solo testuale; nessun riferimento alle "amiche" (solo "Da Napoli, Ferrara, Verona e Dublino").
- Toggle durata: 5 giorni (4 notti) / 1 settimana (6 notti).
- Toggle spostamenti: Auto / Treni + bus. Cambia itinerario, costi, riga "Come" e, in modalità Treni + bus, mostra il blocco "Biglietti — Cosa sapere".
- Itinerario Treni + bus dettagliato approvato: bus Milano–Lubiana ~8 h da ~€20, Bled ~1 h–1 h25 ~€7, Bohinj ~2 h ~€10 o treno per Postumia ~1h15 €6,50, Pirano ~2 h con giornaliero IJPP €18.
- Foto reali da Wikimedia Commons (licenze e autori in `public/photos/credits.json` e nella pagina, sezione "Crediti foto").

## Totali mostrati

| Stato | 5 giorni | 1 settimana |
|---|---|---|
| Auto | €290–320 a testa | €390–430 a testa |
| Treni + bus | €350–390 a testa | €470–510 a testa |

## Come si esegue

```bash
npm install
npm run dev       # sviluppo
npm run build     # build di produzione in dist/
npm run preview   # anteprima della build
```

## Pubblicazione

- Repository pubblico `c0pper/holiday-planning`.
- Deploy automatico su GitHub Pages a ogni push su `main` tramite `.github/workflows/deploy.yml`.

## File principali

- `src/App.jsx` — pagina e stato dei due toggle
- `src/data.js` — itinerari, costi, biglietti, crediti
- `src/styles.css` — stile Tube e responsive
- `public/photos/` — immagini ottimizzate in WebP + `credits.json`
- `design/landing-schema.html` — schema di layout approvato (v7)
