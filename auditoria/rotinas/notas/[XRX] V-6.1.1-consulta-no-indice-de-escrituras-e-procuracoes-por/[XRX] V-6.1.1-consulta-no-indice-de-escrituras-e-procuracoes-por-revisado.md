---
id: V-6.1.1
titulo: 'Consulta no Índice de Escrituras e Procurações por Protocolo, Documento e Nome (Fonética e Contém)'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.23', 'D-3.8', 'V-3.1.1']
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 3
        alvo_documentado: 'Número do documento'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 3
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
> **Motivo Técnico:** No passo 3, a tela está sem dados (grade com 12 coluna(s) visível(is) (Protocolo, Status, Recibo, Data de recepção, Data recibo, Livro) e 0 linhas de dados; controles inativos: "Filtrar" (Selecione um escrevente e preencha ao menos um dos filtros obrigatórios)). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: D-3.23 — Gerar Recibo de Protocolo; D-3.8 — Fazer Digitalização em Lote de Livros e Folhas; V-3.1.1 — Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo.

#### Descrição:
A tela de **Índice de Escrituras e Procurações** do **ORION TN** é o principal módulo de pesquisa e recuperação do acervo notarial da serventia. Ela oferece mecanismos ágeis de busca indexada por número de protocolo (com execução instantânea via teclado), número de documento (CPF/CNPJ) e um campo inteligente de busca nominal que apresenta sugestões de autocompletar e recursos para localização fonética (com ou sem acentuação) e por fragmentos/sobrenomes em qualquer posição do texto.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
2. Executar antes a rotina D-3.8 (Fazer Digitalização em Lote de Livros e Folhas) para criar o registro necessário.
3. Executar antes a rotina V-3.1.1 (Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina V-6.1.1.

* **Rotinas pré-requisito (executar antes):** **D-3.23**, **D-3.8**, **V-3.1.1**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No menu superior do sistema, navegar por **Notas > Consultas > Índice de escrituras e procurações**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Índice de escrituras e procurações**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Status, Recibo, Data de recepção, Data recibo, Livro).
2. **Para busca direta por número de protocolo:**
   [aqui vai a print "passo-02.png"]
   > [!NOTE] As opções **Número do protocolo**, **Enter** não estavam visíveis na tela durante a auditoria (dependem de um registro selecionado na listagem). Print sem demarcação.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Status, Recibo, Data de recepção, Data recibo, Livro).
   * No campo **Número do protocolo**, digitar o número correspondente.
   * Pressionar a tecla **Enter** no teclado. O sistema efetuará a busca imediatamente, dispensando o clique manual no botão de filtro.
3. **Para busca por CPF ou CNPJ:**
   [aqui vai a print "passo-03.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Número do documento"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Enter"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Status, Recibo, Data de recepção, Data recibo, Livro).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Número do documento", "Enter"
   * No campo **Número do documento**, digitar o CPF da pessoa física ou CNPJ da pessoa jurídica.
   * Pressionar a tecla **Enter** ou clicar no botão **Filtrar**.
4. **Para busca avançada por nome das partes:**
   * No campo de busca por **Nome**, começar a digitar as primeiras letras do nome do participante.
   * O sistema apresentará automaticamente uma lista suspensa de sugestões com nomes pré-cadastrados. Clicar sobre a sugestão desejada para preencher o campo sem redigitação completa.
   * Refinar o critério de busca marcando as caixas de seleção auxiliares conforme a necessidade:
   * **Marcar "Fonética":** o sistema ignora regras de acentuação gráfica e localiza correspondências com grafias fonéticas equivalentes (ex: nomes com e sem acento, letras dobradas);
   * **Marcar "Contém":** o sistema localiza o termo digitado em qualquer trecho do nome (ideal para pesquisar por sobrenomes ou nomes do meio sem saber o primeiro nome).
   * Pressionar a tecla **Enter** ou clicar no botão **Filtrar**.
5. Analisar os registros de atos notariais retornados na grade principal.

* **Marcar "Fonética": o sistema ignora regras de acentuação gráfica e localiza correspondências com grafias fonéticas equivalentes (ex: nomes com e sem acento, letras dobradas);**
* **Marcar "Contém": o sistema localiza o termo digitado em qualquer trecho do nome (ideal para pesquisar por sobrenomes ou nomes do meio sem saber o primeiro nome).**
* **Observação: O atalho com a tecla **Enter** nos campos de busca acelera expressivamente o fluxo de atendimento em balcão e a localização de minutas.**
* **Observação: As opções **Fonética** e **Contém** podem ser combinadas para maximizar a precisão na busca de registros antigos e certidões.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
