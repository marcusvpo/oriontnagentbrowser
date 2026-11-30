---
id: M-58.0
titulo: 'Gerenciar Importação de Arquivos'
modulo: geral
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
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
        alvo_documentado: 'Administração > Parâmetros > Importação de arquivos ou Notas > Cadastros auxiliares > Importação de arquivos'
        elemento_real: 'Configurações > Parametrizações'
        camada: menu_path_resolution
        confianca: 0.9
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwzhejz1eafnyo-130] | x=850, y=171, 175x20'
      - passo: 1
        alvo_documentado: 'Importação de arquivos'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T21:18:41.937Z'
    rota: '#/configuracoes'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Configurações', 'Cartão de assinatura', 'Cálculo de custas', 'Controle de guia', 'Geral']
    abas: []
    campos:
      - rotulo: 'Tipo'
        tipo: 'select'
      - rotulo: 'Qtd. na busca'
        tipo: 'text'
      - rotulo: 'Produto'
        tipo: 'select'
      - rotulo: 'Ativar rotina de bloqueio automático de cartões de assinatura'
        tipo: 'checkbox'
      - rotulo: 'Horário de execução'
        tipo: 'time'
      - rotulo: 'Para menos'
        tipo: 'radio'
        secao: 'Cartão de assinatura'
      - rotulo: 'Para mais'
        tipo: 'radio'
        secao: 'Cartão de assinatura'
      - rotulo: 'Truncado'
        tipo: 'radio'
        secao: 'Cartão de assinatura'
      - rotulo: 'Contábil'
        tipo: 'radio'
        secao: 'Cartão de assinatura'
      - rotulo: 'Diário'
        tipo: 'radio'
        secao: 'Cartão de assinatura'
      - rotulo: 'Semanal'
        tipo: 'radio'
        secao: 'Cartão de assinatura'
      - rotulo: 'Mensal'
        tipo: 'radio'
        secao: 'Cartão de assinatura'
      - rotulo: 'Zera anualmente'
        tipo: 'checkbox'
        secao: 'Cartão de assinatura'
      - rotulo: 'Otimizar consultas e telas Atenção! Necessário fazer um novo login'
        tipo: 'checkbox'
        secao: 'Cartão de assinatura'
    botoes: ['Concluir', 'Voltar']
    alvos_do_passo: []
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: []
    pistas_mapa_rotas:
      - alvo: 'Importação de arquivos'
        menu: 'Administração > Importações de arquivos'
        rota: '#/importacaoRecolhimetoExterno'
        encontrado_em: 'section'
        rotulo_real: 'Importação de arquivos'
      - alvo: 'Importação de arquivos'
        menu: 'Administração > Importações de arquivos'
        rota: '#/importacaoRecolhimetoExterno'
        encontrado_em: 'section'
        rotulo_real: 'Importação de arquivos'
    contexto_catalogo_nivel1:
      id_tela: '110'
      menu: 'Configurações > Parametrizações'
      rota: '#/configuracoes'
      nivel: 2
      estado_nivel2: 'explored'
      abas: ['Geral', 'Captura e digitalização', 'Parâmetros por estação', 'Sequência', 'Comunicações', 'Campos obrigatórios', 'Painel de atalhos', 'Pedido de firmas', 'Comissões e mensalistas', 'E-mail', 'Faturamento', 'Protocolo', 'Certidão', 'Editor', 'Produtos Orion', 'Inteligência Artificial', 'WhatsApp', 'Impressão']
      secoes: ['Configurações', 'Cartão de assinatura', 'Cálculo de custas', 'Controle de guia', 'Geral']
      tabelas: []
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho de menu real **Configurações > Parametrizações** foi aberto (rota #/configuracoes), mas a tela não tem a aba/seção "Importação de arquivos" citada pelo manual. Abas e seções lidas ao vivo na tela: "Geral", "Captura e digitalização", "Parâmetros por estação", "Sequência", "Comunicações", "Campos obrigatórios", "Painel de atalhos", "Pedido de firmas", "Comissões e mensalistas", "E-mail", "Faturamento", "Protocolo", "Certidão", "Editor", "Produtos Orion", "Inteligência Artificial", "WhatsApp", "Impressão", "Cartão de assinatura", "Cálculo de custas", "Controle de guia". Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/configuracoes**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Configurações**, **Cartão de assinatura**, **Cálculo de custas**, **Controle de guia**, **Geral**.
> * **Campos:** **Tipo**, **Qtd. na busca**, **Produto**, **Ativar rotina de bloqueio automático de cartões de assinatura**, **Horário de execução**, **Para menos** (Cartão de assinatura), **Para mais** (Cartão de assinatura), **Truncado** (Cartão de assinatura), **Contábil** (Cartão de assinatura), **Diário** (Cartão de assinatura), **Semanal** (Cartão de assinatura), **Mensal** (Cartão de assinatura), **Zera anualmente** (Cartão de assinatura), **Otimizar consultas e telas Atenção! Necessário fazer um novo login** (Cartão de assinatura).
> * **Botões:** **Concluir**, **Voltar**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Importação de arquivos" aparece em **Administração > Importações de arquivos** (#/importacaoRecolhimetoExterno, seção **Importação de arquivos**); "Importação de arquivos" aparece em **Administração > Importações de arquivos** (#/importacaoRecolhimetoExterno, seção **Importação de arquivos**).
> * **Contexto do Catálogo Nível 2 (`110`, consultivo):** tela **Configurações > Parametrizações**.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Ambiente de auditoria e monitoramento de cargas e importações de dados externos (migração de fichas de firma, remessas bancárias, cargas de tabelas auxiliares), registrando datas, logs e registros processados.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Administração > Parâmetros > Importação de arquivos** (ou **Notas > Cadastros auxiliares > Importação de arquivos**).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Configurações** · (2) **Parametrizações**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Administração > Parâmetros > Importação de arquivos ou Notas > Cadastros auxiliares > Importação de arquivos"**, porém na versão atual do Orion TN a tela fica em **"Configurações > Parametrizações"** (confiança: 90% — Equivalência canônica "Administração > Parâmetros" -> "Configurações > Parametrizações": o submenu legado "Administração > Parâmetros" virou a tela única "Configurações > Parametrizações" (abas laterais Geral, Captura e digitalização, E-mail, Protocolo, Certidão, Impressão...)). O texto do manual não foi alterado.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Importação de arquivos"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Coerência pós-pouso (ADR-037):** a tela alcançada contém "Notas" (= "OrionTN - Tabelionatos de Notas", phrase), "Firmas" (= "Pedido de firmas", phrase).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Importação de arquivos"
2. Na tela de gerenciamento, utilize os campos de busca: informe o **Período de importação**, a **Especialidade** (**Notas**, **Firmas**, **Financeiro**) ou o **Nome do arquivo**.
3. Clique em **Filtrar** para listar os pacotes processados.
4. Na linha do arquivo selecionado, clique no botão **Visualizar detalhes / Log**: o sistema exibirá o total de registros lidos, registros importados com êxito e eventuais linhas rejeitadas.
5. Se houver inconformidades, baixe o arquivo de log para identificar as inconsistências estruturais.
6. Ao concluir a verificação, clique em **Fechar**.

* **Importante: Nunca reimporte o mesmo arquivo sem antes estornar ou corrigir as inconsistências para evitar duplicação indevida de dados no acervo da serventia.**
* **Dica / Caso Real do 0800: Mantenha o Orion TN atualizado e limpe periodicamente o cache do navegador (%temp%) para evitar congelamento de telas e conflito de bibliotecas em rede.**
