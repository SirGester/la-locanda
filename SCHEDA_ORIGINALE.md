# Esportazione sulla scheda originale

## Modello
Si usa direttamente `pdf/scheda-originale-2024.pdf`, copia del file fornito dall’utente:
**D&D - Scheda 2024 - Compilabile Manuale.pdf** (Drive ID `1PV-FBXol9aGGnhd-sbBHUhxNKUK9eKi5`). Il file originale sul Drive non viene modificato.

Il PDF contiene **2 pagine da 603 × 774 punti e 430 campi**. L’esportazione non ridisegna, ridimensiona o appiattisce queste pagine. Conserva campi editabili e grafica; aggiunge in coda un allegato con controlli aperti, modalità d’uso delle magie, descrizioni integrali, fonti e testi che eccedono lo spazio dei campi.

## Uso
1. Aprire il sito via HTTP/HTTPS, come descritto nel README.
2. Completare i passi del Crea PG. Al passo **Appunti** si possono anche annotare i campi facoltativi della scheda originale.
3. Nel **Riepilogo**, premere **Scarica scheda originale PDF**.
4. Salvare il file e completare i dati ancora mancanti con un lettore PDF che supporti i moduli.

L’esportazione avviene nel browser: il personaggio non viene inviato al Drive o a servizi PDF esterni. Modello, librerie e font sono tutti locali al sito. L’apertura diretta di `index.html` come file locale non garantisce il caricamento delle risorse PDF: usare un server HTTP/HTTPS.

## Dati trasferiti
- Nome, classe, specie/retaggio, background e livello 1.
- Punteggi finali e modificatori, ma solo dove è stato indicato un punteggio base.
- Bonus di competenza di 1° livello e dado vita della classe.
- PF massimi annotati dall’utente; CA calcolata da armatura/scudo attivi o sostituita dalla CA manuale.
- Attacchi base delle armi impugnate (caratteristica, competenza, dadi/danni); caselle di competenza nelle armature della classe/ordine.
- Competenze strutturate del background e del talento Abile, strumenti selezionati, talenti e relative scelte.
- Inventario da pacchetti/acquisti e saldo residuo convertito in mo, ma e mr senza perdere frazioni.
- Magie selezionate, slot di 1°, tempi, gittate e caselle concentrazione/rituale/materiali.
- Caratteristica, CD e bonus magico quando il punteggio è noto; se più fonti usano caratteristiche diverse, il riquadro globale non espone una singola CD ingannevole. La CD è riportata nelle righe e nell’allegato.
- Campi facoltativi annotati: iniziativa, velocità, taglia, percezione passiva, lingue, allineamento, privilegi di classe, tratti della specie e aspetto.
- Idea del personaggio e appunti nella storia.

Le magie uguali con la stessa caratteristica sono riunite nella stessa riga, conservando le diverse fonti nell’allegato. Quelle del libro del Mago che non risultano preparate sono marcate **Lnp** e spiegate nell’allegato: non diventano preparate solo perché appaiono nella tabella.

## Descrizioni integrali delle magie
`pg-spell-text.js` contiene 98 descrizioni estratte dal PDF MdG IT fornito: 34 trucchetti e 64 incantesimi di 1°. Sono incluse le continuazioni fra pagine e i paragrafi di potenziamento; rimosse intrusioni di didascalie e blocchi statistiche estranei (in particolare Trova famiglio). Restano possibili refusi OCR o della fonte: non è un’edizione critica né un’applicazione automatica delle errata.

Il PDF include le descrizioni delle magie effettivamente selezionate/disponibili al personaggio, non l’intero catalogo. Include anche le magie nel libro non preparate, identificate Lnp. Componenti, tempi completi, fonti, caratteristica e usi sono conservati.

## Campi non automatizzati
Le scelte delle abilità di classe, i tiri salvezza, stili di combattimento, padronanze attivate, Ira, Furtivo, Arma del Patto, bonus magici, PF attuali/temporanei, risorse già spese e altri privilegi non ancora implementati rimangono vuoti o vengono trasferiti solo come annotazioni. Non si interpretano appunti liberi come scelte strutturate.

**Una casella non spuntata non certifica assenza di competenza:** può essere una scelta ancora da completare. Il PDF non è una certificazione della legalità complessiva della scheda.

## Impaginazione e testi lunghi
I campi usano un font Unicode incorporato (DejaVu Sans), completo per permettere successive modifiche. La dimensione è adattata agli spazi del modello originale; non si applica qui il vincolo 11 pt dei prontuari riscritti. Quando il testo non entra a una dimensione utile, il campo mostra un rinvio e il testo integrale è mantenuto nell’allegato. Caratteri non presenti nel font vengono segnalati anziché eliminati silenziosamente.

Gli allegati sono distinti dal modello originale e usano corpo 11 pt. Numero di pagine variabile: l’esempio Elian ha **2 pagine originali + 6 di allegato**.

## Controlli eseguiti
- Download del modello e inventario dei 430 campi.
- Test della compilazione, mantenimento dei campi e lettura dei valori nel PDF prodotto.
- Confronto dei flussi grafici delle prime due pagine: identici al modello.
- Rendering e controllo visivo delle due pagine compilate.
- Esempio con Rintocco dei morti, Mago + Iniziato alla Magia, CD diverse per fonte e incantesimi del libro non preparati.
- Acquisto di due torce: saldo esatto 12 mo, 9 ma, 8 mr.
- Esempio aggiornato: CA 12 senza armatura, Pugnale +4, 1d4 + 2 perforanti, testi completi di 12 magie incluse le continuazioni di Trova famiglio.
- Test di testo molto lungo: integrale conservato nell’allegato.
- Prova nel browser del pulsante, caricamento delle risorse locali, generazione e avvio del download. Il browser di collaudo non conserva i download: il PDF scaricabile di esempio è stato verificato separatamente con lo stesso generatore.

Non sono stati provati tutti i lettori PDF disponibili. Il modello reca il permesso di fotocopia per uso personale; prima di una pubblicazione del sito occorre comunque verificare i diritti di distribuzione.

## Componenti inclusi
- PDF-lib 1.17.1 (MIT).
- @pdf-lib/fontkit 1.1.1 (MIT).
- DejaVu Sans, con avvisi di licenza inclusi in `vendor/`.

Il file `pg-sheet.js` implementa mappatura e compilazione senza backend. I dati salvati dal creatore restano separati dal PDF esportato: le modifiche fatte successivamente nel PDF non vengono reimportate nel sito.
