---
id: D-3.40
titulo: 'Adicionar Minuta no Editor'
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
  contexto_pressuposto:
    entidade: 'protocolo'
    passo: 1
    aberto: true
    listagem: '#/protocolo'
    acao_linha: 'alterar'
    rota: '#/protocolo/alterar/2085'
    motivo: 'protocolo existente aberto em leitura a partir de Notas > Consultas > Protocolos (escrevente "Erik Marques" + Mês de recepção = "Outubro"; grade sem linhas ao abrir a tela; após acionar "Filtrar" a grade passou a ter 2 linha(s) (nada foi gravado); ação "alterar"); nada foi gravado'
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Carregar Modelo']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Abrir no Editor'
        elemento_real: 'Editor'
        camada: a11y_fuzzy_match
        confianca: 0.73
        texto_alterado: false
        evidencia: 'dom-measured | text:editor | x=81, y=663, 104x23'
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
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-27T14:10:05.266Z'
    rota: '#/protocolo/alterar/2085'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Protocolo - 1710 - Em andamento']
    abas: []
    campos:
      - rotulo: 'Livro'
        tipo: 'text'
      - rotulo: 'Folha inicial'
        tipo: 'text'
      - rotulo: 'Compl. Folha Inicial'
        tipo: 'text'
      - rotulo: 'Folha final'
        tipo: 'text'
      - rotulo: 'Compl. Folha Final'
        tipo: 'text'
      - rotulo: 'ckbToggleDadosProtocolo'
        tipo: 'checkbox'
      - rotulo: 'Protocolo'
        tipo: 'text'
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
      - rotulo: 'Status do ato'
        tipo: 'select'
      - rotulo: 'Tipo invalidação ato'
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
      - rotulo: 'ckbToggleDadosComunicacaoId'
        tipo: 'checkbox'
      - rotulo: 'ckbToggleDadosParteProtocolo'
        tipo: 'checkbox'
      - rotulo: 'ckbToggleCadastrarImovelId'
        tipo: 'checkbox'
      - rotulo: 'ckbToggleCadastrarBemEDireitoId'
        tipo: 'checkbox'
      - rotulo: 'Vigência'
        tipo: 'select'
      - rotulo: 'Número da guia'
        tipo: 'text'
      - rotulo: 'ckbToggleCustasProtocolo'
        tipo: 'checkbox'
      - rotulo: 'ckbToggleDepositoPrevioProtocolo'
        tipo: 'checkbox'
      - rotulo: 'ckbToggleEnquadramentoCOAFProtocolo'
        tipo: 'checkbox'
      - rotulo: 'ckbToggleEditor'
        tipo: 'checkbox'
      - rotulo: 'Modelos'
        tipo: 'select'
      - rotulo: 'selecionarModeloEditor0'
        tipo: 'checkbox'
    botoes: ['Carregar lista de modelos', 'Adicionar', 'Importar minuta', 'Traslado Digital', 'Traslado', 'Livro', 'Prévia do Livro']
    alvos_do_passo: ['Carregar Modelo']
    correspondencias_sugeridas:
      - alvo: 'Carregar Modelo'
        elemento_real: 'Carregar lista de modelos'
        tipo: 'botão'
        similaridade: 0.78
      - alvo: 'Carregar Modelo'
        elemento_real: 'Modelos'
        tipo: 'campo'
        similaridade: 0.53
    alvos_sem_correspondencia: []
    sugestao_reescrita: 'Sugestão de reescrita: no passo 2, substituir Carregar Modelo por Carregar lista de modelos (botão).'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Carregar Modelo", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/protocolo/alterar/2085**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo - 1710 - Em andamento**.
> * **Campos:** **Livro**, **Folha inicial**, **Compl. Folha Inicial**, **Folha final**, **Compl. Folha Final**, **ckbToggleDadosProtocolo**, **Protocolo**, **Data recepção**, **Status**, **Situação**, **Recibo**, **Data recibo**, **Data 1ª lavratura**, **Escrevente**, **Espécie**, **Natureza**, **Status do ato**, **Tipo invalidação ato**, **Data do contrato**, **Escrevente assinante (Substituto):**, **Auxiliar do escrevente:**, **Escrevente que colheu as assinaturas**, **Pessoa física**, **Pessoa jurídica**, **Mensalista** (+31).
> * **Botões:** **Carregar lista de modelos**, **Adicionar**, **Importar minuta**, **Traslado Digital** (desabilitado), **Traslado** (desabilitado), **Livro**, **Prévia do Livro**.
> * **Correspondência sugerida para "Carregar Modelo":** **Carregar lista de modelos** (botão, 78% — termo(s) em comum: carregar, modelo); **Modelos** (campo, 53% — termo(s) em comum: modelo).
> * Sugestão de reescrita: no passo 2, substituir **Carregar Modelo** por **Carregar lista de modelos** (botão). O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
A minuta é o instrumento preliminar de redação da escritura pública. O editor do Orion TN carrega modelos contratuais previamente parametrizados, substitui automaticamente as tags pelas partes, imóveis e valores cadastrados, e permite revisão textual completa antes da lavratura no livro.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Na tela do Protocolo aberto, acesse o card **Minuta** e clique em **Abrir no Editor**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"Abrir no Editor"**, porém na tela atual do Orion TN o elemento se chama **"Editor"** (confiança: 73% — Similaridade semântica na árvore de acessibilidade (73%)). O texto do manual não foi alterado.
2. Caso o texto esteja em branco, clique em **Carregar Modelo** e selecione o modelo específico para o negócio (ex: Compra e Venda com Financiamento).
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Carregar Modelo] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. O sistema fará a mesclagem das variáveis, preenchendo o cabeçalho, partes, imóveis, certidões fiscais e custas.
4. Redija as cláusulas especiais pactuadas pelas partes no corpo do documento.
5. Clique no botão **Conferir Minuta** para verificar a integridade dos dados e termos jurídicos.
6. Clique em **Salvar Minuta** e imprima a cópia de conferência para aprovação dos contratantes.

* **Importante: A minuta pode ser editada livremente; após a conversão em livro definitivo, qualquer alteração exigirá rerratificação.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo 1 — Dependência Cruzada de Rotina: O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem l → **superado** (agora: passo 2, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
