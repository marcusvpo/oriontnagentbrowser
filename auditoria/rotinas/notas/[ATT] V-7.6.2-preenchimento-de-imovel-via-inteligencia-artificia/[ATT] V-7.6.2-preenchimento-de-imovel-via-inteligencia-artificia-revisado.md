---
id: V-7.6.2
titulo: 'Preenchimento de Imóvel via Inteligência Artificial (IA) com Vinculação Obrigatória de DOI (Alienantes e Adquirentes)'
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
      alvos_ausentes: ['Preencher protocolo com a IA', 'Minutas', 'Partes']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T06:45:53.815Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Preencher protocolo com a IA', 'Minutas', 'Partes']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Preencher protocolo com a IA', 'Minutas', 'Partes']
    pistas_mapa_rotas:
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
      alvos_ausentes_nivel2: ['Preencher protocolo com a IA', 'Minutas', 'Partes']
    sugestao_reescrita: 'Sugestão de reescrita: Preencher protocolo com a IA, Minutas, Partes não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "Preencher protocolo com a IA", "Minutas", "Partes", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Notas > Novo protocolo; Notas > Consultas > Movimentação financeira por protocolo; Relatórios > Livro Protocolo; Configurações > Cadastros auxiliares > Perfil de partes; Configurações > Cadastros auxiliares > Situação do protocolo (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Preencher protocolo com a IA**, **Minutas**, **Partes**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Partes" aparece em **Notas > Consultas > Índice de escrituras e procurações** (#/indice, campo **Parte**).
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Preencher protocolo com a IA**, **Minutas**, **Partes** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Preencher protocolo com a IA**, **Minutas**, **Partes** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Quando a serventia está parametrizada com campos obrigatórios para a Declaração sobre Operações Imobiliárias (DOI), a conclusão do imóvel exige a vinculação das partes com seus respectivos papéis de alienantes e adquirentes e frações ideais. Como a IA não vincula partes não salvas no ato da leitura inicial da minuta, este procedimento estabelece o fluxo correto para persistir as partes primeiro e depois preencher o imóvel via IA com as devidas vinculações.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Após executar o recurso **Preencher protocolo com a IA** a partir da minuta externa na aba **Minutas**, acesse a aba **Partes**.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Preencher protocolo com a IA, Minutas, Partes] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Defina a **Participação** de cada parte (**Outorgante**, **Outorgado**, etc.) e faça a conferência das qualificações.
3. Se a serventia exigir dados da DOI no imóvel, **NÃO** tente concluir o imóvel neste primeiro momento (pois os alienantes e adquirentes ainda não aparecem disponíveis na lista suspensa do imóvel).
4. Clique no botão **Salvar** na barra principal do protocolo para persistir e indexar o cadastro de todas as partes no banco de dados.
5. Acesse a aba **Imóvel** no protocolo já salvo.
6. Clique na opção **Preencher imóvel com a IA** para que o sistema recarregue os dados e a descrição imobiliária a partir da minuta salva.
7. Com as partes devidamente salvas no protocolo, acesse a seção de vinculação da **DOI** dentro do imóvel:
   * Selecione as partes nos campos **Alienante** e **Adquirente**.
   * Informe as respectivas frações ideais, percentuais e valores de transmissão.
8. Clique no botão **Concluir** do cadastro de imóvel para fixar o imóvel na listagem do protocolo.
9. Clique no botão **Salvar** do protocolo para gravar todas as informações consolidadas.

* **Observação: Se você não seguir este fluxo em serventias com trava de DOI, o sistema impedirá o salvamento do imóvel pela falta de partes vinculadas ou descartará o texto do imóvel se o protocolo for salvo sem a conclusão do registro imobiliário.**
* **Dica / Caso Real do 0800: Evite o uso de aspas duplas, apóstrofos e quebras de linha manuais em campos de observações para comunicações com SISCOAF e CENSEC, prevenindo rejeições de schema XML.**
