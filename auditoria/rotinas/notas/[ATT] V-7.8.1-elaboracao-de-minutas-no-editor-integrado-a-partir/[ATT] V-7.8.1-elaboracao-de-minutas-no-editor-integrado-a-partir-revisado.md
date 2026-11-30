---
id: V-7.8.1
titulo: 'Elaboração de Minutas no Editor Integrado a Partir de Modelos Internos do Orion TN'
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
      alvos_ausentes: ['Espécie', 'Natureza', 'Partes', 'Imóveis']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T06:53:49.099Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Espécie', 'Natureza', 'Partes', 'Imóveis']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Espécie', 'Natureza', 'Partes', 'Imóveis']
    pistas_mapa_rotas:
      - alvo: 'Espécie'
        menu: 'Configurações > Cadastros auxiliares > Espécie'
        rota: '#/especie'
        encontrado_em: 'section'
        rotulo_real: 'Espécie'
      - alvo: 'Espécie'
        menu: 'Notas > Novo protocolo'
        rota: '#/protocolo/cadastrar'
        encontrado_em: 'field'
        rotulo_real: 'Espécie'
      - alvo: 'Natureza'
        menu: 'Configurações > Cadastros auxiliares > Natureza'
        rota: '#/natureza'
        encontrado_em: 'section'
        rotulo_real: 'Natureza'
      - alvo: 'Natureza'
        menu: 'Notas > Novo protocolo'
        rota: '#/protocolo/cadastrar'
        encontrado_em: 'field'
        rotulo_real: 'Natureza'
      - alvo: 'Partes'
        menu: 'Notas > Consultas > Índice de escrituras e procurações'
        rota: '#/indice'
        encontrado_em: 'field'
        rotulo_real: 'Parte'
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
        - alvo: 'Imóveis'
          tipo: 'table'
          rotulo: 'Registro de Imóveis'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.92
        - alvo: 'Imóveis'
          tipo: 'table'
          rotulo: 'Registro de Imóveis'
          onde: 'grid_row'
          em_subestado_nao_visitado: true
          similaridade: 0.92
      alvos_em_subestados: ['Imóveis']
      alvos_ausentes_nivel2: ['Espécie', 'Natureza', 'Partes']
    sugestao_reescrita: 'Sugestão de reescrita: Espécie, Natureza, Partes, Imóveis não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "Espécie", "Natureza", "Partes", "Imóveis", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Relatórios > Transferência de imóveis; Configurações > Cadastros auxiliares > Espécie; Configurações > Cadastros auxiliares > Natureza; Configurações > Cadastros auxiliares > Perfil de partes (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Espécie**, **Natureza**, **Partes**, **Imóveis**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Espécie" aparece em **Configurações > Cadastros auxiliares > Espécie** (#/especie, seção **Espécie**); "Espécie" aparece em **Notas > Novo protocolo** (#/protocolo/cadastrar, campo **Espécie**); "Natureza" aparece em **Configurações > Cadastros auxiliares > Natureza** (#/natureza, seção **Natureza**); "Natureza" aparece em **Notas > Novo protocolo** (#/protocolo/cadastrar, campo **Natureza**); "Partes" aparece em **Notas > Consultas > Índice de escrituras e procurações** (#/indice, campo **Parte**).
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo** | pistas para alvos ausentes no recorte atual: "Imóveis" ~ tabela **Registro de Imóveis** em superfície principal (92%); "Imóveis" ~ tabela **Registro de Imóveis** em ações da grade (92%).
> * **Alvos em sub-estados não visitados (Catálogo Nível 2):** **Imóveis** (existem na tela sob aba/accordion/modal específico; o passo deve explicitar a abertura).
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Espécie**, **Natureza**, **Partes** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Espécie**, **Natureza**, **Partes**, **Imóveis** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
O Editor Integrado do Orion TN permite redigir escrituras e procurações completas utilizando a matriz de modelos da serventia. O sistema unifica de forma automatizada as pré-qualificações salvas dos outorgantes, outorgados e imóveis com as cláusulas do ato, integrando os hashes de consulta de indisponibilidade de bens (CNIB) e fornecendo campos com sinalização amarela para fácil revisão e complementação pelo escrevente.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Certifique-se de que a **Espécie** e a **Natureza** estejam preenchidas e que todas as **Partes** e **Imóveis** do protocolo tenham suas pré-qualificações devidamente configuradas e salvas.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Espécie, Natureza, Partes, Imóveis] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. No cadastro do protocolo, acesse a guia/card do **Editor** (ou aba **Minutas**).
3. Observe que a listagem de modelos exibida é condicionada automaticamente pela **Natureza** selecionada no protocolo (por exemplo, ao selecionar escritura, serão exibidos apenas modelos de escritura, como "Venda e Compra Simples"; ao selecionar procuração, modelos de procuração).
4. Selecione o modelo desejado na lista suspensa (ex.: **Venda e Compra Simples**) e clique no botão **Adicionar**.
5. O sistema processará a matriz do modelo, unindo as pré-qualificações de outorgantes e outorgados, as descrições dos imóveis e a estrutura de cláusulas contratuais.
6. Na linha do modelo adicionado, clique no ícone da **Caneta** para abrir o editor de textos completo em uma nova guia de navegação.
7. Analise a estrutura do documento no editor:
   * As qualificações completas das partes e do imóvel aparecerão devidamente inseridas no cabeçalho e corpo da minuta.
   * Os pontos destacados na cor **amarela** indicam locais estratégicos definidos na criação do modelo que exigem preenchimento ou validação pelo escrevente (ex.: valores do negócio, forma de pagamento, quitações, dados de certidões).
8. Clique sobre as marcações em amarelo e digite o texto correspondente conforme os termos da negociação, realizando a redação habitual de forma fluida.
9. Observe que os hashes de indisponibilidade de bens (**CNIB**) obtidos para as partes são capturados e integrados automaticamente na minuta pelo sistema ao utilizar modelos internos, dispensando consultas manuais avulsas para inserção no livro.
10. Ao finalizar a digitação e revisão do texto, clique no botão **Concluir** na barra superior do editor para gravar a minuta.
11. Prossiga com o fluxo do protocolo: lançamento de Livro e Folha, emissão de recibo de custas e posterior geração do livro, traslado e traslado digital.

* **Observação: Se a pré-qualificação das partes ou dos imóveis não tiver sido salva antes de adicionar o modelo, o documento será carregado com campos vazios ou inconsistentes.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**
