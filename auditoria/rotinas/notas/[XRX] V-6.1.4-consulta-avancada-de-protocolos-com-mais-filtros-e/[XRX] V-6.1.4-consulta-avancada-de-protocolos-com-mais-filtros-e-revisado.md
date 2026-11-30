---
id: V-6.1.4
titulo: 'Consulta Avançada de Protocolos com Mais Filtros, Escrevente Assinante e Situações Customizadas'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.23', 'D-3.8', 'V-3.1.1']
  prints_geradas: 4
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 4
      alvos_ausentes: ['Enter']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 1
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Adicionar'
          deduzido_do_dom: false
          resultado: sem_efeito
        - tipo: button
          rotulo: 'Mais filtros'
          deduzido_do_dom: false
          resultado: sem_efeito
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Consultas > Consulta de protocolos'
        elemento_real: 'Notas > Consultas > Protocolos'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwyl882ofbiva7-29] | x=686, y=212, 327x21'
      - passo: 4
        alvo_documentado: 'Enter'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 4, a tela está sem dados (grade com 10 coluna(s) visível(is) (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente) e 0 linhas de dados; controles inativos: "Filtrar" (Selecione um escrevente e preencha ao menos um dos filtros obrigatórios), "Imprimir" (Realize uma busca com resultados antes de prosseguir com a impressão)). Há botão "Adicionar" na tela, mas o auto-seed estava desligado nesta execução. Outra rotina do sistema gera esses registros: D-3.23 — Gerar Recibo de Protocolo; D-3.8 — Fazer Digitalização em Lote de Livros e Folhas; V-3.1.1 — Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo.

#### Descrição:
A **Consulta de Protocolos** do **ORION TN** é uma tela especializada, distinta do Índice de Escrituras, voltada para a gestão gerencial e operacional dos atos notariais. Ela conta com o recurso **Mais filtros**, que disponibiliza campos analíticos exclusivos: o filtro por **Escrevente assinante** (o substituto ou tabelião que assinou formalmente o ato) e o filtro por **Situação** (classificações personalizáveis pelo próprio cartório para monitorar pendências operacionais, de registro de imóveis ou financeiras).

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
2. Executar antes a rotina D-3.8 (Fazer Digitalização em Lote de Livros e Folhas) para criar o registro necessário.
3. Executar antes a rotina V-3.1.1 (Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina V-6.1.4.

* **Rotinas pré-requisito (executar antes):** **D-3.23**, **D-3.8**, **V-3.1.1**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No menu superior, acessar **Notas > Consultas > Consulta de protocolos**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Consultas > Consulta de protocolos"**, porém na versão atual do Orion TN a tela fica em **"Notas > Consultas > Protocolos"** (confiança: 88% — Equivalência de folha: "Consulta de protocolos" ≡ "Protocolos" (mesma chave de folha sob "Notas > Consultas")). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
2. Na parte superior da tela de consulta, clicar no botão **Mais filtros** para expandir a área oculta de critérios avançados.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
3. Preencher os parâmetros de busca necessários:
   [aqui vai a print "passo-03.png"]
   > [!NOTE] As opções **Número do protocolo:**, **Enter**, **Data do recibo:**, **Escrevente:**, **Escrevente assinante:**, **Situação:** não estavam visíveis na tela durante a auditoria (dependem de um registro selecionado na listagem). Print sem demarcação.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
   * **Número do protocolo:** digitar o número e pressionar **Enter** para busca direta;
   * **Data do recibo:** informar o intervalo de datas da lavratura;
   * **Escrevente:** selecionar o escrevente que digitou/elaborou a minuta;
   * **Escrevente assinante:** selecionar o tabelião substituto que subscreveu/assinou a escritura;
   * **Situação:** selecionar uma das situações operacionais customizadas cadastradas pela serventia (ex: *"Ato com pendência de registro"*, *"Aguardando certidão"*, *"Pendência financeira"*, *"Em diligência"*).
4. Clicar no botão **Filtrar** (ou pressionar **Enter**).
   [aqui vai a print "passo-04.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Enter"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Enter"
5. Analisar a lista de protocolos retornada com base nas condições operacionais definidas.

* **Número do protocolo: digitar o número e pressionar **Enter** para busca direta;**
* **Data do recibo: informar o intervalo de datas da lavratura;**
* **Escrevente: selecionar o escrevente que digitou/elaborou a minuta;**
* **Escrevente assinante: selecionar o tabelião substituto que subscreveu/assinou a escritura;**
* **Situação: selecionar uma das situações operacionais customizadas cadastradas pela serventia (ex: *"Ato com pendência de registro"*, *"Aguardando certidão"*, *"Pendência financeira"*, *"Em diligência"*).**
* **Observação: As opções do campo **Situação** são totalmente customizáveis para atender às particularidades do fluxo de trabalho de cada serventia notarial.**
* **Observação: O filtro de **Escrevente assinante** é uma ferramenta indispensável para conferência de assinaturas digitais/físicas e auditorias correcionais.**
* **Dica / Caso Real do 0800: Após alterar permissões de um perfil de acesso no módulo de Usuários, oriente os colaboradores a realizarem **Logoff** e efetuarem novo login para que as permissões de sessão sejam atualizadas.**
