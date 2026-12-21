# simonenota.github.io

Sito personale di Simone Nota, costruito con [Hugo](https://gohugo.io) e pubblicato con GitHub Pages su https://simonenota.github.io.

Ogni modifica salvata sul ramo `main` ripubblica il sito da sola in circa un minuto (scheda **Actions**).

## Dove stanno i contenuti

| Cosa | File |
|---|---|
| Testi della pagina principale, inglese | `content/_index.en.md` |
| Testi della pagina principale, italiano | `content/_index.it.md` |
| Pubblicazioni (con riassunto EN/IT) | `data/publications.yaml` |
| Galleria AI & Philosophy | `data/aifun.yaml` e `content/ai-philosophy.*.md` |
| PDF di articoli, tesi e CV | `static/papers/` |
| Foto e immagini | `static/images/` |
| Scritte dei pulsanti e del menu | `i18n/en.yaml`, `i18n/it.yaml` |
| Aspetto (colori, caratteri) | `assets/css/main.css` |

## Modificare dal browser

Il file `.pages.yml` configura [Pages CMS](https://app.pagescms.org), un pannello web gratuito: accedi con GitHub, scegli questo repository e modifichi i testi tramite moduli, senza toccare il codice.

Nei campi di testo si può usare il Markdown: `**grassetto**`, `*corsivo*`, `[testo](indirizzo)`.

## Anteprima in locale (facoltativa)

```
hugo server
```

## Traduzione italiana automatica

Quando modifichi un testo in inglese (pagina principale, pubblicazioni, galleria), il workflow `.github/workflows/translate.yml` lo traduce in italiano con DeepL e apre una pull request "Traduzione italiana da rivedere". Rileggila, correggila se serve e premi **Merge pull request**: solo allora va online.

- Vengono ritradotti solo i testi inglesi cambiati; le correzioni fatte a mano all'italiano restano finché non cambi l'originale inglese.
- Serve il secret `DEEPL_API_KEY` (Settings → Secrets and variables → Actions). Senza, il workflow non fa nulla.
- `.translation-base` ricorda a quale versione inglese corrisponde l'italiano: non modificarlo a mano.

## Statistiche delle visite

Il sito conta le visite con [GoatCounter](https://www.goatcounter.com) (gratuito, senza cookie, nessun banner necessario). I dati si vedono su https://simonenota.goatcounter.com dopo aver fatto l'accesso. Anche le aperture dei PDF vengono contate. Il nome dell'account è impostato in `hugo.toml` alla voce `goatcounter`; lasciandolo vuoto il conteggio si spegne.

La pagina privata https://simonenota.github.io/statistiche/ mostra gli stessi dati con la grafica del sito (grafico con settimana/mese/trimestre/anno, confronto con il periodo precedente, pagine, provenienze, paesi, ultime visite). Non è collegata da nessuna parte e non compare su Google; la prima volta chiede una chiave API di GoatCounter, che resta solo nel browser. Il file è `static/statistiche/index.html`.

## Fluidità

- I caratteri (Cormorant Garamond ed EB Garamond, licenza SIL Open Font) sono in `static/fonts/`: il testo non cambia forma né posizione dopo essere apparso, e nessun visitatore passa da Google per scaricarli.
- Durante lo scorrimento la linea a matita non viene ridisegnata: una finestra scorrevole la scopre (script in `layouts/index.html`). Le immagini di ricerca seguono lo scorrimento tramite il CSS.
- Il passaggio tra pagine è una dissolvenza (`@view-transition` in `main.css`) e il cambio di lingua mantiene il punto di lettura (script in `layouts/_default/baseof.html`).
- Con "riduci movimento" attivo tutto questo si spegne.

## Tema chiaro e scuro

Il sito è chiaro dall'alba al tramonto e scuro di notte, secondo il luogo del visitatore. Il luogo è ricavato dal fuso orario del browser (la città principale del fuso), quindi non si chiede la posizione e nulla esce dal browser; alba e tramonto si calcolano con le formule NOAA. Se il visitatore preme il pulsante del tema, la sua scelta vale fino alla prossima alba o al prossimo tramonto, poi decide di nuovo il cielo. Con la pagina aperta, al tramonto il tema cambia da solo con una lenta dissolvenza. Il codice è in `assets/js/sun-theme.js`.

## Farsi trovare su Google

Ogni pagina ha titolo, descrizione, indirizzo canonico, versioni EN/IT collegate (`hreflang`) e anteprima per i social (Open Graph). Il sito genera da solo `sitemap.xml` e `robots.txt`.

- **Titolo e descrizione** della pagina principale: `seo_title` e `description` in cima a `content/_index.en.md` e `content/_index.it.md`.
- **Dati strutturati** (schema.org: sito, pagina profilo, persona): `layouts/_default/baseof.html`, con i valori presi da `[params]` in `hugo.toml`.
- **Profili collegati** (`sameAs` in `hugo.toml`): gli indirizzi dei tuoi profili accademici. Dicono a Google che quei profili e questo sito sono la stessa persona. Aggiungi solo profili veri e pubblici.
