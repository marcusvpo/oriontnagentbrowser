/**
 * ADR-043 — Rodada Global de Sanitização (offline). Cada caso reproduz um achado da Seção 5 de
 * `auditoria/mapeamento-telas/resultado-final-471-comunicacao-geral.md` com o texto real do KB.
 */
import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import { buildAttDiagnosis, isHomeRoute, type ScreenStructuralInventory } from '../att-screen-advisor.js';
import { dropRedundantTail, resolveCanonicalMenuPath, stripGenericGrouping, type CanonicalMenuItem } from '../menu-canonical.js';
import { detectImplicitScreenNavigation } from '../menu-implicit-nav.js';
import { collectNextStepTargets, dataValueBolds } from '../menu-landing-coherence.js';
import { chooseMenuItem, planImplicitScreenNavigation, type DocumentedMenuPath, type MenuTreeItem } from '../menu-path.js';
import { footerCandidateReason, forbiddenMeasuredReason } from '../navigation-guard.js';
import { detectPresupposedRecord } from '../presupposed-record.js';
import { setScreenCatalogForTesting, type OrionScreenCatalog } from '../route-crawler.js';
import type { RoutineStep } from '../types.js';

const stepOf = (stepNumber: number, rawText: string, targets: string[] = [], actionType: RoutineStep['actionType'] = 'click'): RoutineStep => ({
  stepNumber,
  rawText,
  targets,
  actionType
});
const docPath = (p: string): DocumentedMenuPath => ({ segments: p.split(' > '), sourceText: `**${p}**` });
const asMenuItems = (items: CanonicalMenuItem[]): MenuTreeItem[] =>
  items.map((i, idx) => ({ chain: i.chain, hasChildren: i.hasChildren, disabled: !!i.disabled, selectors: i.chain.map((_, k) => `#m${idx}-${k}`) }));

/** Recorte da árvore viva do Orion TN 06.05.02 (Produtos). */
const TN: CanonicalMenuItem[] = [
  { chain: ['Notas'], hasChildren: true },
  { chain: ['Notas', 'Protocolos'], hasChildren: false },
  { chain: ['Notas', 'Orçamentos'], hasChildren: false },
  { chain: ['Notas', 'Consultas'], hasChildren: true },
  { chain: ['Notas', 'Consultas', 'Protocolos'], hasChildren: false },
  { chain: ['Notas', 'Consultas', 'Orçamentos'], hasChildren: false },
  { chain: ['Administração'], hasChildren: true },
  { chain: ['Administração', 'Importações de arquivos'], hasChildren: false },
  { chain: ['Administração', 'Cadastro de Pessoas Jurídicas'], hasChildren: false },
  { chain: ['Administração', 'Comunicações'], hasChildren: true },
  { chain: ['Administração', 'Comunicações', 'Auditoria de Selos'], hasChildren: false },
  { chain: ['Históricos'], hasChildren: false },
  { chain: ['Configurações'], hasChildren: true },
  { chain: ['Configurações', 'Parametrizações'], hasChildren: false },
  { chain: ['Configurações', 'Cadastros auxiliares'], hasChildren: true },
  { chain: ['Configurações', 'Cadastros auxiliares', 'Tipo de documento'], hasChildren: false }
];

/** Recorte da árvore viva do Orion Caixa (47 itens em /webCaixa, evidência da Fase 4). */
const CAIXA: CanonicalMenuItem[] = [
  { chain: ['Administração'], hasChildren: true },
  { chain: ['Administração', 'Controle de caixa'], hasChildren: true },
  { chain: ['Administração', 'Controle de caixa', 'Abertura'], hasChildren: false },
  { chain: ['Administração', 'Controle de caixa', 'Fechamento'], hasChildren: false },
  { chain: ['Administração', 'Controle de caixa', 'Suprimento'], hasChildren: false },
  { chain: ['Administração', 'Controle de caixa', 'Sangria'], hasChildren: false },
  { chain: ['Administração', 'Controle de caixa', 'Conferência de caixa'], hasChildren: false },
  { chain: ['Administração', 'Pagamentos'], hasChildren: false },
  { chain: ['Administração', 'Consultas'], hasChildren: true },
  { chain: ['Administração', 'Consultas', 'Certidões e serviços'], hasChildren: false },
  { chain: ['Relatórios'], hasChildren: true },
  { chain: ['Relatórios', 'Caixa'], hasChildren: false },
  { chain: ['Relatórios', 'Controle de cheques'], hasChildren: false }
];

describe('ADR-043 §1 — protocolo pressuposto depois de caminho de menu', () => {
  test('textos reais do KB: navega até a listagem e abre o registro antes do passo seguinte', () => {
    const cases: Array<[string, string]> = [
      ['C-GERAL-01', 'No Orion TN, acesse o menu **Notas** > submenu **Protocolo** e localize o ato rejeitado.'],
      ['C-GERAL-02', 'No Orion TN, abra o protocolo afetado no menu **Notas** > **Protocolo**.'],
      ['C-GERAL-03', 'No Orion TN, acesse **Notas** > submenu **Protocolo** e abra o ato rejeitado.'],
      ['C-GERAL-06', 'No Orion TN, acesse o menu **Notas** > **Protocolo** e abra a escritura imobiliária.'],
      ['C-GERAL-07', 'No Orion TN, acesse **Notas** > submenu **Protocolo** e abra o ato apontado com inconsistência.'],
      ['R-37.1', 'No módulo **Notas**, acesse a aba **Protocolos** e abra o protocolo originado ou associado ao pedido do Cartflow.'],
      ['C-FIN-09', 'No **Orion TN**, abra o protocolo através do menu **Notas > Protocolo**.'],
      ['R-9.0', '**Para cancelar selos de atos específicos:** Acesse **Notas > Protocolo**, abra o ato e acesse a aba de **Custas**.']
    ];
    for (const [id, rawText] of cases) {
      const ctx = detectPresupposedRecord(stepOf(1, rawText));
      assert.equal(ctx?.timing, 'after_navigation', `${id}: ${rawText}`);
      assert.equal(ctx?.mode, 'existing', id);
      assert.equal(ctx?.stepNumber, 1, id);
    }
  });

  test('não dispara em criação, em listagem sem abertura nem em locução sem navegação', () => {
    const none = [
      'Acesse o menu **Notas > Novo protocolo** e abra o protocolo.',
      'Acesse **Notas > Consultas > Protocolos** para conferir a grade.',
      'Acesse **Notas > Orçamentos** e abra o orçamento.',
      'No módulo **Notas**, clique em **Protocolos**.'
    ];
    for (const rawText of none) assert.equal(detectPresupposedRecord(stepOf(1, rawText)), null, rawText);
  });

  test('a locução de dentro do protocolo (ADR-042) continua before_step', () => {
    assert.equal(detectPresupposedRecord(stepOf(1, 'Na tela do Protocolo aberto, acesse o card **Anexos**.'))?.timing, 'before_step');
  });
});

describe('ADR-043 §2 — Camada 2 com "a aba X" fora da Home ou com entidade aberta', () => {
  const items = asMenuItems(TN);
  const step2 = stepOf(
    2,
    'Acesse a aba **Documentos / Anexos** para visualizar a árvore de arquivos categorizados pelo checklist.',
    ['Documentos / Anexos']
  );

  test('o detector expõe o qualificador "aba"', () => {
    assert.equal(detectImplicitScreenNavigation(step2)?.qualifier, 'aba');
    assert.equal(detectImplicitScreenNavigation(stepOf(1, 'Acesse o menu **Parametrizações**.'))?.qualifier, 'menu');
  });

  test('"a aba X" fora da tela inicial não navega (R-37.1 P2)', () => {
    const implicit = detectImplicitScreenNavigation(step2)!;
    const plan = planImplicitScreenNavigation({ step: step2, implicit, items, context: { modulo: 'comunicacao' }, atHome: false });
    assert.equal(plan.kind, 'skip');
    assert.match(plan.kind === 'skip' ? plan.reason : '', /aba da tela aberta/);
  });

  test('com o registro pressuposto aberto nenhuma tela citada sem `>` navega', () => {
    const s = stepOf(2, 'Acesse **Parametrizações**.', ['Parametrizações']);
    const implicit = detectImplicitScreenNavigation(s)!;
    assert.ok(implicit, 'gatilho reconhecido');
    const plan = planImplicitScreenNavigation({ step: s, implicit, items, context: { entityOpen: true }, atHome: true });
    assert.equal(plan.kind, 'skip');
  });
});

describe('ADR-043 §3 — equivalências de menu com destino real conhecido', () => {
  test('M-58.0: Administração > Parâmetros > Importação de arquivos -> Administração > Importações de arquivos (sem cauda)', () => {
    for (const p of ['Administração > Parâmetros > Importação de arquivos', 'Notas > Cadastros auxiliares > Importação de arquivos']) {
      const r = resolveCanonicalMenuPath(p.split(' > '), TN);
      assert.deepEqual(r?.chain, ['Administração', 'Importações de arquivos'], p);
      assert.deepEqual(r?.tail, [], p);
      assert.equal(r?.basis, 'explicit_equivalence', p);
    }
    // A equivalência genérica de Parâmetros continua valendo para as abas de Parametrizações
    assert.deepEqual(resolveCanonicalMenuPath(['Administração', 'Parâmetros', 'E-mail'], TN)?.chain, ['Configurações', 'Parametrizações']);
  });

  test('R-1.5: Administração > Logs e Histórico -> raiz-folha Históricos, inclusive no chooseMenuItem', () => {
    const r = resolveCanonicalMenuPath(['Administração', 'Logs e Histórico'], TN);
    assert.deepEqual(r?.chain, ['Históricos']);
    const m = chooseMenuItem([docPath('Administração > Logs e Histórico')], asMenuItems(TN));
    assert.deepEqual(m?.item.chain, ['Históricos']);
  });

  test('Orion Caixa: agrupamento genérico "Menu de Pagamentos" ≡ "Pagamentos"', () => {
    assert.equal(stripGenericGrouping('Menu de Pagamentos'), 'Pagamentos');
    assert.equal(stripGenericGrouping('Menu'), 'Menu');
    const r = resolveCanonicalMenuPath(['Administração', 'Menu de Pagamentos', 'Notas'], CAIXA);
    assert.deepEqual(r?.chain, ['Administração', 'Pagamentos']);
    assert.deepEqual(r?.tail, ['Notas']);
    assert.match(r?.evidence ?? '', /agrupamento genérico/);
    // Sem o menu "Pagamentos" na árvore (Orion TN), nada é adivinhado
    assert.equal(resolveCanonicalMenuPath(['Administração', 'Menu de Pagamentos', 'Notas'], TN), null);
  });

  test('Orion Caixa: abreviação da folha pelo radical do menu pai', () => {
    assert.deepEqual(resolveCanonicalMenuPath(['Administração', 'Controle de Caixa', 'Abertura de Caixa'], CAIXA)?.chain, [
      'Administração',
      'Controle de caixa',
      'Abertura'
    ]);
    assert.deepEqual(resolveCanonicalMenuPath(['Relatórios', 'Relatório de Caixa'], CAIXA)?.chain, ['Relatórios', 'Caixa']);
    // "Suprimento e Sangria" cita duas telas: segue sem destino (nada é adivinhado)
    assert.equal(resolveCanonicalMenuPath(['Administração', 'Controle de Caixa', 'Suprimento e Sangria'], CAIXA), null);
  });
});

describe('ADR-043 §4/§5 — cauda redundante e memória de rota invalidada', () => {
  test('cauda com a mesma chave de folha da tela alcançada é descartada (M-19.0/M-20.0)', () => {
    assert.deepEqual(dropRedundantTail(['Pessoa jurídica'], ['Administração', 'Cadastro de Pessoas Jurídicas']), []);
    assert.deepEqual(dropRedundantTail(['Pessoa jurídica', 'Sócios'], ['Administração', 'Cadastro de Pessoas Jurídicas']), ['Sócios']);
    assert.deepEqual(dropRedundantTail(['E-mail'], ['Configurações', 'Parametrizações']), ['E-mail']);
  });

  test('chooseMenuItem não carrega a cauda redundante', () => {
    const m = chooseMenuItem([docPath('Administração > Cadastro de Pessoas Jurídicas > Pessoa Jurídica')], asMenuItems(TN));
    assert.deepEqual(m?.item.chain, ['Administração', 'Cadastro de Pessoas Jurídicas']);
    assert.equal(m?.tail, undefined, 'sem aba a cobrar');
  });

  test('rota da auditoria anterior é ignorada quando o resolvedor canônico atual chega a outra cadeia viva (V-2.4.2)', () => {
    const items = asMenuItems(TN);
    const documented = [docPath('Notas > Consulta > Orçamentos')];
    const viaPrior = chooseMenuItem(documented, items, [['Notas', 'Orçamentos']]);
    assert.deepEqual(viaPrior?.item.chain, ['Notas', 'Consultas', 'Orçamentos']);
    assert.notEqual(viaPrior?.viaPriorAudit, true);
    // Sem divergência do resolvedor, a memória segue valendo
    const kept = chooseMenuItem([docPath('Notas > Protocolo')], items, [['Notas', 'Protocolos']]);
    assert.equal(kept?.viaPriorAudit, true);
  });
});

describe('ADR-043 §6 — link do rodapé não é alvo de clique', () => {
  const step = stepOf(3, 'Clique no ícone de **Visualizar** sobre o arquivo.', ['Visualizar']);

  test('rodapé com texto diferente do alvo é vetado (R-37.1 P3)', () => {
    assert.ok(footerCandidateReason(step, { name: 'Saiba as novidades dessa versão!', inFooter: true }), 'rodapé vetado');
    assert.ok(
      forbiddenMeasuredReason(step, { tagName: 'a', innerText: 'Saiba as novidades dessa versão!', isFooter: true }),
      'veto também na geometria medida'
    );
  });

  test('rodapé com o texto exato do alvo e nó fora do rodapé seguem aceitos', () => {
    assert.equal(footerCandidateReason(step, { name: 'Visualizar', inFooter: true }), null);
    assert.equal(footerCandidateReason(step, { name: 'Saiba as novidades', inFooter: false }), null);
  });
});

describe('ADR-043 §7 — Catálogo de Telas não contextualiza a Home', () => {
  const HOME_CATALOG: OrionScreenCatalog = {
    version: '06.05.02',
    level: 1,
    screens: [
      {
        id: '016',
        modulo: 'Notas',
        chain: ['Notas', 'Orçamento rápido'],
        slug: 'notas-orcamento-rapido',
        status: 'captured',
        openedAs: 'route',
        routeHash: '#/inicio',
        pageTitle: 'Orçamento rápido',
        tabs: [],
        headings: ['Orçamento rápido'],
        buttons: ['Calcular'],
        fields: ['Natureza'],
        tables: []
      }
    ]
  } as OrionScreenCatalog;
  after(() => setScreenCatalogForTesting(undefined));

  test('isHomeRoute', () => {
    for (const r of ['#/inicio', '#/inicio/', '#/home', '', '#']) assert.equal(isHomeRoute(r), true, r);
    assert.equal(isHomeRoute('#/protocolo'), false);
  });

  test('Raio-X lido em #/inicio sai sem contexto_catalogo_nivel1', () => {
    setScreenCatalogForTesting(HOME_CATALOG);
    const inventory: ScreenStructuralInventory = { route: '#/inicio', title: 'Início', inModal: false, sections: [], tabs: [], fields: [], buttons: [] };
    const d = buildAttDiagnosis({ stepNumber: 2, stepText: 'Acesse a aba **Partes**.', targets: ['Partes'], inventory, product: 'Orion TN' });
    assert.equal(d.catalogContext, undefined);
  });
});

describe('ADR-043 §9 — Camada 4 ignora valores de dado (C-ATOS-01/05) e passo da tela inicial (R-1.5)', () => {
  test('negritos de valor de dado', () => {
    assert.deepEqual(
      dataValueBolds('Crie ou selecione a natureza específica **Divórcio Direto S/ Imóvel** e, na aba de integrações, desmarque a exigência.'),
      ['Divórcio Direto S/ Imóvel']
    );
    assert.deepEqual(dataValueBolds('Localize a natureza desejada (ex.: **Inventário e Partilha**) e clique no botão **Editar**.'), ['Inventário e Partilha']);
    assert.deepEqual(dataValueBolds('Selecione a opção **Sim** e clique em **Salvar**.'), [], 'opção é controle');
    assert.deepEqual(dataValueBolds('Preencha o campo **Natureza**.'), []);
  });

  test('C-ATOS-05: o passo seguinte só cita valor de dado e ação genérica -> nada a exigir na tela de pouso', () => {
    const steps = [
      stepOf(1, 'Acesse o menu **Configurações > Cadastros Auxiliares > Naturezas de Atos**.', ['Configurações > Cadastros Auxiliares > Naturezas de Atos']),
      stepOf(2, 'Localize a natureza desejada (ex.: **Inventário e Partilha**) e clique no botão **Editar**.', ['Inventário e Partilha', 'Editar'])
    ];
    assert.deepEqual(collectNextStepTargets(steps, 1), []);
  });

  test('controle real do passo seguinte continua exigido', () => {
    const steps = [stepOf(1, 'Acesse **A > B**.', ['A > B']), stepOf(2, 'Preencha o campo **Data inicial**.', ['Data inicial'], 'fill')];
    assert.deepEqual(collectNextStepTargets(steps, 1), ['Data inicial']);
  });

  test('R-1.5: passo seguinte na tela inicial encerra a conferência', () => {
    const steps = [
      stepOf(2, 'Para rastrear ações de colaboradores, vá em **Administração > Logs e Histórico**.', ['Administração > Logs e Histórico']),
      stepOf(3, 'Para monitoramento de prazos, consulte o painel **Dashboard** na tela inicial.', ['Dashboard'])
    ];
    assert.deepEqual(collectNextStepTargets(steps, 2), []);
  });
});
