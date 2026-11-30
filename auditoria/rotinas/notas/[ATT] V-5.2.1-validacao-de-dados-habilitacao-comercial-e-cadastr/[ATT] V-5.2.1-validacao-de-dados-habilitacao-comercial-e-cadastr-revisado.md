---
id: V-5.2.1
titulo: 'Validação de Dados, Habilitação Comercial e Cadastro em Lote de Múltiplos Imóveis com IA'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Verificação de Habilitação Comercial:']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T06:12:14.978Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Verificação de Habilitação Comercial:']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Verificação de Habilitação Comercial:']
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      alvos_ausentes_nivel2: ['Verificação de Habilitação Comercial:']
    sugestao_reescrita: 'Sugestão de reescrita: Verificação de Habilitação Comercial: não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "Verificação de Habilitação Comercial:", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Verificação de Habilitação Comercial:**.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Verificação de Habilitação Comercial:** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Verificação de Habilitação Comercial:** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
O módulo de Inteligência Artificial (**IA**) do **ORION TN** é um serviço especializado e terceirizado capaz de interpretar documentos imobiliários complexos. Além da leitura individual, o motor de IA possui capacidade para analisar certidões em PDF contendo múltiplos imóveis (como loteamentos ou frações autônomas) e gerar automaticamente múltiplos cards de imóveis estruturados de uma só vez no protocolo. Por envolver processamento inteligente automatizado, o sistema exige a conferência jurídica de todos os campos pelo escrevente antes da conclusão.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. **Verificação de Habilitação Comercial:**
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Verificação de Habilitação Comercial:, Comercial, Técnico] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
   * Certificar-se de que a serventia possui o módulo de Inteligência Artificial contratado e ativado.
   * Caso o recurso esteja indisponível ou exiba mensagem de bloqueio, a administração do cartório deve entrar em contato com os departamentos **Comercial** e **Técnico** da Siplan para liberação e parametrização do serviço.
2. **Importação e Processamento em Lote de Múltiplos Imóveis:**
   * Na guia **Imóvel** do protocolo em edição, clicar na opção de inclusão de imóvel com **IA**.
   * Na interface de carregamento, clicar no ícone de pasta (**Pastinha / Procurar Arquivo**).
   * Selecionar o arquivo digital em formato **PDF** da certidão de matrícula que contém a discriminação de múltiplos imóveis.
   * Clicar no botão **Processar**.
   * O sistema executará a leitura de todo o arquivo e gerará automaticamente múltiplos cards de imóveis no protocolo, um para cada unidade identificada no documento.
3. **Conferência Obrigatória dos Dados Extraídos:**
   * Ao finalizar a geração, o sistema apresentará uma mensagem de alerta na tela orientando o operador a revisar todos os dados.
   * Expandir individualmente cada card de imóvel gerado através da **setinha lateral**.
   * Percorrer as abas laterais (**Dados do Imóvel**, **Endereço**, **DOI**, **Alienantes e Adquirentes**) e confrontar todas as informações (números de matrícula, confrontações, áreas, proprietários e valores) com o texto original da certidão física/digital.
   * Corrigir eventuais omissões ou desvios de interpretação que possam ter ocorrido na leitura óptica.
4. **Conclusão e Gravação dos Registros:**
   * Após conferir e validar todos os campos obrigatórios (marcados com asterisco e borda vermelha), clicar no botão **Concluir** no rodapé de cada um dos cards de imóveis gerados.
   * Clicar no botão **Salvar** na barra lateral do protocolo.

* **Observação: O processamento por IA não substitui a responsabilidade funcional e jurídica do tabelião ou escrevente; a conferência humana de todos os dados extraídos é estritamente necessária.**
* **Observação: O envio de um único arquivo PDF contendo várias matrículas ou frações economiza horas de cadastramento manual em escrituras imobiliárias volumosas.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
