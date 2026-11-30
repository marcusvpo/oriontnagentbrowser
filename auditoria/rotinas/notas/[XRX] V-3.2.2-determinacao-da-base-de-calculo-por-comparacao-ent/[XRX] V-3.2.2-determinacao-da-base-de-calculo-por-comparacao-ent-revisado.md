---
id: V-3.2.2
titulo: 'Determinação da Base de Cálculo por Comparação entre Valor Venal e Valor do Instrumento'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['V-3.4.1', 'V-5.1.5']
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
      alvos_ausentes: ['Valor Venal']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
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
        passo: 1
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita "Custas", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investi'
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
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: true
      bloqueio_anterior:
        passo: 1
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem l'
      bloqueio_atual:
        passo: 2
        tipo: 'Dependência Cruzada de Rotina'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 14 coluna(s) visível(is) (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal) e 0 linhas de dados). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: V-3.4.1 — Adição e Exclusão de Múltiplas Naturezas de Cálculo nas Custas; V-5.1.5 — Inclusão de Múltiplos Imóveis, Exclusão e Clonagem de Imóveis no Protocolo.

#### Descrição:
Demonstra o preenchimento dos valores econômicos do ato notarial (Valor Venal e Valor do Instrumento) e a aplicação da regra legal de fixação da Base de Cálculo pelo maior valor apurado. Também detalha como inserir ou excluir linhas adicionais de cálculo para atos que contenham mais de uma natureza jurídica.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina V-3.4.1 (Adição e Exclusão de Múltiplas Naturezas de Cálculo nas Custas) para criar o registro necessário.
2. Executar antes a rotina V-5.1.5 (Inclusão de Múltiplos Imóveis, Exclusão e Clonagem de Imóveis no Protocolo) para criar o registro necessário.
3. Reexecutar a auditoria da rotina V-3.2.2.

* **Rotinas pré-requisito (executar antes):** **V-3.4.1**, **V-5.1.5**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card de **Custas** do protocolo, localize a linha de cálculo da natureza ativa.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
2. No campo **Valor Venal**, digite o valor venal atribuído ao imóvel ou bem pelo órgão competente (Ex.: R$ 70.000,00).
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Valor Venal] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. No campo **Valor do Instrumento**, digite o valor econômico declarado pelas partes no negócio jurídico (Ex.: R$ 70.000,00 ou superior).
4. Observe que o campo **Base de Cálculo** é preenchido de forma automática pelo sistema, assumindo obrigatoriamente o maior montante informado entre o **Valor Venal** e o **Valor do Instrumento**.
5. Para adicionar uma nova linha de cálculo (segunda natureza, como reserva de usufruto):
   * Posicione o cursor no último campo da linha e pressione a tecla **Tab**, ou clique no botão **+** (Adicionar Linha).
   * Preencha a nova natureza, quantidade e valores correspondentes.
6. Caso tenha adicionado uma linha por engano ou não deseje utilizá-la, clique no botão **X** localizado no final da linha para excluí-la e trabalhar com linha única.

* **Observação: Se os valores informados em **Valor Venal** e **Valor do Instrumento** forem idênticos, a **Base de Cálculo** assumirá esse valor exato para o enquadramento na faixa correspondente da tabela de custas vigente.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [XRX] dependencia_cruzada_rotina
* **Bloqueio anterior:** passo 1 — Dependência Cruzada de Rotina: O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem l → **superado** (agora: passo 2, Dependência Cruzada de Rotina)
