---
id: V-3.2.3
titulo: 'Configuração e Cálculo do ITBI por Alíquota Municipal no Protocolo'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['V-5.1.5', 'D-3.19', 'D-3.23']
  contexto_pressuposto:
    entidade: 'protocolo'
    passo: 1
    aberto: true
    listagem: '#/protocolo'
    acao_linha: 'alterar'
    rota: '#/protocolo/alterar/2085'
    motivo: 'protocolo existente aberto em leitura a partir de Notas > Consultas > Protocolos (escrevente "Erik Marques" + Mês de recepção = "Outubro"; grade sem linhas ao abrir a tela; após acionar "Filtrar" a grade passou a ter 2 linha(s) (nada foi gravado); ação "alterar"); nada foi gravado'
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Cartório']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  historico_reauditoria:
    - data: '2026-11-27'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'atualizacao_editorial'
      tags_anteriores: ['ATT']
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: false
      bloqueio_anterior:
        passo: 1
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita "Custas", "ITBI", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração'
      bloqueio_atual:
        passo: 1
        tipo: 'Dependência Cruzada de Rotina'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
    - data: '2026-11-27'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: true
      bloqueio_anterior:
        passo: 1
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem l'
      bloqueio_atual:
        passo: 2
        tipo: 'Dependência Cruzada de Rotina'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 14 coluna(s) visível(is) (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal) e 0 linhas de dados). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: V-5.1.5 — Inclusão de Múltiplos Imóveis, Exclusão e Clonagem de Imóveis no Protocolo; D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo.

#### Descrição:
Instrui como calcular o Imposto sobre Transmissão de Bens Imóveis (ITBI) incidente sobre a base de cálculo do ato, utilizando a busca preditiva de municípios, as alíquotas previamente cadastradas nas configurações do cartório ou a edição direta da alíquota em tela para municípios com alíquotas variáveis ou não parametrizadas.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina V-5.1.5 (Inclusão de Múltiplos Imóveis, Exclusão e Clonagem de Imóveis no Protocolo) para criar o registro necessário.
2. Executar antes a rotina D-3.19 (Criar Protocolo de Nota) para criar o registro necessário.
3. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina V-3.2.3.

* **Rotinas pré-requisito (executar antes):** **V-5.1.5**, **D-3.19**, **D-3.23**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card de **Custas** do protocolo, localize a seção de **ITBI**.
   [aqui vai a print "passo-01.png"]
   [aqui vai a print "passo-01-b.png"]
   > [!NOTE] **Demarcações na print:** (1) **Custas** · (2) **ITBI**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
2. Verifique a cidade sugerida por padrão (definida nas configurações gerais do **Cartório**).
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Cartório] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. Para alterar a cidade do imóvel:
   * Clique no campo de seleção da **Cidade**, digite o nome do município desejado e aguarde o sistema exibir a lista de sugestões logo abaixo.
   * Clique sobre a cidade correspondente na lista suspensa para selecioná-la.
4. O sistema carregará automaticamente a alíquota cadastrada para aquele município (exemplo: 3% para São Paulo).
   * Se a cidade não possuir alíquota previamente configurada no sistema, o campo virá zerado (**0,00%**).
5. Se necessário, clique diretamente sobre o campo da **Alíquota (%)** e digite o percentual correto desejado para o cálculo.
6. O sistema calculará instantaneamente o campo **Valor do ITBI** multiplicando a alíquota informada pela **Base de Cálculo** apurada no ato notarial.

* **Observação: O sistema permite a edição manual da alíquota a qualquer momento, garantindo flexibilidade operacional caso haja decisões judiciais, isenções parciais ou legislações municipais específicas.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [XRX] dependencia_cruzada_rotina
* **Bloqueio anterior:** passo 1 — Dependência Cruzada de Rotina: O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem l → **superado** (agora: passo 2, Dependência Cruzada de Rotina)
