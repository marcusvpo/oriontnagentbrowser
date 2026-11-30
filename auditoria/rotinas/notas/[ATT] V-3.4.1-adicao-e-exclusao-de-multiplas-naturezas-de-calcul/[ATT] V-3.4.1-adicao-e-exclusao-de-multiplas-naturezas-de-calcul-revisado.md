---
id: V-3.4.1
titulo: 'Adição e Exclusão de Múltiplas Naturezas de Cálculo nas Custas'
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
  contexto_pressuposto:
    entidade: 'protocolo'
    passo: 1
    aberto: true
    listagem: '#/protocolo'
    acao_linha: 'alterar'
    rota: '#/protocolo/alterar/2085'
    motivo: 'protocolo existente aberto em leitura a partir de Notas > Consultas > Protocolos (escrevente "Erik Marques" + Mês de recepção = "Outubro"; grade sem linhas ao abrir a tela; após acionar "Filtrar" a grade passou a ter 2 linha(s) (nada foi gravado); ação "alterar"); nada foi gravado'
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Protocolo'
        elemento_real: 'Notas > Consultas > Protocolos'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwz34jbtcnfg6j-29] | x=687, y=211, 327x21'
      - passo: 3
        alvo_documentado: 'Tipo de Cobrança'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 3
        alvo_documentado: 'Valor Venal'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 3
        alvo_documentado: 'Valor do Instrumento'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  historico_reauditoria:
    - data: '2026-11-27'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'atualizacao_editorial'
      tags_atuais: ['ATT']
      bloqueio_superado: false
      bloqueio_anterior:
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem l'
      bloqueio_atual:
        passo: 3
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Protocolo'
          real: 'Notas > Consultas > Protocolos'
          confirmada_ao_vivo: true
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 3
    capturado_em: '2026-11-27T14:38:40.724Z'
    rota: '#/protocolo'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Protocolo']
    abas: []
    campos:
      - rotulo: 'Protocolo'
        tipo: 'text'
      - rotulo: 'Período de recepção'
        tipo: 'text'
      - rotulo: 'Mês de recepção'
        tipo: 'select'
      - rotulo: 'Escrevente'
        tipo: 'select'
      - rotulo: 'Escrevente assinante (Substituto):'
        tipo: 'select'
      - rotulo: 'Auxiliar do escrevente'
        tipo: 'select'
      - rotulo: 'Espécie'
        tipo: 'select'
      - rotulo: 'totalPorPagina'
        tipo: 'select'
    botoes: ['Mais filtros', 'Filtrar', 'Limpar', 'Imprimir', 'Adicionar', 'Voltar']
    alvos_do_passo: []
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: []
    contexto_catalogo_nivel1:
      id_tela: '021'
      menu: 'Notas > Consultas > Protocolos'
      rota: '#/protocolo'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Protocolo']
      tabelas: ['Protocolo', 'Nº Recibo', 'Livro', 'Folha inicial', 'Folha final', 'Escrevente', 'Espécie', 'Natureza', 'Nome', 'Status']
    print_contexto: 'passo-03.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 3, o manual cita "Tipo de Cobrança", "Valor Venal", "Valor do Instrumento", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 3: rota **#/protocolo**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo**.
> * **Campos:** **Protocolo**, **Período de recepção**, **Mês de recepção**, **Escrevente**, **Escrevente assinante (Substituto):**, **Auxiliar do escrevente**, **Espécie**, **totalPorPagina**.
> * **Botões:** **Mais filtros**, **Filtrar** (desabilitado), **Limpar**, **Imprimir** (desabilitado), **Adicionar**, **Voltar**.
> * **Contexto do Catálogo Nível 2 (`021`, consultivo):** tela **Notas > Consultas > Protocolos** | tabelas: **Protocolo**, **Nº Recibo**, **Livro**, **Folha inicial**, **Folha final**.
> * **Referência visual:** passo-03.png (tela exata no momento do bloqueio).

#### Descrição:
Apresenta o procedimento para incluir e remover linhas de cálculo adicionais no card de custas do protocolo, permitindo liquidar atos notariais complexos que envolvem múltiplos fatos geradores (como doação com reserva de usufruto, compra e venda com alienação fiduciária, entre outros). Cada linha comporta sua própria natureza, quantidade, tipo de cobrança e valores econômicos.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 3 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Na tela do **Protocolo**, acesse o card de **Custas**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Protocolo"**, porém na versão atual do Orion TN a tela fica em **"Notas > Consultas > Protocolos"** (confiança: 88% — Tela citada sem caminho (Camada 2, ADR-037): mesma chave de folha "Protocolo" ≡ "Notas > Consultas > Protocolos" (catálogo canônico 06.05.02; candidato a confirmar na árvore lida ao vivo)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
2. Após finalizar o preenchimento da primeira linha de custas, para adicionar um segundo cálculo:
   [aqui vai a print "passo-02.png"]
   > [!NOTE] As opções **Registro de Imóveis**, **Tab** não estavam visíveis na tela durante a auditoria (dependem de um registro selecionado na listagem). Print sem demarcação.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
   * Posicione o cursor no campo **Registro de Imóveis** da linha atual e pressione a tecla **Tab**, OU
   * Clique no botão **+** (Adicionar Linha de Cálculo) localizado no bloco de custas.
3. Na nova linha criada:
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Demarcações na print:** (1) **Natureza** · (2) **Quantidade**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Tipo de Cobrança"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Valor Venal"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Valor do Instrumento"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Tipo de Cobrança", "Valor Venal", "Valor do Instrumento"
   * No campo **Natureza**, selecione a natureza jurídica complementar do ato (ex.: Reserva de Usufruto).
   * Defina a **Quantidade** e o **Tipo de Cobrança**.
   * Preencha o **Valor Venal** e o **Valor do Instrumento** correspondentes a essa natureza, se houver.
4. Para remover qualquer linha ou cálculo lançado, clique no botão **X** localizado na extremidade direita da respectiva linha.
5. Verifique no final do card o campo **Despesa Total**, que apresentará a consolidação financeira de todas as naturezas, registros, impostos e serviços adicionados.

* **Observação: O somatório de todas as naturezas cadastradas compõe a despesa total do ato, permitindo que a cobrança e a emissão do recibo sejam feitas em um único documento unificado.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo não registrado — Dependência Cruzada de Rotina: O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem l → **mantido** (agora: passo 3, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
* **Cura reaproveitada (passo 1):** "Protocolo" → "Notas > Consultas > Protocolos" — reconfirmada ao vivo nesta execução (medida de novo pelo próprio motor, sem depender da dica)
