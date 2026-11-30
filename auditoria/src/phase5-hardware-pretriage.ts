import { writePreTriagedDddReport } from './hardware-pretriage.js';
import { listHardwareRoutineIds } from './hardware-registry.js';
import { findRoutineFileById } from './phases.js';
import { parseRoutineMarkdown } from './parser.js';
import { classifyRoutineWorkload } from './worker-pool.js';
import type { AuditRoutineReport } from './types.js';

/**
 * Pré-triagem `[DDD]` da Fase 5 (`kb/rotinas/notas/`), sem navegador (ADR-021, regra 9), no mesmo padrão
 * da Fase 4 (`phase4-hardware-pretriage.ts`).
 *
 * Só as 2 rotinas cujo passo a passo depende estritamente de hardware físico ou de serviço local. As outras
 * 164 rotinas de `notas` são auditadas ao vivo no seu produto do Portal Orion (`--product`). O relatório sai pelo gerador único do `-revisado.md` (texto 100% original,
 * `prints_geradas: 0`) com write-through Supabase, e a partir daí `listHardwareRoutineIds` passa a
 * protegê-las do `--reaudit-pending` automaticamente (relatório em disco com bloqueio de ambiente e 0 prints).
 *
 * Uso: `npx tsx src/phase5-hardware-pretriage.ts [--no-sync] [--list-only]`
 */
export const PHASE5_HARDWARE_PRETRIAGE: ReadonlyArray<{ id: string; reason: string }> = [
  {
    id: 'D-3.8',
    reason:
      'A digitalização em lote de livros e folhas exige as folhas numeradas no scanner de alta produção da serventia (passo 3) antes de Digitalizar/Gravar Lote: hardware TWAIN indisponível no ambiente web de homologação.'
  },
  {
    id: 'V-7.4.3',
    reason:
      'Os passos 3 a 8 dependem da impressora física abastecida com as folhas oficiais do livro, do serviço local da estação e da caixa de diálogo de impressão do Windows (Impressão Definitiva): periférico e serviço local indisponíveis no ambiente web de homologação.'
  }
];

async function main() {
  const args = process.argv.slice(2);
  const noSync = args.includes('--no-sync') || process.env.ORION_NO_SYNC === 'true';
  const listOnly = args.includes('--list-only');

  console.log(`[Fase 5 — Pré-triagem] ${PHASE5_HARDWARE_PRETRIAGE.length} rotinas [DDD] de hardware/scanner/impressora (sem navegador).`);
  console.log(`  Sync Supabase: ${noSync ? 'DESLIGADO (--no-sync)' : 'ATIVO (Write-Through por rotina)'}`);

  const reports: AuditRoutineReport[] = [];
  for (const { id, reason } of PHASE5_HARDWARE_PRETRIAGE) {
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
  const unprotected = PHASE5_HARDWARE_PRETRIAGE.map(e => e.id).filter(id => !protectedIds.has(id));
  console.log(`\n✓ Pré-triagem [DDD] da Fase 5 concluída: ${reports.length} relatório(s) sem navegador.`);
  console.log(
    unprotected.length === 0
      ? '✓ Todas protegidas por listHardwareRoutineIds (fora do --reaudit-pending).'
      : `⚠ Não reconhecidas como hardware em disco: ${unprotected.join(', ')}`
  );
}

const invokedDirectly = process.argv[1] && /phase5-hardware-pretriage\.ts$/.test(process.argv[1].replace(/\\/g, '/'));
if (invokedDirectly) {
  main().catch(err => {
    console.error(`✕ Pré-triagem da Fase 5 falhou: ${err?.message || err}`);
    process.exit(1);
  });
}
