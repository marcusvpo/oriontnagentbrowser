---
id: V-6.2.1
titulo: 'Monitoramento de Papéis de Segurança, Livro Digitalizado, Tramitações e Logs de Auditoria na Consulta de Protocolos'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-30'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: read_only
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  contexto_pressuposto:
    entidade: 'protocolo'
    passo: 2
    aberto: true
    listagem: '#/protocolo'
    acao_linha: 'alterar'
    rota: '#/protocolo/alterar/2085'
    motivo: 'protocolo existente aberto em leitura a partir de Notas > Consultas > Protocolos (escrevente "Erik Marques" + Mês de recepção = "Outubro"; grade sem linhas ao abrir a tela; após acionar "Filtrar" a grade passou a ter 2 linha(s) (nada foi gravado); ação "alterar"); nada foi gravado'
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Consultas > Consulta de protocolos'
        elemento_real: 'Notas > Consultas > Protocolos'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmx3qgcel6u6oar-29] | x=686, y=212, 327x21'
      - passo: 2
        alvo_documentado: 'Formulário de Segurança / Traslado'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  historico_reauditoria:
    - data: '2026-11-30'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'validado_com_ajustes'
      tags_anteriores: []
      status_atual: 'atualizacao_editorial'
      tags_atuais: ['ATT']
      bloqueio_superado: null
      bloqueio_atual:
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Notas > Consultas > Consulta de protocolos'
          real: 'Notas > Consultas > Protocolos'
          confirmada_ao_vivo: true
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 1
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-30T20:45:40.321Z'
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
    botoes: []
    alvos_do_passo: []
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: []
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Formulário de Segurança / Traslado", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/protocolo/alterar/2085**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo - 1710 - Em andamento**.
> * **Campos:** **Livro**, **Folha inicial**, **Compl. Folha Inicial**, **Folha final**, **Compl. Folha Final**, **ckbToggleDadosProtocolo**, **Protocolo**, **Data recepção**, **Status**, **Situação**, **Recibo**, **Data recibo**, **Data 1ª lavratura**, **Escrevente**, **Espécie**, **Natureza**, **Status do ato**, **Tipo invalidação ato**, **Data do contrato**, **Escrevente assinante (Substituto):**, **Auxiliar do escrevente:**, **Escrevente que colheu as assinaturas**, **Pessoa física**, **Pessoa jurídica**, **Mensalista** (+29).
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
A tela de **Consulta de Protocolos** do **ORION TN** agrega indicadores visuais avançados para governança, conformidade e auditoria correcional. O escrevente e a gestão do cartório podem inspecionar instantaneamente o consumo de papel/formulário de segurança para traslados, abrir a digitalização das páginas do livro notarial através de modal, consultar o histórico de tramitações do ato e acessar os logs de auditoria com rastreabilidade total de alterações, exclusões, usuários responsáveis e horários exatos.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acessar o menu superior **Notas > Consultas > Consulta de protocolos** e localizar o ato desejado na grade.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Consultas > Consulta de protocolos"**, porém na versão atual do Orion TN a tela fica em **"Notas > Consultas > Protocolos"** (confiança: 88% — Equivalência de folha: "Consulta de protocolos" ≡ "Protocolos" (mesma chave de folha sob "Notas > Consultas")). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
2. **Para verificar o consumo de formulários/papéis de segurança:**
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Formulário de Segurança / Traslado"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Formulário de Segurança / Traslado"
   * Observar a coluna e o ícone de **Formulário de Segurança / Traslado**.
   * Se houver papel consumido para emissão de traslado, o ícone ficará destacado em cor **verde**. Clicar no ícone para abrir os detalhes das folhas e números consumidos.
3. **Para visualizar a imagem do livro notarial digitalizado:**
   * Localizar na linha do protocolo o ícone de **Clipe em cor verde** (**Livro Digitalizado**).
   * Clicar no clipe verde: o sistema abrirá uma janela modal na tela com a imagem em alta resolução da página do livro lavrado e assinado, permitindo a conferência imediata sem busca física no acervo.
4. **Para acompanhar o fluxo de tramitações do ato:**
   * Localizar o ícone de **Tramitação** na linha do protocolo.
   * Clicar sobre o ícone para expandir a pré-visualização cronológica de todas as fases, setores e trâmites pelos quais o protocolo transitou no cartório.
5. **Para auditar os logs de alterações e exclusões (Rastreabilidade Completa):**
   * No final da linha do registro, localizar e clicar no ícone de **Logs de Auditoria**.
   * O sistema abrirá uma **nova guia** no navegador exibindo o relatório cronológico detalhado:
   * Toda e qualquer inserção, edição ou exclusão de dados ocorrida no protocolo;
   * A identificação do usuário/escrevente responsável por cada alteração;
   * A data e o horário exato (com segundos) em que cada ação foi registrada.

* **Observação: O ícone de clipe verde e o ícone verde de traslado oferecem diagnóstico visual imediato na grade de pesquisa, dispensando a abertura manual do protocolo.**
* **Observação: O relatório de logs de auditoria atende integralmente aos padrões do CNJ e das Corregedorias Gerais de Justiça para garantia da fé pública e combate a fraudes.**
* **Dica / Caso Real do 0800: Ao realizar a carga de selos ou papéis no **Orion Estoque**, confira sempre os dígitos verificadores e a série física antes de confirmar para evitar desalinhamento na sequência mecânica de lavratura.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** (sem tag) validado_com_ajustes → [ATT] atualizacao_editorial
* **Cura reaproveitada (passo 1):** "Notas > Consultas > Consulta de protocolos" → "Notas > Consultas > Protocolos" — reconfirmada ao vivo nesta execução (medida de novo pelo próprio motor, sem depender da dica)
* **Notas editoriais anteriores:** 0 reconfirmada(s) ao vivo; 1 não reproduzida(s) nesta tela e, por isso, não mantida(s) no relatório.
