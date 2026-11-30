---
id: V-5.1.3
titulo: 'Cadastro de Alienantes, Adquirentes, Frações Ideais e Titularidade do Imóvel'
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
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Alienantes e Adquirentes']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T06:06:11.478Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Alienantes e Adquirentes']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Alienantes e Adquirentes']
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      alvos_ausentes_nivel2: ['Alienantes e Adquirentes']
    sugestao_reescrita: 'Sugestão de reescrita: Alienantes e Adquirentes não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "Alienantes e Adquirentes", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Alienantes e Adquirentes**.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Alienantes e Adquirentes** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Alienantes e Adquirentes** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
No módulo de imóveis do **ORION TN**, a qualificação subjetiva dos alienantes (vendedores) e adquirentes (compradores) é sincronizada diretamente com a guia de partes do protocolo. O operador define as frações ideais percentuais de alienação e aquisição, com validação matemática estrita que impede que a soma ultrapasse 100%, além de permitir a inclusão expressa de cônjuges e a exigência de indicação do adquirente titular do bem.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card do imóvel em edição, clicar na 4ª aba lateral à esquerda: **Alienantes e Adquirentes**.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Alienantes e Adquirentes] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Configurar a seção de **Alienantes** (vendedores):
   * O sistema listará automaticamente os nomes dos participantes qualificados como outorgantes na guia **Partes** do protocolo.
   * No campo de fração, informar o percentual de venda correspondente (ex: **100%** se for vendedor único).
   * Se a parte for casada e o cônjuge participar da alienação: clicar no botão para adicionar novo campo de alienante, selecionar o **Cônjuge** e distribuir as frações (ex: **50%** para o cônjuge e **50%** para a parte titular).
   * **Regra de Validação:** A soma de todas as frações de venda não pode exceder 100%. Caso ultrapasse, o sistema emitirá erro e impedirá a conclusão.
3. Configurar a seção de **Adquirentes** (compradores):
   * O sistema listará automaticamente os nomes dos participantes qualificados como outorgados na guia **Partes**.
   * Informar a fração percentual de compra de cada adquirente (totalizando 100%).
4. Definir a titularidade principal:
   * Localizar o campo ou caixa de seleção indicativa de **Titular** entre os adquirentes cadastrados e marcar o adquirente principal do imóvel.
5. Verificar se não há inconsistências de percentuais antes de prosseguir para as demais abas.

* **Regra de Validação: A soma de todas as frações de venda não pode exceder 100%. Caso ultrapasse, o sistema emitirá erro e impedirá a conclusão.**
* **Observação: A indicação do adquirente titular é um requisito obrigatório em parametrizações padrão do sistema para a correta emissão de relatórios e comunicações da DOI.**
* **Observação: As partes só aparecem disponíveis para seleção como alienantes e adquirentes se tiverem sido previamente cadastradas e salvas na guia **Partes** do protocolo.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
