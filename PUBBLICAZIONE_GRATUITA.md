# Pubblicare gratuitamente La Locanda

## Scelta proposta: GitHub Pages

GitHub Pages ospita siti statici gratuitamente da repository pubblici con GitHub Free. Il sito è già pronto per questa struttura: non richiede server applicativo, database, compilazione o account dei visitatori.

**Serve soltanto un account del proprietario dell'hosting**, non una registrazione dentro la Locanda. Non occorre comprare un dominio: l'indirizzo gratuito avrà la forma `https://TUO-NOME.github.io/la-locanda/`.

Questi sono un modello d'indirizzo e una procedura, **non un URL già attivato**. Non è stato creato un account o caricato alcun file su un hosting esterno. L'anteprima di sviluppo disponibile in Arena è temporanea e non va confusa con la pubblicazione permanente.

## Prima di caricare

Il repository e il sito saranno pubblici. Verifica i diritti di distribuzione dei testi integrali del manuale, del modello PDF e degli altri file inclusi. Il modello fornito reca un permesso di copia per uso personale: non implica automaticamente il permesso di ridistribuirlo su un sito pubblico. Se necessario, prepara una variante con soli contenuti pubblicabili e fai caricare il manuale/modello al lettore dal proprio dispositivo, invece di distribuirli.

**Non caricare i tuoi JSON di personaggi, password, dati personali o backup locali.** Il pacchetto del sito non ne ha bisogno. Il lavoro futuro su autenticazione/archivio remoto è separato e non deve essere aggiunto al sito attuale.

## Passi nel tuo browser

1. Crea gratuitamente un account personale su https://github.com/signup e verifica l'email. Completa eventuali controlli di sicurezza direttamente nel tuo browser. Non condividere password o codici di verifica.
2. Accedi e crea un repository chiamato `la-locanda`, impostato **Public**. Per semplicità inizializzalo con un README.
3. Scarica ed **estrai** `La_Locanda_Sito_2024.zip`. Nel repository scegli **Add file → Upload files** e trascina il **contenuto estratto**, mantenendo le sottocartelle. Non caricare lo ZIP come unico file e non inserire un ulteriore livello di cartella `locanda/`: `index.html` deve essere alla radice del repository. Conferma con **Commit changes**.
4. In **Settings → Pages**, imposta **Source: Deploy from a branch**, ramo **main**, cartella **/(root)** e salva.
5. Attendi che il deploy termini. La pagina Pages mostrerà il vero indirizzo pubblico. Abilita **Enforce HTTPS** se disponibile.
6. Apri l'indirizzo in una finestra privata o su un altro dispositivo e prova: home, Le mie schede, creazione, import/export JSON e PDF. In una finestra nuova la raccolta deve essere vuota: le schede non sono pubblicate insieme al sito.

Il file `.nojekyll` è incluso. Se il tuo sistema lo nasconde e non viene caricato, puoi crearlo vuoto nel repository usando Add file → Create new file e nome `.nojekyll`.

La descrizione esatta dei pulsanti può cambiare con gli aggiornamenti della piattaforma. Nessuna quota gratuita o disponibilità è garantita per sempre: si applicano condizioni e limiti del fornitore. Per questo progetto statico non occorrono funzionalità a pagamento o una carta per l'hosting Pages gratuito.

## Dopo la pubblicazione

- Per aggiornare il sito, carica i file nuovi negli stessi percorsi e attendi il nuovo deploy.
- Mantieni stabile l'indirizzo. Le schede appartengono all'origine del browser: passando dall'anteprima a GitHub Pages, da HTTP a HTTPS o a un dominio diverso serve **esportare e reimportare il JSON**.
- Dati del browser cancellati, navigazione privata e cambi di profilo non sono recuperabili dal gestore del sito. Conserva backup fuori dal browser.
- Non esiste un pannello amministratore né un elenco centralizzato delle schede dei visitatori.

## Fonti ufficiali

- Disponibilità su repository pubblici con GitHub Free e funzionamento statico: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- Configurazione: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Condizioni/limiti: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

La documentazione precisa che l'hosting registra gli IP per motivi di sicurezza: questo è distinto dai dati delle schede, che l'app lascia nel browser.
