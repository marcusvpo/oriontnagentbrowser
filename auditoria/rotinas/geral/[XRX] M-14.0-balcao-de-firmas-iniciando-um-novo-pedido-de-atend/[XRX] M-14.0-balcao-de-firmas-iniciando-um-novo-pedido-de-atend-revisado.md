---
id: M-14.0
titulo: 'Balcão de Firmas: Iniciando um Novo Pedido de Atendimento'
modulo: geral
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['R-10.0', 'M-13.0', 'M-14.2']
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Novo']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 1
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Novo cartão'
          deduzido_do_dom: false
          resultado: sem_efeito
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Firmas > Atendimento > Balcão de firmas'
        elemento_real: 'Firmas > Reconhecimento de firmas'
        camada: menu_path_resolution
        confianca: 0.81
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwzgvygtg6bmvr-7] | x=471, y=67, 162x21'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 7 coluna(s) visível(is) (Serviço, QTD, Série, Seq. Inicial, Seq. Final, R$ Unitário) e 0 linhas de dados; controles inativos: "Preencha o número do pedido" (Preencha o número do pedido), "Preencha a senha SGA" (Preencha a senha SGA), "Filtrar", "Tomador" (Para cadastrar um tomador faça a criação de um pedido)). Há botão "Novo cartão" na tela, mas o auto-seed estava desligado nesta execução. Outra rotina do sistema gera esses registros: R-10.0 — Abrir Pedido de Firmas no Balcão de Atendimento; M-13.0 — Abertura de Pedido de Firmas com Senha (Pré-Atendimento); M-14.2 — Balcão de Firmas: Lançando Serviços e Imprimindo Etiquetas.

#### Descrição:
Abre o ciclo de atendimento no balcão de firmas, gerando um identificador único de pedido para agregação dos reconhecimentos, autenticações e demais atos notariais a serem cobrados no caixa.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina R-10.0 (Abrir Pedido de Firmas no Balcão de Atendimento) para criar o registro necessário.
2. Executar antes a rotina M-13.0 (Abertura de Pedido de Firmas com Senha (Pré-Atendimento)) para criar o registro necessário.
3. Executar antes a rotina M-14.2 (Balcão de Firmas: Lançando Serviços e Imprimindo Etiquetas) para criar o registro necessário.
4. Reexecutar a auditoria da rotina M-14.0.

* **Rotinas pré-requisito (executar antes):** **R-10.0**, **M-13.0**, **M-14.2**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Firmas > Atendimento > Balcão de firmas** (ou pressione a tecla de atalho configurada, como **F2**).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Firmas** · (2) **Reconhecimento de firmas**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Firmas > Atendimento > Balcão de firmas"**, porém na versão atual do Orion TN a tela fica em **"Firmas > Reconhecimento de firmas"** (confiança: 81% — Equivalência canônica de menu: "Balcão de firmas" -> "Reconhecimento de firmas" (1 de 2 segmentos ancestrais coincidem)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Serviço, QTD, Série, Seq. Inicial, Seq. Final, R$ Unitário).
2. Se houver atendimento anterior concluído em tela, clique no botão **Novo** para zerar o formulário e gerar a nova numeração de pedido.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Serviço, QTD, Série, Seq. Inicial, Seq. Final, R$ Unitário).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Novo] não localizado no DOM nem na Árvore de Acessibilidade, nem após 1 gatilho(s) revelador(es) seguro(s)
3. Confirme se o campo **Escrevente** está preenchido com o seu usuário logado.
4. Caso o atendimento pertença a uma empresa conveniada, selecione o cliente no campo **Mensalista**; para clientes comuns de balcão, mantenha a opção padrão de consumidor avulso.
5. Prossiga para a busca de partes e lançamento dos atos do atendimento.

* **Importante: Cada atendimento finalizado gera um número de pedido que serve de chave de pagamento no caixa ou para emissão de nota fiscal/recibo.**
* **Dica / Caso Real do 0800: Para falhas em leitores biométricos (Futronic/SecuGen), reinicie o processo do **IntegradorSPCM** na bandeja do Windows e certifique-se de conectar o cabo em portas USB 3.0 diretas.**
