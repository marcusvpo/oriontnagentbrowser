---
id: V-3.1.4
titulo: 'Navegação e Lançamento de Custas Iniciais da Tabela no Protocolo'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Gerar Recibo']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-27T05:20:02.339Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Gerar Recibo']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Gerar Recibo']
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      pistas_consultivas:
        - alvo: 'Gerar Recibo'
          tipo: 'button'
          rotulo: 'Gerar'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.53
        - alvo: 'Gerar Recibo'
          tipo: 'button'
          rotulo: 'Gerar'
          onde: 'grid_row'
          em_subestado_nao_visitado: true
          similaridade: 0.53
      alvos_em_subestados: ['Gerar Recibo']
    sugestao_reescrita: 'Sugestão de reescrita: Gerar Recibo não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Gerar Recibo", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Gerar Recibo**.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo** | pistas para alvos ausentes no recorte atual: "Gerar Recibo" ~ botão **Gerar** em superfície principal (53%); "Gerar Recibo" ~ botão **Gerar** em ações da grade (53%).
> * **Alvos em sub-estados não visitados (Catálogo Nível 2):** **Gerar Recibo** (existem na tela sob aba/accordion/modal específico; o passo deve explicitar a abertura).
> * Sugestão de reescrita: **Gerar Recibo** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
Procedimento para acessar a seção de custas do protocolo notarial no **ORION TN** e efetuar a inclusão dos atos e emolumentos da tabela oficial (requisito indispensável para a liberação do recibo), utilizando digitação de descrição preditiva ou a listagem geral assistida pela tecla Tab.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Para acessar a área de custas do protocolo, utilize uma das opções de navegação:
   [aqui vai a print "passo-01.png"]
   > [!NOTE] As opções **Custas** não estavam visíveis na tela durante a auditoria (dependem de um registro selecionado na listagem). Print sem demarcação.
   * Clique diretamente na aba/guia **Custas** no menu de navegação da tela para que o sistema role e posicione a visualização imediatamente na seção de custas; ou
   * Role manualmente a barra de rolagem vertical da tela até alcançar a seção de **Custas**.
2. Observe que o lançamento de pelo menos uma natureza de custa é pré-requisito obrigatório para habilitar a opção **Gerar Recibo**.
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Gerar Recibo] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. No campo de inclusão de **Item / Natureza das Custas**, selecione o ato desejado utilizando um dos métodos:
   * **Método 1 (Digitação Preditiva)**: digite o início da descrição da custa (por exemplo, "Escritura com valor declarado" ou "Procuração") no campo de descrição para que o sistema liste as sugestões da tabela oficial na barra de rolagem suspensa; clique sobre o item para selecioná-lo.
   * **Método 2 (Busca Geral via Tecla Tab)**: deixe o campo do item totalmente em branco e pressione a tecla **Tab** no teclado. O sistema abrirá uma janela contendo a lista completa de todos os itens da tabela de custas cadastrada; localize o item pretendido e dê um **duplo clique** sobre a linha para carregá-lo.
4. No campo **Quantidade**, digite o quantitativo de atos a serem tarifados no cálculo.
5. O sistema incorporará o valor do ato à planilha de custas do protocolo, recalculando os subtotais e liberando as próximas etapas financeiras do ato.

* **Observação: Ao posicionar o cursor sobre o botão **Gerar Recibo** sem custas lançadas, o sistema exibirá uma mensagem de bloqueio indicando a obrigatoriedade de lançar ao menos um item de emolumentos.**
* **Observação: A pesquisa geral via tecla **Tab** é a alternativa mais prática para localizar rubricas específicas quando não se conhece o código exato ou o texto inicial da descrição da tabela.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
