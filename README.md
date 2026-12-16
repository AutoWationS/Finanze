# Le mie finanze — versione autonoma

Un'app web che si installa sul telefono come un'app vera. Funziona anche offline e **i dati restano solo sul dispositivo**: nessun server, nessun account.

## File

| File | A cosa serve |
|---|---|
| `index.html` | L'app |
| `manifest.webmanifest` | Nome, icona e colori per l'installazione |
| `sw.js` | Fa funzionare l'app offline |
| `xlsx.full.min.js` | Libreria per leggere i file Excel della banca (SheetJS 0.18.5) |
| `icon-*.png`, `apple-touch-icon.png` | Icone |

## Pubblicarla gratis con GitHub Pages

1. Su github.com crea un repository nuovo, per esempio `finanze`. Deve essere **pubblico**, perché GitHub Pages gratuito funziona solo con quelli. Nel repository va solo il codice: i tuoi movimenti non ci finiscono mai.
2. Nel repository: **Add file → Upload files**, trascina tutti i file di questa cartella e fai **Commit**.
3. Vai in **Settings → Pages**. In *Build and deployment* scegli **Deploy from a branch**, branch `main`, cartella `/ (root)`, poi **Save**.
4. Dopo uno o due minuti l'app è online su `https://TUO-UTENTE.github.io/finanze/`.

## Installarla su iPhone

1. Apri l'indirizzo in **Safari**.
2. Tocca **Condividi → Aggiungi alla schermata Home**.
3. Da quel momento aprila sempre dall'icona. I dati sono legati all'app installata: se apri lo stesso indirizzo in Safari, vedrai un'app vuota.

Su Android: apri l'indirizzo in Chrome, poi menu ⋮ → **Installa app**.

## Dati e backup

- I dati sono salvati nel telefono, dentro l'app.
- In **Dati → Backup → Salva backup** generi un file `.json` da tenere in iCloud Drive o in File. Con **Ripristina** lo ricarichi, anche su un altro telefono. Il ripristino aggiunge i movimenti mancanti e non cancella quelli già presenti.
- Se elimini l'app dalla schermata Home, i dati vanno persi: fai prima un backup.
- In **Dati → Cancella dati** puoi togliere i movimenti prima di una data (per esempio per ripartire da novembre) oppure tutto. Prima ti mostra quanti movimenti cancella e di che periodo, e serve una seconda conferma.

## Farla usare a un amico

Mandagli il link. Ognuno la installa sul proprio telefono e ha i propri dati: nessuno vede i movimenti degli altri.

## Aggiornare l'app

1. Carica su GitHub il nuovo `index.html` al posto del vecchio.
2. In `sw.js` cambia `finanze-v1` in `finanze-v2` (poi `v3`, e così via) e carica anche quello. Così i telefoni scaricano la versione nuova.
3. I dati sul telefono non vengono toccati.

## Import supportati

- **Intesa Sanpaolo**: Excel "Lista operazioni" o CSV. Usa le categorie della banca.
- **Fineco**: Excel o CSV dei movimenti del conto (colonne Moneymap comprese).
- **Revolut**: estratto conto CSV, sia quello consolidato sia quello classico.
- **PayPal**: attività in CSV (paypal.com → Attività → Report). Le ricariche dalla banca e i blocchi temporanei vengono scartati, e gli addebiti PayPal sulla banca diventano trasferimenti per il periodo coperto dal file PayPal.
- Altre banche: qualsiasi Excel o CSV con colonne *Data* e *Importo* (oppure *Entrate*/*Uscite*). In questo caso le categorie si deducono dalla descrizione.
