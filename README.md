# La Locanda — Guida & Prontuario 2024

## Versione attuale: tutto nel browser, senza account

Sito statico in italiano per giocatori e DM, tema pergamena/bordeaux/oro. **Nessuna registrazione, nessun account amministratore, nessun database remoto e nessun invio delle schede.** Il codice di autenticazione/archivio remoto della precedente versione è stato messo da parte, fuori dal sito e dal pacchetto di pubblicazione.

### Cosa funziona

- Guida giocatori, 12 classi e 10 specie introduttive, 16 background e 10 talenti di origine.
- 6 moduli DM: 94 schede web, 125 tabelle e i sei PDF del prontuario.
- Ricerca locale, preferiti, filtri e lanciadadi.
- Creazione guidata monoclasse di **1° livello**, origini, aumenti, magie, oro, equipaggiamento e bottega (179 articoli).
- Equipaggiamento indossato/impugnato, CA e attacchi base con avvisi e competenze implementate.
- Catalogo di 98 magie iniziali (34 trucchetti e 64 di 1°), descrizioni integrali da OCR del manuale fornito; possibili refusi residui.
- Esportazione sul PDF originale editabile: due pagine e 430 campi conservati, allegato con descrizioni delle magie selezionate, fonti e testi lunghi.
- **Le mie schede** (`#/schede`): più personaggi, apertura, modifica, duplicazione, eliminazione confermata, PDF e JSON singoli, backup JSON dell'intera raccolta e importazione locale. Limite attuale: 100 schede, compatibilmente con lo spazio del browser.
- Migrazione della precedente singola bozza locale nella raccolta, senza cancellarla; rilevamento dei conflitti tra più tab e degli errori di spazio/disponibilità del salvataggio.

## Dove sono le schede

I dati sono nel `localStorage` del **browser, profilo, dispositivo e origine web** correnti. Non seguono la persona su un altro telefono/browser o dominio. Chi usa lo stesso profilo del browser può leggere la raccolta. Non è un archivio cifrato né un sistema multiutente autenticato.

**Esporta regolarmente “Tutte le schede” in JSON.** Cancellare i dati del sito, usare la navigazione privata o cambiare indirizzo del sito può far apparire vuota la raccolta. Prima di passare dall'anteprima all'indirizzo pubblico, esporta il JSON e importalo sul sito definitivo.

L'importazione legge il file sul dispositivo: non lo carica su un server. Aggiunge nuove copie senza sovrascrivere quelle esistenti. Sono supportati il backup della raccolta e il JSON v2 del singolo personaggio delle versioni precedenti. Gli errori di formato, punteggi o saldo vengono segnalati; livelli oltre il primo non sono importati come se fossero supportati. Massimo file: 5 MiB. Il PDF modificato con un lettore esterno non è reimportabile.

La raccolta canonica è `locanda-schede-v1`; `locanda-personaggio` rimane una copia di compatibilità dello stato attivo. I preferiti sono separati. Non caricare questi dati nel repository del sito.

## Aprire il sito

Non servono compilazione, npm o dipendenze server. Tutte le risorse sono incluse, senza CDN e font esterni.

```sh
cd locanda
python3 -m http.server 3000 --bind 0.0.0.0
```

Apri `http://localhost:3000`. Per il modello PDF e il font usare HTTP/HTTPS: un doppio clic su `index.html` può impedire il caricamento. Non è una PWA e non garantisce il funzionamento offline dopo la chiusura del browser.

**Per pubblicarlo gratuitamente:** leggi `PUBBLICAZIONE_GRATUITA.md`. I percorsi relativi e `#/` sono compatibili con GitHub Pages in sottocartella. Nessun account sarà richiesto ai visitatori; serve un account solo al proprietario dell'hosting.

## Limiti e sviluppi futuri

Questa è una beta, non un controllo completo della legalità di ogni personaggio. PF definitivi, tiri salvezza, scelte delle abilità di classe e numerosi privilegi richiedono ancora verifica/annotazione. Stili di combattimento, Ira, Furtivo, padronanze attive, Arma del Patto, bonus magici ed eccezioni non sono automatizzati. I testi OCR non costituiscono un'edizione corretta delle errata. La guida di classi e specie è introduttiva.

**Da sviluppare in seguito, non presenti ora:**
1. Bestiario dal Manuale dei Mostri con strumento per scegliere nemici adatti al gruppo secondo le regole d'incontro.
2. Progressione dei personaggi fino al livello 20.
3. Personaggi multiclasse con prerequisiti, competenze, slot e privilegi corretti.
4. Eventuale ampliamento a servizi remoti, soltanto dopo una nuova decisione.

## File principali

- `index.html`, `app.js`, `style.css`: struttura, navigazione e tema.
- `data.js`, `guida.js`: prontuario e contenuti introduttivi.
- `pg-data.js`, `pg-engine.js`: dati del creatore e regole pure.
- `pg-ui.js`, `pg-style.css`: creatore e cataloghi.
- `pg-state.js`, `pg-library.js`: validazione dei backup e raccolta locale.
- `pg-combat-data.js`, `pg-combat.js`: armi, armature e calcoli base.
- `pg-spell-text.js`: descrizioni integrali OCR delle 98 magie iniziali.
- `pg-sheet.js`, `vendor/`, `pdf/`: esportatore, librerie/font con licenze e PDF.
- `stato.html`: anteprima autosufficiente con quattro personaggi dimostrativi; non scrive i dati dell'utente.
- `SCHEDA_ORIGINALE.md`: mappatura, impaginazione e limiti del PDF.

## Verifiche

- 800 combinazioni di equipaggiamento e test di liste/scelte magiche, acquisti, aumenti e saldo.
- 108 percorsi originari e 480 rendering del creatore; nuova pagina Le mie schede verificata nel browser.
- 15 gruppi di verifiche combat/testi/font; PDF originale verificato per campi, grafica, overflow e descrizioni integrali.
- 13 gruppi di test della raccolta locale: persistenza/rilettura, migrazione, backup/import, più schede, conflitti, quota, dati corrotti e XSS nei nomi.
- 11 controlli nel browser con memoria isolata: creazione, modifica, duplicazione, apertura, importazione da file JSON, eliminazione e persistenza; avvio download del backup completo osservato. Nessuna modifica alle bozze reali.

## Pubblicazione, licenze e privacy

**Non ancora pubblicato su un hosting permanente.** L'anteprima di sviluppo non è un servizio di hosting garantito.

Prima di rendere pubblico il sito verifica i diritti di distribuzione dei PDF, del modello originale e dei testi del manuale fornito: averli nel progetto non equivale a una licenza per distribuirli pubblicamente. Le librerie e il font includono le rispettive licenze in `vendor/`. Il progetto è amatoriale e non ufficiale; marchi e diritti appartengono ai titolari.

L'applicazione non trasmette le schede e non include analytics. Il fornitore di hosting può conservare normali log tecnici delle visite: questo è distinto dai personaggi salvati nel browser. Informazioni correnti del fornitore e un'informativa adeguata vanno valutate prima della diffusione pubblica.
