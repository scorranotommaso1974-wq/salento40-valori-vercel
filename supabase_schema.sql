-- ============================================================================
-- ERASMUS+ KA122-VET "S.A.L.E.N.T.O. 4.0" (Form ID: KA122-VET-BB856F22)
-- Tabella dedicata sul progetto Supabase di Agri-Hub (non modifica altre tabelle)
-- Supporta: 'storia' (Valori UE), 'europa_e' (Mostra), 'idea_agrihub' (Co-design)
-- 100% rieseguibile in sicurezza anche se la tabella esiste già!
-- ============================================================================

create table if not exists public.erasmus_valori_contributi (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  tipo text not null,
  formato text not null default 'Poster digitale',
  flusso text not null,
  autore_gruppo text not null check (char_length(autore_gruppo) between 2 and 80),
  titolo text not null check (char_length(titolo) between 2 and 160),
  testo text not null check (char_length(testo) between 5 and 2000),
  valori_ue text[] not null default '{}',
  approvato boolean not null default false
);

-- Aggiornamento idempotente del vincolo CHECK su 'tipo' per abilitare 'idea_agrihub'
alter table public.erasmus_valori_contributi
  drop constraint if exists erasmus_valori_contributi_tipo_check;

alter table public.erasmus_valori_contributi
  add constraint erasmus_valori_contributi_tipo_check
  check (tipo in ('storia', 'europa_e', 'idea_agrihub'));

create index if not exists idx_erasmus_valori_created
  on public.erasmus_valori_contributi (created_at desc);

create index if not exists idx_erasmus_valori_tipo
  on public.erasmus_valori_contributi (tipo);

alter table public.erasmus_valori_contributi enable row level security;

drop policy if exists "Lettura pubblica contributi approvati" on public.erasmus_valori_contributi;
drop policy if exists "Invio contributi studenti" on public.erasmus_valori_contributi;
drop policy if exists "Gestione completa docenti autenticati" on public.erasmus_valori_contributi;

-- 1. Lettura pubblica solo dei contributi approvati dal docente
create policy "Lettura pubblica contributi approvati"
  on public.erasmus_valori_contributi
  for select
  to anon
  using (approvato = true);

-- 2. Invio aperto agli studenti (entrano in moderazione: approvato = false)
create policy "Invio contributi studenti"
  on public.erasmus_valori_contributi
  for insert
  to anon
  with check (approvato = false);

-- 3. Docenti autenticati tramite Supabase Auth: accesso completo
create policy "Gestione completa docenti autenticati"
  on public.erasmus_valori_contributi
  for all
  to authenticated
  using (true)
  with check (true);
