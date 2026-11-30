---
id: M-58.0
titulo: 'Gerenciar Importação de Arquivos'
modulo: geral
secao: M
auditoria_ui:
  data_execucao: '2026-11-30'
  status: dependencia_dados_banco
  review_tags: ['DDD']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência de Dados no Banco de Homologação (Grade Vazia)'
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Período de importação', 'Notas', 'Firmas', 'Financeiro']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 1
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Novo arquivo'
          deduzido_do_dom: false
          resultado: sem_efeito
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Administração > Parâmetros > Importação de arquivos ou Notas > Cadastros auxiliares > Importação de arquivos'
        elemento_real: 'Administração > Importações de arquivos'
        camada: menu_path_resolution
        confianca: 0.9
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmx3rpfow2cuf6m-73] | x=664, y=150, 192x21'
      - passo: 2
        alvo_documentado: 'Nome do arquivo'
        elemento_real: 'Data do arquivo'
        camada: a11y_fuzzy_match
        confianca: 0.75
        texto_alterado: false
        evidencia: 'dom-measured | text:data do arquivo | x=26, y=94, 190x40'
      - passo: 2
        alvo_documentado: 'Período de importação'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Notas'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Firmas'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Financeiro'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  historico_reauditoria:
    - data: '2026-11-30'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'atualizacao_editorial'
      tags_anteriores: ['ATT']
      status_atual: 'dependencia_dados_banco'
      tags_atuais: ['DDD']
      bloqueio_superado: false
      bloqueio_anterior:
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho de menu real **Configurações > Parametrizações** foi aberto (rota #/configuracoes), mas a tela não tem a aba/seção "Importação de arquivos" citada pelo manual. Abas e seções lidas ao vivo na tela: "Geral", "Captur'
      bloqueio_atual:
        passo: 2
        tipo: 'Dependência de Dados no Banco de Homologação (Grade Vazia)'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Administração > Parâmetros > Importação de arquivos ou Notas > Cadastros auxiliares > Importação de arquivos'
          real: 'Configurações > Parametrizações'
          confirmada_ao_vivo: false
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([DDD]):**  
> A auditoria automática foi interrompida: **Dependência de Dados no Banco de Homologação (Grade Vazia)**.
>
> **Motivo Técnico:** No passo 2, a validação não pôde prosseguir: grade com 4 coluna(s) visível(is) (Descrição, Data, Especialidade, Status) e 0 linhas de dados; mensagem da tela: "Não existem protocolo cadastrados."; controles inativos: "Filtrar" (Preencha ao menos um dos campos obrigatórios para efetuar a busca). Há botão "Novo arquivo" na tela, mas o auto-seed estava desligado nesta execução. Nenhuma rotina do KB cria esses registros.

#### Descrição:
Ambiente de auditoria e monitoramento de cargas e importações de dados externos (migração de fichas de firma, remessas bancárias, cargas de tabelas auxiliares), registrando datas, logs e registros processados.

#### Roteiro Técnico para Execução Manual:
1. Equipe de Produtos: popular o banco de homologação com ao menos um registro nesta tela.
2. Reexecutar a auditoria da rotina M-58.0.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Administração > Parâmetros > Importação de arquivos** (ou **Notas > Cadastros auxiliares > Importação de arquivos**).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Importações de arquivos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Administração > Parâmetros > Importação de arquivos ou Notas > Cadastros auxiliares > Importação de arquivos"**, porém na versão atual do Orion TN a tela fica em **"Administração > Importações de arquivos"** (confiança: 90% — Equivalência canônica "Administração > Parâmetros > Importação de arquivos" -> "Administração > Importações de arquivos": a tela de importação de arquivos é o item "Administração > Importações de arquivos" do catálogo 06.05.02; a equivalência genérica "Parâmetros" -> "Parametrizações" deixava "Importação de arquivos" como aba inexistente (M-58.0)). O texto do manual não foi alterado.
   > [!NOTE] **Coerência pós-pouso (ADR-037):** a tela alcançada contém "Especialidade", "Notas" (= "OrionTN - Tabelionatos de Notas", phrase).
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (Descrição, Data, Especialidade, Status).
2. Na tela de gerenciamento, utilize os campos de busca: informe o **Período de importação**, a **Especialidade** (**Notas**, **Firmas**, **Financeiro**) ou o **Nome do arquivo**.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Especialidade** · (2) **Data do arquivo**
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"Nome do arquivo"**, porém na tela atual do Orion TN o elemento se chama **"Data do arquivo"** (confiança: 75% — Similaridade semântica na árvore de acessibilidade (71%)). O texto do manual não foi alterado.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Período de importação"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Notas"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Firmas"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Financeiro"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (Descrição, Data, Especialidade, Status).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Período de importação", "Notas", "Firmas", "Financeiro"
3. Clique em **Filtrar** para listar os pacotes processados.
4. Na linha do arquivo selecionado, clique no botão **Visualizar detalhes / Log**: o sistema exibirá o total de registros lidos, registros importados com êxito e eventuais linhas rejeitadas.
5. Se houver inconformidades, baixe o arquivo de log para identificar as inconsistências estruturais.
6. Ao concluir a verificação, clique em **Fechar**.

* **Importante: Nunca reimporte o mesmo arquivo sem antes estornar ou corrigir as inconsistências para evitar duplicação indevida de dados no acervo da serventia.**
* **Dica / Caso Real do 0800: Mantenha o Orion TN atualizado e limpe periodicamente o cache do navegador (%temp%) para evitar congelamento de telas e conflito de bibliotecas em rede.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [DDD] dependencia_dados_banco
* **Bloqueio anterior:** passo não registrado — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho de menu real **Configurações > Parametrizações** foi aberto (rota #/configuracoes), mas a tela não tem a aba/seção "Importação de arquivos" citada pelo manual. Abas e seções lidas ao vivo na tela: "Geral", "Captur → **mantido** (agora: passo 2, Dependência de Dados no Banco de Homologação (Grade Vazia))
* **Cura reaproveitada (passo 1):** "Administração > Parâmetros > Importação de arquivos ou Notas > Cadastros auxiliares > Importação de arquivos" → "Configurações > Parametrizações" — não reconfirmada nesta execução (a dica não foi usada)
