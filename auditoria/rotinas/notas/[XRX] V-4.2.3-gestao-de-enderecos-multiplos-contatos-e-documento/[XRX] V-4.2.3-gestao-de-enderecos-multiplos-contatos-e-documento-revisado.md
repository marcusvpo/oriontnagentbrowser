---
id: V-4.2.3
titulo: 'Gestão de Endereços, Múltiplos Contatos e Documentos Adicionais da Parte'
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
  rotinas_pre_requisito: ['M-44.0', 'M-37.0', 'V-4.3.3']
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Adição de Telefones e E-mails (Regra dos Botões +):']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: M-44.0 — Cadastrar Novo Perfil de Partes; M-37.0 — Cadastrar Novo Documento Apresentado (Cadastros Auxiliares); V-4.3.3 — Inclusão, Configuração de Papel e Exclusão de Múltiplos Participantes.

#### Descrição:
Explica o preenchimento de endereços residenciais, a regra de inserção de múltiplos canais de contato (telefones e e-mails) diferenciando a função dos botões de adição, bem como o preenchimento de filiação completa e documentos de identificação para pessoas estrangeiras (RNE e Passaporte) no menu de informações complementares.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina M-44.0 (Cadastrar Novo Perfil de Partes) para criar o registro necessário.
2. Executar antes a rotina M-37.0 (Cadastrar Novo Documento Apresentado (Cadastros Auxiliares)) para criar o registro necessário.
3. Executar antes a rotina V-4.3.3 (Inclusão, Configuração de Papel e Exclusão de Múltiplos Participantes) para criar o registro necessário.
4. Reexecutar a auditoria da rotina V-4.2.3.

* **Rotinas pré-requisito (executar antes):** **M-44.0**, **M-37.0**, **V-4.3.3**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. **Atualização de Endereço:**
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
   * Localize a seção **Endereço** no card da parte.
   * Digite o **CEP** para autocompletar o logradouro, bairro, cidade e UF, inserindo o número predial e complemento.
2. **Adição de Telefones e E-mails (Regra dos Botões +):**
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Adição de Telefones e E-mails (Regra dos Botões +):, descolado, colado, X, Lixeira] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
   * **Para adicionar mais uma linha de contato (telefone ou e-mail adicional):** Clique no botão **+** **descolado** do campo (à direita da linha). Uma nova linha de contato será criada.
   * **Para cadastrar um novo tipo de contato no sistema (ex.: 'Celular Recado'):** Clique no botão **+** **colado** ao campo de tipo.
   * Selecione o tipo (Celular, Comercial, Residencial, WhatsApp) e digite o número ou e-mail.
   * Para remover um contato extra, clique no botão **X** / **Lixeira** na extremidade da respectiva linha.
3. **Preenchimento de Filiação e Documentos Complementares / Estrangeiros:**
   * Na barra lateral à esquerda do card da parte, clique no agrupamento **Mais Informações**.
   * No bloco de **Filiação**, preencha o **Nome da Mãe** e o **Nome do Pai**.
   * No bloco de **Documentação Adicional / Estrangeiros**, insira o número do **RNE** (Registro Nacional de Estrangeiro) e/ou o número do **Passaporte**, com os respectivos países e órgãos emissores.

* **Para adicionar mais uma linha de contato (telefone ou e-mail adicional): Clique no botão **+** **descolado** do campo (à direita da linha). Uma nova linha de contato será criada.**
* **Observação: O botão **+** colado ao campo expande os tipos pré-cadastrados no sistema; o botão **+** descolado cria uma nova linha de dados na qualificação daquela parte específica.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
