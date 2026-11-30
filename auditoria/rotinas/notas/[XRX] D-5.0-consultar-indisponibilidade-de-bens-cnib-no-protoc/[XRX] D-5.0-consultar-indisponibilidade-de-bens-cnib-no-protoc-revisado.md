---
id: D-5.0
titulo: 'Consultar Indisponibilidade de Bens (CNIB) no Protocolo'
modulo: notas
secao: D
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-1'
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
      alvos_ausentes: ['Código HASH']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 2
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Adicionar'
          deduzido_do_dom: false
          resultado: tela_com_erro
        - tipo: button
          rotulo: 'Mais filtros'
          deduzido_do_dom: false
          resultado: sem_efeito
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Protocolo'
        elemento_real: 'Notas > Consultas > Protocolos'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwygheqharagx2-29] | x=718, y=212, 327x21'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 4, a tela está sem dados (grade com 10 coluna(s) visível(is) (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente) e 0 linhas de dados; controles inativos: "Filtrar" (Selecione um escrevente e preencha ao menos um dos filtros obrigatórios), "Imprimir" (Realize uma busca com resultados antes de prosseguir com a impressão)). Há botão "Adicionar" na tela, mas o auto-seed estava desligado nesta execução. Outra rotina do sistema gera esses registros: D-3.23 — Gerar Recibo de Protocolo; D-3.8 — Fazer Digitalização em Lote de Livros e Folhas; V-3.1.1 — Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo.

#### Descrição:
A consulta à Central Nacional de Indisponibilidade de Bens (CNIB) averigua a existência de ordens judiciais de bloqueio patrimonial sobre as partes da escritura. A rotina processa a consulta via integração de API, retornando o código HASH, documento, nome e a certidão oficial.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
2. Executar antes a rotina D-3.8 (Fazer Digitalização em Lote de Livros e Folhas) para criar o registro necessário.
3. Executar antes a rotina V-3.1.1 (Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina D-5.0.

* **Rotinas pré-requisito (executar antes):** **D-3.23**, **D-3.8**, **V-3.1.1**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Abra o **Protocolo** desejado e preencha a **Qualificação das Partes** com CPF/CNPJ válidos.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Protocolo"**, porém na versão atual do Orion TN a tela fica em **"Notas > Consultas > Protocolos"** (confiança: 88% — Tela citada sem caminho (Camada 2, ADR-037): mesma chave de folha "Protocolo" ≡ "Notas > Consultas > Protocolos" (catálogo canônico 06.05.02; candidato a confirmar na árvore lida ao vivo)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
2. No card de partes, escolha a modalidade de consulta:
   [aqui vai a print "passo-02.png"]
   > [!NOTE] As opções **Consulta Individual**, **Ícone de Bonequinho**, **Consulta em Lote** não estavam visíveis na tela durante a auditoria (dependem de um registro selecionado na listagem). Print sem demarcação.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
   * **Consulta Individual**: clique no **Ícone de Bonequinho** situado ao lado do campo do CPF da parte específica.
   * **Consulta em Lote**: clique no **Ícone de Bonequinho** no topo do card de partes para consultar todos os contratantes e cônjuges simultaneamente.
3. O sistema fará a requisição via API e apresentará o status de cada CPF pesquisado.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
4. Verifique a gravação automática do **Código HASH** e a indicação 'Nada Consta'.
   [aqui vai a print "passo-04.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Código HASH] não localizado no DOM nem na Árvore de Acessibilidade, nem após 2 gatilho(s) revelador(es) seguro(s)
5. Clique em **Salvar Protocolo** para consolidar os certificados na minuta da escritura.

* **Importante: A existência de indisponibilidade ativa impede a transmissão de bens imóveis ou direitos reais até a baixa da ordem na Central.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
