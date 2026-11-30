---
id: V-3.2.7
titulo: 'Cadastro Rápido de Novos Itens e Serviços Extranotariais'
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
      alvos_ausentes: ['Outros Serviços / Valores Extranotariais']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T05:29:46.309Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Outros Serviços / Valores Extranotariais']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Outros Serviços / Valores Extranotariais']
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
        - alvo: 'Outros Serviços / Valores Extranotariais'
          tipo: 'heading'
          rotulo: 'Outros serviços'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.55
    sugestao_reescrita: 'Sugestão de reescrita: Outros Serviços / Valores Extranotariais não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "Outros Serviços / Valores Extranotariais", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Firmas > Consultas > Serviços praticados; Notas > Certidões e serviços; Notas > Certidões e serviços em aberto; Notas > Consultas > Certidões e serviços; Administração > Serviços internos realizados (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Outros Serviços / Valores Extranotariais**.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo** | pistas para alvos ausentes no recorte atual: "Outros Serviços / Valores Extranotariais" ~ seção **Outros serviços** em superfície principal (55%).
> * Sugestão de reescrita: **Outros Serviços / Valores Extranotariais** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Orienta o cadastro de novas modalidades de outros serviços e despesas extranotariais diretamente pelo botão de atalho na tela de custas. O cadastro é executado uma única vez e passa a ficar disponível para todos os usuários do cartório em atos futuros, permitindo definir se o item terá valor fixado por tabela ou valor livre para preenchimento no momento do ato.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Na seção de **Outros Serviços / Valores Extranotariais**, clique no botão **+** (Cadastrar Novo Item) localizado ao lado do campo de seleção de serviços.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Outros Serviços / Valores Extranotariais] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Na tela de **Cadastro de Outros Serviços** que for exibida:
   * No campo **Descrição**, digite a nomenclatura completa do serviço (ex.: "Certidão de Casamento").
   * Para fixar um valor tabelado/padrão:
   * Digite o valor no campo correspondente (ex.: R$ 80,00).
   * Mantenha a opção **Sem valor fixo** desmarcada.
   * Para permitir que o escrevente digite o valor livremente a cada lançamento no protocolo:
   * Marque a opção **Sem valor fixo**.
3. Clique no botão **Concluir** para gravar o cadastro.
4. De volta à tela de custas do protocolo, selecione o novo item cadastrado na lista de sugestões.
5. Verifique o comportamento:
   * Se cadastrado com valor fixo, o sistema preencherá o valor automaticamente e travará o campo para edição direta.
   * Se cadastrado com a opção **Sem valor fixo**, o campo de valor unitário ficará aberto para digitação do valor desejado.

* **Observação: O sistema não permite salvar o cálculo de custas se for digitada uma descrição manual avulsa diretamente no campo que não conste na lista oficial de serviços cadastrados. O cadastro prévio via botão **+** é mandatório para preservar a integridade do banco de dados.**
* **Dica / Caso Real do 0800: Na busca de atos no índice notarial, utilize o curinga `%` entre os nomes para localizar registros mesmo com variações ortográficas históricas de prenomes e sobrenomes.**
