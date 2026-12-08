-- ============================================================
-- Avaliações do site · rode este arquivo inteiro no SQL Editor
-- do Supabase (uma vez só).
-- ============================================================

create table if not exists public.avaliacoes (
  id          bigint generated always as identity primary key,
  nome        text        not null check (char_length(trim(nome)) between 1 and 60),
  nota        smallint    not null check (nota between 1 and 5),
  comentario  text        not null check (char_length(trim(comentario)) between 10 and 1000),
  autorizado  boolean     not null check (autorizado),
  aprovado    boolean     not null default false,
  criado_em   timestamptz not null default now()
);

-- Liga as regras de acesso por linha (RLS)
alter table public.avaliacoes enable row level security;

-- Visitantes só leem avaliações aprovadas
drop policy if exists "visitantes leem aprovadas" on public.avaliacoes;
create policy "visitantes leem aprovadas"
  on public.avaliacoes for select
  to anon
  using (aprovado = true);

-- Visitantes só enviam avaliações pendentes
drop policy if exists "visitantes enviam pendentes" on public.avaliacoes;
create policy "visitantes enviam pendentes"
  on public.avaliacoes for insert
  to anon
  with check (aprovado = false);

-- Visitantes não podem escolher id, data nem o status de aprovação,
-- e não podem editar nem apagar nada
revoke all on public.avaliacoes from anon;
grant select (nome, nota, comentario, criado_em) on public.avaliacoes to anon;
grant insert (nome, nota, comentario, autorizado) on public.avaliacoes to anon;
