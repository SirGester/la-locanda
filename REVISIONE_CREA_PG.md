> Stato attuale: CA/attacchi base, testi integrali OCR e raccolta di più schede nel browser con backup/import JSON sono implementati. Nessuna autenticazione o archivio remoto nel sito; il codice precedente è conservato separatamente. Vedi README.md, SCHEDA_ORIGINALE.md e PUBBLICAZIONE_GRATUITA.md. I limiti storici descritti sotto possono essere superati dagli aggiornamenti.

# Revisione Crea PG — MdG 2024 IT

## Magie
Le liste di classe includono tutti i trucchetti e incantesimi di 1° livello del Manuale del Giocatore italiano consultato nel Drive dell’utente. Fonte di lavoro: testo locale e indice dello stesso PDF, 390 pagine. Il catalogo unificato contiene **98 magie: 34 trucchetti e 64 incantesimi di 1°**. Le stesse magie possono appartenere a più classi.

| Classe | Trucchetti nella lista | Incantesimi di 1° nella lista | Pagine PDF liste |
|---|---:|---:|---|
| Bardo | 13 | 23 | 65 |
| Chierico | 9 | 15 | 74 |
| Druido | 13 | 18 | 85–86 |
| Mago | 20 | 31 | 117 |
| Paladino | 0 | 16 | 137 |
| Ranger | 0 | 14 | 146 |
| Stregone | 20 | 22 | 158 |
| Warlock | 12 | 15 | 172–173 |

Il catalogo espone tempi, gittata, componenti, durata, concentrazione/rituale e riferimento al manuale, **non il testo completo degli effetti**.

Il creatore distingue selezioni di classe, libro del Mago (6 incantesimi) e preparazione (4), Iniziato alla Magia, magie di specie e suppliche. Gli incantesimi sempre preparati di Druido/Ranger non sottraggono scelte ai normali conteggi. Gestiti trucchetti extra degli ordini e le magie di specie disponibili al solo 1° livello.

## Background e talenti
Verificati i 16 background: tre caratteristiche ammesse, abilità, strumento, talento e pacchetti con monete. Aumenti +2/+1 oppure +1 a tutte e tre. Fonti PDF 181–188, stampate 178–185.

Verificati i 10 talenti di origine, comprese ripetibilità di Abile/Iniziato, scelte di strumenti e sconto di Lavoro Manuale. L’Umano può scegliere il talento aggiuntivo separatamente. Altri talenti presenti come indice, non selezionabili come Origine.

## Oro ed equipaggiamento
Ogni fonte contribuisce una sola volta. Il saldo è derivato da opzione di classe + opzione di background − acquisti: passare fra le schermate non accredita denaro aggiuntivo.

| Classe | A: mo oltre al pacchetto | B: mo | C: mo |
|---|---:|---:|---:|
| Barbaro | 15 | 75 | — |
| Bardo | 19 | 90 | — |
| Chierico | 7 | 110 | — |
| Druido | 9 | 50 | — |
| Guerriero | 4 | 11 (altro pacchetto) | 155 |
| Ladro | 8 | 100 | — |
| Mago | 5 | 55 | — |
| Monaco | 11 | 50 | — |
| Paladino | 9 | 150 | — |
| Ranger | 7 | 150 | — |
| Stregone | 28 | 50 | — |
| Warlock | 15 | 100 | — |

Tutti i background offrono inoltre un pacchetto A con il proprio resto in monete oppure B con 50 mo. Le due scelte non dipendono dall’opzione della classe.

Bottega con **179 articoli**, quantità da 1 a 99, filtri per nome/categoria, dettaglio d’uso, acquisto e annullamento. Monete conteggiate internamente in rame intero. Il saldo non può diventare negativo, neppure cambiando pacchetto dopo aver comprato. Lo sconto del 20% di Lavoro Manuale vale solo per oggetti non magici e viene ricalcolato se cambia il talento; frazioni di rame arrotondate per difetto. Annullare un acquisto rimborsa l’intero addebito: è una correzione della creazione, non una regola di rivendita durante la campagna.

## Controlli svolti
- Sintassi di tutti i JavaScript.
- Integrità delle otto liste e dei metadati, 16 background e 10 talenti.
- 800 combinazioni di equipaggiamento classe/background, accredito idempotente.
- Test di acquisto, quantità invalide, fondi insufficienti, annullamento e sconto.
- Test delle fonti di magia, libro/preparazione del Mago, origini e conteggi separati.
- 108 percorsi del sito e 480 rendering dei passi con combinazioni di classe/specie.
- Browser: scelta Mago/Accolito, opzione B della classe, acquisto di un’Ascia (5 mo), inventario e saldo persistenti dopo reload (55 + 8 − 5 = 58 mo); selezione di un trucchetto; catalogo filtrato per “scudo” e finestra dei dati di lancio. Controllo visivo del creatore a 400 px. Dati di prova rimossi.

## Limiti
Non è un generatore completo di schede: solo creazione monoclasse di 1° livello, senza progressione. CA, attacchi, privilegi e competenze di classe non sono tutti automatizzati. Riepilogo stampabile predisposto via CSS, non validato pagina per pagina. Il salvataggio è locale al browser, senza sincronizzazione o importazione JSON. Se si usava il vecchio taccuino, i punteggi vanno riletti come valori **prima** degli aumenti del background.

Nessuna modifica al sito di riferimento e nessuna pubblicazione effettuata. Prima di distribuire pubblicamente i contenuti o i PDF verificare diritti e licenze.
