---
id: V-4.3.4
titulo: 'Cadastro de Pessoa Jurídica e Gestão do Quadro Societário (Sócios)'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Pessoa Jurídica']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T05:46:35.336Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Pessoa Jurídica']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Pessoa Jurídica']
    pistas_mapa_rotas:
      - alvo: 'Pessoa Jurídica'
        menu: 'Administração > Cadastro de Pessoas Jurídicas'
        rota: '#/pessoaJuridica'
        encontrado_em: 'section'
        rotulo_real: 'Pessoas Jurídicas'
      - alvo: 'Pessoa Jurídica'
        menu: 'Firmas > Reconhecimento de firmas'
        rota: '#/pedidoFirmas/cadastrar'
        encontrado_em: 'field'
        rotulo_real: 'Pessoa jurídica'
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      alvos_ausentes_nivel2: ['Pessoa Jurídica']
    sugestao_reescrita: 'Sugestão de reescrita: Pessoa Jurídica não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "Pessoa Jurídica", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Configurações > Cadastros auxiliares > Pessoa física (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Pessoa Jurídica**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Pessoa Jurídica" aparece em **Administração > Cadastro de Pessoas Jurídicas** (#/pessoaJuridica, seção **Pessoas Jurídicas**); "Pessoa Jurídica" aparece em **Firmas > Reconhecimento de firmas** (#/pedidoFirmas/cadastrar, campo **Pessoa jurídica**).
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Pessoa Jurídica** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Pessoa Jurídica** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Detalha a qualificação de pessoas jurídicas (empresas, associações e condomínios) no protocolo. Mostra a transformação dinâmica dos campos para CNPJ e Razão Social, a ativação do agrupamento de sócios para identificação do quadro societário, o gerenciamento de múltiplos sócios e o suporte à extração automática de dados do contrato social por IA.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card da parte, marque a opção **Pessoa Jurídica**.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Pessoa Jurídica] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Observe a reestruturação da interface: os campos de CPF e Nome são substituídos por **CNPJ** e **Razão Social**, sendo exibido o bloco específico de **Sócios**.
3. Preencha os dados da empresa (CNPJ, Razão Social, Nome Fantasia, NIRE, Endereço da sede e contatos) utilizando a digitação manual, a pesquisa por **Lupa** ou o módulo de **Preenchimento com IA**.
4. No bloco de **Sócios**:
   * O sistema disponibiliza o primeiro card de sócio.
   * Preencha a qualificação completa do sócio (Nome, CPF, Estado Civil, Profissão, etc.), aproveitando a busca pela **Lupa** se já constar no banco de dados.
5. Para incluir sócios adicionais:
   * Clique no botão **Adicionar Sócio**.
   * Um novo card individual de sócio será aberto imediatamente abaixo.
   * Preencha a qualificação do segundo sócio.
6. Para remover um sócio da listagem, clique no botão **X** localizado no canto superior do card do respectivo sócio.
7. Ao utilizar o **Preenchimento com IA** anexando o Contrato Social ou Certidão da Junta Comercial, a IA reconhecerá e preencherá automaticamente tanto a pessoa jurídica quanto os sócios identificados no documento.

* **Observação: O agrupamento de Sócios destina-se à composição do quadro societário da empresa, sendo distinto do agrupamento de Representantes Legais que assinam o ato notarial.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
