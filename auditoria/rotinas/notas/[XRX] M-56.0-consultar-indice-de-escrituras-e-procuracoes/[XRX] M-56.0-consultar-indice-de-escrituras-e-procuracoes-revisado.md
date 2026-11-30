---
id: M-56.0
titulo: 'Consultar Índice de Escrituras e Procurações'
modulo: notas
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.23', 'M-39.0', 'D-3.8']
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 2
        alvo_documentado: 'Nome da Parte'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'CPF/CNPJ'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Matrícula do Imóvel'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Período de Lavratura'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 12 coluna(s) visível(is) (Protocolo, Status, Recibo, Data de recepção, Data recibo, Livro) e 0 linhas de dados; mensagem da tela: "Não existem Situação do protocolo cadastrados."; controles inativos: "Filtrar" (Selecione um escrevente e preencha ao menos um dos filtros obrigatórios)). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: D-3.23 — Gerar Recibo de Protocolo; M-39.0 — Cadastrar Nova Situação de Protocolo; D-3.8 — Fazer Digitalização em Lote de Livros e Folhas.

#### Descrição:
Mecanismo central de busca e consulta no acervo histórico de atos notariais da serventia, permitindo cruzamento de dados por nomes de partes, CPFs, matrículas de imóveis, datas de lavratura, livros e folhas.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
2. Executar antes a rotina M-39.0 (Cadastrar Nova Situação de Protocolo) para criar o registro necessário.
3. Executar antes a rotina D-3.8 (Fazer Digitalização em Lote de Livros e Folhas) para criar o registro necessário.
4. Reexecutar a auditoria da rotina M-56.0.

* **Rotinas pré-requisito (executar antes):** **D-3.23**, **M-39.0**, **D-3.8**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Consultas > Índice de escrituras e procurações**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Índice de escrituras e procurações**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem Situação do protocolo cadastrados."; grade vazia (Protocolo, Status, Recibo, Data de recepção, Data recibo, Livro).
2. No painel de pesquisa, defina os filtros desejados para a consulta:
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Espécie** · (2) **Livro** · (3) **Folha**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Nome da Parte"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"CPF/CNPJ"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Matrícula do Imóvel"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Período de Lavratura"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem Situação do protocolo cadastrados."; grade vazia (Protocolo, Status, Recibo, Data de recepção, Data recibo, Livro).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Nome da Parte", "CPF/CNPJ", "Matrícula do Imóvel", "Período de Lavratura"
   * **Nome da Parte** ou **CPF/CNPJ**: para busca onomástica no histórico do cartório.
   * **Matrícula do Imóvel**: para rastrear todas as escrituras incidentes sobre determinado imóvel.
   * **Espécie**: selecione Escritura, Procuração, Testamento ou Separação/Divórcio.
   * **Livro** e **Folha**: para localização direta na estante física.
   * **Período de Lavratura**: intervalo cronológico dos atos.
3. Clique no botão **Filtrar** (ou pressione **Enter**) para executar a varredura no índice.
4. Na listagem carregada, analise os resultados: data do ato, número do livro, folha, natureza jurídica e participantes.
5. Clique em **Visualizar** na linha do ato para inspecionar os detalhes ou emitir certidão diretamente.
6. Utilize o botão **Imprimir** para exportar o relatório de busca para certidão negativa/positiva.

* **Importante: A busca onomástica no índice verifica automaticamente variações de grafia e nomes com acentuação se configurada a busca fonética.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
