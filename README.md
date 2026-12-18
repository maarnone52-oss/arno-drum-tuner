# Arno Drum Tuner

Accordatore web in italiano per batteria acustica. Confronta la frequenza dei singoli tiranti, salva le misure di entrambe le pelli e ascolta 15 esempi di accordatura sintetizzati.

## Avvio

Il sito statico è nella cartella `dist`. Non serve una compilazione. Per una prova sul computer, dalla cartella del progetto avvia

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Apri [localhost](http://localhost:8000) nello stesso computer. Su iPhone e iPad apri in Safari una copia della cartella `dist` servita tramite HTTPS. Mantieni la cartella `audio` accanto a `index.html`. Il browser deve avere il permesso di usare il microfono.

## Prima accordatura

1. Scegli il tamburo e apri **Libreria sonora**. Confronta tre colpi e scegli il tuo obiettivo. Le frequenze dei tiranti sono indicative.
2. Scegli la pelle, il numero di tiranti e la posizione sul cerchio. Smorza la pelle opposta. Avvia l’ascolto e batti a circa 3 cm dal bordo. Salva il valore stabile.
3. Alterna i lati opposti e ripeti sull’altra pelle. Il rapporto usa le medie dei soli tiranti misurati.
4. Libera entrambe le pelli e seleziona **Centro** per stimare la fondamentale e il tempo di decadimento di 20 dB. Lascia due secondi tra i colpi.

La demo funziona senza microfono. Puoi anche analizzare un file audio. Il browser determina quali ingressi e canali sono disponibili. Rumore, risonanze e saturazione possono alterare la misura. La prova su dispositivi iOS e microfoni esterni resta da completare.

## Dati e sviluppo

L’app elabora l’audio sul dispositivo. I kit e le curve di calibrazione rimangono nella memoria locale del browser. Esporta i kit in JSON prima di cambiare browser o indirizzo.

- `dist/index.html` contiene interfaccia e analisi audio.
- `dist/audio/` contiene i colpi originali sintetizzati e cinque confronti.
- `python3 sounds.py` rigenera i WAV e `notes.json` con NumPy e SciPy. Se modifichi i parametri, aggiorna anche le tabelle incorporate in `index.html`.
- `node test.cjs` verifica le frequenze dei campioni, le sequenze e l’applicazione dei riferimenti con un’interfaccia simulata.

## Guida tiranti

Apri **Guida tiranti** e imposta la frequenza desiderata della pelle vicino al bordo. Seleziona un esempio dalla libreria oppure usa come riferimento un colpo stabile. La frequenza al centro del tamburo è una misura distinta.

- Il contorno bianco identifica il tirante selezionato. Il microfono non localizza il punto colpito. Tocca sulla mappa la vite che stai controllando.
- In blu lo scarto negativo indica di tendere, in arancione quello positivo indica di allentare. La barra e gli ultimi cinque valori mostrano l’avvicinamento. Non si può dedurre un numero preciso di giri dai soli Hz.
- Due colpi entro ±2 Hz dall’obiettivo e distanti al massimo 2 Hz confermano e salvano il valore. Il pulsante propone il prossimo tirante, privilegiando la posizione opposta fra quelle non misurate. Toccalo quando sei pronto. Lascia circa un secondo tra colpi.
- Le viti già misurate possono risentire delle altre regolazioni. Dopo il primo giro esegui una verifica completa. Se serve correggere, la guida propone una nuova verifica.
- Con **Foto tamburo** puoi allineare una foto dall’alto al cerchio dei tiranti. La foto e la cronologia della guida rimangono in memoria nella scheda del browser e sono escluse dal kit JSON.

Per esercitarti scegli **Prova demo**, attiva la guida e usa i pulsanti ±2 Hz e **Altro colpo**. I dati della demo non modificano il kit reale.

## Guida vocale

Scegli un obiettivo, tocca **Guida vocale** e avvia l’ascolto. La guida usa la sintesi vocale del browser in italiano, con preferenza per una voce locale. Tocca **Ripeti** per riascoltare. Il microfono può restare attivo, ma l’analisi ignora i campioni durante l’annuncio e nei 450 ms successivi per evitare di misurare la voce.

Con **Passa da solo al prossimo tirante** la posizione selezionata si aggiorna dopo la conferma e l’annuncio. Sposta la chiave e batti sulla vite indicata. Il passaggio all’altra pelle resta manuale. L’avanzamento automatico è disabilitato per i file audio importati. Se il browser non fornisce la sintesi vocale resta disponibile la guida visiva.

## Controllo dell’ingresso

Il livello si aggiorna anche durante le indicazioni vocali. La dicitura "In ascolto" richiede campioni audio non nulli sul canale selezionato. Dopo la frase e la pausa anti-eco, l’app prova a riattivare il contesto audio se sospeso. In assenza prolungata di segnale prova una riapertura dello stesso ingresso senza ripetere l’annuncio. Se appare **Ripristina microfono**, verifica il canale e tocca il pulsante. Le misure confermate del giro rimangono disponibili. Il comportamento di Safari e degli accessori USB richiede una verifica su iPhone.

## Ascolto dopo una misura

Aprendo la libreria sonora si ferma l’acquisizione e si interrompe l’eventuale annuncio. La misura resta visibile. Per tornare alla batteria tocca **Avvia ascolto**. Il lettore Web Audio scarica solo gli esempi WAV dal sito e li decodifica in memoria. Se la barra avanza senza suono, **Non senti? Cambia lettore e riprova** ripete il suono con il lettore alternativo.
