# La Locanda — aumento di livello 1–11

Pacchetto cumulativo `livelli-1-11-v1`, preparato a partire dal candidato finale Warlock 9–11, dopo le dodici tappe di classe. Non richiede di caricare uno alla volta i checkpoint di sviluppo.

## Ambito
- Dodici classi monoclasse, quattro sottoclassi per classe, dieci specie; avanzamento un livello alla volta fino all’11°.
- Scelte, confronto, annullamento, conferma e copia JSON precedente; acquisizioni e risorse secondo la classe.
- Il livello NON è un riposo: si aggiungono le nuove quote, non si ricaricano automaticamente i consumi precedenti.
- Warlock: all’11° tre slot del Patto di 5°; Arcanum Mistico di 6° con utilizzo separato al lungo, non uno slot di 6°.
- Livelli 12–20 e multiclasse esclusi. Scontri e tesori non inclusi.
- Effetti condizionali, tiri, bersagli, concentrazione, danni, resistenze, pagamenti e recuperi condizionali restano manuali. Le descrizioni condivise degli incantesimi non hanno un nuovo audit integrale.

## Installazione
Questa patch è stata confrontata con lo ZIP attuale `la-locanda-main-v4.zip` fornito su Drive (SHA256 `2656820e274d5382d6cf099cab0a740f762107632e22b5d68a4d7561d2ac646d`). I file di codice e gli asset comuni coincidono con la base stabile usata nei collaudi. Non è un sito completo: immagini, font, librerie e gli altri file invariati devono essere già presenti.

1. Ogni utilizzatore deve esportare le proprie schede e il backup di sicurezza prima dell’aggiornamento. I dati sono nel suo browser, non su GitHub.
2. Conservare una copia del repository precedente. Se il repository è stato modificato dopo la copia stabile qui verificata, confrontare i file prima di sovrascriverli.
3. Caricare TUTTI i file della cartella `DA_CARICARE` accanto all’`index.html` del sito, mantenendo i nomi. Sostituire gli omonimi. Non creare una sottocartella `DA_CARICARE` nel sito.
4. Fare prima una prova su un branch con anteprima o su una copia locale; poi pubblicare dal branch/cartella configurato in GitHub Pages solo dopo la verifica.
5. Ricaricare completamente la pagina dopo il deploy. L’index usa il nuovo identificatore cache `livelli-1-11-v1`. Non cancellare i dati del sito per aggiornare il codice.

Il pacchetto non cambia chiavi localStorage, nomi dei database dei ritratti o identificatori JSON. L’identificatore storico interno `mdg2024-monoclasse-1-5` rimane intenzionalmente invariato per la compatibilità: non indica il nuovo limite operativo. Sulla stessa origine le schede v2 restano nella stessa raccolta; non serve ripetere una migrazione già completata. Su un’altra origine usare l’importazione esplicita dei JSON.

## Verifica pratica prima della pubblicazione
Aprire una copia fittizia di una scheda, raggiungere il riepilogo e premere «Aumenta di livello». Provare annullamento, anteprima, conferma e riapertura; verificare il limite 11, l’esportazione/importazione JSON e il PDF. Provare anche una vecchia scheda senza avanzarla. Controllare che non ci siano errori o file mancanti nella console del browser.

Per istruzioni dettagliate, inventario e controllo SHA256 consultare i file esterni alla cartella DA_CARICARE nello ZIP di consegna.

## Ripristino
Il ripristino del codice non ripristina i dati del browser. Dopo avere salvato schede di livello 6–11, la vecchia versione 1–5 non è adatta ad aprirle: conservare sia il backup pre-aggiornamento sia i nuovi JSON. Non cancellare la raccolta e non forzare il livello a mano.

## Stato della consegna
Nessun commit, push o deploy eseguito dall’assistente. Rispetto al candidato collaudato sono stati aggiornati solo i testi di ambito/interfaccia, il banner sperimentale, le versioni cache e la documentazione; le regole del motore sono le stesse. I controlli della consegna sono elencati in COLLAUDI_CONSEGNA.json, incluso nello ZIP ma non da caricare nel sito.

## Revisioni precedenti conservate

La parte seguente è lo storico originale del tuo ZIP v4. Le istruzioni 1–11 sopra prevalgono sulle indicazioni storiche 1–5. Restano confermati:nessun riquadro aggiuntivo in homepage,PF attuali e temporanei vuoti nei nuovi PDF,font e impaginazione revisionati.

# Rimozione avviso in alto alla homepage

Rimosso il riquadro «Avanzamento · Livelli 1–5» e relativo testo. Nessuna modifica alle funzioni di avanzamento, ai dati personali o alla pagina Ambito e limiti, che resta raggiungibile dal menu. Pacchetto cumulativo: estrarre e caricare tutti i file nel repository esistente sovrascrivendo gli omonimi, senza eliminare gli altri file del sito. Include le revisioni PDF già approvate con PF attuali e temporanei sempre vuoti. Nessun deploy automatico.

--- Aggiornamenti precedenti ---

# Aggiornamento: PF attuali e temporanei sempre vuoti nei PDF

Il campo Punti ferita temporanei, come Punti ferita attuali, resta SEMPRE vuoto nei nuovi PDF generati dal sito, sia modificabili sia per la stampa. Entrambi si compilano manualmente al tavolo. I PF massimi restano compilati normalmente; i valori nel registro del sito e nei JSON non vengono cancellati. I PDF già scaricati non cambiano retroattivamente.

Pacchetto cumulativo per aggiornare il repository GitHub esistente: estrarre e caricare tutti i file nella cartella contenente index.html, sovrascrivendo quelli omonimi. Non caricare soltanto lo ZIP. Non cancellare gli altri file del sito. Include tutte le modifiche del pacchetto completo precedente e il font DejaVuSans-Bold.ttf: caricare anche questo file. Esportare prima le proprie schede JSON per sicurezza. Nessuna pubblicazione automatica da parte dell’assistente.

--- Documentazione precedente (la regola sopra prevale) ---

# Revisione PDF approvata

Questo pacchetto cumulativo comprende il catalogo completo precedente e la revisione PDF approvata. Caricare TUTTI i file, incluso DejaVuSans-Bold.ttf. Privilegi di classe ingranditi (massimo 10 pt), solo nomi di privilegi e talenti; allegato leggibile con magie puntate, dati separati, intestazioni e numerazione. Tabella e ritratto conservati. Nell’allegato non compaiono Risorse attuali né Equipaggiamento attivo e calcolo della CA.

IMPORTANTE: il campo Punti ferita attuali è SEMPRE vuoto nei nuovi PDF, modificabili o per stampa, anche se il registro del sito contiene un valore. Gestione manuale al tavolo. PF massimi, temporanei e dati salvati non cambiano. I PDF esportati in precedenza non vengono modificati retroattivamente.

Esportare le proprie schede JSON prima di aggiornare. Nessun deploy automatico.

--- Documentazione precedente ---

# Aggiornamento «Aumenta di livello» — catalogo completo · revisione 2

## Che cosa contiene
Questo ZIP **sostituisce il precedente Aggiornamento_Aumenta_Livello.zip**. È cumulativo: contiene anche l’avanzamento 1–5 già consegnato e si applica al sito stabile con la patch armatura/scudo installata, anche se non è stato caricato il precedente ZIP livelli. Non richiede di installarli entrambi. NON usare il vecchio pacchetto candidato/prova privata.

Sono inclusi i file nuovi e quelli cambiati, con i nomi originali alla radice. I file rimasti uguali non sono duplicati. Il sito comprende dodici classi monoclasse, dieci specie, 48 sottoclassi nel perimetro1–5. Un livello alla volta, scelte, confronto, annullamento, conferma e copia precedente; nessuna selezione delle mani. Conservati armatura/scudo da inventario e gli aggiornamenti del laboratorio già verificati. Il livello non è un riposo: leggere massimi, nuove quote e residui nel confronto.

## Prima di aggiornare il sito
1. Dalla versione attuale, usare **Le mie schede → Esporta tutte le schede** e conservare il JSON fuori dal browser. Questo comando include i ritratti. Ogni persona che usa il sito deve fare il proprio backup: le schede non sono su GitHub né sul server.
2. Conservare una copia dei file del sito precedente. Il ripristino del codice NON ripristina i dati del browser e non converte al primo livello i personaggi avanzati.
3. Chiudere le altre schede della Locanda e non cancellare i dati del sito.

## Caricamento manuale su GitHub
- Estrarre lo ZIP. Caricare **tutti i file del pacchetto** nella stessa cartella del sito che contiene già `index.html`, aggiungendo i nuovi e sostituendo gli omonimi. Non caricare lo ZIP stesso e non creare una sottocartella aggiuntiva.
- Non caricare soltanto tre file: questo aggiornamento integra motori, interfaccia, archivi e fogli PDF.
- `LEGGIMI_AGGIORNAMENTO.md` e `MANIFEST_LIVELLI.json` sono documentazione/controllo: non sono necessari al funzionamento. Tutti gli altri file nel pacchetto vanno mantenuti.
- Attendere che l'aggiornamento del sito sia terminato, quindi fare una ricarica completa. Gli URL di JS e CSS hanno un nuovo identificatore di versione per evitare la vecchia cache. Non usare la pagina mentre è ancora in corso un caricamento parziale dei file.
- Questa consegna non effettua alcuna pubblicazione automaticamente. Le prove sono sulla copia locale estratta, non sul dominio pubblico.

## Come ritrovare le schede precedenti
La raccolta operativa nuova è `locanda-schede-v2`; la precedente `locanda-schede-v1` resta intatta. Il laboratorio usa nomi differenti. Non avviene alcuna migrazione automatica: inizialmente la nuova raccolta può apparire vuota, senza che le vecchie schede siano state cancellate.

Sul medesimo dominio, protocollo e porta, nello stesso browser/profilo:
1. Aprire **Le mie schede → Passaggio schede precedenti e backup** (oppure **Sicurezza archivi**).
2. Scegliere **Importa archivio precedente**.
3. Scaricare il backup sicurezza proposto: comprende originali, raccolta corrente, immagini e copie locali pertinenti.
4. Riselezionare lo stesso file nel campo di verifica; poi selezionare il consenso e confermare la migrazione.
5. Aprire una delle schede importate e controllarla. Le scelte mancanti vengono segnalate, non completate automaticamente. Solo una scheda valida può avanzare dal riepilogo.

La migrazione aggiunge copie, non sposta o elimina gli originali. **Non ripeterla se le schede sono già state importate**, altrimenti crea altre copie. Se si cambia browser, dispositivo, dominio, protocollo o porta, importare il normale JSON precedentemente esportato tramite **Importa JSON**, senza aspettarsi la lettura automatica dei vecchi dati.

## Utilizzo e sicurezza
- Il pulsante **Aumenta di livello** è nel riepilogo, sotto Progressione del personaggio. Al5° compare il limite, senza avanzamento al6°.
- Prima della conferma si può tornare alle scelte o annullare senza cambiare la scheda. Dopo la conferma è scaricabile il JSON prima dell'ultimo livello, finché la copia locale esiste.
- Il normale JSON della scheda non comprende tutte le copie precedenti. Usare anche **Sicurezza archivi → Prepara backup completo** e salvarlo fuori dal browser.
- I backup sicurezza di questa versione hanno scope `locanda-v2`. Quelli del laboratorio sono intenzionalmente distinti e non si ripristinano qui direttamente: per trasferire schede dal laboratorio esportare/importare il normale JSON.
- I dati e i backup non sono cifrati. Non caricarli su GitHub o su servizi pubblici. Nessun account o sincronizzazione automatica. Cancellare i dati del sito elimina le copie locali.
- Servono HTTPS (come GitHub Pages) o localhost e un browser con WebCrypto e IndexedDB. La navigazione privata o memoria piena possono impedire il salvataggio; esportare prima di chiudere.
- In caso di errore, interrompere l'operazione e conservare i file di backup. Non ripristinare i JSON avanzati con il vecchio creatore di solo primo livello.

## Limiti dichiarati
Niente multiclasse, livelli6–20 o PE automatici. Le liste di classe di tutti i trucchetti e incantesimi di 1°–3° sono incluse e confrontate con il MdG 2024 IT. Le scelte sono filtrate per il livello reale del PG: al 5° Paladino e Ranger arrivano agli incantesimi di 2°, non di 3°. L’audit editoriale integrale di tutte le descrizioni preesistenti resta separato dalla verifica di completezza delle opzioni, conclusa per questo perimetro. Effetti condizionali, tiri, autorizzazione del DM e gestione al tavolo restano come indicato nell'interfaccia. Nessuna nuova carta incantesimo generata.

Sono inclusi i sei PDF di prontuario già presenti nel progetto/laboratorio per non lasciare collegamenti mancanti: non sono nuove carte e questa consegna non certifica ulteriori diritti di distribuzione. Vedere le fonti e attribuzioni del progetto.

`MANIFEST_LIVELLI.json` elenca le impronte SHA256 della versione completa attesa (compresi i file invariati che restano sul sito); non la propria impronta. Il pacchetto non contiene schede personali, fixture o strumenti di sviluppo.

## Catalogo di questa revisione
213 magie uniche: 34 trucchetti, 64 di 1°, 63 di 2°, 52 di 3°. Le tre aggiunte al catalogo generale sono Evoca raffica, Freccia folgorante e Punizione accecante: appartengono a liste consultabili, ma non sono sbloccate da Paladino/Ranger entro il 5° del PG.

Liste e scuole centralizzate dopo il caricamento delle integrazioni, classi e riferimenti al manuale uniformati; nomi corretti Richiama bestia, Richiama non morto e Scudo. Il duplicato storico Ingrandire/ridurre è mostrato una sola volta nel catalogo, senza eliminare nessuno dei due ID usati dai vecchi JSON.

Verifiche: 565 appartenenze alle liste di classe; 3.516 selezioni effettive in avanzamenti e round-trip JSON; copertura opzioni delle 32 sottoclassi incantatrici; 182 percorsi di regressione; prova Chromium e generazione PDF modificabile/stampa. Il rapporto di dettaglio è incluso. Nessun deploy online eseguito.
