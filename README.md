# GTA San Andreas Ultimate Edition

**Italiano** | [English](README.en.md)

Un modpack per GTA San Andreas PC con il suo launcher: 66 mod già ottimizzate per stare insieme, installate nell'ordine giusto. Converte da solo il gioco alla versione 1.0 e non tocca l'originale.

**Progetto dei fan, gratuito e non ufficiale.** Non è affiliato né approvato da Rockstar Games o Take-Two Interactive.

**[Vai al sito](https://onlyg4bb0.github.io/gta-san-andreas-ultimate-edition/)**

![Il launcher](docs/img/launcher1.webp)

## Come si usa

1. Scarica `San-Andreas-Ultimate-Edition.exe` dalla pagina [Releases](../../releases/latest).
2. Indica dove si trova il tuo gioco. L'originale non viene modificato.
3. Scarica le mod: il launcher apre la pagina di ogni autore e riconosce i file appena li salvi.
4. Premi **Installa**.

Il launcher parla italiano, inglese, francese, tedesco e spagnolo. Parte nella lingua di Windows e si cambia in alto a destra.

## Requisiti

| | Minimi (stimati) | Consigliati (provati) |
|---|---|---|
| Sistema | Windows 10 a 64 bit, versione 1903 o successiva | Windows 11 a 64 bit |
| Processore | Intel Core i5-8400 o AMD Ryzen 5 2600 | AMD Ryzen 5 5600X |
| Scheda video | NVIDIA GTX 1060 da 6 GB o AMD RX 580 da 8 GB | NVIDIA RTX 3060 da 12 GB |
| Memoria | 8 GB | 16 GB |
| Disco | 13 GB liberi, più 2,5 GB per i download | Gli stessi, ma su SSD |
| Profilo | Fluida, 1920×1080 | Ultimate, 1920×1080 |
| Cosa aspettarsi | Circa 30 fps | 59,6 fps di media misurati |

Serve GTA San Andreas originale per PC, non la Definitive Edition, già installato. È stato provato con la copia del Rockstar Games Launcher.

I consigliati sono il computer su cui è stato misurato tutto. I minimi sono una stima basata su quelle misure e non sono ancora stati provati. Le schede video integrate nel processore sono sconsigliate.

## Cosa contiene questo repository

Il sito, i crediti, le licenze e il certificato pubblico con cui è firmato il launcher. Il codice sorgente non è pubblico.

Il launcher non contiene file del gioco né mod di altri. Le illustrazioni che mostra vengono lette dalla copia del gioco di chi lo usa.

## Controlla che sia l'originale

Il launcher è firmato digitalmente da **OnlyG4BB0**, con marca temporale DigiCert. Scaricalo solo da qui o dal sito.

- Clic destro sul file, Proprietà, scheda Firme digitali: deve comparire OnlyG4BB0.
- Impronta del certificato: `4527AD68C36B9D8800A20DC596CA1E8BDF4CE863`
- SHA-256 della versione 1.3.0: `eba271a32f4bfb3f956012214f200f775c94ef23a1c14c25c0030c7899f66518`
- Dalla 1.2.0 il launcher avvisa quando esce una versione nuova e si aggiorna da solo premendo Aggiorna. Accetta solo file firmati da OnlyG4BB0. Il controllo si spegne dalle Impostazioni.

Se qualcuno modifica il file, il launcher se ne accorge e avvisa. La firma è autoprodotta: Windows non conosce ancora l'autore e al primo avvio chiede conferma.

## La mod della casa

Oltre alle mod degli altri autori, l'edizione ne ha una sua, di OnlyG4BB0, in due parti che si spengono separatamente dalla pagina Mod:

- **Schermate Ultimate Edition**: i caricamenti mostrano la nostra scritta e i testi del gioco sono più nitidi.
- **Menu Ultimate Edition**: menu principale e di pausa rifatti, con le illustrazioni a tutto schermo. Segue la lingua scelta nel gioco.

Le immagini vengono create sul tuo PC a partire da quelle della tua copia del gioco: non le distribuiamo noi.

## Texture HD

Dalla pagina Texture HD il launcher ingrandisce fino a quattro volte le texture della mappa e degli interni, con l'intelligenza artificiale e **sul PC di chi lo usa**. Le immagini nascono dalla sua copia del gioco: qui e nel sito non ce n'è nessuna da scaricare.

| | Completa | Veloce |
|---|---|---|
| Cosa migliora | Tutta la mappa e gli interni | Le texture che coprono più mappa, come strade e muri |
| Tempo con una RTX 3060 | Circa un'ora | Circa un quarto d'ora |
| Spazio libero | 17 GB, poi ne occupa 9 | 7 GB |

Il lavoro si può interrompere e riprendere, e le texture si tolgono dalla stessa pagina. Serve una scheda video con almeno 4 GB di memoria. L'IA è [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN): il launcher la scarica dalla sua pagina ufficiale e ne controlla l'impronta. Colori, grana e trasparenze originali vengono rimessi dal nostro procedimento.

## Le ottimizzazioni

| Intervento | Effetto |
|---|---|
| Car Impact non controlla più un file a ogni fotogramma | Circa 3,7 ms in meno per fotogramma |
| Proper Shaders usa il colore dell'orizzonte del fotogramma precedente | Elimina la causa principale degli scatti |
| Zoom fisso in auto | La visuale non si allontana più in velocità |
| Folla, ombre ed erba regolate | Meno lavoro per il processore |

La correzione di Proper Shaders modifica 51 byte sul PC di chi installa, solo se la versione è quella prevista, e si può spegnere dalle impostazioni.

Misure su Ryzen 5 5600X e RTX 3060 a 1080p: da 53,4 a 59,6 fps di media, da 142 a 5 scatti oltre 33 ms, in due partite libere di circa due minuti. Le [registrazioni complete](https://onlyg4bb0.github.io/gta-san-andreas-ultimate-edition/dati.html) sono pubbliche e firmate.

## Problemi noti

- Il gioco dà un errore quando si esce. Non tocca i salvataggi.
- A ogni avvio compare la finestra di fastman92 limit adjuster: va chiusa.
- La missione Stowaway può chiudere il gioco.
- VehDeform può essere instabile negli incidenti: si spegne dalla pagina Mod.
- Quando un autore aggiorna la sua mod, il launcher la segnala come diversa da quella provata. Puoi usarla con "Cerca versioni più recenti", ma alcune correzioni potrebbero non applicarsi.

## Crediti e licenza

Gli autori delle mod sono in [CREDITI.md](CREDITI.md). © 2026 OnlyG4BB0, tutti i diritti riservati su launcher e sito: puoi usarli gratis, non copiarli, modificarli o ripubblicarli. Le condizioni complete sono in [LICENSE](LICENSE). 7-Zip è incluso con licenza GNU LGPL ([testo](licenze/7-Zip.txt)).

Grand Theft Auto e San Andreas sono marchi dei rispettivi proprietari.
