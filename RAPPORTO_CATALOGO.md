# Rilascio sostitutivo — catalogo incantesimi e avanzamento 1–5

## Ambito
La revisione mantiene l’avanzamento monoclasse, un livello per volta, da 1 a 5 delle 12 classi, con le 10 specie e le 48 sottoclassi già implementate. Nessun deploy online. Non modifica archivi personali, namespace, ritratti o database del browser; non modifica il laboratorio. Restano armatura/scudo senza scelta delle mani, negozio/monete e confronti prima della conferma.

## Fonti e riconciliazione
- Manuale del Giocatore 2024 italiano originale, PDF 256.527.876 byte, SHA256 `c55e18df5398a25341a249830b3a346733eafd3465b1aad731a5473bba796189`.
- Liste: Bardo pp.62–63, Chierico pp.71–72, Druido pp.82–83, Mago pp.114–115, Paladino p.134, Ranger p.143, Stregone pp.155–156, Warlock pp.169–170. Numero pagina PDF = pagina stampata + 3.
- Correzioni Goblin Minmaxer, copia con aggiornamento dichiarato 23/02/26, riletta prima delle integrazioni. È una fonte community, non errata ufficiale. Applicati i nomi Richiama bestia, Richiama non morto e Scudo.
- Estrazione geometrica delle liste, correzione esplicita delle righe spezzate e confronto con le tabelle originali. L’OCR grezzo non è assunto come prova sufficiente.

## Copertura delle liste
| Classe | Trucchetti | 1° | 2° | 3° |
|---|---:|---:|---:|---:|
| Bardo | 13 | 23 | 25 | 18 |
| Chierico | 9 | 15 | 17 | 21 |
| Druido | 13 | 18 | 23 | 17 |
| Mago | 20 | 31 | 39 | 32 |
| Paladino | 0 | 16 | 11 | 10 |
| Ranger | 0 | 14 | 18 | 16 |
| Stregone | 20 | 22 | 30 | 21 |
| Warlock | 12 | 15 | 12 | 14 |

565 appartenenze complessive alle liste. Catalogo: 213 nomi unici, 34 trucchetti + 64 magie di 1° + 63 di 2° + 52 di 3°. Paladino e Ranger **non** possono selezionare magie di 3° entro il 5° livello del PG. Le loro tre voci di 3° prima assenti (Evoca raffica, Freccia folgorante, Punizione accecante) completano la consultazione, senza concedere scelte anticipate.

Il confronto ha mostrato che gran parte delle liste di 2°–3° era già stata integrata nel codice precedente, mentre gli avvisi pubblici dicevano ancora «parziale». Questa revisione non finge di aver aggiunto centinaia di magie: centralizza e riconcilia le liste, corregge classi/scuole/riferimenti, completa le tre voci mancanti nel catalogo generale e sostituisce gli avvisi obsoleti con il perimetro realmente verificato.

L’alias storico Ingrandire/ridurre / Ingrandire/Ridurre conserva entrambi gli ID per non invalidare JSON esistenti. Nel catalogo appare una sola volta; nelle scelte guidate non è proposto un doppione. Gli altri ID storici non sono rinumerati.

## Prove eseguite su questa revisione
- **45.979 controlli**, incluse 565 appartenenze di fonte, 144 avanzamenti base, **3.516 selezioni effettive** di incantesimi ammessi e 3.660 round-trip JSON. Ogni selezione provata avanza realmente il personaggio, passa la validazione e mantiene la magia nelle righe destinate al PDF. Copertura su 36 percorsi (12 classi, Umano/Aasimar/Elfo); non è una prova manuale di tutte le combinazioni.
- **5.820 controlli** aggiuntivi: copertura liste e magie fisse nelle **32 sottoclassi delle otto classi incantatrici**, per 96 stati di livello 3–5; replay di **182 percorsi / 648 avanzamenti**, inclusi 46 percorsi di talenti/specie/origini. Nessuna fixture di questo insieme non riproducibile.
- **7.452 controlli JSON**: 120 schede precedenti, 120 schede volutamente incomplete e 12 JSON avanzati; dati mantenuti e scelte mancanti non inventate.
- **1.153 controlli di regressione** del confronto e dell’avanzamento, inclusa la conservazione dell’equipaggiamento.
- **Chromium reale: 1.567 controlli**, 144 avanzamenti e 565 appartenenze; caricamento del sito e riapertura JSON nel browser. Verifica visiva del catalogo, filtro Mago/3°: 32 voci.
- **4 PDF generati e riaperti**: Guerriero/Mago al 5°, modificabile e stampa; 430 campi nel modificabile e 0 nella stampa. Verificata per estrazione la presenza di Volare e Velocità scelti e preparati sul Mago; una pagina dell’allegato è stata anche renderizzata e ispezionata visivamente. Non si dichiara un’ispezione visiva di ogni pagina.
- Verifica sintattica dei JS, hash dei file, integrità ZIP ed equivalenza della ricostruzione dal sito di base. Il pacchetto include tutti i file della precedente consegna di avanzamento e le correzioni di questa revisione.

## Limiti che non cambiano
Niente multiclasse, livelli 6–20, PE automatici o carte nuove. Completezza delle opzioni di scelta non significa simulazione automatica di tutti gli effetti degli incantesimi: risoluzione al tavolo, bersagli, danni e decisioni del DM restano come indicato nel sito. L’audit editoriale integrale di ogni descrizione preesistente è un’attività distinta e non è dichiarato concluso da questo rilascio.

## Backup
Backup esatto prima delle modifiche (stabile + laboratorio), 15.182.118 byte, SHA256 `b15eaceec3f8c025623c87a9aff73040344c43e9cc829f39cbd701bd657d915f`, archiviato su Drive con accesso proprietario, ID `194qA9ZmTvh32fpc-vcK5C9Q9BKdslcqN`. Non contiene i dati personali che risiedono nei browser: prima dell’aggiornamento ogni utilizzatore deve esportarli autonomamente.
