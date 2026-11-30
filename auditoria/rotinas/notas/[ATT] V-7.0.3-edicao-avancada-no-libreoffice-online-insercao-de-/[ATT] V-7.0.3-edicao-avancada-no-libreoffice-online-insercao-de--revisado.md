---
id: V-7.0.3
titulo: 'Edição Avançada no LibreOffice Online: Inserção de Cláusulas, Formatação e Transcrição por Extenso'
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
      alvos_ausentes: ['LibreOffice Online']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T06:28:03.496Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['LibreOffice Online']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['LibreOffice Online']
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      alvos_ausentes_nivel2: ['LibreOffice Online']
    sugestao_reescrita: 'Sugestão de reescrita: LibreOffice Online não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "LibreOffice Online", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **LibreOffice Online**.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **LibreOffice Online** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **LibreOffice Online** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Este procedimento orienta sobre a utilização dos recursos avançados do editor de texto integrado do **ORION TN** (baseado em LibreOffice Online), incluindo a barra de ferramentas tipográficas, o painel de inserção e pré-visualização de cláusulas padronizadas, a função de formatação global de documento e o conversor automático de números, valores monetários e áreas em texto por extenso.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Com a minuta aberta na tela de edição do editor integrado, utilizar as ferramentas do **LibreOffice Online** disponíveis no menu superior:
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [LibreOffice Online] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
   * Seleção de família de fonte, tamanho de fonte, cor do texto, marca-texto/realce, alinhamentos (à esquerda, centralizado, à direita, justificado), listas e espaçamentos.
2. Para buscar e inserir cláusulas contratuais na minuta:
   * Localizar e clicar no ícone de **Lupa** no canto superior direito da tela de edição.
   * No campo **Local de busca**, selecionar a opção **Cláusulas**.
   * O sistema listará todas as cláusulas padrão cadastradas e ativas na serventia.
   * Para visualizar o teor de uma cláusula antes de aplicá-la, clicar no ícone de **Olho** correspondente.
   * Para inserir a cláusula no texto: posicionar o cursor do mouse exatamente no ponto da minuta onde a cláusula deve ser inserida e clicar sobre o nome da cláusula na listagem lateral.
3. Padronização automática de fontes e formatação de cláusulas:
   * Caso a cláusula inserida apresente fonte ou formatação diferente do restante da minuta (por ter sido criada em padrão distinto), clicar no botão **Formatar documento**.
   * O sistema aplicará a formatação padrão da serventia em todo o documento de forma homogênea e instantânea.
4. Utilização da ferramenta de Transcrição por Extenso:
   * Na barra inferior da tela do editor, clicar no botão **Transcrição de valores por extenso**.
   * Na janela modal exibida, selecionar o tipo de conversão desejado (moeda corrente em reais, números cardinais, área em metros quadrados, etc.).
   * Digitar o número ou valor numérico no campo correspondente (ex: digitar "10" na opção de metragem).
   * O sistema converterá automaticamente o valor para texto por extenso (ex: *"dez metros quadrados"*).
   * Para transferir o texto por extenso diretamente para a minuta, posicionar o cursor no local desejado e pressionar a tecla **Enter** ou clicar no botão de inserção.
   * Utilizar o botão de limpar para novo cálculo ou fechar a janela ao concluir.

* **Dica: O botão **Formatar documento** elimina desvios visuais em minutas compostas por múltiplas cláusulas de origens diversas.**
