# Fonti dei nuovi contenuti del laboratorio Druido

Quest'opera include materiale tratto dal System Reference Document 5.2.1 ("SRD 5.2.1") di Wizards of the Coast LLC, disponibile all'indirizzo https://www.dndbeyond.com/srd. Il SRD 5.2.1 è concesso in licenza ai sensi della licenza di attribuzione 4.0 Internazionale di Creative Commons, disponibile all'indirizzo https://creativecommons.org/licenses/by/4.0/legalcode.

Documento italiano: https://media.dndbeyond.com/compendium-images/srd/5.2/IT_SRD_CC_v5.2.1.pdf

Modifiche: estrazione e riorganizzazione in dati JavaScript; sintesi delle capacità; filtri dei livelli 1–5; selezione delle bestie senza velocità di volo e con GS massimo 1. Le statistiche bestiali allegate sono blocchi di riferimento, non sono le statistiche già trasformate del personaggio.

Dati SRD: 41 magie di 2°/3° (34 della lista del Druido e 7 esterne usate dai Circoli); 53 bestie. Aggiunte separatamente sei sintesi non SRD dal Manuale del Giocatore: totale 47 voci, di cui 40 della lista del Druido. I nomi e gli ID delle magie preesistenti di livello 0/1 non vengono modificati. Le descrizioni aggiunte derivano dal PDF SRD, non dalle carte sintetiche fornite in precedenza. Possibili refusi di estrazione residui.

## Verifica delle regole e dei Circoli
- Druido e Circolo della Terra: SRD 5.2.1 IT pp.47–52, confrontato con https://www.dndbeyond.com/classes/2190878-druid
- Luna: https://www.aidedd.org/en/druid-2024/ e https://www.dndbeyond.com/posts/1755-the-2024-circle-of-the-moon-druid-and-changes-to
- Mare: https://www.dndbeyond.com/posts/1799-circle-of-the-sea-druid-channel-raging-waves-and — la lista ufficiale comprende **Frantumare**, omesso in alcune sintesi non ufficiali; qui incluso.
- Stelle: ora confrontato con Manuale del Giocatore 2024 IT pp.87–88 / PDF 90–91, privilegi di livello 3. Nomi verificati: Carta Celeste e Forma Siderale. La fonte secondaria precedente non è più il riferimento principale.

## Lacune dichiarate
- Le sei magie precedentemente mancanti sono integrate: Percezione delle bestie (p.302/PDF 305), Richiama bestia (p.313/PDF 316), Arma elementale (p.243/PDF 246), Aura di vitalità (p.245/PDF 248), Morte apparente (p.293/PDF 296), Richiama folletto (p.317/PDF 320). Testi sintetizzati dal manuale, non dalle carte. Non sono materiale SRD né sono coperti dalla licenza SRD sopra riportata. Verificati a vista i due profili evocati. Resta l’audit delle descrizioni preesistenti e delle magie di origine.
- Talenti del 4° livello: Aumento dei punteggi, sei talenti di origine e 29 talenti generali dal MdG pp.202–209/PDF 205–212. Catalogo ancora parziale. Incrementi, Resiliente, velocità di Rapidità e competenze/Maestria dei tre nuovi talenti calcolati; effetti condizionali descritti e da gestire al tavolo. Queste sintesi non sono contenuti SRD.
- Le sostituzioni a riposo sono gestite nella procedura di avanzamento, non ancora da un comando separato a livello invariato.
- Il catalogo di forme non è l’elenco di tutte le bestie del gioco né permette ancora inserimenti personalizzati approvati dal DM.
- I trucchetti riportano nella descrizione le proprie soglie di potenziamento; non esiste ancora una simulazione degli attacchi magici con dadi automaticamente scelti per livello.


## Correzioni della traduzione: controllo obbligatorio
Documento community Goblin Minmaxer riletto da Drive in questa tappa (testo: 23/02/26; metadati Drive: 2026-06-10). Non è presentato come errata ufficiale. Per il Druido 1–5: Custode → armature medie (p.80); Forma selvatica → recupera tutti gli usi al riposo lungo (p.81); Furia dei Mari → effetto anche alla generazione dell’emanazione (p.86); «Evocare bestia» nella lista → «Richiama bestia». Le regole erano già corrette, normalizzati anche i nomi Furia dei Mari/Carta Celeste/Forma Siderale. Correzioni oltre livello 5 registrate ma non implementate.
Il controllo della lista di 2°–3° usa MdG p.83/PDF 86: 23 magie di 2° e 17 di 3°, non certifica ancora tutte le loro descrizioni.
Prima di ogni successiva integrazione consultare `sviluppo_livelli/PROTOCOLLO_FONTI.md` nel workspace di sviluppo.

Correzioni applicate anche ai testi SRD: Luce diurna (MdG p.289/PDF 292) dissolve l’incantesimo di oscurità, non quello di luce; Crescita di spine (p.261/PDF 264) chiarisce che la prova è parte dell’azione di Ricerca. Ogni testo adattato mantiene l’attribuzione SRD e una nota di correzione.

Correzione aggiuntiva del Guerriero, Cavaliere Mistico (MdG p.95/PDF 98): un incantesimo preparato sostituibile a ogni nuovo livello da Guerriero, non al riposo lungo. Nessun obbligo di riposo per questa sostituzione nella procedura di avanzamento.


### Talenti delle abilità e ulteriori correzioni del Guerriero
Abilità Impeccabile: MdG p.202/PDF 205; Mente Acuta e Osservatore: p.207/PDF 210. Documento correzioni riesportato dal Drive e consultato per questa integrazione: nessuna voce specifica per i tre talenti. Osservatore non applica il vecchio +5 alla Percezione passiva: il bonus deriva dalla competenza o Maestria scelta. Studio e Ricerca come azioni bonus restano effetti da gestire al tavolo. Le sintesi del MdG non sono coperte dalla licenza SRD.
Nel confronto delle manovre: Attacco adescante specifica il turno successivo del guerriero; Scambio richiede che l’altra creatura sia consenziente e non incapacitata; Attacco sbilanciante assegna la condizione Prono.


### Talenti per armature e scudi
Aggiunti Corazze Leggere/Medie/Pesanti (MdG p.204/PDF 207), Maestro degli Scudi (p.206/PDF 209), Maestro delle Armature Medie/Pesanti (p.207/PDF 210). Sono sintesi del MdG non coperte dalla licenza SRD. Documento di correzioni Drive nuovamente esportato e consultato per questa tappa: Maestro degli Scudi infligge la condizione Prono, non semplicemente «cade a terra».
Le nuove competenze non equipaggiano oggetti. Il Maestro delle Armature Medie porta il tetto di Destrezza alla CA a +3 con armatura media attiva (Destrezza 16 o più per ottenerlo); non rimuove lo svantaggio a Furtività. La riduzione dei danni del Maestro delle Armature Pesanti vale quanto il bonus di competenza, richiede armatura pesante indossata e un attacco che colpisce; non è limitata ai soli danni non magici. Riduzione, sfondamento e reazione dello scudo si gestiscono al tavolo; bonus/CD pertinenti sono indicati nel riepilogo e nei PDF, senza bonus permanenti alla CA o ai TS.


### Talenti che concedono magie — primo blocco
Contaminazione Fatata e Contaminazione Oscura (MdG p.204/PDF 207), Telecinesi (p.208/PDF 211), Telepatia (pp.208–209/PDF 211–212). Documento correzioni Drive nuovamente esportato e consultato prima dell’integrazione; nessuna voce specifica per questi quattro talenti nel documento consultato.
Per le Contaminazioni sono verificate le scuole delle 26 magie di 1° ammesse: 18 Divinazione/Ammaliamento, 8 Illusione/Necromanzia. Liste non limitate alla classe del personaggio. Le scelte e i relativi ID sono nel JSON; nessuna assegnazione automatica.
Aggiunti dal MdG Passo velato (p.301/PDF 304), Invisibilità (p.286/PDF 289), Individuazione dei pensieri (p.283/PDF 286): metadati e sintesi verificate, non importati dalle carte e non attribuiti alla licenza SRD. Le componenti normali restano nel catalogo base; Telepatia le elimina solo per il lancio gratuito del talento. Telecinesi usa una variante di Mano magica separata dalla magia normale: gittata e distanza massima 18 m, movimento per azione 9 m, senza V/S e mano invisibile a scelta.
Correzioni pertinenti applicate alle descrizioni preesistenti: Comprensione dei linguaggi (p.255/PDF 258: «è in grado», non «sei in grado»); Spruzzo colorato (p.332/PDF 335: durata fino al termine del turno successivo dell’incantatore); condizione Prono in Comando e Risata incontenibile di Tasha. Ripuliti gli artefatti OCR «S 80» in Identificare e «3 F 5» in Scritto illusorio. L’audit integrale delle altre descrizioni non è dichiarato concluso.
I talenti non concedono slot, non consumano preparati di classe e non conferiscono di per sé il privilegio Incantesimi. Usi gratuiti delle due magie di una Contaminazione indipendenti; consumi e recuperi si gestiscono al tavolo. Incantatore Rituale è stato integrato nella tappa successiva, descritta sotto.


### Incantatore Rituale — crescita al livello 5
MdG p.205/PDF208; documento correzioni Drive riesportato e consultato, nessuna voce specifica. Lista di 11 rituali di 1° verificata nel MdG; permane la correzione di Comprensione dei linguaggi e sono ripuliti piccoli refusi OCR di Servitore inosservato e Trova famiglio. Sintesi del MdG non coperte dalla licenza SRD.
Prerequisito Intelligenza, Saggezza o Carisma 13 prima del talento; +1 a una delle tre (massimo20). Due magie distinte sempre preparate al livello4, una possibile aggiunta quando PB sale a+3 al5: la decisione esplicita è conservata nello storico/JSON e nei PDF. Nessuna sostituzione delle scelte precedenti o consumo dei preparati di classe.
Rituale rapido consente un rituale preparato senza slot al suo tempo normale, una sola volta totale per riposo lungo, non una per magia. Non elimina componenti/costi/concentrazione; Trova famiglio mantiene1ora e incenso consumato da10mo, Identificare la perla da100mo. Nessuno slot o privilegio Incantesimi concesso. I consumi si gestiscono al tavolo. Catalogo parziale:30talenti generali.


### Talenti marziali — primo blocco
Combattente a Due Armi (MdG p.203/PDF206), Esperto di Balestre (p.205/PDF208), Maestro d’Armi Possenti (p.206/PDF209), Maestro delle Armi su Asta (p.207/PDF210), Tiratore Scelto (p.209/PDF212). Documento delle correzioni Drive riesportato e consultato prima dell’integrazione: Colpo reattivo dell’Asta richiede che il bersaglio ENTRI nella portata. Non basta che vi si trovi; la reazione non è definita attacco di opportunità. Consultata anche la correzione dello stile Due Armi pertinente agli attacchi extra come risultato dell’uso di un’arma Leggera. Sintesi del MdG non coperte dalla licenza SRD.
Forza/Destrezza13 prima del talento secondo requisito, +1 ammesso massimo20. Catalogo parziale35generali. Nessun vecchio −5/+10 o bonus CA di Due Armi. Bonus Pesanti pari aPB per colpo idoneo nell’azione di Attacco del proprio turno (anche armi a distanza Pesanti), non incluso nei danni ordinari. Modificatore della secondaria calcolato se pertinente con Due Armi/Esperto di Balestre e mai aggiunto due volte. Copertura, svantaggi, attacchi bonus/reazioni e munizioni gestiti al tavolo; profili base non trasformati in simulazione del combattimento. Dettagli in `sviluppo_livelli/Stato_Talenti_Marziali.md`.


### Competenza nelle Armi da Guerra e Maestro d’Armi
MdG p.203/PDF206 e p.206/PDF209; competenza e proprietà p.213–214/PDF216–217. Documento delle correzioni Drive nuovamente esportato e consultato prima dell’integrazione: nessuna voce specifica ai due talenti. Verificate le correzioni pertinenti già presenti nelle sintesi locali: Rovesciamento usa il modificatore del tiro per colpire e infligge Prono; Vessazione termina al turno successivo del personaggio; Fiaccare sostituisce Prosciugamento. Sintesi del MdG non coperte dalla licenza SRD.
Entrambi livello4+, +1Forza/Destrezza massimo20, senza requisito13. Competenza nelle Armi da Guerra aggiorna i tiri per colpire, non danni, armature o padronanze. Maestro d’Armi sceglie una sola arma già competente: fonte distinta dalle padronanze di classe e non cumulabile nei medesimi effetti.
Cambio del tipo di arma al riposo lungo disponibile con comando dedicato anche al livello5, senza avanzare. Revisione, annulla, conferma del riposo, storico e copie JSON precedenti separati dall’avanzamento. Non è un sistema generale di riposi: PF e altre risorse non vengono ripristinati dal comando. Catalogo parziale37talenti generali.


### Appostato e Combattente in Sella
MdG2024IT p.202/PDF205 e p.203/PDF206; documento correzioni Drive riesportato e consultato prima dell’integrazione, nessuna voce specifica. Raccolta comunitaria, non errata ufficiale; sintesi MdG non coperte dalla licenza SRD. Appostato richiedeDes13 e incrementaDes1≤20; vista cieca3m indicata separatamente senza sostituire scurovisione/tratti della specie. Furtività nell’azione Nascondersi in combattimento e permanenza nascosto su attacco mancato sono benefici condizionali, non vantaggi universali. Sella non richiede13 e incrementaFor/Des/Sag1≤20; distanze/taglia/incapacitazione e protezione del TSDes della cavalcatura descritte, non simulate. Nessuna cavalcatura o competenza gratuita.
Catalogo attuale39generali +aumento separato; restano Adepto Elementale, Cuoco e Maestria dei Veleni.8.423nuoviPASS240percorsi4PDF; browser6scenari12avanzamenti a390px. Rapporto `sviluppo_livelli/Stato_Talenti_Appostato_Sella.md`. Altre classi, audit integrale magie e sistema generale dei riposi ancora aperti.


### Adepto Elementale
MdG2024IT p.202/PDF205; manuale integrale riletto e correzioni Drive riesportate prima dello sviluppo, nessuna voce specifica al talento. Raccolta comunitaria non ufficiale; sintesi MdG non coperte dalla licenza SRD. Livello4+ e privilegio Incantesimi/Magia del patto; nessun13; +1Int/Sag/Car≤20. Scelta obbligatoria Acido/Freddo/Fulmine/Fuoco/Tuono persistente in storico/JSON/riepilogo/PDF. Ripetibile con tipo diverso, senza introdurre un’altra acquisizione al4 o livelli oltre5. Resistenze ai danni degli incantesimi e1trattati come2 descritti per il tavolo: non ignora immunità, converte danni o altera i normali attacchi delle armi; nessun nuovo incantesimo/slot.
Catalogo40generali +aumento separato; restano Cuoco e Maestria dei Veleni.22.502nuoviPASS675percorsi4PDF; browser15positivi3negativi30avanzamenti a390px. Rapporto `sviluppo_livelli/Stato_Adepto_Elementale.md`. Test della ripetibilità su fixture sintetiche del solo validatore, non avanzamenti fuori perimetro.


### Cuoco e Maestria dei Veleni — chiusura nominale categoria Generale
MdG2024IT Cuoco p.204–205/PDF207–208, Veleni p.206/PDF209. Manuale integrale riletto; correzioni Drive riesportate e consultate. Raccolta comunitaria non ufficiale: Veleni dura fino al termine del turno successivo DEL PERSONAGGIO; nessuna voce specifica Cuoco. Sintesi MdG non coperte dalla licenzaSRD.
Cuoco+1Con/Sag≤20, nessun13; Utensili da cuoco competenza senza oggetto. PFCon retroattivi, pasto4+PBcreature e deliziePB con PFtempPB;8ore riguardano le delizie, non una nuova durata deiPFtemp. Veleni+1Des/Int≤20, nessun13; Sostanze da avvelenatore competenza senza oggetto, dosiPB e CD8+PB+moddella caratteristica scelta. Resistenza non immunità, non limitato agli incantesimi.1ora/50mo di materiali per lottoPBdosi, applicazioneBonus e1minuto/finoaldanno dopo l’applicazione. Nessuna spesa, dose, guarigione o condizione automatica; quantità dinamiche per nuove preparazioni, non scorte già possedute.
Catalogo42generali+aumento separato =43/43vociGenerali, confronto completo nominale verificato; non automazione integrale o tutte le categorie/classi.10.219nuoviPASS240percorsi4PDF; browser12scenari24avanzamenti a390pxPASS. Rapporto `sviluppo_livelli/Stato_Cuoco_Veleni.md`; evidenze/nuovo verificatore in `sviluppo_livelli/talenti/`. Audit magie, carte corrette future, altre classi e riposi generali ancora aperti.


### Consolidamento — compatibilità e chiarezza del riepilogo
Nessuna nuova regola, talento o descrizione di incantesimo integrata. Documento correzioni Drive riesportato e consultato; categoriaGenerale42+aumento separato riconfermata col verificatore sul manuale. Matrice calcolato/manuale in `sviluppo_livelli/consolidamento/Matrice_42_Talenti.md`.
Compatibilità verso il runtime attuale verificata con1.454fixture sintetiche costruite da sei motori archiviati e da quello corrente, non con backup personali. Formati/schema invariati. Corrette solo due guardie di presentazione: avanzamento mostrato nell’ambito supportato; copia pre-livello mostrata solo quando presente per la scheda attiva, altrimenti spiegazione. Nessun trasferimento delle copie locali dentro il JSON e nessuna classe sbloccata. Rapporto `sviluppo_livelli/Stato_Consolidamento.md`; nessun deploy.


### Origini al 4° — Abile, Lavoro Manuale, Musicista
Fonte principale MdG2024IT integrale: acquisizione/categoria p.199/PDF202; Abile p.200/PDF203; LavoroManuale/tabellaotto p.201/PDF204; Musicista p.202/PDF205. Testo estratto e tabella/Musicista controllati visivamente. Documento correzioni GoblinMinmaxer riesportato prima dell’integrazione, nessuna correzione specifica pertinente ai tre rilevata; fonte comunitaria, non errata ufficiale.
Tre scelte canoniche nello storico, separate dalle origini precedenti, proiezione extraSkills per i componenti esistenti; nessun+1. Abile ripetibile senza Maestria. LavoroManuale solo otto strumenti tabella, sconto nuovi acquisti nonmagici senza rimborsi del passato; Fabbricazione rapida manuale. Musicista tre competenze e PBalleati dopo riposo con strumento competente e ascolto; Ispirazione eroica manuale, non bardica. Nessun oggetto/moneta/contatore automatico. Ora9/10Origini al4; IniziatoallaMagia al4ancora escluso, non nuovo Generale. 42generali+aumento invariati.
Rapporto `sviluppo_livelli/Stato_Origini_Livello4.md`, fonti/test/prove in `origini-livello4/`. Solo laboratorio, nessuna classe/deploy.


### Iniziato alla Magia al 4°
MdG2024IT p.201/PDF204, acquisizione/categoria p.199/PDF202. Pagina204 estratta e controllata visivamente; documentoGoblinMinmaxer riesportato/consultato, nessuna voce specifica rilevata, fontecomunitaria nonufficiale. Riutilizzati ID/liste/descrizioni preesistenti, senza dichiararne audit completo o creare nuovecarte.
Fonte del4autonoma: listaChierico/Druido/Mago diversa dalle altre acquisizioniMI; caratteristicaInt/Sag/Car, due trucchetti distinti e1magia di1°stessalista semprepreparata,1lancio senza slot perriposo lungo della fonte o slotdisponibili. Nessun+1/slotaggiuntivo, normali tempi/componenti. Al5cambio facoltativo diUNA magia della nuova fonte, stesso livello/lista, senza riposo; storico originale conservato. Vecchiefonti bg/Umano immutate, loro sostituzioni ai nuovilivelli ancora da integrare. Usi/concentrazione/attivazioni manuali.
Ora10/10Origini selezionabili al4, non automazione completa del loro ciclo o dei testi. Generali42+aumento invariati. Test/limiti in `sviluppo_livelli/Stato_Iniziato_Magia_Livello4.md`, prove in `iniziato-magia-livello4/`. Solo laboratorio, nessuna classe/deploy.


### Iniziato alla Magia — cambi delle acquisizioni iniziali

MdG 2024 IT p.201 / PDF204: Cambio incantesimo e Ripetibile, pagina riestratta e controllata visivamente. Correzioni Goblin Minmaxer nuovamente esportate e consultate prima dell’intervento; nessuna voce specifica rilevata, fonte comunitaria non ufficiale.

Nel solo laboratorio Guerriero/Druido 1–5, cinque specie, è ora disponibile una sostituzione facoltativa per ciascuna acquisizione da background/Umano a ogni nuovo livello. Stesso livello della magia e stessa lista; lista e caratteristica iniziali fisse; nessun riposo lungo richiesto. Le scelte originarie restano in build, i cambi sono registrati in `entry.initiateOriginSwaps`, le magie correnti derivate dallo storico. La fonte acquisita al4 conserva il proprio `initiateSwap` al5: al5 possono cambiare una magia ciascuna tutte e tre le fonti, senza interferire con le scelte di classe. Nessuno slot, aumento o utilizzo gratuito aggiuntivo a causa del cambio. Recuperi, utilizzi residui ed effetti restano manuali.

Questo supera il limite sul cambio delle fonti iniziali indicato nella tappa precedente. Nessuna nuova descrizione e nessun audit integrale dei testi: ID/liste esistenti riutilizzati, niente nuove carte. Rapporto `sviluppo_livelli/Stato_Cambi_Iniziato_Origini.md`, prove in `iniziato-magia-origini/`. Nessuna classe aggiunta, nessun deploy. Nessuna promessa di importazione nei vecchi laboratori: potrebbero ignorare il nuovo storico.


### Scelte di classe dopo riposo lungo, a livello invariato

Solo schede avanzate Guerriero/Druido 2–5, cinque specie. Nuovo comando nel riepilogo: Guerriero, una padronanza di classe; Druido, preparati scelti anche tutti, una forma conosciuta e, per la Terra, tipo di terra. Conferma esplicita del riposo, revisione annullabile, storico opzionale `entry.rests`, copia locale pre-riposo distinta. Le scelte effettive alimentano anche il livello successivo e i profili delle forme nel PDF. Non cambia il livello né le risorse massime, non recupera automaticamente PF, slot, Dadi Vita o usi.

Fonti ricontrollate: MdG IT p.79/PDF82 (preparati e trucchetti Druido), p.81/PDF84 (forme), pp.88–89/PDF91–92 (terra), p.91/PDF94 (padronanze Guerriero), p.95/PDF98 con correzione comunitaria (Cavaliere Mistico cambia preparati al nuovo livello, non al riposo). Documento Goblin Minmaxer riesportato/consultato prima dell’intervento, non errata ufficiale. Estratti e rendering conservati. Restano esclusi cambi di trucchetti, MI, stile, Ordine e sottoclasse; Maestro d’Armi mantiene il proprio comando separato.

Livello1 non ampliato: resta il creatore iniziale. Cataloghi/ID/testi delle magie e bestie riusati, senza audit integrale implicito né carte nuove. Massimo tecnico 200 cambi per livello, nessuna cancellazione automatica dello storico. Raccolta/singolo/progressione mantengono le versioni; non è garantito il ritorno nei vecchi laboratori, che potrebbero ignorare il nuovo storico. Rapporto e limiti in `sviluppo_livelli/Stato_Riposi_Classe.md`, prove in `riposi-classe/`. Nessuna nuova classe, nessun deploy, stabile invariato.


### Primo registro delle risorse consumabili (manuale)

Guerriero/Druido monoclasse1–5, cinque specie, con PF massimi validi. Pannello «Risorse attuali · gestione manuale» nel riepilogo, pulsante «Segna consumi e recuperi». PF correnti/temporanei, Dadi Vita residui, slotDruido/EK, RecuperareEnergie/MenteTattica condivisi, AzioneImpetuosa, superiorità, dadiPsionici/MovimentoTelecinetico, FormaSelvatica condivisa, conversione forma→slot di RinascitaSelvatica, DardoTraccianteStelle e MI perfonte. Nessun lancio, costo, danno, cura o riposo automatico. Contatori specie/altri talenti/Ispirazione/concentrazione/morte/durate non ancora tracciati. Vuoto/null=non indicato, zero=esaurito; nessuna inizializzazione automatica al massimo.

Massimi calcolati separatamente; dopo avanzamento conserva residui assoluti, nuove risorse nulle, massimo ridotto limita il residuo. FonteMI conserva il consumo dopo sostituzione della magia. Non modifica gli storici riposi/livelli/talenti. Campo opzionale `resources`v1, validazione rigorosa nell’import, registrocorrente e nota (non cronologia consumi), backup pre-risorse locale distinto. Non garantita compatibilitàinversa con vecchi laboratori che possono perdere il campo. PDF: valoriattuali separati, DadiVita/caselleslot SPESI ottenuti da massimo−residuo solo quando noto, allegato esplicita ignoti e limiti.

Correzioni Drive nuovamente esportate/consultate prima dell’integrazione, raccoltacomunitaria nonerrataufficiale: RecuperareEnergie recupera tutti gli usi aRL, non soltanto2. MdG ITp28/PDF31PF,p29/PDF32temporanei;pp79–81/PDF82–84Druido; p87/PDF90Stelle; pp91–92/PDF94–95Guerriero; p95/PDF98slotEK; pp96–97/PDF99–100Psionico; p97/PDF100superiorità; p201/PDF204MI. TabelleDruido/Guerriero/EK/Psionico viste. Nessunanuovadescrizione/carta, auditmagiepreesistenti incompleto. Rapporto `sviluppo_livelli/Stato_Risorse_Consumabili.md`; fonti/prove/PDF in `risorse/`. Stabile invariato, nessundeploy.


### Risorse di specie e talenti — registro versione 2

Esteso il registro manuale, sempre per Guerriero/Druido monoclasse 1–5 e cinque specie. Aggiunti contatori pertinenti di Goliath, Nano, Orco, Fortunato (separati per fonte), Sterminatore di Maghi, Incantatore Rituale, Contaminazione Fatata/Oscura e Telepatia. Ispirazione eroica unica per tutte le fonti: 0 assente, 1 presente, null ignota. Fortuna dell’Halfling non ha punti da spendere. Nessun consumo, recupero, effetto o conferimento automatico.

Non create false riserve per Guaritore, Cuoco, Maestria dei Veleni, Musicista, Condottiero Ispiratore o Lavoro Manuale. Tenace usa i Dadi Vita già presenti. Oggetti, scorte, cariche, durate, condizioni e risorse dei destinatari restano manuali. Spiegazioni pertinenti nel pannello e nel PDF; la casella Ispirazione è compilata solo se il dato è noto.

Il registro v2 accetta v1 con validazione delle vecchie chiavi: conserva residui e nota, aggiunge le nuove voci come null, incrementa la revisione. La lettura locale non forza un salvataggio; la successiva conferma salva v2 e conserva la copia pre-risorse esatta, anche se v1. Versioni esterne invariate. Nessuna compatibilità inversa garantita. Avanzamenti e cambi di scelte al riposo non ricaricano le riserve.

Consultate prima dell’intervento le correzioni Drive (esportazione di 20.047 byte, raccolta comunitaria e non errata ufficiale). Fonti MdG IT: pp.191–194/PDF194–197 specie, p.197/PDF200 Umano; p.201/PDF204 Fortunato/Guaritore/MI, p.202/PDF205 Musicista; pp.204–205/PDF207–208 Contaminazioni/Cuoco/Condottiero/Rituale; p.206/PDF209 veleni; pp.208–209/PDF211–212 Sterminatore/Telepatia/Tenace; p.367/PDF370 Ispirazione. Ricontrollate le occorrenze dei recuperi nelle pagine dei Generali; classificazione delle 42 voci conservata nella matrice CSV.

Rapporto: `sviluppo_livelli/Stato_Risorse_Specie_Talenti.md`. Fonti, test, esiti e PDF: `sviluppo_livelli/risorse-specie-talenti/`. Nessuna nuova descrizione o carta; audit delle magie ancora incompleto. Copia stabile invariata, nessun deploy.


### Recuperi espliciti da riposo — anteprima e conferma

Aggiunti due comandi separati dalle scelte di classe al riposo, sempre per Guerriero/Druido monoclasse 1–5 e cinque specie. Nessun recupero per sola apertura, avanzamento o cambio di preparati/forme/padronanze. Attestazioni obbligatorie di riposo valido completato e almeno 1 PF al suo inizio; durata, interruzioni e intervalli non simulati. PF0 registrati bloccano prudenzialmente il comando: verificare/correggere il dato manualmente, nessuna gestione della morte.

Breve: +1 a Recuperare Energie, dadi psionici e Forma Selvatica (residuo ignoto resta ignoto); tutti gli usi di Azione Impetuosa, superiorità, Movimento Telecinetico gratuito, Adrenalina Orco e Scudo mentale del talento. Nessuna cura/spesa DV o recupero slot. Lungo: tutti i PF e DV, slot e riserve pertinenti; PF temporanei precedenti a0; Umano Ispirazione1 unica, altre specie invariata. Scorte, cariche, condizioni, massimi ridotti, durate, forme alternative ed effetti sui destinatari restano manuali. Nuovi PF temporanei/benefici condizionati non concessi.

Fonti ricontrollate prima dell’intervento: correzioni Drive, 20.047 byte, raccolta comunitaria; MdG p.371/PDF374 riposi e tutti i DV (non metà), p.29/PDF32 PF temporanei, p.91/PDF94 Recuperare Energie/Azione Impetuosa, p.97/PDF100 psionici/superiorità/Movimento Telecinetico, pp.79,81/PDF82,84 Druido, p.95/PDF98 slot Cavaliere Mistico, p.87/PDF90 Carta Celeste, p.89/PDF92 Recupero naturale solo dal6, p.197/PDF200 Umano e fonti specie/talenti della sezione precedente. Viste anche le pagine PDF32,100,374. Correzione «tutti» e nessun cambio dei preparati del Cavaliere Mistico al lungo confermati.

Registro v2 e JSON esterni invariati. Nota intatta, revisione incrementata solo se cambiano i residui, no-op non salvabile. Backup distinto `locanda-lab-pre-recupero-<id>`, esatto anche v1/registro assente; nessuna cronologia completa dei riposi. Guardie su contenuto scheda, ID attivo e revisione. Rapporto `sviluppo_livelli/Stato_Recuperi_Riposo.md`, fonti/prove/esiti/PDF in `recuperi-riposo/`. Quattro PDF dopo recupero verificati. Nessuna nuova descrizione/carta, copia stabile intatta e nessun deploy.


### Spesa guidata dei Dadi Vita nel breve

Estensione facoltativa dello stesso comando di riposo breve, non un secondo riposo: facce d10 Guerriero/d8 Druido inserite dall’utente, nessun tiro generato. Calcolo provvisorio, un dado alla volta aggiungibile/rimovibile e anteprima finale; conferma atomica di cura, spesa e recuperi del breve. Ogni dado cura max(1,faccia+CON); limite ai PF massimi ed eccedenza visibile, DV comunque consumato. PF e DV devono essere noti e sufficienti; nessuna stima degli ignoti. Nessuna spesa nel lungo.

Pasto rifocillante di Cuoco opzionale: unico d8 al termine del breve, almeno1DV speso e pasto valido attestato. Fonte proprio Cuoco solo se posseduto, oppure altro Cuoco dichiarato; niente CON/PB sul d8, niente moltiplicazione per dado/cuoco. Delizie, PF temporanei, ingredienti e oggetti non gestiti. Guaritore non aggiunge PB né ritira gli1 ai normali DV; Medico combattente distinto. Tenace non aggiunge vantaggio/cura extra: la sua azione bonus è altro impiego della stessa riserva. Robusto/Nano incidono già sui massimi, non sulla cura per dado. Effetti esterni restano manuali.

Consultate prima le correzioni Drive (20.047byte, raccolta comunitaria), senza nuove correzioni pertinenti alla formula; MdG p.371/PDF374 (minimo1 per dado, CON, scelta dopo ogni tiro), p.201/PDF204 Guaritore, pp.204–205/PDF207–208 Cuoco, p.209/PDF212 Tenace, pp.28–29/PDF31–32 guarigione/PF temporanei. Viste PDF204,208,374. Resourcesv2 e formati esterni invariati, nota preservata e una sola revisione di conferma; backup pre-recupero esatto anche rawv1. Facce e fonte del pasto effimere, non diario persistente; JSON/PDF conservano i residui.

Guardie scheda/ID/revisione, no-op e rifiuti non mutanti preservati. Corretto nel collaudo il montaggio dinamico dei campi facoltativi e conservati focus/scroll. Test del dialogo con veri rawv1 distinto dalle fixture v1 già normalizzate dal route. Nessun nuovo file app, parser/PDF/motori di classe e scelte invariati; stabile29 identico e nessun deploy. Rapporto `sviluppo_livelli/Stato_Dadi_Vita_Riposo.md`, fonti/test/esiti/PDF in `dadi-vita-riposo/`. Nessuna nuova descrizione o carta.


### Cure da capacità fuori riposo — Recuperare Energie e Tenace

Due comandi distinti dai riposi e dalla loro formula DV. Recuperare Energie: solo Guerriero, azione bonus, 1d10 + livello da Guerriero, costo 1 uso della riserva esistente. Tenace · Recupero rapido: solo talento posseduto, azione bonus, costo 1 DV della riserva condivisa (d10 Guerriero/d8 Druido), cura pari alla sola faccia senza Costituzione. Nessun bonus PB/Cuoco/Guaritore. Il +1 CON del talento è già nel calcolo dei massimi, non nella cura. Nessun tiro generato.

Faccia manuale e dichiarazione inizialmente vuote; anteprima non mutante, annulla/ritorno e conferma esplicita unica per PF e costo. Limite PF massimi ed eccedenza visibile, costo anche a PF pieni. PF/costo ignoti o esauriti e PF0 bloccati, senza stime o simulazione delle condizioni; disponibilità dell’azione bonus ed effetti esterni verificati al tavolo. Nessuna ricarica o riposo implicito. Mente Tattica dal2 condivide la riserva ma non viene risolta come cura: uso non consumato se la prova fallisce ancora. Spostamento Tattico dal5 solo promemoria facoltativo, nessun movimento simulato.

Prima delle modifiche riesportate e consultate le correzioni Drive (20.047 byte, raccolta comunitaria): la correzione p.91 «tutti» al lungo era già recepita. Fonti principali MdG IT p.91/PDF94 Energie/Mente Tattica, p.92/PDF95 Spostamento Tattico, p.209/PDF212 Tenace; viste tutte e tre le pagine. Controlli di contesto p.15/PDF18 azioni bonus, pp.28–29/PDF31–32 guarigione/PF temporanei, p.201/PDF204 Guaritore, p.205/PDF208 Cuoco, p.371/PDF374 riposo breve. Nessuna nuova errata inventata.

Resourcesv2 e formati JSON invariati; sola conferma modifica PF e costo e conserva tutte le altre risorse/note/scelte/economia. Guardie scheda completa/ID/revisione e backup pre-cura distinto `locanda-lab-pre-cura-<id>`, esatto anche rawv1; backup fallito blocca il salvataggio. Ultima copia per scheda/operazione, non cronologia; faccia e formula non persistite come diario. Registro manuale, riposi, motori classe e PDF non modificati. Rapporto `sviluppo_livelli/Stato_Cure_Capacita.md`, prove/fonti/PDF in `cure-capacita/`. Laboratorio Guerriero/Druido monoclasse1–5/cinque specie, copia stabile invariata e nessun deploy. Carte corrette e audit descrizioni ancora successivi allo sviluppo.

### Percorso di avanzamento 1–5 — confronto e collaudo integrato

Ricontrollato il percorso reale già presente per Guerriero e Druido monoclasse1–5/cinque specie. Nuovo confronto non mutante PGLevelReview: PF massimi effettivi (anche override), competenza, massimi/residui di ogni risorsa, nuove riserve ignote, talenti e capacità di specie nuove/aggiornate, selezioni aggiunte/sostituite. Nell’anteprima le capacità di classe mostrate sono quelle nuove o aggiornate, non tutto l’elenco precedente. PE, traguardi e autorizzazione del DM non vengono decisi dal sito.

Prima delle modifiche riesportate e consultate le correzioni Drive (20.047byte, comunitarie) e ricontrollate le fonti principali: MdG pp.41–42/PDF44–45 avanzamento, PF/DV/CON retroattiva e competenza; p.80/PDF83 tabella Druido e p.92/PDF95 tabella Guerriero, viste le tre tabelle come immagini. Contesto conservato PDF82–90/94–100, UmanoPDF200, talentiPDF205 e riposiPDF374. Pertinenti già recepite: Custode armature medie, recuperi di tutti gli usi al lungo, Cavaliere Mistico sostituzione preparati al nuovo livello (non al lungo). Nessuna nuova regola o revisione generale di tutte le descrizioni introdotta qui.

Importante distinzione fra regola e limite d’implementazione: MdG p.42/PDF45 concede un DV aggiuntivo al nuovo livello. Il laboratorio aggiorna il massimo, ma conserva per scelta prudenziale il numero assoluto residuo; il nuovo dado effettivamente disponibile va quindi registrato manualmente, così come nuovi slot/usi. Non è una regola che impedisce di ottenere il dado. I consumi non sono ricaricati, gli ignoti non sono stimati e il flag riposo nelle scelte consente sostituzioni, non recuperi. Questa tappa rende esplicito il comportamento esistente, non lo cambia e non automatizza tutte le risorse dell’avanzamento.

Motori di avanzamento, risorse/riposi/cure, parser, dati e generatore PDF byte-identici al backup. Schema e formati JSON invariati; nessuna migrazione nuova. Backup locale pre-livello e guardie scheda/ID/salvataggio preservati. Collaudo reale con60percorsi e240conferme/riaperture, prove motore/JSON/compatibilità e quattro PDF sintetici: dettagli nel rapporto `sviluppo_livelli/Stato_Avanzamento_Completo.md`. Launcher di prova separato dall’app, porta8027, con due esempi fittizi e senza cancellazione delle altre schede. Copia stabile invariata, nessun deploy; altre classi/specie/livelli e audit delle carte restano distinti.


### Nuove quote al livello — supera il limite manuale della tappa precedente

Il coordinatore isolato `PGLevelGains` ora aggiunge il nuovo DV e i soli incrementi positivi di quota ai residui noti, inizializza le riserve appena acquisite e conserva ignoti i vecchi residui ignoti. Nessuna cura, Ispirazione, riposo o ricarica dei consumi; sostituzioni di magie della stessa fonte non creano nuovi usi. Anteprima e conferma usano lo stesso coordinatore. Il motore strutturale PGLevels e PGResources/import/riposi rimangono invariati: nessun accredito all’apertura o retroattivo sulle schede già avanzate.

Prima dell’intervento riesportate le correzioni Drive (20.047byte), controllate le voci pertinenti e le fonti principali locali. Nuovo DV esplicito MdG42/PDF45; quote Druido79–82/PDF82–85, Stelle87/PDF90, Guerriero91–97/PDF94–100, specie191/193/194/PDF194/196/197 e talenti201/204/205/208/209/PDF204/207/208/211/212. La formula delta è la politica contabile per conservare i consumi, non una regola universale di riposo prescritta. Decisioni ed evidenze in `sviluppo_livelli/risorse-al-livello/decisioni.md`; rapporto `sviluppo_livelli/Stato_Risorse_Al_Livello.md`. Ambito invariato: laboratorio Guerriero/Druido monoclasse1–5/cinque specie, nessun deploy. Carte e audit descrizioni successivi.

### Revisione finale del laboratorio — coerenza e usabilità, non estensione

Scelta utente: revisione del perimetro attuale prima di aggiungere specie/classi. Prima dell’intervento riesportate e lette le correzioni Drive, 20.047byte, identiche alla copia della tappa precedente; raccolta comunitaria, non errata ufficiale. Ricontrollato il contesto MdG42/PDF45,80/PDF83 e92/PDF95 per non contraddire le quote già implementate. Nessuna nuova regola, formula o descrizione magica integrata.

Corretti testi obsoleti nella raccolta e nel pannello risorse (prima dichiarava ancora che i residui non crescevano e le nuove riserve restavano ignote), perimetro esplicito nel riepilogo e distinzione cambio magia/recupero. Sostituita la vecchia pagina statica di stato, che descriveva una versione iniziale e pubblicata, con lo stato del solo laboratorio e i limiti attuali. Launcher aggiornato autosufficiente con due esempi fittizi, nessuna cancellazione di schede, viewport utilizzabile e link allo stato. Chiusura44px sticky per i soli dialoghi del laboratorio, verificata dopo scroll. Cache script/stili `lab-review-2`.

Motori e dati, coordinatore nuove quote, parser, risorse/riposi/cure e generatore PDF invariati; nel codice della raccolta cambia soltanto una frase, non il salvataggio. Nessun nuovo formato o migrazione, nessuna classe/specie/livello abilitati, nessun deploy. Test ed evidenze `sviluppo_livelli/revisione-finale/`, rapporto `sviluppo_livelli/Stato_Revisione_Finale.md`. Restano successivi audit sistematico delle descrizioni e carte corrette.

## Espansione successiva: dieci specie nei percorsi 1–5
Il perimetro attuale supera la precedente selezione di cinque specie: Aasimar, Dragonide, Elfo, Gnomo e Tiefling sono ora inclusi nei percorsi di Guerriero e Druido. Tratti e magie di lignaggio seguono i livelli 1–5; risorse gratuite separate da slot, talenti e classe. Fonti MdG 2024 IT pp.186–190,196 / PDF189–193,199; nuove sintesi non SRD di Oscurità p.297/PDF300 e Raggio di affaticamento pp.307–308/PDF310–311. Correzioni comunitarie Goblin Minmaxer nuovamente consultate prima degli interventi, nessuna voce specifica per le nuove specie o le due magie. Registro dettagliato: `sviluppo_livelli/specie-mancanti/FONTI.md`. Effetti, trasformazioni, volo e Mani curative restano manuali; il contatore non cura né attiva effetti. Nessun completamento implicito delle altre classi o dell'audit generale delle descrizioni.

## Estensione Druido6–8
Catalogo72bestie SRD5.2.1IT pp385–405, GS≤2, volo filtrato dal livello8. Solo Bestie individuali: esclusi Celestiali e sciami;53profili già esistenti conservati,19aggiunti. Affinità Acquatica: raggio A3m,non DI3m,correzione community Goblin Minmaxer riletta su Drive. Magie4°riusate dalla tappaBardo,nessun nuovo audit integrale.

## Druido9–11
Druido1–11 sperimentale:MdG2024IT pp79–89/PDF82–92,tabella verificata visivamente;correzioni community Goblin Minmaxer rilette suDrive,non errata ufficiale. Passo Chiardiluna:solo PROSSIMO attacco;Drago ottiene volo6m al10,non prima;AffinitàAcquatica A3m. Magie5/6 e descrizioni riusate dal catalogo revisionato,non nuovo audit integrale. 75 Bestie SRD5.2.1IT individuali GS≤3,filtrate per Circolo/livello/volo;tre nuovi profili GS3 verificati visivamente,72esistenti invariati. CC BY4.0,attribuzione in FONTI-SRD.md. FormaSelvatica non simulata,effetti condizionali manuali:nessun volo o resistenze temporanee sommate alla scheda normale. PassoChiardiluna risorsa autonoma,riposo lungo;recupero via slot2+manuale. Terra recupero slot manuale,Stelle presagio casuale annotato al lungo,nessuna scelta permanente di costellazione. Nessun livello12+,multiclasse o deploy.

## Mago9–11
MdG2024IT pp111–121/PDF114–124;correzioni community Goblin Minmaxer rilette suDrive:TerzoOcchio legge qualsiasi lingua,non capisce/parla.Sapiente9/11 oltre2ricerche,libro27/29/32;preparati14/15/16,trucchetti4/5/5.Spezzamagia10 semprepreparati fuoriquota noncopiatiLibro,Dissolvibonus/PB,rimborso condizionale manuale;TerzoOcchio/Sosia1albreveolungo;InvocazionePotenteUNtirodamagiaMago.BasicRules2024perInvocazionePotente,specificaMago non chiaro nel testoIT.Descrizioni5/6riusate,non nuovo auditintegrale.Effetticondizionalimanuali,nessun14+,nessundeploy.

## Stregone9–11
MdG2024IT pp151–163/PDF154–166;correzioni community Goblin Minmaxer rilette suDrive:Cambiarepreparati alnuovolivello,Innata solo incantesimiStregone,ConversazioneTelepatica,RipristinoEquilibrio18m,nomiRichiama. Tabella152/PDF155:14/15/16preparati,5/6/6trucchetti,9/10/11punti. Metamagie2/4/4,UNA sostituzione perlivello;nessun privilegio14+anticipato. Creazioneslot5°al9costo7punti,AB;MAIslot6°+. Automatici9fuoriquota,nonfreecast.RichiamaDrago costi/componenti/concentrazionenormali.Descrizioni5/6riusate,non nuovo auditintegrale.Effetticondizionalimanuali.Nessundeploy.

## Warlock9–11
MdG2024IT pp166–175/PDF169–178;correzioni community rilette suDrive:Saltare,RichiamaAberrazione/Immondo/NonMorto,FugaNebbiosatuoturno. ScagliareInferno/MagiaAmmaliante14fuoriscope. Tabella166:preparati10/10/11,trucchetti3/4/4,Suppliche7/7/7;slotPatto2/2/3tutti5°. ContattaPatrono9,lancioTSautomaticoUNperlungo;Arcanum6°separato11UNperlungo. Quattroprivilegi10.DonoProtettore/Succhiavita/VisioneReami9;SussurriTomba7omesso prima,aggiunto catalogo. Nessun12+anticipato.Effetticondizionalimanuali.Descrizioniriusate,nonnuovoauditintegrale.Nessundeploy.
