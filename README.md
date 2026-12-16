# Marvel Tracker

Web app personale per seguire tutto l'universo Marvel: film e serie MCU, film Fox e Sony, serie live-action non MCU e animazione.

> **Stato attuale:** catalogo con **189 titoli usciti** più **9 annunciati** («In arrivo», vedi sotto): MCU completo (timeline ufficiale marvel.com), film Fox/Sony/altri studi, serie live-action fuori MCU e animazione (classica e recente, esclusa quella per bambini). **Fonti:** prima quelle ufficiali (marvel.com, pagine Disney+ Italia dei singoli titoli), poi fonti affidabili non ufficiali (it/en.wikipedia) solo dove le ufficiali non dicono nulla; se non coincidono vale Disney+. Restano **Da verificare** 5 titoli: le scene dopo i titoli di Hulk Vs., Planet Hulk e The Amazing Spider-Man 2 (nessuna fonte le descrive per intero), la scena dopo i titoli di Avengers: Doomsday (solo nelle sale Infinity Vision, per ora descritta da una sola fonte) e la posizione cronologica di Spider-Man: Brand New Day (non ancora nella timeline ufficiale di marvel.com). Per le serie la durata totale è una stima (episodi × durata media).

## Funzionalità

| Area | Cosa fa |
| --- | --- |
| **Home** | La prima pagina dopo l'accesso, **a tutta larghezza** (niente bande vuote ai lati). **Su PC è in 3 colonne**: a sinistra la scheda del profilo (avatar, nome, @tag, frase, visti, ore, riepilogo dei badge) e sotto **Amici** (richieste in arrivo e i primi amici; ricerca e lista complete sono nel Profilo); al centro gli universi (MCU su tutta la riga, poi 3 per riga su due righe); a destra Continua a guardare (in colonna), Preparazione, **Appena usciti** e **Da vedere**. Le colonne laterali si restringono un po' sulle finestre meno larghe e, se la colonna centrale è stretta, le porte piccole mostrano solo nome e barra (niente sottotitolo), così il testo non esce mai dal riquadro. **Su telefono e tablet** le parti vanno una sotto l'altra: avatar, nome, frase e quanto hai visto in tutto. Subito sotto, affiancati: **Continua a guardare** (al massimo **3 titoli**: serie iniziate e poi i prossimi da guardare; da telefono scorrono di lato con una barra sotto che mostra dove sei. Il **prossimo** titolo è secondo le preferenze di visione: il primo non visto **dopo l'ultimo visto** della lista; i titoli saltati più indietro non vengono riproposti) e **Preparazione**, con i giorni alla prossima uscita (cliccando si va alla pagina Preparazione). Sotto, le **porte degli universi**: un riquadro per ogni universo, con un colore diverso per ogni universo e un grande simbolo in filigrana (scudo di Cap, X degli X-Men, 4, ragno, scritta MARVEL, televisore, pellicola) (l'MCU su tutta la riga, gli altri in tante colonne quante ne stanno) con visti/totale; cliccando si apre il Catalogo su quell'universo. |
| **Catalogo** | L'elenco completo (prima era la Home), con universi, ordini e filtri qui sotto. All'accesso si apre con le preferenze di visione del Profilo (universo, ordine e tipi) |
| **Profilo** | Con **Modifica profilo** si apre una finestra a comparsa (si chiude con Fatto, la X, Esc o un clic fuori). Avatar (22 personaggi disegnati da noi in SVG: 16 eroi e 6 cattivi, in stile kawaii che «si affaccia dal bordo» con le manine, tratto disegnato a mano), nome, **tag utente `@nome`** (unico tra tutti gli utenti, per la futura community; modificabile), frase breve, personaggio preferito (se ha un percorso, cliccandolo si apre nel Catalogo), titolo preferito, preferenze di visione (universo, ordine e tipi da guardare — film, serie, animazione… — con cui si apre il Catalogo e si calcola il «prossimo»), **badge**, statistiche e backup. Tutto si salva da solo nell'account |
| **Universi** | Schede in cima al Catalogo: Tutto, MCU, X-Men (Fox), Fantastici 4 (Fox), Sony, Animazione. Si combinano con qualsiasi ordine; il cronologico si calcola dentro ogni universo |
| **Ordini di visione** | Uscita, cronologico (dentro ogni universo), per Fase/Saga, per personaggio e percorsi tematici. Cronologico: MCU dalla timeline ufficiale marvel.com; X-Men seguendo la storia (L'Inizio → Le origini → trilogia → L'immortale → Giorni di un futuro passato → Apocalisse → Dark Phoenix → Deadpool 1-2 → New Mutants → Logan); Sony una saga dopo l'altra (Raimi, Amazing, Venom e altri con Madame Web per primo, Spider-Verse); Serie TV per uscita con Agent Carter prima di Agents of S.H.I.E.L.D.; gli altri universi per anno di uscita. Liste `TIMELINE` e `UNI_ORDER` in [src/data/titles.ts](src/data/titles.ts) |
| **Voto** | Da 1 a 6 con le Gemme dell'Infinito; 6/6 = Guanto completo |
| **Tipi** | Film, Serie (TV), Animazione (ANI), Speciali (SPC, es. Licantropus), Corti One-Shot (ONE): la sigla compare nell'angolo della miniatura. I filtri per tipo sono a **scelta multipla** (es. Film + Serie, senza Corti) |
| **Episodi** | Per serie e animazione si spuntano i singoli episodi; nell'elenco un anello mostra la % vista, al 100% diventa la spunta |
| **Riassunti** | Sinossi senza spoiler + riassunto completo con spoiler (nascosto finché non lo sblocchi) + descrizione di ogni scena dopo i titoli. Testi scritti da Claude in italiano e inglese; il pulsante «Pagina ufficiale» apre la pagina Disney+ Italia con la sinossi ufficiale. **Stato:** tutti i 188 titoli hanno sinossi e riassunto completo (per Jeff il riassunto viene dalle descrizioni degli episodi sulla pagina ufficiale Disney+). Tutte le scene dopo i titoli scritte sono confermate (le ultime due, Speciale di Natale dei Guardiani e Thunderbolts*, il 23/11/2026). **Serie** (26/11/2026): il numero è il totale della stagione e ogni scena indica l'episodio, visibile anche senza sbloccare lo spoiler. Hanno scene WandaVision (4), Falcon and the Winter Soldier (2), Loki 1 e 2, What If…? 1 e 2, Hawkeye, Moon Knight, Ms. Marvel (2), She-Hulk (5), Echo, Ironheart, Daredevil: Rinascita 1, I Am Groot 1 e 2 e VisionQuest (2, nel finale); non ne hanno Secret Invasion, Agatha, Wonder Man, Daredevil: Rinascita 2, What If…? 3, Werewolf by Night e The Punisher: One Last Kill. Per i titoli 2025-2026 la trama viene da Wikipedia (en) |
| **Novità e Da vedere** | **«Nuovo»**: un titolo uscito da meno di 90 giorni ha l'etichetta azzurra «Nuovo» nel Catalogo e nella scheda, e compare in Home sotto **Appena usciti**. Le date di uscita in Italia sono in `RELEASE_DATES` ([src/data/meta.ts](src/data/meta.ts)), con la fonte di ognuna: quando esce un titolo basta aggiungere la sua data. **Da vedere**: nella scheda di un titolo non visto il pulsante con il segnalibro lo aggiunge (o lo toglie) dalla tua lista; segnarlo come visto lo toglie da solo. In Home ci sono i primi 4 della lista (dal più vecchio aggiunto) e «Tutta la lista» apre il Catalogo con il filtro **Da vedere** acceso, che si combina con universo, ordine e tipi. Nel Catalogo i titoli in lista hanno un segnalibro d'oro. La lista è salvata nell'account (campo `watch`) |
| **Collegamenti** | Cosa vedere prima, cosa viene dopo, scene post-credits, mappa visiva con frecce (anche verso i titoli annunciati: es. Endgame, Brand New Day, VisionQuest, I Fantastici 4 e Thunderbolts* -> Avengers: Doomsday) |
| **Riedizioni** | Nella scheda del film, sotto le scene dopo i titoli, il blocco **Riedizione** con le scene nuove uscite al cinema (spoiler nascosti), separate dai **cambiamenti nel film**. Oggi: **Avengers: Endgame Encore** (25/09/2026: 2 scene dopo i titoli + 2 cambi al finale, divise come BGR; CBR le conta come 4 scene) e **Spider-Man: [Brand New] Brand New Day** (04/12/2026: 2 scene nuove + la scena ripristinata con Claire Temple). Il numero di scene del film resta quello della prima uscita. Testi nel campo `re` dei testi ([src/data/texts/types.ts](src/data/texts/types.ts)) |
| **Titoli annunciati** | Raccolti il 06/12/2026 (esclusa l'animazione per bambini): Avengers: Doomsday (uscito il 16/12/2026 in Italia: ora è un titolo normale, con sinossi, trama, 149 minuti e la scena dopo i titoli), Il vostro amichevole Spider-Man di quartiere 2 (13/01/2027), Daredevil: Rinascita 3 (marzo 2027), Spider-Man: Beyond the Spider-Verse (18/06/2027, Miles Morales), Marvel Zombies: The Winter Soldier (ottobre 2027), Avengers: Secret Wars (dicembre 2027), X-Men '97 3 (2027), X-Men (05/05/2028), Ghost Rider (28/07/2028), Black Panther 3 (15/12/2028). Sono titoli del catalogo con il campo `out` (data di uscita) e `approx` (`"m"` = si sa solo il mese, `"y"` = solo l'anno) in [src/data/titles.ts](src/data/titles.ts). Finché la data non arriva hanno l'etichetta tratteggiata **In arrivo** (nelle righe del Catalogo sta nella seconda riga con la data corta, così da telefono non viene tagliata insieme ai titoli lunghi; al posto del pulsante "visto" c'è un cerchio tratteggiato): compaiono nel Catalogo (in "Fase" quelli senza Fase ufficiale vanno nel gruppo **Annunciati**), nella ricerca e con scheda e collegamenti, ma non si possono segnare come visti né votare e non contano in statistiche, badge e "prossimo da guardare" (`DATA` = usciti, `SOON` = annunciati, `ALL` = tutti). Il giorno dell'uscita diventano titoli normali da soli (dalla mezzanotte, nel fuso del dispositivo; se la pagina è aperta a mezzanotte si ricarica da sola, vedi [src/release.ts](src/release.ts)). Appena usciti la durata resta nascosta finché non è nota (`min: 0`) e la scheda dice «scene post-credits non ancora note» invece di «nessuna scena». Restano fuori Zodiac e Nova (annunciati senza data affidabile) |
| **Preparazione** | Prossime uscite (i titoli annunciati, dalla più vicina) con conto alla rovescia (non per quelle di cui si sa solo l'anno), link alla scheda, lista **ufficiale** (Disney+) con tempo mancante, nessuna proposta nostra. Le liste sono in `PREP_LISTS` ([src/data/meta.ts](src/data/meta.ts)); oggi c'è solo quella di Doomsday |
| **Badge** | Nel Profilo, divisi in **tendine** per gruppo (chiuse all'inizio; nell'intestazione badge conquistati, livelli e barra di completamento): 61 traguardi a **3 livelli** (Bronzo, Argento, Oro), ognuno con un disegno kawaii a tema (popcorn, clessidra, Gemme, scudo di Cap, shawarma…; per i percorsi l'avatar del personaggio). Gruppi: Traguardi (titoli, ore, episodi), MCU (ogni Fase, le due Saghe, Avengers, pronto per la prossima uscita), Universi (esploratore, un badge per universo, Defenders), Percorsi dei personaggi, Modo di guardare (cronologico, scene dopo i titoli, voti, titoli di prima del 2000, serie finite, animazione) e Segreti («???» finché non li scopri). I badge di completamento hanno come soglie un terzo, due terzi e tutto. Calcoli in [src/badges.ts](src/badges.ts), disegni in [src/data/badgeArt.ts](src/data/badgeArt.ts) |
| **Amici** | Solo «amici» (niente seguiti/follower): nel **Profilo** cerchi una persona per **@tag**, le mandi una richiesta e lei la accetta o la rifiuta; puoi ritirare una richiesta o togliere un'amicizia. Cliccando un amico si apre la sua pagina (`#/u/<tag>`) con avatar, nome, frase, titoli visti, ore, badge, cosa sta guardando e i suoi voti. Prima di diventare amici si vedono solo avatar, nome e @tag. Logica in [src/friends.ts](src/friends.ts), pagine in [src/components/Friends.tsx](src/components/Friends.tsx) |
| **Statistiche** | Nel Profilo: completamento, ore viste, media voti e titolo col voto più alto su tutto il catalogo; dettaglio per universo, Fase, tipo e voti |
| **Condividi e invita** | Nel **Profilo**, «Condividi i miei numeri» crea un'immagine 1080×1350 (avatar, nome, @tag, titoli visti, ore, badge e una barra per universo): da telefono si apre il menu di condivisione (storie, WhatsApp…), da PC si scarica. Negli **Amici**, «Invita amici» condivide o copia il link `…/#/u/<tag>`: chi lo apre vede la tua pagina e può chiederti l'amicizia; se deve prima registrarsi, la pagina di accesso dice chi l'ha invitato e dopo l'accesso si apre la tua pagina. Tutto in [src/share.ts](src/share.ts), disegnato nel browser (nessun servizio esterno) |
| **Sicurezza della community** | Dalla pagina di una persona: **Blocca** (toglie l'amicizia e le impedisce di mandarti richieste; sparisce dalla tua ricerca; si sblocca dal Profilo) e **Segnala** (motivo + nota facoltativa). Le segnalazioni le leggi solo tu dalla dashboard di Supabase (Table Editor → `reports`). @tag, nome e frase del profilo non accettano **parole offensive** (italiano e inglese, anche scritte con numeri al posto delle lettere): filtro in [src/moderation.ts](src/moderation.ts) |
| **Privacy e note legali** | Pagina **Privacy e condizioni d'uso** (`#/privacy`, si apre anche senza account) con quali dati teniamo, chi li vede, diritti, età minima (14 anni) e regole della community; per registrarsi va spuntata la casella «ho almeno 14 anni e ho letto la Privacy». In fondo a ogni pagina c'è la nota «progetto di fan non ufficiale, non affiliato a Marvel o Disney». **Elimina account** in fondo al Profilo (bisogna scrivere ELIMINA): cancella per sempre account, progressi, tag, amicizie e blocchi. Email di contatto, indirizzo del sito ed età minima sono in [src/config.ts](src/config.ts). I **font** sono inclusi nell'app (pacchetti `@fontsource`), così il browser non contatta Google. Testi in [src/components/Legal.tsx](src/components/Legal.tsx) |
| **Locandine** | Le miniature mostrano la locandina ufficiale presa da **TMDB** (The Movie Database), in italiano o in inglese secondo la lingua scelta; per le serie divise in stagioni, quella della stagione. Se un titolo non ha locandina (o l'immagine non si carica) resta la miniatura colorata con la sigla. Le immagini si caricano da `image.tmdb.org`, noi non le ospitiamo. Per aggiornarle (nuovi titoli, e comunque **almeno ogni 6 mesi** come chiedono le condizioni di TMDB): metti il token di TMDB in `.env.local` (`TMDB_TOKEN=…`, il file non va su GitHub) e lancia `node scripts/tmdb-posters.mjs`, che riscrive [src/data/posters.ts](src/data/posters.ts) e mette in `scripts/tmdb-report.txt` gli abbinamenti da ricontrollare; quelli sbagliati si correggono in `FORCE` dentro lo script. Uso gratuito e non commerciale: logo TMDB e frase di attribuzione sono nella Privacy (sezione Crediti) |
| **Guida di benvenuto** | Al primo accesso una finestra con 3 schede (scegli universo e ordine · segna e vota · amici e badge), sfogliabili con Avanti/Indietro, i pallini o le frecce; «Salta» o Esc la chiudono. Non riappare (il profilo ricorda `introDone`, su tutti i dispositivi); nel Profilo «Rivedi la guida» la riapre. In [src/components/Welcome.tsx](src/components/Welcome.tsx) |
| **Titolo preferito** | In «Modifica profilo» si sceglie con una ricerca (titolo italiano o originale) oppure aprendo gli universi a tendina, con le locandine: [src/components/TitlePicker.tsx](src/components/TitlePicker.tsx) |
| **Tema chiaro / scuro** | Pulsante sole/luna accanto a IT/EN (barra in alto, pagina di accesso, Privacy) per passare al volo da scuro a chiaro; nel **Profilo → Preferenze di visione** la scelta completa: Automatico (segue il telefono o il PC), Chiaro, Scuro. Vale per il dispositivo ed è salvata nel browser. Le miniature e le porte degli universi restano scure anche nel tema chiaro (sono "locandine"). Logica in [src/theme.ts](src/theme.ts), colori come variabili CSS in `:root` e `:root[data-theme="light"]` di [src/styles.css](src/styles.css) |
| **Anteprima dei link** | Quando si condivide l'indirizzo del sito (WhatsApp, Telegram, social) compare un'immagine (muro inclinato delle copertine colorate dell'app, con le sigle dei titoli, e al centro il riquadro con logo e frase «Il tuo multiverso Marvel, in tasca») e una descrizione: tag `og:` in [index.html](index.html), immagine in `public/og.jpg` (1200×630). Non contiene locandine di TMDB (nel sito non ne salviamo nessuna) |
| **Account** | Accesso **obbligatorio** con email e password (Supabase). Chiunque può registrarsi; ognuno vede solo i propri dati. C'è «Password dimenticata?» con link via email. Dietro il riquadro di accesso scorre piano un **muro di locandine** inclinato (fermo se il sistema chiede meno animazioni), coperto da un velo del colore del tema: elenco dei titoli in `WALL_ROWS` in [src/components/Auth.tsx](src/components/Auth.tsx) |
| **Salvataggio** | Automatico **nell'account**: i dati ti seguono su telefono e PC. Una copia resta nel browser, così se manca la connessione non si perde niente (viene inviata appena torna). L'anello intorno all'avatar in alto mostra lo stato: grigio = salvato, oro = salvataggio, rosso = non salvato. Backup (nel Profilo) esportabile/importabile in `.json`, profilo compreso |
| **Lingue** | Italiano e inglese. La lingua resta **per dispositivo** (non va nell'account); la prima volta si usa quella del browser |

**Stile:** "Stark Industries": grafite scura, oro come accento, rosso solo per avvisi e spoiler. **Logo:** il reattore arc di Iron Man (anello d'oro, bobine di rame, nucleo azzurro che pulsa piano), disegnato in SVG in [src/components/ArcReactor.tsx](src/components/ArcReactor.tsx); lo stesso disegno, semplificato, è l'icona della scheda del browser. Funziona su telefono e su PC.

**Navigazione:** barra in alto con **Home | Catalogo | Preparazione**, ricerca (scorciatoia `/`; da telefono occupa una riga intera), lingua e **avatar** (menu con Profilo, stato del salvataggio ed Esci). La **scheda** di un titolo si apre solo cliccando un titolo o dalla ricerca, e ha il pulsante **← Indietro** (torna alla pagina da cui sei arrivato; se hai aperto la scheda da un link, va alla Home). Indirizzi: `#/` Home, `#/catalog` Catalogo, `#/prep` Preparazione, `#/profile` Profilo, `#/t/<id>` scheda, `#/u/<tag>` pagina di un amico.

**Fonti:** date, ordini e sinossi solo da fonti ufficiali (marvel.com, Disney+, Marvel Studios). I riassunti completi sono scritti a parte e possono usare fonti secondarie.

## Come avviare l'app

Serve [Node.js](https://nodejs.org/) (versione LTS). Su Windows: `winget install OpenJS.NodeJS.LTS`, poi riavvia VS Code e verifica con `node -v`.

```bash
npm install     # installa le dipendenze (solo la prima volta)
npm run dev     # avvia l'app: apri l'indirizzo che compare (di solito http://localhost:5173)
npm run build   # crea la versione pronta da pubblicare nella cartella dist/
npm run lint    # controlla il codice
```

> **Errore "running scripts is disabled on this system" in PowerShell?** Usa `npm.cmd run dev`, oppure abilita gli script una volta per sempre (solo per il tuo utente) con `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, oppure usa il terminale Command Prompt o Git Bash in VS Code.

I tuoi dati (visti, voti, episodi e profilo) sono salvati nel tuo account. L'app parla solo con il **backend** (cartella [worker/](worker/), vedi «Backend» più sotto), che a sua volta parla con Supabase. Per avviare l'app in locale serve l'indirizzo del backend in `.env.local` (vedi sotto); senza, l'app mostra una pagina che spiega cosa manca.

## Account e Supabase (da fare una volta)

L'app usa [Supabase](https://supabase.com) (piano gratuito) per gli account e per salvare i dati. I passaggi da fare a mano:

1. **Crea il progetto** su supabase.com → New project.
2. **Crea le tabelle**: SQL Editor → New query → incolla tutto [supabase/schema.sql](supabase/schema.sql) → Run. Crea la tabella `progress` (una riga per utente) con le regole che permettono a ognuno di leggere e scrivere **solo i propri dati**, la tabella `handles` per i **tag utente** (`@nome`, con nome e avatar accanto per la ricerca amici): il tag è unico, tutti gli utenti collegati possono leggere i tag ma ognuno modifica solo il proprio; la tabella `friendships` per le **amicizie** (richiesta → accettata) e la regola che permette agli **amici** di leggere i tuoi dati (solo lettura, solo se l'amicizia è accettata). Agli utenti vengono dati solo i permessi che l'app usa (niente `TRUNCATE`, `TRIGGER`, `REFERENCES`, che Supabase dà di suo); i visitatori non collegati non possono leggere nessuna tabella, e lo schema `auth` (email e password cifrate) non è raggiungibile dall'API. Il file si può rieseguire senza problemi: se avevi già creato le tabelle, rieseguilo per aggiungere quelle nuove (ogni volta che il file cambia).
3. **Indirizzi consentiti**: Authentication → URL Configuration
   - *Site URL*: `https://marveltracker.com` (**senza** la `/` finale: i modelli delle email aggiungono già `/?token_hash=…`, altrimenti il link diventa `marveltracker.com//?…`; l'app regge anche quello, ma è meglio evitarlo)
   - *Redirect URLs*: aggiungi `https://marveltracker.com/**`, `https://gaialongoo.github.io/marvel_tracking/**` (vecchio indirizzo) e `http://localhost:5173/**`
   Servono per i link nelle email (conferma dell'account e nuova password): `{{ .SiteURL }}` nei modelli delle email è il *Site URL*.
4. **Password**: Authentication → Sign In / Providers → Email: lascia attivi «Enable sign ups» e «Confirm email», e porta la lunghezza minima della password a **8** (l'app chiede almeno 8 caratteri).
5. **Chiave per il backend**: *Project URL* e *Publishable key* (Project Settings → API Keys) vanno **solo** nei segreti del backend (vedi «Backend»), mai nel sito.
6. **Indirizzo del backend nel sito**: copia [.env.example](.env.example) come `.env.local` (in locale `VITE_API_URL=http://localhost:8787`). Per GitHub Pages: GitHub → Settings → Secrets and variables → Actions → scheda **Variables** → `VITE_API_URL` = `https://api.marveltracker.com` (le vecchie `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` non servono più: cancellale).

## Backend (Cloudflare Worker, cartella `worker/`)

Il sito non parla più con Supabase: chiama solo `https://api.marveltracker.com` ([worker/src/index.ts](worker/src/index.ts)). Così dal browser **non si vedono** né l'indirizzo né la chiave di Supabase, né i nomi delle tabelle.
- **Indirizzi**: `/login`, `/signup`, `/reset`, `/verify` (link delle email), `/me`, `/password`, `/logout`, `/account` (elimina), `/data` (i miei dati), `/handle`, `/handle/check`, `/card`, `/search`, `/people/<tag>`, `/friends`, `/friends/<id>/request|accept|data`, `/blocks/<id>`, `/reports`. Il backend controlla il formato di tutto (id, @tag, motivi delle segnalazioni, dimensione dei dati).
- **Sessione**: sta in due cookie `httpOnly` (`mt_s`, `mt_r`) che il JavaScript della pagina non può leggere; il backend rinnova il token da solo quando scade. Uscendo, i cookie vengono cancellati.
- **Sicurezza**: risponde solo a `marveltracker.com` (e `localhost:5173` per le prove; elenco in `ALLOWED_ORIGINS` di [worker/wrangler.toml](worker/wrangler.toml)); le richieste che modificano qualcosa devono essere JSON; parla con Supabase **come l'utente**, quindi le regole RLS di `schema.sql` restano attive come seconda barriera. L'IP di chi usa il sito viene passato a Supabase, così i limiti anti-abuso restano per persona.
- **Pubblicarlo** (dalla cartella `worker/`): `npm install`, `npx wrangler login` (una volta, apre il browser su Cloudflare), poi `npx wrangler secret put SUPABASE_URL` e `npx wrangler secret put SUPABASE_KEY` (incolla i valori quando li chiede), infine `npx wrangler deploy`. L'indirizzo `api.marveltracker.com` lo crea Cloudflare da solo (dominio sullo stesso account). Piano gratuito: 100.000 richieste al giorno.
- **Supabase sempre sveglio**: sul piano gratuito Supabase mette in pausa il progetto dopo 7 giorni con poche richieste. Per evitarlo il Worker, ogni giorno alle 6:00 UTC (`[triggers]` in [worker/wrangler.toml](worker/wrangler.toml)), chiama la funzione `keep_alive` di [supabase/schema.sql](supabase/schema.sql), che risponde solo `1` senza toccare nessuna tabella. Se va in pausa lo stesso (arriva un'email da Supabase), si riattiva dalla dashboard con **Resume project** entro un anno. Gli eventuali errori si vedono nei log del Worker su Cloudflare.
- **Provarlo in locale**: copia `worker/.dev.vars.example` come `worker/.dev.vars` con i valori di Supabase, poi `npm run dev` in `worker/` (porta 8787) e `npm run dev` nella cartella principale.
- **Link delle email**: i modelli in [supabase/email/](supabase/email/) portano a `https://marveltracker.com/?token_hash=…&type=email` (conferma) o `type=recovery` (nuova password); l'app manda il codice al backend (`/verify`), che apre la sessione. Funzionano in **qualunque browser**, non solo in quello in cui sono stati chiesti. Vanno reincollati in Supabase → Authentication → Emails → Templates quando cambiano.

**Email (configurate il 26/11/2026):**
- **Ricevere**: `info@marveltracker.com` è inoltrata alla Gmail con Cloudflare Email Routing (Cloudflare → Email → Instradamento email). È il contatto mostrato nella Privacy (`CONTACT_EMAIL` in [src/config.ts](src/config.ts)).
- **Inviare**: le email dell'accesso (conferma account, password dimenticata) partono da `Marvel Tracker <noreply@marveltracker.com>` tramite **Resend** (regione Irlanda). Record DNS su Cloudflare: DKIM `resend._domainkey`, `send` e `rsend` (aggiunti con «Auto configure» di Resend) e DMARC `_dmarc` = `v=DMARC1; p=none;`.
- **Supabase** → Authentication → Emails → SMTP Settings: host `smtp.resend.com`, porta `465`, utente `resend`, password = chiave API di Resend (permesso «Sending access», solo nel pannello di Supabase, mai nel codice). Rate limit delle email alzato a 100/ora (Authentication → Rate Limits). Piano gratuito di Resend: 100 email al giorno, 3.000 al mese.
- **Anti-bot (Cloudflare Turnstile)**: accesso, registrazione e «password dimenticata» passano dal controllo di Cloudflare ([src/components/Turnstile.tsx](src/components/Turnstile.tsx)), così nessun programma può creare account a raffica chiamando direttamente Supabase. La chiave pubblica («Site Key») sta in `TURNSTILE_SITE_KEY` in [src/config.ts](src/config.ts) (vuota = controllo spento); la chiave segreta va solo in Supabase → Authentication → Attack Protection → Enable Captcha protection (provider Turnstile). Ordine giusto: prima la chiave pubblica online, poi l'interruttore su Supabase, altrimenti nessuno riesce più ad accedere.
- Password minima: 8 caratteri (Authentication → Sign In / Providers → Email), la stessa regola che controlla l'app.
- **Testi delle email**: in italiano con lo stile dell'app, in [supabase/email/](supabase/email/) (`confirm.html` per «Confirm signup», `reset.html` per «Reset password»; l'oggetto è scritto in cima a ogni file). Si incollano in Supabase → Authentication → Emails → Templates. Il logo arriva da `https://marveltracker.com/email-logo.png` ([public/email-logo.png](public/email-logo.png)), quindi deve essere già online.

**Come funziona il salvataggio** ([src/store.ts](src/store.ts)):
- dopo l'accesso i dati vengono scaricati dall'account; ogni modifica si vede subito e parte verso l'account dopo meno di un secondo;
- tornando sull'app (cambio scheda o finestra) i dati vengono riletti, così si vedono le modifiche fatte su un altro dispositivo. Se modifichi la stessa cosa su due dispositivi nello stesso momento vale l'ultimo salvataggio;
- **dati di prima degli account**: se nel browser ci sono visti e voti salvati prima, dopo l'accesso una finestra chiede se *unirli* (visti ed episodi si sommano, per i voti diversi vince l'account), *tenere quelli del browser* o *tenere quelli dell'account*. Dopo la scelta i dati del browser vengono cancellati;
- il **profilo** sta nella stessa riga dei visti (campo `profile` dentro `data`), come il contatore `back` del badge «Ritorno al passato» (quante volte hai visto un titolo uscito prima dell'ultimo che avevi già visto);
- il **tag utente** invece sta nella tabella `handles` ([src/handle.ts](src/handle.ts)), perché solo il database può garantire che sia unico. Nella finestra «Modifica profilo» l'app controlla mentre scrivi se il tag è libero e lo salva col pulsante;
- uscendo dall'account (avatar in alto a destra → Esci) la copia nel browser viene cancellata, così su un PC condiviso non resta niente;
- i link nelle email (conferma, nuova password) funzionano in qualunque browser: li verifica il backend;
- se un link dell'email non funziona (scaduto o già usato) la pagina di accesso lo dice e spiega cosa fare, invece di tornare muta all'accesso;
- **password**: il controllo degli 8 caratteri lo fa l'app (con il contatore sotto il campo, es. «Almeno 8 caratteri · 5/8»), non il browser; se la nuova password è uguale alla vecchia compare un messaggio apposta;
- **«Manda il link»** dopo un invio resta bloccato 60 secondi con il conto alla rovescia: Supabase permette poche email (con il servizio email gratuito sono pochissime all'ora), e un secondo invio troppo vicino verrebbe rifiutato.

## Avatar, badge e porte degli universi

- **Avatar** ([src/data/avatars.ts](src/data/avatars.ts)): disegni SVG nostri. Testa larga con contorno nero spesso, colori piatti, manine appoggiate a una linea e un dettaglio del personaggio che spunta (scudo, Mjolnir, artigli, Guanto…). Un filtro SVG (`feTurbulence` + `feDisplacementMap`) fa tremare appena le linee, come un tratto a pennarello.
- **Badge** ([src/data/badgeArt.ts](src/data/badgeArt.ts)): icone nello stesso stile degli avatar (contorno nero, colori piatti, faccine) dentro una medaglia rotonda; l'anello è di bronzo, argento o oro secondo il livello, grigio se il badge non è ancora conquistato.
- **Porte della Home** ([src/data/universeArt.ts](src/data/universeArt.ts), usati anche dai badge degli universi): un colore per universo (rosso, blu, verde acqua, magenta, arancio, verde, viola) + simbolo in filigrana disegnato da noi, preso da un oggetto, un personaggio o il segno più noto dell'universo (la X degli X-Men, la scritta MARVEL per gli altri film).
- [docs/prompt-immagini.md](docs/prompt-immagini.md) e [scripts/ottimizza-immagini.py](scripts/ottimizza-immagini.py) servivano per le immagini generate: per ora l'app non le usa.

## Struttura del progetto

```text
marvel_tracker/
├── src/
│   ├── main.tsx            ← punto di ingresso
│   ├── release.ts          ← ricarica la pagina a mezzanotte del giorno di uscita di un titolo
│   ├── App.tsx             ← barra + pagina attiva
│   ├── styles.css          ← tutti gli stili
│   ├── types.ts            ← forma dei dati (Title, SavedData…)
│   ├── store.ts            ← dati personali: salvataggio nell'account + azioni
│   ├── auth.ts             ← accesso, registrazione, uscita, recupero password
│   ├── api.ts              ← collegamento al backend (legge VITE_API_URL da .env.local)
│   ├── router.ts           ← navigazione con #/…
│   ├── i18n.ts             ← testi IT/EN
│   ├── homeState.ts        ← scelte del Catalogo (universo, ordine…) e costruzione dei gruppi dell'elenco
│   ├── badges.ts           ← regole e livelli dei badge
│   ├── handle.ts           ← tag utente @nome (tabella "handles" su Supabase)
│   ├── friends.ts          ← amici: ricerca per @tag, richieste, blocchi, segnalazioni, dati degli amici
│   ├── share.ts            ← immagine da condividere e link di invito
│   ├── theme.ts            ← tema chiaro/scuro/automatico (salvato sul dispositivo)
│   ├── moderation.ts       ← filtro delle parole offensive (tag, nome, frase)
│   ├── config.ts           ← indirizzo del sito, email di contatto, età minima
│   ├── hooks.ts, utils.ts, toast.ts
│   ├── data/
│   │   ├── titles.ts       ← CATALOGO dei titoli (fonti in cima al file)
│   │   ├── avatars.ts      ← avatar del profilo (disegni SVG)
│   │   ├── badgeArt.ts     ← disegni dei badge
│   │   ├── universeArt.ts  ← colori e simboli degli universi (porte della Home, badge)
│   │   ├── collections.ts  ← liste Disney+ (pronte, per ora NON mostrate nell'app)
│   │   ├── disneyLinks.ts  ← indirizzi delle pagine ufficiali Disney+ Italia
│   │   ├── texts/          ← sinossi, riassunti e scene dopo i titoli (un file per blocco)
│   │   └── meta.ts         ← universi, percorsi, liste di preparazione, Gemme
│   └── components/         ← TopBar, ArcReactor (logo), Legal (Privacy e piè di pagina), Home (bacheca), Catalog, Profile, Badges, Friends, Avatar, Detail, Prep, Auth (accesso e menu account), ConnectionMap, Gem…
├── scripts/ottimizza-immagini.py ← prepara le immagini generate
├── docs/prompt-immagini.md ← testi per generare le immagini
├── scripts/tmdb-posters.mjs ← cerca le locandine su TMDB e scrive src/data/posters.ts (da lanciare a mano)
├── worker/                 ← BACKEND (Cloudflare Worker): src/index.ts, wrangler.toml
├── supabase/schema.sql     ← tabelle (progress, handles, friendships, blocks, reports), funzione per eliminare l'account e regole di sicurezza da eseguire su Supabase
├── .env.example            ← modello per .env.local (indirizzo del backend)
├── prototype/design.html   ← prototipo HTML (riferimento del design)
├── index.html              ← pagina di ingresso
└── vite.config.ts          ← configurazione (base relativa per GitHub Pages)
```

## Prototipo

`prototype/design.html` è il prototipo da cui è nata l'app: si apre con doppio clic, senza installare niente. Resta come riferimento del design.

## Convenzioni

- Tutto il codice è **commentato** (in italiano).
- Questo README viene **aggiornato a ogni modifica** rilevante.

## Pubblicazione online (GitHub Pages)

**Dominio:** `marveltracker.com`, comprato su Cloudflare. Record DNS (tutti «Solo DNS», nuvola grigia): quattro `A` su `@` verso `185.199.108.153`, `.109.153`, `.110.153`, `.111.153` e `CNAME` `www` -> `gaialongoo.github.io`. Su GitHub: Settings → Pages → Custom domain = `marveltracker.com`, con «Enforce HTTPS». Il vecchio indirizzo gaialongoo.github.io/marvel_tracking porta al dominio da solo.

L'app è online su **https://marveltracker.com** (dominio comprato su Cloudflare e collegato a GitHub Pages; il vecchio indirizzo gaialongoo.github.io/marvel_tracking porta lì in automatico) e si apre anche dal telefono.
- A ogni push su `main`, il flusso `.github/workflows/deploy.yml` compila l'app e pubblica la cartella `dist`.
- Va fatto **una volta sola**: su GitHub, Settings → Pages → Build and deployment → Source = **GitHub Actions**. Con "Deploy from a branch" GitHub pubblica i file sorgente e la pagina resta bianca.
- Il flusso legge `VITE_API_URL` dalle Variables del repo (vedi «Account e Supabase», punto 6): senza, il sito pubblicato mostra la pagina «Collegamento all'account da configurare». Il backend si pubblica a parte (vedi «Backend»): **prima** il backend, **poi** il push del sito.
- Con l'account, «visto» e voti sono gli stessi su telefono e PC.
