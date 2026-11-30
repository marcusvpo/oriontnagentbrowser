---
id: R-14.1
titulo: 'Dashboard de Validações Diárias de Acervo e Central de Obrigações Legais'
modulo: notas
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: read_only
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Dashboard > Comunicações e Obrigações Legais'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T04:56:16.033Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: []
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: []
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por semântica fechada sobre o catálogo (Camada 3) ("Dashboard > Comunicações e Obrigações Legais" -> "Dashboard > Comunicações" (#/dashboard/comunicacoes/geral)) não contém "DOI", "SEFAZ", "CENSEC / SIGNO", "Todas as Centrais", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Comunicações", "Visão Geral", "Por comunicação", "COMUNICAÇÃO", "NÃO VALIDADOS", "PRONTOS PARA ENVIO", "URGENTES", "ATRASADOS", "COM PENDÊNCIAS", "ENVIADOS", "TOTAL", "Saiba as novidades dessa versão!". Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
O Dashboard de Obrigações Legais do Orion TN 6.0 executa um motor automático de validação diária sobre todo o acervo de protocolos da serventia, classificando os atos lavrados perante as centrais regulatórias (SEFAZ, DOI, SIGNO/CENSEC: RCTO, CESDI, CEP e CTP). O painel apresenta uma visão Kanban em quatro colunas com painel lateral de saneamento e contagem regressiva de prazos legais.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No menu principal do sistema, acesse **Dashboard > Comunicações e Obrigações Legais** (ou aba de **Obrigações Legais**).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Dashboard** · (2) **Comunicações**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Dashboard > Comunicações e Obrigações Legais"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Cura de navegação descartada pela coerência pós-pouso: A tela alcançada por semântica fechada sobre o catálogo (Camada 3) ("Dashboard > Comunicações e Obrigações Legais" -> "Dashboard > Comunicações" (#/dashboard/comunicacoes/geral)) não contém "DOI", "SEFAZ", "CENSEC / SIGNO", "Todas as Centrais", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Comunicações", "Visão Geral", "Por comunicação", "COMUNICAÇÃO", "NÃO VALIDADOS", "PRONTOS PARA ENVIO", "URGENTES", "ATRASADOS", "COM PENDÊNCIAS", "ENVIADOS", "TOTAL", "Saiba as novidades dessa versão!".
2. Selecione a obrigação que deseja auditar no filtro superior (exemplo: **DOI**, **SEFAZ**, **CENSEC / SIGNO** ou **Todas as Centrais**).
3. Visualize a distribuição dos atos lavrados nas colunas do Kanban:
   * **Não Validado:** Protocolos recém-lavrados em fila para análise pelo motor diário de validações.
   * **Prontos para Envio:** Atos com 100% dos dados exigidos validados, prontos para transmissão em lote.
   * **Atrasados:** Atos cujo prazo regulatório de transmissão expirou ou está na data limite.
   * **Com Pendência:** Atos que contêm inconsistências cadastrais impeditivas de remessa.
4. Clique sobre qualquer card localizado na coluna **Com Pendência** para abrir o **Painel Lateral de Diagnóstico**.
5. Avalie a relação discriminada de pendências daquele ato (exemplo: ausência de inscrição municipal, CPF do cônjuge não validado ou valor de alienação zerado) e o tempo restante do prazo legal.
6. Clique no botão **Acessar Protocolo** no próprio painel lateral para ser direcionado imediatamente à tela de correção dos dados cadastrais.

* **Não Validado: Protocolos recém-lavrados em fila para análise pelo motor diário de validações.**
* **Prontos para Envio: Atos com 100% dos dados exigidos validados, prontos para transmissão em lote.**
* **Atrasados: Atos cujo prazo regulatório de transmissão expirou ou está na data limite.**
* **Com Pendência: Atos que contêm inconsistências cadastrais impeditivas de remessa.**
* **Observação: O motor de validações roda diariamente de forma automática de madrugada e também pode ser disparado sob demanda clicando no botão **Revalidar Acervo Agora**.**
* **Importante: A coluna **Atrasados** emite alerta visual com destaque em vermelho para evitar que o tabelionato sofra sanções administrativas ou multas decorrentes de atraso no cumprimento de prazos da Receita Federal ou Corregedoria.**
* **Dica / Caso Real do 0800: Evite o uso de aspas duplas, apóstrofos e quebras de linha manuais em campos de observações para comunicações com SISCOAF e CENSEC, prevenindo rejeições de schema XML.**
