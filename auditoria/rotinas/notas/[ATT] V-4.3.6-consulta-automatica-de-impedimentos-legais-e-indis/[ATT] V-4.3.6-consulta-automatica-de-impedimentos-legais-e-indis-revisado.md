---
id: V-4.3.6
titulo: 'Consulta Automática de Impedimentos Legais e Indisponibilidade no SIGNO e CGI'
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
      alvos_ausentes: ['CPF', 'CNPJ']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T05:48:22.895Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['CPF', 'CNPJ']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['CPF', 'CNPJ']
    pistas_mapa_rotas:
      - alvo: 'CNPJ'
        menu: 'Administração > Cadastro de Pessoas Jurídicas'
        rota: '#/pessoaJuridica'
        encontrado_em: 'field'
        rotulo_real: 'CNPJ'
      - alvo: 'CNPJ'
        menu: 'Configurações > Dados do cartório'
        rota: '#/cartorio/cadastrar'
        encontrado_em: 'field'
        rotulo_real: 'CNPJ'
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
        - alvo: 'CPF'
          tipo: 'field'
          rotulo: 'CPF ou CIN/CNPJ'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.92
        - alvo: 'CPF'
          tipo: 'field'
          rotulo: 'CPF ou CIN/CNPJ'
          onde: 'grid_row'
          em_subestado_nao_visitado: true
          similaridade: 0.92
        - alvo: 'CNPJ'
          tipo: 'field'
          rotulo: 'CPF ou CIN/CNPJ'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.92
        - alvo: 'CNPJ'
          tipo: 'field'
          rotulo: 'CPF ou CIN/CNPJ'
          onde: 'grid_row'
          em_subestado_nao_visitado: true
          similaridade: 0.92
      alvos_em_subestados: ['CPF', 'CNPJ']
    sugestao_reescrita: 'Sugestão de reescrita: CPF, CNPJ não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "CPF", "CNPJ", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **CPF**, **CNPJ**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "CNPJ" aparece em **Administração > Cadastro de Pessoas Jurídicas** (#/pessoaJuridica, campo **CNPJ**); "CNPJ" aparece em **Configurações > Dados do cartório** (#/cartorio/cadastrar, campo **CNPJ**).
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo** | pistas para alvos ausentes no recorte atual: "CPF" ~ campo **CPF ou CIN/CNPJ** em superfície principal (92%); "CPF" ~ campo **CPF ou CIN/CNPJ** em ações da grade (92%); "CNPJ" ~ campo **CPF ou CIN/CNPJ** em superfície principal (92%); "CNPJ" ~ campo **CPF ou CIN/CNPJ** em ações da grade (92%).
> * **Alvos em sub-estados não visitados (Catálogo Nível 2):** **CPF**, **CNPJ** (existem na tela sob aba/accordion/modal específico; o passo deve explicitar a abertura).
> * Sugestão de reescrita: **CPF**, **CNPJ** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Apresenta o recurso de segurança jurídica e conformidade cadastral que executa consultas em segundo plano no momento exato em que o CPF ou CNPJ de uma parte é digitado no protocolo. O sistema faz a checagem automática junto ao Cadastro Geral de Impedimentos (CGI local do município/cartório) e à base do SIGNO, emitindo avisos imediatos na presença de restrições legais ou ordens de indisponibilidade.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card de qualificação da parte, posicione o cursor no campo **CPF** (ou **CNPJ**) e digite a numeração do documento.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [CPF, CNPJ] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Ao confirmar o campo (ou ao pressionar a tecla **Tab**), o sistema realiza a comunicação imediata em segundo plano com as bases de checagem parametrizadas:
   * **Base do SIGNO:** Consulta o cadastro nacional de impedimentos e sanções notariais.
   * **Base do CGI (Cadastro Geral de Impedimentos):** Consulta o acervo interno e municipal de restrições da serventia.
3. Se for detectado qualquer impeditivo legal, processo judicial relacionado ou ordem de indisponibilidade de bens ativa:
   * O sistema interromperá o fluxo e exibirá uma **Mensagem de Alerta em Tela**, destacando a existência do impedimento registrado para aquele documento.
4. Analise o teor do apontamento exibido no aviso de alerta para tomar as providências jurídicas cabíveis junto ao tabelião/escrevente responsável antes de prosseguir com o ato.

* **Base do SIGNO: Consulta o cadastro nacional de impedimentos e sanções notariais.**
* **Base do CGI (Cadastro Geral de Impedimentos): Consulta o acervo interno e municipal de restrições da serventia.**
* **Observação: A rotina de validação em tempo real no SIGNO e no CGI depende de parametrização prévia efetuada durante a fase de implantação e configuração técnica dos módulos da serventia.**
* **Dica / Caso Real do 0800: Evite o uso de aspas duplas, apóstrofos e quebras de linha manuais em campos de observações para comunicações com SISCOAF e CENSEC, prevenindo rejeições de schema XML.**
