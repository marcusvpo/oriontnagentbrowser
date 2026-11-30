---
id: V-7.5.4
titulo: 'Versionamento de Minutas, Comparação Visual de Alterações e Restauração no Editor'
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
      alvos_ausentes: ['Histórico de Versões']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Salvar Versão'
        elemento_real: 'Salvar'
        camada: dom_synonym_heuristic
        confianca: 0.92
        texto_alterado: false
        evidencia: 'dom-measured | text:salvar | x=164, y=104, 30x16'
  historico_reauditoria:
    - data: '2026-11-27'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'atualizacao_editorial'
      tags_anteriores: ['ATT']
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: false
      bloqueio_anterior:
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por tela citada sem caminho (Camada 2) ("Editor" -> "Notas > Consultas > Editor" (#/protocolo/consultaTexto)) não contém "Histórico de Versões", "Comparar", citado(s) nos passos seguintes: a equivalência fo'
      bloqueio_atual:
        passo: 1
        tipo: 'Dependência Cruzada de Rotina'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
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
        passo: 1
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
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
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por tela citada sem caminho (Camada 2) ("Editor" -> "Notas > Consultas > Editor" (#/protocolo/consultaTexto)) não contém "Histórico de Versões", "Comparar", citado(s) nos passos seguintes: a equivalência fo'
      bloqueio_atual:
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-27T17:56:04.054Z'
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
    alvos_do_passo: ['Histórico de Versões']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Histórico de Versões']
    sugestao_reescrita: 'Sugestão de reescrita: Histórico de Versões não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Histórico de Versões", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/protocolo/alterar/2085**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo - 1710 - Em andamento**.
> * **Campos:** **Livro**, **Folha inicial**, **Compl. Folha Inicial**, **Folha final**, **Compl. Folha Final**, **ckbToggleDadosProtocolo**, **Protocolo**, **Data recepção**, **Status**, **Situação**, **Recibo**, **Data recibo**, **Data 1ª lavratura**, **Escrevente**, **Espécie**, **Natureza**, **Status do ato**, **Tipo invalidação ato**, **Data do contrato**, **Escrevente assinante (Substituto):**, **Auxiliar do escrevente:**, **Escrevente que colheu as assinaturas**, **Pessoa física**, **Pessoa jurídica**, **Mensalista** (+29).
> * **Sem correspondência funcional na tela:** **Histórico de Versões**.
> * Sugestão de reescrita: **Histórico de Versões** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
A versão 6.0 do Orion TN introduz o sistema de Versionamento Inteligente de Minutas no editor notarial. A cada salvamento ou revisão, o sistema grava uma cópia versionada com carimbo de data, hora e usuário responsável, oferecendo ferramenta de comparação visual com identificação de exclusões e botão de restauração instantânea.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No protocolo, acesse a aba **Editor** e, ao realizar ajustes no texto, clique em **Salvar Versão**, inserindo um comentário descritivo (exemplo: `Versão pós-revisão jurídica`).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Editor** · (2) **Salvar**
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, dom_synonym_heuristic):** O manual cita **"Salvar Versão"**, porém na tela atual do Orion TN o elemento se chama **"Salvar"** (confiança: 92% — Sinônimo canônico Orion TN ('Salvar Versão' -> 'Salvar')). O texto do manual não foi alterado.
2. Para auditar o histórico de edições do ato, clique no botão **Histórico de Versões** (ou ícone de versionamento) na barra lateral do editor.
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Histórico de Versões] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. Na listagem cronológica, selecione duas versões que deseja confrontar (exemplo: `Versão 1 - Inicial` e `Versão 2 - Pós-Revisão`) e clique no botão **Comparar**.
4. O sistema carregará a tela de **Comparação Visual**, destacando em verde acréscimos e em **vermelho tachado** trechos removidos, exibindo ao passar o mouse o nome do usuário que executou a exclusão e o horário exato.
5. Se constatar que uma alteração foi indevida, selecione a versão original desejada na lista e clique no botão **Restaurar Versão**.
6. Confirme a operação para que o Orion Editor recarregue o texto restaurado como versão ativa de trabalho.

* **Observação: O histórico de versões é imutável e mantém todas as cópias registradas para fins de auditoria interna da serventia, permitindo baixar o PDF de qualquer versão do histórico a qualquer tempo.**
* **Importante: Sempre preencha o campo de comentário ao salvar versões intermediárias; isso facilita a rápida localização de minutas pré-análise e pós-exigências de bancos ou advogados.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo não registrado — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por tela citada sem caminho (Camada 2) ("Editor" -> "Notas > Consultas > Editor" (#/protocolo/consultaTexto)) não contém "Histórico de Versões", "Comparar", citado(s) nos passos seguintes: a equivalência fo → **mantido** (agora: passo 2, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
