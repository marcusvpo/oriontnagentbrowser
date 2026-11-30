---
id: V-3.2.5
titulo: 'Cálculo de Custas do Registro de Imóveis pela Tabela Auxiliar (Cifrão)'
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
      alvos_ausentes: ['Custas', 'Registro de Imóveis', 'Cifrão ($)']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T05:26:45.618Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Custas', 'Registro de Imóveis', 'Cifrão ($)']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Custas', 'Registro de Imóveis', 'Cifrão ($)']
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
        - alvo: 'Custas'
          tipo: 'heading'
          rotulo: 'Custas'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 1
        - alvo: 'Registro de Imóveis'
          tipo: 'table'
          rotulo: 'Registro de Imóveis'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 1
        - alvo: 'Registro de Imóveis'
          tipo: 'table'
          rotulo: 'Registro de Imóveis'
          onde: 'grid_row'
          em_subestado_nao_visitado: true
          similaridade: 1
      alvos_em_subestados: ['Registro de Imóveis']
      alvos_ausentes_nivel2: ['Cifrão ($)']
    sugestao_reescrita: 'Sugestão de reescrita: Custas, Registro de Imóveis, Cifrão ($) não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "Custas", "Registro de Imóveis", "Cifrão ($)", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Dashboard > Envio para Registro; Relatórios > Transferência de imóveis; Administração > Envio de escrituras para Registro; Configurações > Tabela de custas (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Custas**, **Registro de Imóveis**, **Cifrão ($)**.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo** | pistas para alvos ausentes no recorte atual: "Custas" ~ seção **Custas** em superfície principal (100%); "Registro de Imóveis" ~ tabela **Registro de Imóveis** em superfície principal (100%); "Registro de Imóveis" ~ tabela **Registro de Imóveis** em ações da grade (100%).
> * **Alvos em sub-estados não visitados (Catálogo Nível 2):** **Registro de Imóveis** (existem na tela sob aba/accordion/modal específico; o passo deve explicitar a abertura).
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Cifrão ($)** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Custas**, **Registro de Imóveis**, **Cifrão ($)** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Explica como utilizar a ferramenta de cálculo auxiliar do Registro de Imóveis através do ícone de cifrão ($). Permite calcular de forma detalhada o registro principal com base no valor declarado, certidões, prenotação e averbações, aplicando as alíquotas de ISS da comarca de destino e atualizando o montante consolidado no protocolo.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card de **Custas**, localize a linha do **Registro de Imóveis** e clique no ícone de **Cifrão ($)**.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Custas, Registro de Imóveis, Cifrão ($)] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Na janela da **Tabela do Registro de Imóveis** que se abrir:
   * Verifique o **Valor-Base** (preenchido com a base de cálculo do protocolo).
   * Confirme ou altere o município em **Cidade** e a alíquota em **Percentual de ISS** para ajustar a tabela ao local da circunscrição imobiliária.
   * No item de **Certidão**, informe a quantidade de certidões que serão necessárias para o registro.
3. Para incluir atos complementares do registro:
   * Clique no botão **+** (Adicionar Item).
   * No campo **Descrição**, comece a digitar o nome do ato (ex.: "prenotação" ou "averbação").
   * Selecione a opção correspondente na lista de sugestões preditivas exibida logo abaixo.
   * Se for uma **Averbação com valor declarado**, informe o valor econômico da averbação para que o sistema calcule os emolumentos e o ISS correspondentes.
4. Verifique o **Valor Total do Registro** acumulado na parte inferior da tabela auxiliar.
5. Clique no botão **Concluir**.
6. O sistema exibirá a mensagem de confirmação: *"A soma é diferente da que havia sido digitada por você. Deseja atualizar este valor?"*.
7. Clique em **Sim** para confirmar a atualização. O valor consolidado será transferido para a tela do protocolo e o campo ficará travado para edição direta.
8. Para alterar ou reverter o cálculo:
   * **Para modificar:** Clique novamente no ícone de **Cifrão ($)**, realize as inclusões/alterações necessárias, clique em **Concluir** e confirme em **Sim**.
   * **Para liberar a digitação manual livre:** Clique no ícone de **Cifrão ($)**, clique no botão **X** de cada um dos itens listados até esvaziar a tabela, clique em **Concluir** e confirme a atualização; o campo na tela principal será desbloqueado.

* **Para modificar: Clique novamente no ícone de **Cifrão ($)**, realize as inclusões/alterações necessárias, clique em **Concluir** e confirme em **Sim**.**
* **Para liberar a digitação manual livre: Clique no ícone de **Cifrão ($)**, clique no botão **X** de cada um dos itens listados até esvaziar a tabela, clique em **Concluir** e confirme a atualização; o campo na tela principal será desbloqueado.**
* **Observação: O bloqueio do campo de digitação manual na tela do protocolo é um mecanismo de segurança para garantir a integridade entre o total exibido e o detalhamento dos itens lançados na tabela auxiliar de emolumentos do registro.**
* **Dica / Caso Real do 0800: Evite o uso de aspas duplas, apóstrofos e quebras de linha manuais em campos de observações para comunicações com SISCOAF e CENSEC, prevenindo rejeições de schema XML.**
