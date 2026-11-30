---
id: C-GERAL-06
titulo: 'Persistência Estruturada de Metadados e Validação de Lote Mensal para a DOI'
modulo: geral
secao: C
auditoria_ui:
  data_execucao: '2026-11-30'
  status: dependencia_cruzada_rotina
  review_tags: ['CCC', 'XRX']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  etapas_externas:
    - passo: 8
      portal: 'Receita Federal'
  rotinas_pre_requisito: ['R-8.0', 'C-ATOS-04']
  contexto_pressuposto:
    entidade: 'protocolo'
    passo: 2
    aberto: true
    rota: '#/protocolo/cadastrar'
    motivo: 'a sessão já estava na tela de um protocolo'
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['DOI / Obrigações Fiscais']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Protocolo'
        elemento_real: 'Notas > Protocolos'
        camada: menu_path_resolution
        confianca: 0.9
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmx3p2tnrap4xeo-18] | x=503, y=67, 183x21'
  historico_reauditoria:
    - data: '2026-11-30'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['CCC', 'XRX']
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['CCC', 'XRX']
      bloqueio_superado: false
      bloqueio_anterior:
        passo: 2
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'O manual trabalha sobre um escritura que precisa existir antes (criado em outra rotina) e o alvo do passo 2 não estava na tela. Rotinas que o criam: R-8.0 — Gerar Orçamento Completo de Escrituras e Atos Notariais; C-ATOS-04 — Parametrização e Inclusão de Custas Especiais para Escrituras COHAB / CDHU'
      bloqueio_atual:
        passo: 2
        tipo: 'Dependência Cruzada de Rotina'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Notas > Protocolo'
          real: 'Notas > Protocolos'
          confirmada_ao_vivo: true
          usada_como_dica: true
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([CCC][XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** O manual trabalha sobre um escritura que precisa existir antes (criado em outra rotina) e o alvo do passo 2 não estava na tela. Rotinas que o criam: R-8.0 — Gerar Orçamento Completo de Escrituras e Atos Notariais; C-ATOS-04 — Parametrização e Inclusão de Custas Especiais para Escrituras COHAB / CDHU.
>
> **Etapas externas ([CCC]):** O passo 8 ocorre fora do Orion TN (Receita Federal); não foi executado nem fotografado. As demais etapas foram auditadas até o ponto de bloqueio.

#### Descrição:
O preenchimento descritivo da minuta não alimenta automaticamente a estrutura de tabelas relacionais exigida pela Receita Federal. O Orion TN dispõe de uma aba especializada denominada "DOI / Obrigações Fiscais" dentro do protocolo. Para que os dados sejam exportados no lote mensal, o operador deve acionar a rotina de persistência interna antes do fechamento formal do protocolo.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina R-8.0 (Gerar Orçamento Completo de Escrituras e Atos Notariais).
2. Executar antes a rotina C-ATOS-04 (Parametrização e Inclusão de Custas Especiais para Escrituras COHAB / CDHU).
3. Com o escritura aberto, reexecutar a auditoria da rotina C-GERAL-06.

* **Rotinas pré-requisito (executar antes):** **R-8.0**, **C-ATOS-04**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No Orion TN, acesse o menu **Notas** > **Protocolo** e abra a escritura imobiliária.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Protocolo"**, porém na versão atual do Orion TN a tela fica em **"Notas > Protocolos"** (confiança: 90% — Rota comprovada numa auditoria anterior e reconfirmada na árvore de navegação real desta execução). O texto do manual não foi alterado.
2. Navegue até a aba **DOI / Obrigações Fiscais**.
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [DOI / Obrigações Fiscais] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. Confira o preenchimento rigoroso dos campos específicos:
   * **Inscrição Municipal (IPTU):** Apenas algarismos numéricos, sem pontos, barras ou hífens.
   * **Número da Matrícula e Cartório de Registro de Imóveis (RI) Competente** devidamente selecionado na tabela auxiliar.
   * **Área do Imóvel** e **Unidade de Medida** (m² ou ha).
   * **Forma de Pagamento** (à vista, a prazo, financiamento bancário).
4. Clique no botão interno **Gravar Metadados da DOI** localizado no canto inferior da aba.
5. Em seguida, clique no botão **Salvar Protocolo** principal (`F10`).
6. Para gerar a declaração: Acesse **Comunicações** > **DOI** > clique em **Gerar Lote Mensal**.
7. Selecione o **Mês e Ano de Referência**, acione o botão **Validar Inconsistências** e, se nenhum alerta vermelho for reportado, clique em **Exportar Arquivo (.DEC)**.
8. Abra o programa oficial da Receita Federal (**Declaração sobre Operações Imobiliárias**) e importe o arquivo gerado para transmissão final.
   > [!IMPORTANT] **Etapa Externa (Fora do Orion TN):** este passo ocorre em ambiente externo ao Orion TN (**Receita Federal**). O agente não executou a ação nem fotografou a tela, para não gerar evidência falsa; o texto original do manual foi preservado e a validação desta etapa é humana.

* **Dica: Gere o lote preliminar da DOI até o dia 20 de cada mês para ter tempo hábil de sanar eventuais cadastros incompletos antes do prazo final da Receita no último dia útil.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [CCC][XRX] dependencia_cruzada_rotina → [CCC][XRX] dependencia_cruzada_rotina
* **Bloqueio anterior:** passo 2 — Dependência Cruzada de Rotina: O manual trabalha sobre um escritura que precisa existir antes (criado em outra rotina) e o alvo do passo 2 não estava na tela. Rotinas que o criam: R-8.0 — Gerar Orçamento Completo de Escrituras e Atos Notariais; C-ATOS-04 — Parametrização e Inclusão de Custas Especiais para Escrituras COHAB / CDHU → **mantido** (agora: passo 2, Dependência Cruzada de Rotina)
* **Cura reaproveitada (passo 1):** "Notas > Protocolo" → "Notas > Protocolos" — reconfirmada ao vivo nesta execução (a dica anterior localizou o nó)
