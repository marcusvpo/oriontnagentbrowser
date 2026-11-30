import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { orderMonthsFromCurrent } from '../grid-prefilter.js';
import { chooseProtocolRowAction, detectPresupposedRecord, isProtocolRecordHash, openedOnlyUnsavedForm, stripPresupposedEntityTargets } from '../presupposed-record.js';
import { classifyBlock } from '../review-classifier.js';
import type { ParsedRoutine, RoutineStep } from '../types.js';

const stepOf = (stepNumber: number, rawText: string, targets: string[]): RoutineStep => ({ stepNumber, rawText, targets, actionType: 'click' });

describe('Fase 5 — registro pressuposto aberto (protocolo)', () => {
  test('reconhece as locuções que começam dentro de um protocolo já aberto', () => {
    const cases = [
      'Na tela do Protocolo aberto, acesse o card **Qualificação das Partes**.',
      'Na tela do Protocolo, acesse o card **Dados do Imóvel**.',
      'No protocolo ativo, selecione o card **Custas e Emolumentos**.',
      'No protocolo notarial, clique no card **Custas**.',
      'Com o protocolo aberto e os dados principais já salvos, clique no card **Informações Complementares**.',
      'Na tela do protocolo em edição, clique na aba **Editor**.'
    ];
    for (const rawText of cases) {
      const ctx = detectPresupposedRecord(stepOf(1, rawText, ['x']));
      assert.equal(ctx?.entity, 'protocolo', rawText);
      assert.equal(ctx?.stepNumber, 1, rawText);
    }
  });

  test('modo: formulário de abertura, cadastro (existente ou novo) e protocolo existente', () => {
    const mode = (t: string) => detectPresupposedRecord(stepOf(1, t, ['x']))?.mode;
    assert.equal(mode('Abra o novo protocolo e selecione o card **Qualificação das Partes**.'), 'new');
    assert.equal(mode('No menu de **Notas**, abrir um novo protocolo selecionando a **Espécie**.'), 'new');
    assert.equal(mode('Estando na tela de **Novo Protocolo** (ou na tela principal de edição).'), 'new');
    assert.equal(mode('Na tela de abertura ou edição do Protocolo, clique no botão **Preencher Protocolo com IA**.'), 'existing_or_new');
    assert.equal(mode('No cadastro do protocolo, na aba **Partes**, clique em **Qualificação**.'), 'existing_or_new');
    assert.equal(mode('Na tela de cadastro de partes do protocolo, localize **Adicionar Participante**.'), 'existing_or_new');
    assert.equal(mode('Na tela do Protocolo aberto, acesse o card **Anexos**.'), 'existing');
    assert.equal(mode('Localizar e abrir o **Protocolo** desejado (o ato pode estar em elaboração).'), 'existing');
    assert.equal(mode('No card do **Editor de Texto** do protocolo, localizar o campo de seleção de modelos.'), 'existing');
    assert.equal(mode('Na aba **Editor** do protocolo, localize a linha da versão do **Livro**.'), 'existing');
    assert.equal(mode('Certifique-se de que a **Espécie** esteja preenchida.'), undefined);
  });

  test('fallback para o formulário não gravado conta como protocolo indisponível só em existing_or_new', () => {
    const viaForm = { entity: 'protocolo' as const, stepNumber: 1, opened: true, listRoute: '#/protocolo/cadastrar', reason: 'x' };
    const ctx = (m: 'existing' | 'new' | 'existing_or_new') => ({ entity: 'protocolo' as const, cue: 'c', stepNumber: 1, mode: m });
    assert.equal(openedOnlyUnsavedForm(viaForm, ctx('existing_or_new')), true);
    assert.equal(openedOnlyUnsavedForm(viaForm, ctx('new')), false, 'o manual pede o novo protocolo: o formulário é a tela certa');
    assert.equal(openedOnlyUnsavedForm({ ...viaForm, listRoute: '#/protocolo' }, ctx('existing_or_new')), false);
  });

  test('no próprio passo pressuposto a regra 6a vence a rota de menu implícita e a grade vazia da tela lida', () => {
    const p: ParsedRoutine = {
      id: 'V-4.4.1', titulo: 'Validação automática de impedimentos por CPF', modulo: 'notas', secao: 'Videos', tem_video: false,
      descricao: '', frontmatter: {}, observacoes: [], rawContent: '',
      steps: [stepOf(1, 'Na tela do **Protocolo**, acessar a guia **Partes**.', ['Protocolo', 'Partes']), stepOf(3, 'Acesse **Configurações > Usuários**.', ['Configurações > Usuários'])]
    };
    const pre = { entity: 'protocolo', stepNumber: 1, reason: 'Filtrar desabilitado' };
    const early = classifyBlock({ parsed: p, block: missing, blockedStep: 1, blockedStepHasMenuPath: true, presupposedUnavailable: pre });
    assert.equal(early.status, 'dependencia_cruzada_rotina');
    // Passo seguinte com caminho de menu explícito continua sendo rota desatualizada
    const later = classifyBlock({ parsed: p, block: missing, blockedStep: 3, blockedStepHasMenuPath: true, presupposedUnavailable: pre });
    assert.equal(later.status, 'atualizacao_editorial');
  });

  test('não dispara em caminho de criação de protocolo nem em citação no meio do passo', () => {
    assert.equal(detectPresupposedRecord(stepOf(1, 'Acesse o menu **Notas > Protocolo > Novo Protocolo**.', ['Notas > Protocolo > Novo Protocolo'])), null);
    assert.equal(detectPresupposedRecord(stepOf(1, 'Acesse o menu **Notas > Protocolos**.', ['Notas > Protocolos'])), null);
    // ADR-043: caminho até a listagem + "localize o protocolo" agora é `after_navigation` (teste dedicado)
    assert.equal(
      detectPresupposedRecord(stepOf(1, 'Acesse **Notas > Consultas > Protocolos** e localize o protocolo.', ['Notas > Consultas > Protocolos']))?.timing,
      'after_navigation'
    );
    assert.equal(detectPresupposedRecord(stepOf(2, 'Lance as custas no protocolo e clique em **Calcular**.', ['Calcular'])), null);
    assert.equal(detectPresupposedRecord(undefined), null);
  });

  test('com o protocolo aberto, o nome da entidade no passo pressuposto não é alvo (o texto não muda)', () => {
    const s = stepOf(1, 'Na tela do **Protocolo**, acessar a guia **Partes**.', ['Protocolo', 'Partes']);
    const { step, removed } = stripPresupposedEntityTargets(s, 'protocolo');
    assert.deepEqual(removed, ['Protocolo']);
    assert.deepEqual(step.targets, ['Partes']);
    assert.equal(step.rawText, s.rawText);
    const keep = stripPresupposedEntityTargets(stepOf(1, 'Clique em **Protocolo eletrônico**.', ['Protocolo eletrônico']), 'protocolo');
    assert.deepEqual(keep.removed, []);
  });

  test('tela de protocolo aberto x listagens', () => {
    assert.equal(isProtocolRecordHash('#/protocolo/cadastrar/123'), true);
    assert.equal(isProtocolRecordHash('#/protocolo/editar/9'), true);
    assert.equal(isProtocolRecordHash('#/protocolo'), false);
    assert.equal(isProtocolRecordHash('#/protocolo/aberto'), false);
    assert.equal(isProtocolRecordHash('#/protocolo/consultaTexto'), false);
    assert.equal(isProtocolRecordHash('#/inicio'), false);
  });

  const parsed: ParsedRoutine = {
    id: 'D-3.20',
    titulo: 'Preencher qualificação de parte',
    modulo: 'notas',
    secao: 'Rotinas',
    tem_video: false,
    descricao: 'Qualificação das partes no protocolo.',
    frontmatter: {},
    observacoes: [],
    rawContent: '',
    steps: [stepOf(1, 'Na tela do Protocolo aberto, acesse o card **Qualificação das Partes**.', ['Qualificação das Partes'])]
  };
  const missing = {
    kind: 'manual_outdated' as const,
    tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)',
    motivo: 'Qualificação das Partes não localizado.',
    roteiro: ['Atualizar o manual.']
  };

  test('protocolo pressuposto que não pôde ser aberto vira [XRX] com a rotina provedora, nunca [ATT] lido em outra tela', () => {
    const cls = classifyBlock({
      parsed,
      block: missing,
      blockedStep: 1,
      blockedStepHasMenuPath: false,
      presupposedUnavailable: { entity: 'protocolo', stepNumber: 1, reason: '#/protocolo: grade sem protocolos' }
    });
    assert.equal(cls.status, 'dependencia_cruzada_rotina');
    assert.ok((cls.block.prerequisites?.length ?? 0) > 0, 'lista as rotinas que criam o protocolo');
    assert.match(cls.block.motivo, /nenhum protocolo existente pôde ser aberto/);
  });

  test('com o protocolo aberto ao vivo, alvo ausente num passo seguinte não vira [XRX] "protocolo precisa existir"', () => {
    const p: ParsedRoutine = {
      ...parsed,
      id: 'V-5.1.1',
      steps: [
        stepOf(1, 'Na tela do **Protocolo**, localize o protocolo e abra a guia **Partes**.', ['Partes']),
        stepOf(3, 'Clique em **Habilitar Edição**.', ['Habilitar Edição'])
      ]
    };
    const withOpen = classifyBlock({ parsed: p, block: missing, blockedStep: 3, blockedStepHasMenuPath: false, presupposedOpened: { entity: 'protocolo' } });
    assert.equal(withOpen.status, 'atualizacao_editorial');
    const without = classifyBlock({ parsed: p, block: missing, blockedStep: 3, blockedStepHasMenuPath: false });
    assert.equal(without.status, 'dependencia_cruzada_rotina', 'sem o protocolo aberto, a regra 6 continua valendo');
  });

  test('sem a indicação do executor (protocolo aberto ou não pressuposto), a classificação anterior é preservada', () => {
    const cls = classifyBlock({ parsed, block: missing, blockedStep: 1, blockedStepHasMenuPath: false });
    assert.equal(cls.status, 'atualizacao_editorial');
  });

  test('ordena opções de Mês de recepção a partir do mês atual em ordem regressiva', () => {
    const opts = [
      { index: 0, value: '', text: '< Selecione >' },
      { index: 1, value: '1', text: 'Janeiro' },
      { index: 2, value: '2', text: 'Fevereiro' },
      { index: 10, value: '10', text: 'Outubro' },
      { index: 11, value: '11', text: 'Novembro' },
      { index: 12, value: '12', text: 'Dezembro' }
    ];
    // Em Novembro: Novembro -> Outubro -> Fevereiro -> Janeiro -> Dezembro
    const nov = orderMonthsFromCurrent(opts, new Date(2026, 10, 27));
    assert.deepEqual(
      nov.map(o => o.text),
      ['Novembro', 'Outubro', 'Fevereiro', 'Janeiro', 'Dezembro']
    );
    // Em Janeiro: Janeiro -> Dezembro -> Novembro -> Outubro -> Fevereiro
    const jan = orderMonthsFromCurrent(opts, new Date(2027, 0, 5));
    assert.deepEqual(
      jan.map(o => o.text),
      ['Janeiro', 'Dezembro', 'Novembro', 'Outubro', 'Fevereiro']
    );
  });

  test('escolhe linha Em andamento antes de Lavrado e evita Inutilizado; prefere Alterar e nunca Excluir', () => {
    const chosen = chooseProtocolRowAction([
      {
        rowText: '1720 1324 2 99 99 orion ESCRITURA Inutilizado',
        actions: [
          { selector: '[a0]', label: 'Consultar', classes: 'fa-eye' },
          { selector: '[a1]', label: 'Alterar', classes: 'fa-pencil' },
          { selector: '[a2]', label: 'Excluir', classes: 'fa-trash' }
        ]
      },
      {
        rowText: '1725 1331 2 103 103 orion ESCRITURA COMPRA E VENDA Lavrado',
        actions: [
          { selector: '[b0]', label: 'Consultar', classes: 'fa-eye' },
          { selector: '[b1]', label: 'Alterar', classes: 'fa-pencil' }
        ]
      },
      {
        rowText: '1722 - - - - orion ESCRITURA INVENTÁRIO Em andamento',
        actions: [
          { selector: '[c0]', label: 'Consultar', classes: 'fa-eye' },
          { selector: '[c1]', label: 'Alterar', classes: 'fa-pencil' },
          { selector: '[c2]', label: 'Excluir', classes: 'fa-trash' }
        ]
      }
    ]);
    assert.equal(chosen?.action.selector, '[c1]');
    assert.equal(chosen?.action.kind, 'alterar');

    const onlyDelete = chooseProtocolRowAction([
      { rowText: '1722 Em andamento', actions: [{ selector: '[x]', label: 'Excluir', classes: 'fa-trash' }] }
    ]);
    assert.equal(onlyDelete, null);
  });
});
