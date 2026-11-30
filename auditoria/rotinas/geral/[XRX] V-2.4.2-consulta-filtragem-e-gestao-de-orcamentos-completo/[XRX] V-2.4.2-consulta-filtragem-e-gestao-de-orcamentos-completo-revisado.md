---
id: V-2.4.2
titulo: 'Consulta, Filtragem e Gestão de Orçamentos Completos'
modulo: geral
secao: V
auditoria_ui:
  data_execucao: '2026-11-30'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['V-2.2.1']
  prints_geradas: 2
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
        confianca: 0.95
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmx3t6wqy53luiz-28] | x=686, y=192, 327x20'
      - passo: 2
        alvo_documentado: 'Número do Orçamento'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Período / Data'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'CPF / CNPJ ou Nome'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  historico_reauditoria:
    - data: '2026-11-30'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: false
      bloqueio_anterior:
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'No passo 2, a tela está sem dados (grade com 7 coluna(s) visível(is) (N° Orçamento, Data criação, N° Protocolo, Solicitante, Escrevente, Status) e 0 linhas de dados; controles inativos: "Filtrar" (Período de pesquisa inválido), "Imprimir" (Realize uma busca com resultados para imprimir)). Há botão "'
      bloqueio_atual:
        passo: 2
        tipo: 'Dependência Cruzada de Rotina'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Notas > Consulta > Orçamentos'
          real: 'Notas > Consultas > Orçamentos'
          confirmada_ao_vivo: true
          usada_como_dica: true
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 7 coluna(s) visível(is) (N° Orçamento, Data criação, N° Protocolo, Solicitante, Escrevente, Status) e 0 linhas de dados; mensagem da tela: "Não existem protocolo cadastrados."; controles inativos: "Filtrar" (Período de pesquisa inválido), "Imprimir" (Realize uma busca com resultados para imprimir)). Há botão "Adicionar" na tela, mas o auto-seed estava desligado nesta execução. Outra rotina do sistema gera esses registros: V-2.2.1 — Abertura de Orçamento Completo e Cadastro/Reaproveitamento de Solicitante.

#### Descrição:
Procedimento para pesquisar, filtrar e acompanhar a carteira de orçamentos completos no **ORION TN** através do menu de consulta, permitindo converter registros em aberto em protocolos diretamente pela listagem.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina V-2.2.1 (Abertura de Orçamento Completo e Cadastro/Reaproveitamento de Solicitante) para criar o registro necessário.
2. Reexecutar a auditoria da rotina V-2.4.2.

* **Rotinas pré-requisito (executar antes):** **V-2.2.1**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu superior e clique em **Notas > Consulta > Orçamentos**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Orçamentos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Consulta > Orçamentos"**, porém na versão atual do Orion TN a tela fica em **"Notas > Consultas > Orçamentos"** (confiança: 95% — Rota comprovada numa auditoria anterior e reconfirmada na árvore de navegação real desta execução). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (N° Orçamento, Data criação, N° Protocolo, Solicitante, Escrevente, Status).
2. Na tela de pesquisa, utilize os campos de filtro conforme a sua necessidade:
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Mês de Referência** · (2) **Escrevente** · (3) **Status / Em aberto / Protocolado / Cancelado / Desistência**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Número do Orçamento"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Período / Data"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"CPF / CNPJ ou Nome"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (N° Orçamento, Data criação, N° Protocolo, Solicitante, Escrevente, Status).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Número do Orçamento", "Período / Data", "CPF / CNPJ ou Nome"
   * **Número do Orçamento**: digite o código identificador se já possuir o número.
   * **Período / Data**: defina a data inicial e final (ex.: data de hoje para consultar a produção do dia).
   * **Mês de Referência**: selecione o mês específico para apurações mensais.
   * **CPF / CNPJ ou Nome**: digite os dados do solicitante para buscar orçamentos vinculados a uma pessoa específica.
   * **Escrevente**: selecione o nome do escrevente para restringir a busca aos atendimentos daquele operador.
   * **Status**: selecione o estado do orçamento entre **Em aberto** (pendentes de protocolo), **Protocolado** (já convertidos), **Cancelado** ou **Desistência**.
3. Clique no botão de busca/filtrar para carregar a listagem de registros correspondentes.
4. Para gerar um protocolo diretamente a partir do resultado da pesquisa:
   * Localize o orçamento com status **Em aberto** desejado.
   * Clique no botão **Gerar Protocolo** na própria linha do registro.
   * Confirme a conversão para obter o número do novo protocolo.

* **Observação: O botão de gerar protocolo fica indisponível para registros que já estejam com o status "Protocolado".**
* **Observação: Para obter a relação de todos os orçamentos sob a responsabilidade de um funcionário que aguardam retorno do cliente, basta filtrar pelo nome do **Escrevente** com o status **Em aberto**.**
* **Dica / Caso Real do 0800: Após alterar permissões de um perfil de acesso no módulo de Usuários, oriente os colaboradores a realizarem **Logoff** e efetuarem novo login para que as permissões de sessão sejam atualizadas.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [XRX] dependencia_cruzada_rotina
* **Bloqueio anterior:** passo não registrado — Dependência Cruzada de Rotina: No passo 2, a tela está sem dados (grade com 7 coluna(s) visível(is) (N° Orçamento, Data criação, N° Protocolo, Solicitante, Escrevente, Status) e 0 linhas de dados; controles inativos: "Filtrar" (Período de pesquisa inválido), "Imprimir" (Realize uma busca com resultados para imprimir)). Há botão " → **mantido** (agora: passo 2, Dependência Cruzada de Rotina)
* **Cura reaproveitada (passo 1):** "Notas > Consulta > Orçamentos" → "Notas > Consultas > Orçamentos" — reconfirmada ao vivo nesta execução (a dica anterior localizou o nó)
