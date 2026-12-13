// Gravação do diagnóstico no banco, sempre por funções com parâmetros (sem SQL montado).

// Trava de compilação: se um arquivo do navegador importar este módulo, o build falha.
import "server-only";
import { leadsSql } from "@/lib/leads-db";

export type DiagnosticoRecord = {
  nome: string;
  whatsapp: string;
  cidade: string;
  area: string;
  equipe: string;
  gargalos: string[];
  urgencia: string;
  origem: string;
  utms: Record<string, string>;
  ipHash: string;
  nonce: string;
  suspeito: boolean;
};

/** Devolve o id do registro, ou null quando o banco recusou (limite de envios ou desafio já usado). */
export async function saveDiagnostico(record: DiagnosticoRecord) {
  const sql = leadsSql();
  if (!sql) return null;
  const rows = await sql<{ id: string | null }[]>`
    select public.registrar_diagnostico(
      ${record.nome}, ${record.whatsapp}, ${record.cidade}, ${record.area}, ${record.equipe},
      ${JSON.stringify(record.gargalos)}, ${record.urgencia}, ${record.origem},
      ${JSON.stringify(record.utms)}, ${record.ipHash}, ${record.nonce}, ${record.suspeito}
    ) as id
  `;
  return rows[0]?.id ?? null;
}

export async function markWhatsappClick(id: string) {
  const sql = leadsSql();
  if (!sql) return;
  await sql`select public.marcar_whatsapp_diagnostico(${id}::uuid)`;
}
