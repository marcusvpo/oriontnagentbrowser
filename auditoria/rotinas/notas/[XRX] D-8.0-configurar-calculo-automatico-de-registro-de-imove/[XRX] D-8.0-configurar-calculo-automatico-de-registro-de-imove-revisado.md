---
id: D-8.0
titulo: 'Configurar Cálculo Automático de Registro de Imóveis (RI)'
modulo: notas
secao: D
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.19', 'D-3.23', 'D-3.22']
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Custas e Emolumentos']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 17
      seletores_sem_afinidade_descartados: 4
      estado_restaurado: true
      gatilhos_testados:
        - tipo: tab
          rotulo: 'Comissões e mensalistas'
          deduzido_do_dom: false
          resultado: sem_efeito
        - tipo: tab
          rotulo: 'Parâmetros por estação'
          deduzido_do_dom: false
          resultado: tela_com_erro
        - tipo: tab
          rotulo: 'Faturamento'
          deduzido_do_dom: false
          resultado: tela_com_erro
        - tipo: tab
          rotulo: 'Produtos Orion'
          deduzido_do_dom: false
          resultado: tela_com_erro
        - tipo: tab
          rotulo: 'Painel de atalhos'
          deduzido_do_dom: false
          resultado: tela_com_erro
        - tipo: tab
          rotulo: 'Campos obrigatórios'
          deduzido_do_dom: false
          resultado: tela_com_erro
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 3 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.

#### Descrição:
Esta parametrização habilita o motor de cálculo da tabela de custas dos Registros de Imóveis no Orion TN. Quando ativada, a plataforma calcula de forma automatizada a estimativa dos emolumentos e taxas registrais tanto na elaboração de orçamentos quanto na abertura de protocolos de escrituras.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.19 (Criar Protocolo de Nota).
2. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo).
3. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo).
4. Com o protocolo aberto, reexecutar a auditoria da rotina D-8.0.

* **Rotinas pré-requisito (executar antes):** **D-3.19**, **D-3.23**, **D-3.22**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Configurações > Parametrizações**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Configurações** · (2) **Parametrizações**
2. No menu lateral esquerdo, selecione a opção **Protocolo**.
   [aqui vai a print "passo-02.png"]
3. Localize o card denominado **Custas e Emolumentos**.
   [aqui vai a print "passo-03.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Custas e Emolumentos] não localizado no DOM nem na Árvore de Acessibilidade, nem após 6 gatilho(s) revelador(es) seguro(s)
4. Marque as caixas de seleção (checkboxes) conforme o interesse da serventia:
   * **Calcular Registro de Imóveis Automaticamente nos Orçamentos**.
   * **Calcular Registro de Imóveis Automaticamente nos Protocolos**.
5. Clique no botão **Concluir / Salvar** localizado no canto inferior direito da tela.

* **Calcular Registro de Imóveis Automaticamente nos Orçamentos**.
   * **Calcular Registro de Imóveis Automaticamente nos Protocolos**.
5. Clique no botão **Concluir / Salvar** localizado no canto inferior direito da tela.

* **Observação: O cálculo baseia-se na tabela oficial de emolumentos de Registro de Imóveis do respectivo Estado cadastrada no sistema.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
