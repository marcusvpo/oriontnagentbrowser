---
id: V-3.2.1
titulo: 'Lançamento de Custas do Ato Notarial, Definição de Quantidade e Tipo de Cobrança'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['V-3.4.1', 'D-3.22', 'D-3.51']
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
      alvos_ausentes: ['Quantidade']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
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
        motivo: 'No passo 1, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Não há nenhum registro carregado na tela."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: D-3.22 — Registrar Custas do Protocolo; D-3.51 — Fazer L'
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
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: false
      bloqueio_anterior:
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por tela citada sem caminho (Camada 2) ("Protocolo" -> "Notas > Consultas > Protocolos" (#/protocolo)) não contém "Quantidade", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaur'
      bloqueio_atual:
        passo: 3
        tipo: 'Dependência Cruzada de Rotina'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 3, a tela está sem dados (grade com 14 coluna(s) visível(is) (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal) e 0 linhas de dados). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: V-3.4.1 — Adição e Exclusão de Múltiplas Naturezas de Cálculo nas Custas; D-3.22 — Registrar Custas do Protocolo; D-3.51 — Fazer Lançamento de Depósito Prévio.

#### Descrição:
Permite configurar e calcular os emolumentos específicos do ato notarial no protocolo, possibilitando definir multiplicadores de quantidade e tipos de cobrança diferenciados (como diligências com cobrança dobrada ou atos com redução para um terço das custas). O valor total apurado neste bloco representa estritamente os emolumentos do ato notarial, sem computar ITBI, despesas de Registro de Imóveis ou serviços extranotariais.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina V-3.4.1 (Adição e Exclusão de Múltiplas Naturezas de Cálculo nas Custas) para criar o registro necessário.
2. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo) para criar o registro necessário.
3. Executar antes a rotina D-3.51 (Fazer Lançamento de Depósito Prévio) para criar o registro necessário.
4. Reexecutar a auditoria da rotina V-3.2.1.

* **Rotinas pré-requisito (executar antes):** **V-3.4.1**, **D-3.22**, **D-3.51**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Na tela do **Protocolo**, acesse a aba ou card de **Custas**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
2. No campo de seleção de custas da natureza do ato, confirme ou selecione a tabela/item de emolumento aplicável.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
3. No campo **Quantidade**, informe o número de cálculos ou atos a serem cobrados.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Quantidade] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
4. No campo **Tipo de Cobrança**, selecione a modalidade de aplicação desejada:
   * **Normal / Integral:** Aplica o valor padrão da tabela de custas.
   * **Diligência:** O sistema dobra automaticamente o valor das custas calculadas para remunerar o deslocamento/diligência externa.
   * **Um Terço (1/3):** O sistema aplica a fração de um terço sobre as custas lançadas, conforme a previsão legal do ato.
5. Verifique no rodapé do bloco o campo **Total do Ato Notarial**, que refletirá imediatamente o recálculo dos emolumentos com base na quantidade e no tipo de cobrança selecionados.

* **Normal / Integral: Aplica o valor padrão da tabela de custas.**
* **Diligência: O sistema dobra automaticamente o valor das custas calculadas para remunerar o deslocamento/diligência externa.**
* **Um Terço (1/3): O sistema aplica a fração de um terço sobre as custas lançadas, conforme a previsão legal do ato.**
* **Observação: O montante exibido em **Total do Ato Notarial** abrange exclusivamente os emolumentos cartorários do ato em elaboração; valores de ITBI, emolumentos de Registro de Imóveis e outros serviços extranotariais são lançados e totalizados em campos separados.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [XRX] dependencia_cruzada_rotina
* **Bloqueio anterior:** passo não registrado — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por tela citada sem caminho (Camada 2) ("Protocolo" -> "Notas > Consultas > Protocolos" (#/protocolo)) não contém "Quantidade", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaur → **mantido** (agora: passo 3, Dependência Cruzada de Rotina)
