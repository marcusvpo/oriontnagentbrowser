---
id: D-3.19
titulo: 'Criar Protocolo de Nota'
modulo: notas
secao: D
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 4
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 4
      alvos_ausentes: ['Nome do Apresentante']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Protocolo > Novo Protocolo'
        elemento_real: 'Notas > Novo protocolo'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwye4yipppde9-18] | x=503, y=67, 183x21'
      - passo: 2
        alvo_documentado: 'Natureza do Ato'
        elemento_real: 'Natureza'
        camada: a11y_fuzzy_match
        confianca: 0.87
        texto_alterado: false
        evidencia: 'dom-measured | text:natureza | x=283, y=303, 209x38'
      - passo: 3
        alvo_documentado: 'Escrevente Responsável'
        elemento_real: 'Escrevente'
        camada: a11y_fuzzy_match
        confianca: 0.8
        texto_alterado: false
        evidencia: 'dom-measured | text:escrevente | x=1169, y=261, 204x40'
  historico_reauditoria:
    - data: '2026-11-27'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'atualizacao_editorial'
      tags_anteriores: ['ATT']
      status_atual: 'atualizacao_editorial'
      tags_atuais: ['ATT']
      bloqueio_superado: false
      bloqueio_anterior:
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho de menu real **Notas > Protocolos** foi aberto (rota #/protocolo/cadastrar), mas a tela não tem a aba/seção "Novo Protocolo" citada pelo manual. Abas e seções lidas ao vivo na tela: (nenhuma aba ou seção lida). Pe'
      bloqueio_atual:
        passo: 4
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Notas > Protocolo > Novo Protocolo'
          real: 'Notas > Protocolos'
          confirmada_ao_vivo: false
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 4
    capturado_em: '2026-11-27T03:01:19.563Z'
    rota: '#/protocolo/cadastrar'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Protocolo']
    abas: []
    campos:
      - rotulo: 'ckbToggleDadosProtocolo'
        tipo: 'checkbox'
      - rotulo: 'Data recepção'
        tipo: 'text'
      - rotulo: 'Status'
        tipo: 'text'
      - rotulo: 'Situação'
        tipo: 'select'
      - rotulo: 'Recibo'
        tipo: 'text'
      - rotulo: 'Data recibo'
        tipo: 'text'
      - rotulo: 'Data 1ª lavratura'
        tipo: 'text'
      - rotulo: 'Escrevente'
        tipo: 'select'
      - rotulo: 'Espécie'
        tipo: 'select'
      - rotulo: 'Natureza'
        tipo: 'select'
      - rotulo: 'Data do contrato'
        tipo: 'text'
      - rotulo: 'Escrevente assinante (Substituto):'
        tipo: 'select'
      - rotulo: 'Auxiliar do escrevente:'
        tipo: 'select'
      - rotulo: 'Escrevente que colheu as assinaturas'
        tipo: 'select'
      - rotulo: 'Pessoa física'
        tipo: 'radio'
      - rotulo: 'Pessoa jurídica'
        tipo: 'radio'
      - rotulo: 'Mensalista'
        tipo: 'radio'
      - rotulo: 'CPF ou CIN'
        tipo: 'text'
      - rotulo: 'Nome'
        tipo: 'text'
      - rotulo: 'Tomador'
        tipo: 'checkbox'
      - rotulo: 'Informar intermediador'
        tipo: 'checkbox'
      - rotulo: 'Tipo de endereço'
        tipo: 'select'
      - rotulo: 'CEP'
        tipo: 'text'
      - rotulo: 'Logradouro'
        tipo: 'text'
      - rotulo: 'Número'
        tipo: 'text'
      - rotulo: 'Complemento'
        tipo: 'text'
      - rotulo: 'Bairro'
        tipo: 'text'
      - rotulo: 'País'
        tipo: 'select'
      - rotulo: 'UF'
        tipo: 'select'
      - rotulo: 'Cidade'
        tipo: 'text'
      - rotulo: 'Cód. IBGE'
        tipo: 'text'
      - rotulo: 'Tipo de telefone'
        tipo: 'select'
      - rotulo: 'Telefone'
        tipo: 'text'
      - rotulo: 'Tipo de e-mail'
        tipo: 'select'
      - rotulo: 'E-mail'
        tipo: 'text'
      - rotulo: 'Observação'
        tipo: 'textarea'
    botoes: []
    alvos_do_passo: ['Nome do Apresentante']
    correspondencias_sugeridas:
      - alvo: 'Nome do Apresentante'
        elemento_real: 'Nome'
        tipo: 'campo'
        similaridade: 0.48
    alvos_sem_correspondencia: []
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
        - alvo: 'Nome do Apresentante'
          tipo: 'field'
          rotulo: 'Nome'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.46
    sugestao_reescrita: 'Sugestão de reescrita: no passo 4, substituir Nome do Apresentante por Nome (campo).'
    print_contexto: 'passo-04.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 4, o manual cita "Nome do Apresentante", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 4: rota **#/protocolo/cadastrar**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo**.
> * **Campos:** **ckbToggleDadosProtocolo**, **Data recepção**, **Status**, **Situação**, **Recibo**, **Data recibo**, **Data 1ª lavratura**, **Escrevente**, **Espécie**, **Natureza**, **Data do contrato**, **Escrevente assinante (Substituto):**, **Auxiliar do escrevente:**, **Escrevente que colheu as assinaturas**, **Pessoa física**, **Pessoa jurídica**, **Mensalista**, **CPF ou CIN**, **Nome**, **Tomador**, **Informar intermediador**, **Tipo de endereço**, **CEP**, **Logradouro**, **Número** (+11).
> * **Correspondência sugerida para "Nome do Apresentante":** **Nome** (campo, 48% — termo(s) em comum: nome).
> * **Contexto do Catálogo Nível 2 (`014`, consultivo):** tela **Notas > Novo protocolo** | pistas para alvos ausentes no recorte atual: "Nome do Apresentante" ~ campo **Nome** em superfície principal (46%).
> * Sugestão de reescrita: no passo 4, substituir **Nome do Apresentante** por **Nome** (campo). O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-04.png (tela exata no momento do bloqueio).

#### Descrição:
A abertura de protocolo é o ponto de partida para qualquer ato solene a ser lavrado no Tabelionato de Notas. Gera a numeração sequencial oficial de prenotação, registra a data de recepção, a natureza jurídica do ato e o escrevente encarregado da instrução.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 4 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Protocolo > Novo Protocolo**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Novo protocolo**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Protocolo > Novo Protocolo"**, porém na versão atual do Orion TN a tela fica em **"Notas > Novo protocolo"** (confiança: 88% — Segmento intermediário legado: "Protocolo" não existe sob "Notas" e a folha documentada "Novo Protocolo" existe com o mesmo texto diretamente sob ele ("Notas > Novo protocolo")). O texto do manual não foi alterado.
2. Selecione a **Natureza do Ato** (ex: Compra e Venda, Inventário, Doação, Procuração ou Ata Notarial).
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"Natureza do Ato"**, porém na tela atual do Orion TN o elemento se chama **"Natureza"** (confiança: 87% — Rótulo visível na tela equivalente por inclusão de nome (87%)). O texto do manual não foi alterado.
3. Informe o **Escrevente Responsável** encarregado da lavratura da minuta.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"Escrevente Responsável"**, porém na tela atual do Orion TN o elemento se chama **"Escrevente"** (confiança: 80% — Rótulo visível na tela equivalente por inclusão de nome (80%)). O texto do manual não foi alterado.
4. Preencha o **Nome do Apresentante** e dados de contato para envio de notificações.
   [aqui vai a print "passo-04.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Nome do Apresentante] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
5. Insira o valor declarado do negócio jurídico para apuração prévia das custas.
6. Clique no botão **Salvar** para gerar o número do protocolo e liberar os cards de trabalho.

* **Importante: A partir da criação, o protocolo fica disponível no Dashboard de Protocolos e libera as abas de partes, imóveis e minuta.**
* **Dica / Caso Real do 0800: Ajuste o espaçamento entrelinhas para 1.15 e margens para 2.0 cm na configuração de página do traslado para eliminar páginas residuais e otimizar o consumo de folhas oficiais.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo não registrado — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho de menu real **Notas > Protocolos** foi aberto (rota #/protocolo/cadastrar), mas a tela não tem a aba/seção "Novo Protocolo" citada pelo manual. Abas e seções lidas ao vivo na tela: (nenhuma aba ou seção lida). Pe → **mantido** (agora: passo 4, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
* **Cura reaproveitada (passo 1):** "Notas > Protocolo > Novo Protocolo" → "Notas > Protocolos" — não reconfirmada nesta execução (a dica não foi usada)
