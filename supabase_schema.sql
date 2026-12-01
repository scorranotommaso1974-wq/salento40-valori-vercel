-- ============================================================================
-- ERASMUS+ KA122-VET "S.A.L.E.N.T.O. 4.0" (Form ID: KA122-VET-BB856F22)
-- Tabelle dedicate sul progetto Supabase di Agri-Hub (non modifica altre tabelle)
-- 1) erasmus_valori_contributi : 'storia', 'europa_e', 'idea_agrihub'
-- 2) erasmus_logo_contest      : Contest Logo Ufficiale di Progetto + votazioni
-- 100% rieseguibile in sicurezza senza perdere alcun dato esistente!
-- ============================================================================

-- 1. TABELLA CONTRIBUTI (STORIE VALORI UE, MOSTRA EUROPA È, IDEE AGRI-HUB)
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

create policy "Lettura pubblica contributi approvati"
  on public.erasmus_valori_contributi for select to anon
  using (approvato = true);

create policy "Invio contributi studenti"
  on public.erasmus_valori_contributi for insert to anon
  with check (approvato = false);

create policy "Gestione completa docenti autenticati"
  on public.erasmus_valori_contributi for all to authenticated
  using (true) with check (true);

-- 2. TABELLA CONTEST LOGO UFFICIALE "S.A.L.E.N.T.O. 4.0"
create table if not exists public.erasmus_logo_contest (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  titolo text not null check (char_length(titolo) between 2 and 120),
  autore_classe text not null check (char_length(autore_classe) between 2 and 80),
  descrizione text not null check (char_length(descrizione) between 5 and 1000),
  immagine_data text not null check (char_length(immagine_data) <= 180000),
  voti integer not null default 0 check (voti >= 0),
  approvato boolean not null default false
);

create index if not exists idx_erasmus_logo_voti
  on public.erasmus_logo_contest (voti desc, created_at desc);

alter table public.erasmus_logo_contest enable row level security;

drop policy if exists "Lettura pubblica loghi approvati" on public.erasmus_logo_contest;
drop policy if exists "Invio proposte logo studenti" on public.erasmus_logo_contest;
drop policy if exists "Gestione completa loghi docenti" on public.erasmus_logo_contest;

create policy "Lettura pubblica loghi approvati"
  on public.erasmus_logo_contest for select to anon
  using (approvato = true);

create policy "Invio proposte logo studenti"
  on public.erasmus_logo_contest for insert to anon
  with check (approvato = false and voti = 0);

create policy "Gestione completa loghi docenti"
  on public.erasmus_logo_contest for all to authenticated
  using (true) with check (true);

-- Funzione sicura RPC per votare un logo approvato (+1 atomico, nessuna modifica arbitraria)
create or replace function public.vota_logo_erasmus(target_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  nuovi_voti integer;
begin
  update public.erasmus_logo_contest
     set voti = voti + 1
   where id = target_id
     and approvato = true
  returning voti into nuovi_voti;
  return coalesce(nuovi_voti, 0);
end;
$$;

grant execute on function public.vota_logo_erasmus(uuid) to anon, authenticated;
