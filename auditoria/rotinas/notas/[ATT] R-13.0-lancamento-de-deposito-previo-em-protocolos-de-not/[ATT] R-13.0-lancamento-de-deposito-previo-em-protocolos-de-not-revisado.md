---
id: R-13.0
titulo: 'Lançamento de Depósito Prévio em Protocolos de Notas'
modulo: notas
secao: R
auditoria_ui:
  data_execucao: '2026-11-30'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-2'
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
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Cifrão ($)', 'Lançamento de Depósito Prévio']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 2
        alvo_documentado: 'Cifrão ($)'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Lançamento de Depósito Prévio'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  historico_reauditoria:
    - data: '2026-11-30'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'atualizacao_editorial'
      tags_atuais: ['ATT']
      bloqueio_superado: false
      bloqueio_anterior:
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'No passo 2, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Não há nenhum registro carregado na tela."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: D-3.51 — Fazer Lançamento de Depósito Prévio; D-3.74 — G'
      bloqueio_atual:
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      curas_reaproveitadas:
        - passo: 2
          alvo: 'Caixa'
          real: 'Caixa'
          confirmada_ao_vivo: false
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-30T20:49:38.563Z'
    rota: '#/protocolo/alterar/2085'
    titulo_painel: 'Abertura de caixa'
    em_modal: true
    secoes: ['Abertura de caixa']
    abas: []
    campos:
      - rotulo: 'Setor'
        tipo: 'select'
      - rotulo: 'Valor em dinheiro'
        tipo: 'text'
      - rotulo: 'Valor em cheque'
        tipo: 'text'
      - rotulo: 'Responsável'
        tipo: 'select'
      - rotulo: 'Data de abertura'
        tipo: 'text'
      - rotulo: 'Observações'
        tipo: 'textarea'
    botoes: ['Abrir caixa', 'Cancelar']
    alvos_do_passo: ['Cifrão ($)', 'Lançamento de Depósito Prévio', 'Caixa']
    correspondencias_sugeridas:
      - alvo: 'Caixa'
        elemento_real: 'Abrir caixa'
        tipo: 'botão'
        secao: 'Abertura de caixa'
        similaridade: 0.97
      - alvo: 'Caixa'
        elemento_real: 'Abertura de caixa'
        tipo: 'seção'
        similaridade: 0.78
    alvos_sem_correspondencia: ['Cifrão ($)', 'Lançamento de Depósito Prévio']
    sugestao_reescrita: 'Sugestão de reescrita: no passo 2, substituir Caixa por Abrir caixa (botão da seção Abertura de caixa). Cifrão ($), Lançamento de Depósito Prévio não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Cifrão ($)", "Lançamento de Depósito Prévio", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/protocolo/alterar/2085**, título **Abertura de caixa** (modal aberto). Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Abertura de caixa**.
> * **Campos:** **Setor**, **Valor em dinheiro**, **Valor em cheque**, **Responsável**, **Data de abertura**, **Observações**.
> * **Botões:** **Abrir caixa**, **Cancelar**.
> * **Correspondência sugerida para "Caixa":** **Abrir caixa** (botão, 97% — termo(s) em comum: caixa; na seção "Abertura de caixa"); **Abertura de caixa** (seção, 78% — termo(s) em comum: caixa).
> * **Sem correspondência funcional na tela:** **Cifrão ($)**, **Lançamento de Depósito Prévio**.
> * Sugestão de reescrita: no passo 2, substituir **Caixa** por **Abrir caixa** (botão da seção **Abertura de caixa**). **Cifrão ($)**, **Lançamento de Depósito Prévio** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
Permite registrar a entrada de valores adiantados pelo cliente para custeio de emolumentos e certidões, mantendo o montante em trânsito no Livro de Depósito Prévio até a conclusão e emissão do recibo definitivo da escritura.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Consultas > Protocolos** ou **Notas > Protocolos em Aberto** e localize o ato.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
2. Clique no ícone de **Cifrão ($)** na barra superior do protocolo para abrir a tela de **Lançamento de Depósito Prévio** (ou acesse via módulo **Caixa**).
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Cifrão ($)"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Lançamento de Depósito Prévio"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Cifrão ($)", "Lançamento de Depósito Prévio"
3. Na janela exibida, confirme ou ajuste a **Data do Lançamento** e digite o **Valor Depositado**.
4. Selecione a forma de liquidação e clique no botão **Concluir / Confirmar**.
5. O valor ficará registrado no protocolo como crédito "em trânsito" e terá sua saída formalizada no Livro de Depósito no momento da emissão do recibo fiscal final.

* **Observação: O abatimento do depósito ocorre de forma automática quando a conta final do protocolo for liquidada no Caixa.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo não registrado — Dependência Cruzada de Rotina: No passo 2, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Não há nenhum registro carregado na tela."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: D-3.51 — Fazer Lançamento de Depósito Prévio; D-3.74 — G → **mantido** (agora: passo 2, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
* **Cura reaproveitada (passo 2):** "Caixa" → "Caixa" — não reconfirmada nesta execução (a dica não foi usada)
