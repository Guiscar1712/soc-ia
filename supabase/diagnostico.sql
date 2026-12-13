-- Diagnóstico do escritório (/diagnostico).
-- Guarda quem respondeu o formulário, para a Nathalia chamar quem não chegou no WhatsApp.
-- Ninguém lê nem escreve na tabela direto: só as duas funções abaixo, com validação.

create table if not exists public.diagnosticos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nome text not null,
  whatsapp text not null,
  cidade text not null,
  area text not null,
  equipe text not null,
  gargalos jsonb not null,
  urgencia text not null,
  origem text not null default '',
  utms jsonb not null default '{}'::jsonb,
  ip_hash text not null,
  consentimento_em timestamptz not null default now(),
  whatsapp_clicado_em timestamptz,
  suspeito boolean not null default false,
  constraint diagnosticos_nome_len check (char_length(nome) between 2 and 80),
  constraint diagnosticos_whatsapp check (whatsapp ~ '^[1-9][0-9]{9,10}$'),
  constraint diagnosticos_cidade_len check (char_length(cidade) between 3 and 80),
  constraint diagnosticos_area_len check (char_length(area) between 1 and 40),
  constraint diagnosticos_equipe_len check (char_length(equipe) between 1 and 40),
  constraint diagnosticos_urgencia_len check (char_length(urgencia) between 1 and 40),
  constraint diagnosticos_origem check (origem in ('', 'painel', 'consultoria', 'diagnostico', 'automatizar', 'pop')),
  constraint diagnosticos_gargalos check (jsonb_typeof(gargalos) = 'array' and pg_column_size(gargalos) <= 1000),
  constraint diagnosticos_utms check (jsonb_typeof(utms) = 'object' and pg_column_size(utms) <= 1500),
  constraint diagnosticos_ip_hash check (ip_hash ~ '^[A-Za-z0-9_-]{16,64}$')
);

alter table public.diagnosticos add column if not exists suspeito boolean not null default false;

-- Desafios já usados. A chave primária garante uso único em qualquer servidor.
create table if not exists public.diagnostico_desafios (
  nonce text primary key,
  usado_em timestamptz not null default now(),
  constraint diagnostico_desafios_nonce check (nonce ~ '^[A-Za-z0-9_-]{16,64}$')
);

alter table public.diagnostico_desafios enable row level security;
alter table public.diagnostico_desafios force row level security;
revoke all on table public.diagnostico_desafios from public, anon, authenticated, service_role;

create index if not exists diagnosticos_created_at on public.diagnosticos (created_at desc);
create index if not exists diagnosticos_ip_hash on public.diagnosticos (ip_hash, created_at desc);
create index if not exists diagnosticos_whatsapp on public.diagnosticos (whatsapp, created_at desc);

alter table public.diagnosticos enable row level security;
alter table public.diagnosticos force row level security;

revoke all on table public.diagnosticos from public, anon, authenticated, service_role;

-- Quem respondeu e não abriu o WhatsApp (depois de 10 minutos). Leitura só pelo dono do banco.
create or replace view public.diagnosticos_sem_whatsapp as
select distinct on (d.whatsapp)
  d.id, d.created_at, d.nome, d.whatsapp, d.cidade, d.area, d.equipe, d.gargalos, d.urgencia,
  d.origem, d.utms, d.suspeito
from public.diagnosticos d
where d.created_at < now() - interval '10 minutes'
  -- Um telefone sai da lista se qualquer registro dele abriu o WhatsApp.
  and not exists (
    select 1 from public.diagnosticos c
    where c.whatsapp = d.whatsapp and c.whatsapp_clicado_em is not null
  )
order by d.whatsapp, d.created_at desc;

revoke all on table public.diagnosticos_sem_whatsapp from public, anon, authenticated, service_role;

create or replace function public.registrar_diagnostico(
  p_nome text,
  p_whatsapp text,
  p_cidade text,
  p_area text,
  p_equipe text,
  p_gargalos text,
  p_urgencia text,
  p_origem text,
  p_utms text,
  p_ip_hash text,
  p_nonce text,
  p_suspeito boolean
)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_gargalos jsonb;
  v_utms jsonb;
  v_id uuid;
begin
  if p_nome is null or char_length(btrim(p_nome)) not between 2 and 80 or p_nome ~ '[[:cntrl:]]'
    or p_whatsapp is null or p_whatsapp !~ '^[1-9][0-9]{9,10}$'
    or p_cidade is null or char_length(btrim(p_cidade)) not between 3 and 80 or p_cidade ~ '[[:cntrl:]]'
    or p_ip_hash is null or p_ip_hash !~ '^[A-Za-z0-9_-]{16,64}$'
    or p_nonce is null or p_nonce !~ '^[A-Za-z0-9_-]{16,64}$'
    or p_gargalos is null or char_length(p_gargalos) > 800
    or p_utms is null or char_length(p_utms) > 1200
  then
    raise exception 'invalid diagnostico' using errcode = '22023';
  end if;

  v_gargalos := p_gargalos::jsonb;
  v_utms := p_utms::jsonb;

  -- Cada desafio vale uma vez, em qualquer servidor. Os de mais de 2 horas já venceram e saem.
  delete from public.diagnostico_desafios where usado_em < now() - interval '2 hours';
  insert into public.diagnostico_desafios (nonce) values (p_nonce) on conflict do nothing;
  if not found then
    return null;
  end if;

  -- Envios simultâneos do mesmo IP ou telefone entram em fila, para a contagem não furar.
  perform pg_advisory_xact_lock(hashtext(p_ip_hash));
  perform pg_advisory_xact_lock(hashtext(p_whatsapp));

  -- Limite que vale em todos os servidores: 5 envios por IP em 10 minutos, 3 por telefone em 24 horas.
  if (select count(*) from public.diagnosticos
      where ip_hash = p_ip_hash and created_at > now() - interval '10 minutes') >= 5
    or (select count(*) from public.diagnosticos
      where whatsapp = p_whatsapp and created_at > now() - interval '24 hours') >= 3
  then
    return null;
  end if;

  insert into public.diagnosticos
    (nome, whatsapp, cidade, area, equipe, gargalos, urgencia, origem, utms, ip_hash, suspeito)
  values
    (btrim(p_nome), p_whatsapp, btrim(p_cidade), p_area, p_equipe, v_gargalos, p_urgencia,
     coalesce(p_origem, ''), v_utms, p_ip_hash, coalesce(p_suspeito, false))
  returning id into v_id;

  return v_id;
end;
$$;

create or replace function public.marcar_whatsapp_diagnostico(p_id uuid)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
begin
  update public.diagnosticos
  set whatsapp_clicado_em = now()
  where id = p_id
    and whatsapp_clicado_em is null
    and created_at > now() - interval '2 hours';
end;
$$;

revoke all on function public.registrar_diagnostico(text, text, text, text, text, text, text, text, text, text, text, boolean)
  from public, anon, authenticated;
revoke all on function public.marcar_whatsapp_diagnostico(uuid) from public, anon, authenticated;
grant execute on function public.registrar_diagnostico(text, text, text, text, text, text, text, text, text, text, text, boolean)
  to service_role;
grant execute on function public.marcar_whatsapp_diagnostico(uuid) to service_role;

do $$
begin
  if exists (select 1 from pg_roles where rolname = 'leads_ingest') then
    grant execute on function public.registrar_diagnostico(text, text, text, text, text, text, text, text, text, text, text, boolean)
      to leads_ingest;
    grant execute on function public.marcar_whatsapp_diagnostico(uuid) to leads_ingest;
    revoke all on table public.diagnosticos from leads_ingest;
    revoke all on table public.diagnosticos_sem_whatsapp from leads_ingest;
    revoke all on table public.diagnostico_desafios from leads_ingest;
  end if;
end $$;
