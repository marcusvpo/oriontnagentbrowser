---
id: V-5.1.4
titulo: 'Preenchimento de Outras Informações, Validação de Pendências e Salvamento do Imóvel (Concluir)'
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
      alvos_ausentes: ['Outras informações']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T06:06:59.654Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Outras informações']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Outras informações']
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      alvos_ausentes_nivel2: ['Outras informações']
    sugestao_reescrita: 'Sugestão de reescrita: Outras informações não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "Outras informações", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Administração > Comunicações > Outras comunicações (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Outras informações**.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Outras informações** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Outras informações** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
A conclusão do cadastro de um imóvel no **ORION TN** exige a atenção rigorosa à regra de duplo salvamento: o imóvel possui um botão próprio denominado **Concluir** no rodapé do seu card. Clicar diretamente no botão "Salvar" da barra lateral do protocolo sem ter concluído o card resulta no descarte de todas as informações digitadas. Esta rotina detalha o preenchimento da seção de outras informações, o diagnóstico de campos obrigatórios pendentes via ícone de exclamação e o fluxo correto de salvamento.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card do imóvel em edição, rolar a tela até a seção **Outras informações** localizada na parte inferior do formulário.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Outras informações] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Preencher os campos fiscais e complementares:
   * No campo **Valor fiscal**: digitar o valor venal ou o valor de avaliação fiscal atribuído ao imóvel pelos órgãos fazendários;
   * No campo **CIM**: informar o número do Cadastro Imobiliário Municipal (inscrição imobiliária / carnê do IPTU);
   * No campo **Dados bancários**: informar os dados de conta e instituição bancária vinculados à transação do imóvel (se aplicável).
3. Verificar o estado do botão **Concluir** no rodapé inferior do card do imóvel:
   * **Se o botão Concluir estiver desabilitado (cinza):** posicionar o cursor do mouse sobre o ícone de exclamação (**!**) localizado junto ao botão.
   * O sistema exibirá uma lista suspensa detalhando exatamente quais campos obrigatórios ainda não foram preenchidos (ex: *"Informar quem é o titular entre os adquirentes"*, *"Preencher descrição do imóvel"*, etc.).
4. Retornar às abas laterais correspondentes onde os campos obrigatórios estão destacados em vermelho com asterisco (*) e preencher todas as pendências apontadas.
5. Assim que todas as obrigatoriedades forem sanadas, o botão **Concluir** ficará ativo e habilitado.
6. Clicar no botão **Concluir** no rodapé do card do imóvel para consolidar o cadastro imobiliário.
7. Em seguida, clicar no botão **Salvar** localizado na barra lateral do protocolo para gravar o ato no banco de dados.

* **Se o botão Concluir estiver desabilitado (cinza): posicionar o cursor do mouse sobre o ícone de exclamação (**!**) localizado junto ao botão.**
* **Observação Crítica: Clicar em **Salvar** na barra lateral do protocolo SEM clicar previamente em **Concluir** no card do imóvel fará com que todos os dados preenchidos sejam descartados e perdidos.**
* **Observação: O ícone de exclamação (**!**) serve como guia dinâmico de conferência para agilizar a identificação de pendências antes da lavratura.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
