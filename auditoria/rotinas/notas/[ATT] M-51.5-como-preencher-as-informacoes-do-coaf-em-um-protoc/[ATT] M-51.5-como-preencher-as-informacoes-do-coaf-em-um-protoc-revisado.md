---
id: M-51.5
titulo: 'Como Preencher as Informações do COAF em um Protocolo'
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
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Participantes']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 1
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Adicionar parte'
          deduzido_do_dom: false
          resultado: sem_efeito
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'COAF'
        elemento_real: 'COAF'
        camada: a11y_fuzzy_match
        confianca: 0.95
        texto_alterado: false
        evidencia: 'dom-measured | @e3378 | x=901, y=165, 150x26'
  historico_reauditoria:
    - data: '2026-11-27'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'atualizacao_editorial'
      tags_atuais: ['ATT']
      bloqueio_superado: true
      bloqueio_anterior:
        passo: 1
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem l'
      bloqueio_atual:
        passo: 3
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 3
    capturado_em: '2026-11-27T14:28:10.895Z'
    rota: '#/protocolo/alterar/2085'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Protocolo - 1710 - Em andamento', 'Participantes do ato', 'Indicações que não fazem parte do ato', 'Enquadramento']
    abas: []
    campos:
      - rotulo: 'Livro'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Folha inicial'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Compl. Folha Inicial'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Folha final'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Compl. Folha Final'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'ckbToggleDadosProtocolo'
        tipo: 'checkbox'
        secao: 'Participantes do ato'
      - rotulo: 'Protocolo'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Data recepção'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Status'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Situação'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'Recibo'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Data recibo'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Data 1ª lavratura'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Escrevente'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'Espécie'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'Natureza'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'Status do ato'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'Tipo invalidação ato'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'Data do contrato'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Escrevente assinante (Substituto):'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'Auxiliar do escrevente:'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'Escrevente que colheu as assinaturas'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'Pessoa física'
        tipo: 'radio'
        secao: 'Participantes do ato'
      - rotulo: 'Pessoa jurídica'
        tipo: 'radio'
        secao: 'Participantes do ato'
      - rotulo: 'Mensalista'
        tipo: 'radio'
        secao: 'Participantes do ato'
      - rotulo: 'CPF ou CIN'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Nome'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Tomador'
        tipo: 'checkbox'
        secao: 'Participantes do ato'
      - rotulo: 'Informar intermediador'
        tipo: 'checkbox'
        secao: 'Participantes do ato'
      - rotulo: 'Tipo de endereço'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'CEP'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Logradouro'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Número'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Complemento'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Bairro'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'País'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'UF'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'Cidade'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Cód. IBGE'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Tipo de telefone'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'Telefone'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Tipo de e-mail'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'E-mail'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Observação'
        tipo: 'textarea'
        secao: 'Participantes do ato'
      - rotulo: 'ckbToggleDadosComunicacaoId'
        tipo: 'checkbox'
        secao: 'Participantes do ato'
      - rotulo: 'ckbToggleDadosParteProtocolo'
        tipo: 'checkbox'
        secao: 'Participantes do ato'
      - rotulo: 'ckbToggleCadastrarImovelId'
        tipo: 'checkbox'
      - rotulo: 'ckbToggleCadastrarBemEDireitoId'
        tipo: 'checkbox'
      - rotulo: 'Vigência'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'Número da guia'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'ckbToggleCustasProtocolo'
        tipo: 'checkbox'
        secao: 'Participantes do ato'
      - rotulo: 'ckbToggleDepositoPrevioProtocolo'
        tipo: 'checkbox'
        secao: 'Participantes do ato'
      - rotulo: 'ckbToggleEnquadramentoCOAFProtocolo'
        tipo: 'checkbox'
        secao: 'Participantes do ato'
      - rotulo: 'CÓD'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Descrição'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Modelo'
        tipo: 'select'
        secao: 'Participantes do ato'
      - rotulo: 'Valor da(s) operação(ões)'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Valor da(s) operação(ões) Imobiliárias'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Total da(s) operação(ões)'
        tipo: 'text'
        secao: 'Participantes do ato'
      - rotulo: 'Observações'
        tipo: 'textarea'
        secao: 'Participantes do ato'
      - rotulo: 'ckbToggleEditor'
        tipo: 'checkbox'
        secao: 'Participantes do ato'
    botoes: ['Adicionar parte', 'Indicar', 'Cancelar indicação']
    alvos_do_passo: ['Participantes']
    correspondencias_sugeridas:
      - alvo: 'Participantes'
        elemento_real: 'Participantes do ato'
        tipo: 'seção'
        similaridade: 0.97
    alvos_sem_correspondencia: []
    sugestao_reescrita: 'Sugestão de reescrita: no passo 3, substituir Participantes por Participantes do ato (seção).'
    print_contexto: 'passo-03.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 3, o manual cita "Participantes", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. Antes do bloqueio, a Exploração Investigativa acionou 1 de 1 gatilho(s) revelador(es) seguro(s) da tela (botão "Adicionar parte"); nenhum revelou o elemento, e o estado da tela foi restaurado. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 3: rota **#/protocolo/alterar/2085**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo - 1710 - Em andamento**, **Participantes do ato**, **Indicações que não fazem parte do ato**, **Enquadramento**.
> * **Campos:** **Livro** (Participantes do ato), **Folha inicial** (Participantes do ato), **Compl. Folha Inicial** (Participantes do ato), **Folha final** (Participantes do ato), **Compl. Folha Final** (Participantes do ato), **ckbToggleDadosProtocolo** (Participantes do ato), **Protocolo** (Participantes do ato), **Data recepção** (Participantes do ato), **Status** (Participantes do ato), **Situação** (Participantes do ato), **Recibo** (Participantes do ato), **Data recibo** (Participantes do ato), **Data 1ª lavratura** (Participantes do ato), **Escrevente** (Participantes do ato), **Espécie** (Participantes do ato), **Natureza** (Participantes do ato), **Status do ato** (Participantes do ato), **Tipo invalidação ato** (Participantes do ato), **Data do contrato** (Participantes do ato), **Escrevente assinante (Substituto):** (Participantes do ato), **Auxiliar do escrevente:** (Participantes do ato), **Escrevente que colheu as assinaturas** (Participantes do ato), **Pessoa física** (Participantes do ato), **Pessoa jurídica** (Participantes do ato), **Mensalista** (Participantes do ato) (+36).
> * **Botões:** **Adicionar parte**, **Indicar** (desabilitado), **Cancelar indicação** (desabilitado).
> * **Correspondência sugerida para "Participantes":** **Participantes do ato** (seção, 97% — termo(s) em comum: participante).
> * Sugestão de reescrita: no passo 3, substituir **Participantes** por **Participantes do ato** (seção). O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-03.png (tela exata no momento do bloqueio).

#### Descrição:
Controla as obrigações de prevenção à lavagem de dinheiro e ao financiamento do terrorismo (PLD/FT), identificando atos que se amoldam às hipóteses normativas de comunicação obrigatória ou suspeita ao COAF/SISCOAF.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 3 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No protocolo notarial, acesse o card **COAF**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"COAF"**, porém na tela atual do Orion TN o elemento se chama **"COAF"** (confiança: 95% — Similaridade semântica na árvore de acessibilidade (95%)). O texto do manual não foi alterado.
2. Se o ato ultrapassar o valor mínimo parametrizado ou envolver pagamento em espécie/dinheiro vivo, o sistema destacará o card em amarelo/vermelho.
   [aqui vai a print "passo-02.png"]
3. Na seção **Participantes**, selecione as partes envolvidas diretamente na movimentação financeira analisada.
   [aqui vai a print "passo-03.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Participantes] não localizado no DOM nem na Árvore de Acessibilidade, nem após 1 gatilho(s) revelador(es) seguro(s)
4. Na lista de **Enquadramentos Normativos**, marque as hipóteses regulamentares aplicáveis (ex: pagamento em espécie acima de R$ 30.000,00; transação envolvendo pessoas politicamente expostas - PEP; valor flagrantemente desproporcional à avaliação de mercado).
5. No campo **Justificativa / Descrição da Operação**, insira o detalhamento fático observado pelo escrevente.
6. Se o ato não apresentar nenhuma atipicidade e estiver abaixo dos limites de comunicação obrigatória, marque a declaração de **Operação Regular / Sem Enquadramento**.
7. Clique no botão **Salvar** para registrar o controle interno de conformidade.

* **Importante: A análise de conformidade do COAF é sigilosa e indelegável; as comunicações ao SISCOAF nunca devem ser reveladas às partes celebrantes.**
* **Dica / Caso Real do 0800: Evite o uso de aspas duplas, apóstrofos e quebras de linha manuais em campos de observações para comunicações com SISCOAF e CENSEC, prevenindo rejeições de schema XML.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo 1 — Dependência Cruzada de Rotina: O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem l → **superado** (agora: passo 3, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
