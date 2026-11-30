import { writePreTriagedDddReport } from './hardware-pretriage.js';
import { listHardwareRoutineIds } from './hardware-registry.js';
import { findRoutineFileById } from './phases.js';
import { parseRoutineMarkdown } from './parser.js';
import { classifyRoutineWorkload } from './worker-pool.js';
import type { AuditRoutineReport } from './types.js';

/**
 * Pré-triagem `[DDD]` da Fase 6 (`kb/rotinas/comunicacao/` + `kb/rotinas/geral/`), sem navegador (ADR-021, regra 9), no mesmo padrão
 * da Fase 4 (`phase4-hardware-pretriage.ts`).
 *
 * Só a rotina cujo passo a passo inteiro depende de serviço externo e da estação de trabalho, sem passo
 * auditável na UI. As outras 31 rotinas (R-37.0/R-37.1 Cartflow e M-32.3 SEFAZ incluídas, pois têm passos na
 * tela do Orion TN) são auditadas ao vivo no seu produto do Portal Orion (`--product`; R-24.0 no Orion Estoque).
 * O relatório sai pelo gerador único do `-revisado.md` (texto 100% original,
 * `prints_geradas: 0`) com write-through Supabase, e a partir daí `listHardwareRoutineIds` passa a
 * protegê-las do `--reaudit-pending` automaticamente (relatório em disco com bloqueio de ambiente e 0 prints).
 *
 * Uso: `npx tsx src/phase6-hardware-pretriage.ts [--no-sync] [--list-only]`
 */
export const PHASE6_HARDWARE_PRETRIAGE: ReadonlyArray<{ id: string; reason: string }> = [
  {
    id: 'C-GERAL-09',
    reason:
      'O procedimento de triagem não tem caminho de menu nem tela própria: depende da tecla Print Screen da estação (passo 2), de um diálogo de erro real com Detalhes Técnicos/Ver Log que só existe quando o incidente ocorre (passo 3) e do atendimento externo do 0800 Siplan com acesso remoto do analista N2 (passos 5 a 7): serviço externo e estação de trabalho indisponíveis no ambiente web de homologação.'
  }
];

async function main() {
  const args = process.argv.slice(2);
  const noSync = args.includes('--no-sync') || process.env.ORION_NO_SYNC === 'true';
  const listOnly = args.includes('--list-only');

  console.log(`[Fase 6 — Pré-triagem] ${PHASE6_HARDWARE_PRETRIAGE.length} rotina(s) [DDD] de serviço externo/estação de trabalho (sem navegador).`);
  console.log(`  Sync Supabase: ${noSync ? 'DESLIGADO (--no-sync)' : 'ATIVO (Write-Through por rotina)'}`);

  const reports: AuditRoutineReport[] = [];
  for (const { id, reason } of PHASE6_HARDWARE_PRETRIAGE) {
    const file = findRoutineFileById(id);
    if (!file) {
      console.error(`✕ ${id} sem arquivo em kb/rotinas/ (ignorada)`);
      continue;
    }
    const workloadType = classifyRoutineWorkload(parseRoutineMarkdown(file));
    if (listOnly) {
      console.log(`  ${id} (${workloadType}) — ${reason}`);
      continue;
    }
    reports.push(
      await writePreTriagedDddReport(
        { workloadType, hardwarePreTriage: { isHardwareDependent: true, tag: '[DDD]', reason } },
        file,
        { syncToSupabase: !noSync }
      )
    );
  }
  if (listOnly) return;

  const protectedIds = listHardwareRoutineIds();
  const unprotected = PHASE6_HARDWARE_PRETRIAGE.map(e => e.id).filter(id => !protectedIds.has(id));
  console.log(`\n✓ Pré-triagem [DDD] da Fase 6 concluída: ${reports.length} relatório(s) sem navegador.`);
  console.log(
    unprotected.length === 0
      ? '✓ Todas protegidas por listHardwareRoutineIds (fora do --reaudit-pending).'
      : `⚠ Não reconhecidas como hardware em disco: ${unprotected.join(', ')}`
  );
}

const invokedDirectly = process.argv[1] && /phase6-hardware-pretriage\.ts$/.test(process.argv[1].replace(/\\/g, '/'));
if (invokedDirectly) {
  main().catch(err => {
    console.error(`✕ Pré-triagem da Fase 6 falhou: ${err?.message || err}`);
    process.exit(1);
  });
}
