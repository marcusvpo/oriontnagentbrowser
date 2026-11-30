---
id: M-51.1
titulo: 'Como Preencher os Dados Principais de um Protocolo'
modulo: notas
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 4
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Espécie', 'Escritura', 'Procuração', 'Ata Notarial']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Protocolo'
        elemento_real: 'Notas > Protocolos'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwyhgbwn1yxydd-18] | x=503, y=67, 183x21'
  diagnostico_tela_att:
    passo: 3
    capturado_em: '2026-11-27T04:32:37.831Z'
    rota: '#/protocolo/cadastrar'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Protocolo']
    abas: []
    campos:
      - rotulo: 'Protocolo'
        tipo: 'text'
      - rotulo: 'Status'
        tipo: 'text'
      - rotulo: 'ckbToggleDadosProtocolo'
        tipo: 'checkbox'
    botoes: []
    alvos_do_passo: ['Espécie', 'Escritura', 'Procuração', 'Ata Notarial']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Espécie', 'Escritura', 'Procuração', 'Ata Notarial']
    pistas_mapa_rotas:
      - alvo: 'Espécie'
        menu: 'Configurações > Cadastros auxiliares > Espécie'
        rota: '#/especie'
        encontrado_em: 'section'
        rotulo_real: 'Espécie'
      - alvo: 'Espécie'
        menu: 'Notas > Orçamento completo'
        rota: '#/orcamento/cadastrar'
        encontrado_em: 'field'
        rotulo_real: 'Espécie'
    contexto_catalogo_nivel1:
      id_tela: '014'
      menu: 'Notas > Novo protocolo'
      rota: '#/protocolo/cadastrar'
      nivel: 2
      estado_nivel2: 'no_substates'
      abas: []
      secoes: ['Protocolo']
      tabelas: []
      pistas_consultivas:
        - alvo: 'Espécie'
          tipo: 'field'
          rotulo: 'Espécie'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 1
      alvos_ausentes_nivel2: ['Escritura', 'Procuração', 'Ata Notarial']
    sugestao_reescrita: 'Sugestão de reescrita: Espécie, Escritura, Procuração, Ata Notarial não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-03.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 3, o manual cita "Espécie", "Escritura", "Procuração", "Ata Notarial", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Configurações > Cadastros auxiliares > Espécie (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 3: rota **#/protocolo/cadastrar**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo**.
> * **Campos:** **Protocolo**, **Status**, **ckbToggleDadosProtocolo**.
> * **Sem correspondência funcional na tela:** **Espécie**, **Escritura**, **Procuração**, **Ata Notarial**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Espécie" aparece em **Configurações > Cadastros auxiliares > Espécie** (#/especie, seção **Espécie**); "Espécie" aparece em **Notas > Orçamento completo** (#/orcamento/cadastrar, campo **Espécie**).
> * **Contexto do Catálogo Nível 2 (`014`, consultivo):** tela **Notas > Novo protocolo** | pistas para alvos ausentes no recorte atual: "Espécie" ~ campo **Espécie** em superfície principal (100%).
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Escritura**, **Procuração**, **Ata Notarial** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Espécie**, **Escritura**, **Procuração**, **Ata Notarial** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-03.png (tela exata no momento do bloqueio).

#### Descrição:
Primeira etapa obrigatória para criação de qualquer ato notarial, responsável por fixar número sequencial, escrevente titular, espécie (escritura, procuração), natureza jurídica e identificação do solicitante.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 3 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Protocolo** e clique no botão **Novo**.
   [aqui vai a print "passo-01.png"]
   [aqui vai a print "passo-01-b.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Protocolos** · (3) **Novo**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Protocolo"**, porém na versão atual do Orion TN a tela fica em **"Notas > Protocolos"** (confiança: 88% — Equivalência de folha: "Protocolo" ≡ "Protocolos" (mesma chave de folha sob "Notas")). O texto do manual não foi alterado.
2. No card **Dados do Protocolo**, selecione o **Escrevente** responsável pela lavratura.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Dados do Protocolo** · (2) **Escrevente**
3. No campo **Espécie**, selecione a modalidade do ato (ex: **Escritura**, **Procuração**, **Ata Notarial**).
   [aqui vai a print "passo-03.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Espécie, Escritura, Procuração, Ata Notarial] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
4. No campo **Natureza**, selecione a tipologia jurídica específica (ex: **Compra e Venda**, **Doação**, **Inventário e Partilha**, **União Estável**).
5. No campo **Situação**, defina o status inicial (ex: 'Em Andamento', 'Aguardando Documentos').
6. Na seção **Solicitante**, busque e selecione a pessoa física ou jurídica que formalizou o pedido no cartório.
7. Preencha eventuais campos de controle interno e clique no botão **Salvar**.
8. Após salvar com sucesso, os demais cards do protocolo (**Qualificação de Partes**, **Informações Complementares**, **Custas**, **COAF**) serão automaticamente desbloqueados.

* **Importante: Salvar o card 'Dados do Protocolo' é pré-requisito indispensável para que o Orion TN libere os campos de qualificação de partes e cálculo de custas.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
