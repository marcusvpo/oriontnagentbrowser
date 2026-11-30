---
id: V-7.3.3
titulo: 'Geração da Versão de Impressão do Livro a partir da Minuta no Protocolo'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: read_only
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Editor']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-27T06:39:08.165Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Editor']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Editor']
    pistas_mapa_rotas:
      - alvo: 'Editor'
        menu: 'Configurações > Parametrizações'
        rota: '#/configuracoes'
        encontrado_em: 'tab'
        rotulo_real: 'Editor'
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      alvos_ausentes_nivel2: ['Editor']
    sugestao_reescrita: 'Sugestão de reescrita: Editor não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Editor", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Notas > Consultas > Editor (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Editor**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Editor" aparece em **Configurações > Parametrizações** (#/configuracoes, aba **Editor**).
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Editor** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Editor** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
Procedimento para destravar o protocolo após a lavratura do recibo e acionar a geração da linha de versão de impressão definitiva do livro de notas, utilizando a minuta estruturada como matriz base.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Após a geração do recibo e fechamento das janelas de selo e recibo, retorne à tela principal do protocolo.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] As opções **Canetinha** não estavam visíveis na tela durante a auditoria (dependem de um registro selecionado na listagem). Print sem demarcação.
   * Como a emissão do recibo trava os campos do protocolo por segurança, clique no ícone da **Canetinha** (Editar Protocolo) no topo da tela para destravar a edição.
2. Clique na aba **Editor** para acessar a listagem de versões de impressão.
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Editor] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. Observe que o botão **Livro** na barra de ações inferior estará inicialmente inativo/desabilitado.
4. Na tabela de versões de impressão, marque a **caixa de seleção (checkbox)** localizada na linha da **Minuta** (a versão base editada).
   * **Atenção:** O sistema também disponibiliza o botão **Prévia do Livro** (que cria uma linha de versão de impressão de prévia gravada no histórico do sistema). Contudo, para a lavratura definitiva do ato, nunca marque uma versão de prévia; marque sempre a caixa de seleção da **Minuta** que contém o texto oficial revisado.
5. Com a caixa da **Minuta** selecionada, o botão **Livro** na barra de ferramentas inferior será habilitado. Clique no botão **Livro**.
6. O **ORION TN** processará a montagem e gerará automaticamente uma nova linha na tabela de versões de impressão com a identificação do **Livro**.
   * Esta nova versão integrará o texto da minuta com o cabeçalho oficial do livro, a data real da lavratura obtida do recibo, os emolumentos calculados, os traços nominais para assinatura e o **Selo Digital**.

* **Atenção: O sistema também disponibiliza o botão **Prévia do Livro** (que cria uma linha de versão de impressão de prévia gravada no histórico do sistema). Contudo, para a lavratura definitiva do ato, nunca marque uma versão de prévia; marque sempre a caixa de seleção da **Minuta** que contém o texto oficial revisado.**
* **Observação: A nova versão de impressão gerada fica armazenada de forma independente no protocolo, permitindo sua visualização, conferência de cláusulas ou ajustes finais antes do envio definitivo à impressora física.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**
