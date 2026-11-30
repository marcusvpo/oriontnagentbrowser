---
id: V-2.4.4
titulo: 'Cancelamento de Orçamento e Registro de Desistência para Gestão Comercial'
modulo: geral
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
  rotinas_pre_requisito: ['V-2.2.1']
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Consulta > Orçamentos'
        elemento_real: 'Notas > Consultas > Orçamentos'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwziepfa4efso9-28] | x=729, y=192, 327x20'
      - passo: 3
        alvo_documentado: 'Excluir'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 3, a tela está sem dados (grade com 7 coluna(s) visível(is) (N° Orçamento, Data criação, N° Protocolo, Solicitante, Escrevente, Status) e 0 linhas de dados; controles inativos: "Filtrar" (Período de pesquisa inválido), "Imprimir" (Realize uma busca com resultados para imprimir)). Há botão "Adicionar" na tela, mas o auto-seed estava desligado nesta execução. Outra rotina do sistema gera esses registros: V-2.2.1 — Abertura de Orçamento Completo e Cadastro/Reaproveitamento de Solicitante.

#### Descrição:
Procedimento para efetuar a exclusão/cancelamento de orçamentos descartados no **ORION TN** ou registrar formalmente a desistência comercial da parte, viabilizando o controle gerencial de perdas e a apuração de métricas de atendimento por escrevente no cartório.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina V-2.2.1 (Abertura de Orçamento Completo e Cadastro/Reaproveitamento de Solicitante) para criar o registro necessário.
2. Reexecutar a auditoria da rotina V-2.4.4.

* **Rotinas pré-requisito (executar antes):** **V-2.2.1**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu superior e clique em **Notas > Consulta > Orçamentos**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Orçamentos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Consulta > Orçamentos"**, porém na versão atual do Orion TN a tela fica em **"Notas > Consultas > Orçamentos"** (confiança: 88% — Equivalência de folha: "Consulta" ≡ submenu "Consultas" (mesmo radical sob "Notas"); "Orçamentos" ≡ "Orçamentos" (mesma chave de folha sob "Notas > Consultas")). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (N° Orçamento, Data criação, N° Protocolo, Solicitante, Escrevente, Status).
2. Realize a busca do orçamento com status **Em aberto** que deseja gerenciar.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (N° Orçamento, Data criação, N° Protocolo, Solicitante, Escrevente, Status).
3. Para invalidar ou excluir definitivamente um orçamento:
   [aqui vai a print "passo-03.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Excluir"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (N° Orçamento, Data criação, N° Protocolo, Solicitante, Escrevente, Status).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Excluir"
   * Clique na opção de **Excluir**.
   * O sistema atualizará o status do registro para **Cancelado**.
   * Um orçamento cancelado permanece no histórico para auditoria, mas fica permanentemente bloqueado para qualquer reaproveitamento ou conversão em protocolo.
4. Para registrar a desistência comercial de um cliente:
   * Clique na opção de alterar status para **Desistência**.
   * O sistema marcará o registro com o status **Desistência**, registrando o desfecho do atendimento.
5. Para extrair métricas gerenciais e acompanhar a produtividade da equipe:
   * Na tela de **Consulta de Orçamentos**, selecione o status **Desistência**.
   * Defina o **Período** desejado e selecione o **Escrevente** que deseja avaliar.
   * Clique no botão de filtrar para obter o quantitativo total de negócios não concretizados por profissional e analisar os índices de conversão do cartório.

* **Observação: O status "Cancelado" deve ser utilizado para erros operacionais e digitações incorretas; o status "Desistência" deve ser utilizado para cotações válidas em que o usuário optou por não lavrar o ato.**
* **Observação: O acompanhamento de desistências permite à administração do cartório identificar gargalos de atendimento, divergências de prazos ou preços e aprimorar a retenção de clientes.**
* **Dica / Caso Real do 0800: Após alterar permissões de um perfil de acesso no módulo de Usuários, oriente os colaboradores a realizarem **Logoff** e efetuarem novo login para que as permissões de sessão sejam atualizadas.**
