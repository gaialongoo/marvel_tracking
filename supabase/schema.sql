-- ============================================================================
-- MARVEL TRACKER — tabella dei dati personali su Supabase
-- Da eseguire UNA VOLTA: dashboard Supabase → SQL Editor → New query →
-- incolla tutto questo file → Run.
--
-- Una riga per utente: dentro "data" c'è lo stesso oggetto che l'app salvava
-- nel browser ({ seen, rating, eps, profile }; profile = avatar, nome, preferiti…
-- è facoltativo e non richiede colonne in più). Le regole RLS (Row Level Security)
-- fanno sì che ogni utente possa leggere e scrivere SOLO la propria riga.
-- ============================================================================

create table if not exists public.progress (
  -- id dell'utente (lo stesso di auth.users); se l'account viene cancellato
  -- spariscono anche i suoi dati
  user_id    uuid primary key references auth.users (id) on delete cascade,
  -- visti, voti ed episodi
  data       jsonb not null default '{"seen":{},"rating":{},"eps":{}}'::jsonb,
  -- ultimo salvataggio (utile per controllare dalla dashboard)
  updated_at timestamptz not null default now()
);

-- Attiva la protezione per riga: senza regole nessuno vede niente
alter table public.progress enable row level security;

-- Permessi sulla tabella: SOLO agli utenti che hanno fatto l'accesso
-- (i visitatori anonimi, ruolo "anon", non possono nemmeno leggerla).
-- Nei progetti Supabase recenti non vengono dati in automatico.
-- Prima tolgo TUTTO anche agli utenti collegati: Supabase di suo dà anche
-- TRUNCATE (svuota la tabella ignorando le regole RLS), TRIGGER e REFERENCES,
-- che all'app non servono. Poi ridò solo quello che serve davvero.
-- (stessa cosa per tutte le tabelle qui sotto)
revoke all on public.progress from anon, authenticated;
grant select, insert, update on public.progress to authenticated;

-- Regole: ogni utente vede, crea e modifica solo la riga con il proprio id.
-- (drop + create così il file si può rieseguire senza errori)
drop policy if exists "leggo i miei dati"    on public.progress;
drop policy if exists "creo i miei dati"     on public.progress;
drop policy if exists "modifico i miei dati" on public.progress;

create policy "leggo i miei dati" on public.progress
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "creo i miei dati" on public.progress
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "modifico i miei dati" on public.progress
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- ============================================================================
-- TAG UTENTE (@nome) — serve per la futura community.
-- Una riga per utente; il tag è UNICO tra tutti gli utenti (due persone non
-- possono avere lo stesso). Si può cambiare quando vuoi.
-- Formato: da 3 a 20 caratteri tra lettere minuscole, numeri e "_".
-- Tutti gli utenti collegati possono LEGGERE i tag (serve per vedere se un
-- tag è libero e, in futuro, per trovarsi nella community); ognuno può
-- creare/modificare/cancellare solo il proprio.
-- ============================================================================

create table if not exists public.handles (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  handle     text not null unique check (handle ~ '^[a-z0-9_]{3,20}$'),
  updated_at timestamptz not null default now()
);

alter table public.handles enable row level security;

revoke all on public.handles from anon, authenticated;
grant select, insert, update, delete on public.handles to authenticated;

drop policy if exists "leggo i tag"        on public.handles;
drop policy if exists "creo il mio tag"    on public.handles;
drop policy if exists "modifico il mio tag" on public.handles;
drop policy if exists "cancello il mio tag" on public.handles;

create policy "leggo i tag" on public.handles
  for select to authenticated
  using (true);

create policy "creo il mio tag" on public.handles
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "modifico il mio tag" on public.handles
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "cancello il mio tag" on public.handles
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ============================================================================
-- SCHEDA PUBBLICA (nome e avatar accanto al @tag)
-- Servono per mostrare chi è una persona nella ricerca amici, prima che siate
-- amici. Contengono SOLO nome e avatar (niente visti né voti).
-- ============================================================================
alter table public.handles add column if not exists name   text check (char_length(name) <= 30);
alter table public.handles add column if not exists avatar text check (char_length(avatar) <= 30);

-- ============================================================================
-- AMICIZIE — solo "amici" (niente seguiti/follower): una richiesta che
-- l'altra persona accetta o rifiuta.
-- Una riga per coppia: requester = chi chiede, addressee = chi riceve,
-- status = 'pending' (in attesa) o 'accepted' (amici).
-- - vedo solo le righe in cui ci sono io
-- - posso solo CHIEDERE a nome mio (riga 'pending' con requester = me)
-- - solo chi riceve può ACCETTARE (passare a 'accepted')
-- - tutti e due possono CANCELLARE (rifiutare, ritirare la richiesta, togliere l'amicizia)
-- ============================================================================
create table if not exists public.friendships (
  requester  uuid not null references auth.users (id) on delete cascade,
  addressee  uuid not null references auth.users (id) on delete cascade,
  status     text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  primary key (requester, addressee),
  check (requester <> addressee)
);

-- Una sola riga per coppia, in qualunque direzione (A→B e B→A insieme no)
create unique index if not exists friendships_pair
  on public.friendships (least(requester, addressee), greatest(requester, addressee));

alter table public.friendships enable row level security;

revoke all on public.friendships from anon, authenticated;
grant select, insert, delete on public.friendships to authenticated;
-- Si può cambiare solo lo stato (accettare la richiesta), non chi l'ha mandata
-- o ricevuta: altrimenti chi riceve una richiesta potrebbe mettere un'altra
-- persona come mittente e diventare suo "amico" senza consenso (vedendone i dati)
revoke update on public.friendships from authenticated;
grant update (status) on public.friendships to authenticated;

drop policy if exists "vedo le mie amicizie"     on public.friendships;
drop policy if exists "chiedo l'amicizia"        on public.friendships;
drop policy if exists "accetto una richiesta"    on public.friendships;
drop policy if exists "cancello un'amicizia"     on public.friendships;

create policy "vedo le mie amicizie" on public.friendships
  for select to authenticated
  using ((select auth.uid()) in (requester, addressee));

create policy "chiedo l'amicizia" on public.friendships
  for insert to authenticated
  with check ((select auth.uid()) = requester and status = 'pending');

create policy "accetto una richiesta" on public.friendships
  for update to authenticated
  using ((select auth.uid()) = addressee)
  with check ((select auth.uid()) = addressee and status = 'accepted');

create policy "cancello un'amicizia" on public.friendships
  for delete to authenticated
  using ((select auth.uid()) in (requester, addressee));

-- ============================================================================
-- GLI AMICI VEDONO I MIEI DATI (visti, episodi, voti, profilo) in sola lettura.
-- Solo con amicizia ACCETTATA; nessuno può modificare i dati di un altro.
-- ============================================================================
drop policy if exists "leggo i dati degli amici" on public.progress;

create policy "leggo i dati degli amici" on public.progress
  for select to authenticated
  using (exists (
    select 1 from public.friendships f
    where f.status = 'accepted'
      and ((f.requester = (select auth.uid()) and f.addressee = progress.user_id)
        or (f.addressee = (select auth.uid()) and f.requester = progress.user_id))
  ));

-- ============================================================================
-- BLOCCHI — chi blocchi non può mandarti richieste di amicizia (e tu non
-- vedi più lui nella ricerca). Bloccare toglie anche l'amicizia (lo fa l'app).
-- Ognuno vede, crea e cancella solo i PROPRI blocchi.
-- ============================================================================
create table if not exists public.blocks (
  blocker    uuid not null references auth.users (id) on delete cascade,
  blocked    uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker, blocked),
  check (blocker <> blocked)
);

alter table public.blocks enable row level security;

revoke all on public.blocks from anon, authenticated;
grant select, insert, delete on public.blocks to authenticated;

drop policy if exists "vedo i miei blocchi"   on public.blocks;
drop policy if exists "blocco qualcuno"       on public.blocks;
drop policy if exists "sblocco qualcuno"      on public.blocks;

create policy "vedo i miei blocchi" on public.blocks
  for select to authenticated using ((select auth.uid()) = blocker);
create policy "blocco qualcuno" on public.blocks
  for insert to authenticated with check ((select auth.uid()) = blocker);
create policy "sblocco qualcuno" on public.blocks
  for delete to authenticated using ((select auth.uid()) = blocker);

-- C'è un blocco tra due persone (in una delle due direzioni)?
-- Sta nello schema "private", che Supabase non mette online come API: la usa
-- solo la regola qui sotto, nessuno può chiamarla da internet.
-- "security definer": può guardare anche i blocchi degli altri (che le regole
-- sopra nascondono), ma risponde solo sì/no, e solo se una delle due persone
-- è chi chiede (così nessuno può scoprire i blocchi tra altri utenti).
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create or replace function private.is_blocked(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select (select auth.uid()) in (a, b) and exists (select 1 from public.blocks
    where (blocker = a and blocked = b) or (blocker = b and blocked = a));
$$;
revoke all on function private.is_blocked(uuid, uuid) from public, anon;
grant execute on function private.is_blocked(uuid, uuid) to authenticated;

-- La richiesta di amicizia ora è permessa solo se non c'è un blocco
drop policy if exists "chiedo l'amicizia" on public.friendships;
create policy "chiedo l'amicizia" on public.friendships
  for insert to authenticated
  with check ((select auth.uid()) = requester and status = 'pending'
    and not private.is_blocked(requester, addressee));

-- la vecchia versione stava in "public" (raggiungibile come API): la tolgo
drop function if exists public.is_blocked(uuid, uuid);

-- ============================================================================
-- SEGNALAZIONI — "Segnala" sulla pagina di una persona (tag, nome, frase
-- offensivi, spam…). Gli utenti possono solo INVIARE segnalazioni, non
-- leggerle: le leggi tu dalla dashboard (Table Editor → reports).
-- ============================================================================
create table if not exists public.reports (
  id         bigint generated always as identity primary key,
  reporter   uuid not null default auth.uid() references auth.users (id) on delete cascade,
  reported   uuid not null references auth.users (id) on delete cascade,
  reason     text not null check (reason in ('handle', 'name', 'bio', 'spam', 'other')),
  note       text check (char_length(note) <= 300),
  created_at timestamptz not null default now()
);

alter table public.reports enable row level security;

revoke all on public.reports from anon, authenticated;
grant insert on public.reports to authenticated;

drop policy if exists "invio una segnalazione" on public.reports;
create policy "invio una segnalazione" on public.reports
  for insert to authenticated
  with check ((select auth.uid()) = reporter and reporter <> reported);

-- ============================================================================
-- CANCELLAZIONE DELL'ACCOUNT — pulsante "Elimina account" nel Profilo.
-- Cancella l'utente da auth.users: grazie a "on delete cascade" spariscono
-- anche dati, tag, amicizie, blocchi e segnalazioni inviate.
-- Può cancellare SOLO l'account di chi la chiama.
-- ============================================================================
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'not logged in';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- ============================================================================
-- TENERE SVEGLIO IL PROGETTO — sul piano gratuito Supabase mette in pausa il
-- progetto dopo 7 giorni con poche richieste al database. Il backend
-- (worker/src/index.ts, funzione "scheduled") chiama questa funzione una
-- volta al giorno. Non legge né scrive nessuna tabella: risponde solo 1.
-- La può chiamare anche chi non ha fatto l'accesso (ruolo "anon"), perché il
-- Worker la chiama senza utente.
-- ============================================================================
create or replace function public.keep_alive() returns integer
language sql stable set search_path = '' as $$
  select 1;
$$;
revoke all on function public.keep_alive() from public;
grant execute on function public.keep_alive() to anon, authenticated;

-- ============================================================================
-- COMMENTI DELLA COMMUNITY — scheda "Commenti" di ogni titolo.
-- - un commento principale per persona per titolo (si può modificare);
--   sotto ogni commento si può rispondere, ma solo su un livello;
-- - tutti gli utenti collegati leggono i commenti, tranne quelli di chi hanno
--   bloccato o di chi li ha bloccati;
-- - per scrivere servono il @tag e il titolo segnato come visto (lo controlla
--   il database, non solo l'app);
-- - ognuno modifica e cancella solo i propri; cancellando un commento
--   spariscono anche le sue risposte e i suoi "mi piace".
-- ============================================================================
create table if not exists public.comments (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  -- id del titolo nel catalogo dell'app (es. "eg", "doomsday", "os-carter")
  title_id   text not null check (title_id ~ '^[a-z0-9-]{1,40}$'),
  -- commento a cui si risponde (vuoto = commento principale)
  parent_id  bigint references public.comments (id) on delete cascade,
  body       text not null check (char_length(btrim(body)) between 1 and 1000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Un solo commento principale per persona per titolo
create unique index if not exists comments_one_per_title
  on public.comments (user_id, title_id) where parent_id is null;
-- Per caricare in fretta i commenti di un titolo
create index if not exists comments_by_title on public.comments (title_id, created_at);

-- Le risposte: solo a un commento principale, e dello stesso titolo
create or replace function private.comment_reply_check() returns trigger
language plpgsql security definer set search_path = '' as $$
declare p record;
begin
  if new.parent_id is null then return new; end if;
  select parent_id, title_id into p from public.comments where id = new.parent_id;
  if not found or p.parent_id is not null or p.title_id <> new.title_id then
    raise exception 'risposta non valida' using errcode = '23514';
  end if;
  return new;
end;
$$;
revoke all on function private.comment_reply_check() from public, anon, authenticated;
drop trigger if exists comments_reply_check on public.comments;
create trigger comments_reply_check before insert on public.comments
  for each row execute function private.comment_reply_check();

alter table public.comments enable row level security;

revoke all on public.comments from anon, authenticated;
grant select, insert, delete on public.comments to authenticated;
-- si modifica solo il testo (e la data della modifica)
grant update (body, updated_at) on public.comments to authenticated;

drop policy if exists "leggo i commenti"      on public.comments;
drop policy if exists "scrivo un commento"    on public.comments;
drop policy if exists "modifico i miei commenti" on public.comments;
drop policy if exists "cancello i miei commenti" on public.comments;

create policy "leggo i commenti" on public.comments
  for select to authenticated
  using (not private.is_blocked((select auth.uid()), user_id));

-- Scrivere: a nome mio, con un @tag, e solo se ho segnato il titolo come visto
-- (i visti stanno in progress.data -> "seen")
create policy "scrivo un commento" on public.comments
  for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (select 1 from public.handles h where h.user_id = (select auth.uid()))
    and exists (select 1 from public.progress p
      where p.user_id = (select auth.uid()) and (p.data -> 'seen' ->> comments.title_id) = 'true')
  );

create policy "modifico i miei commenti" on public.comments
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "cancello i miei commenti" on public.comments
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ============================================================================
-- MI PIACE sui commenti: uno per persona per commento.
-- Tutti gli utenti collegati vedono i "mi piace" (servono per contarli);
-- ognuno mette e toglie solo i propri.
-- ============================================================================
create table if not exists public.comment_likes (
  comment_id bigint not null references public.comments (id) on delete cascade,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (comment_id, user_id)
);

alter table public.comment_likes enable row level security;

revoke all on public.comment_likes from anon, authenticated;
grant select, insert, delete on public.comment_likes to authenticated;

drop policy if exists "vedo i mi piace"   on public.comment_likes;
drop policy if exists "metto mi piace"    on public.comment_likes;
drop policy if exists "tolgo mi piace"    on public.comment_likes;

create policy "vedo i mi piace" on public.comment_likes
  for select to authenticated using (true);
create policy "metto mi piace" on public.comment_likes
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "tolgo mi piace" on public.comment_likes
  for delete to authenticated using ((select auth.uid()) = user_id);

-- ============================================================================
-- VOTO ACCANTO AL COMMENTO — i voti di solito li vedono solo gli amici.
-- Questa funzione restituisce il voto attuale (0-6) di chi ha scritto un
-- commento principale su QUEL titolo, e solo per quel titolo: chi commenta
-- mostra il proprio voto su ciò che commenta, nient'altro dei suoi dati.
-- "security definer": può leggere progress anche di chi non è amico, ma
-- risponde solo con id e voto. Rispetta i blocchi come i commenti.
-- ============================================================================
create or replace function public.comment_ratings(t text) returns table (user_id uuid, rating int)
language sql stable security definer set search_path = '' as $$
  select c.user_id, coalesce((p.data -> 'rating' ->> t)::int, 0)
  from public.comments c
  join public.progress p on p.user_id = c.user_id
  where c.title_id = t and c.parent_id is null
    and auth.uid() is not null
    and not private.is_blocked(auth.uid(), c.user_id);
$$;
revoke all on function public.comment_ratings(text) from public, anon;
grant execute on function public.comment_ratings(text) to authenticated;

-- ============================================================================
-- SEGNALAZIONI DEI COMMENTI — "Segnala" sotto un commento. Nella tabella
-- reports si salvano anche il commento e una copia del testo (così resta
-- leggibile anche se poi chi l'ha scritto lo cancella).
-- ============================================================================
alter table public.reports add column if not exists comment_id   bigint references public.comments (id) on delete set null;
alter table public.reports add column if not exists comment_text text check (char_length(comment_text) <= 1000);
alter table public.reports drop constraint if exists reports_reason_check;
alter table public.reports add constraint reports_reason_check
  check (reason in ('handle', 'name', 'bio', 'spam', 'other', 'comment'));
