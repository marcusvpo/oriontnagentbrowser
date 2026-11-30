---
id: M-51.4
titulo: 'Como Gerenciar as Custas de um Protocolo'
modulo: notas
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.22', 'V-3.4.1', 'V-5.1.5']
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
      alvos_ausentes: ['Base de Cálculo', 'Valor do Negócio', 'Valor Venal de Referência']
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
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 14 coluna(s) visível(is) (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal) e 0 linhas de dados). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: D-3.22 — Registrar Custas do Protocolo; V-3.4.1 — Adição e Exclusão de Múltiplas Naturezas de Cálculo nas Custas; V-5.1.5 — Inclusão de Múltiplos Imóveis, Exclusão e Clonagem de Imóveis no Protocolo.

#### Descrição:
Estrutura a apuração econômico-financeira do ato notarial, aplicando as regras da tabela de custas vigente (faixas de valor sobre o negócio ou valor venal), despesas com certidões e estimativas de tributos e registro.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo) para criar o registro necessário.
2. Executar antes a rotina V-3.4.1 (Adição e Exclusão de Múltiplas Naturezas de Cálculo nas Custas) para criar o registro necessário.
3. Executar antes a rotina V-5.1.5 (Inclusão de Múltiplos Imóveis, Exclusão e Clonagem de Imóveis no Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina M-51.4.

* **Rotinas pré-requisito (executar antes):** **D-3.22**, **V-3.4.1**, **V-5.1.5**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No protocolo notarial, clique no card **Custas**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
2. Na seção **Base de Cálculo**, informe o **Valor do Negócio** jurídico pactuado e o **Valor Venal de Referência** da Prefeitura (o sistema considerará a maior base para fins fiscais).
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Base de Cálculo, Valor do Negócio, Valor Venal de Referência] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. No campo de itens da tabela de custas, clique em **Calcular Emolumentos**: o sistema enquadrará a escritura na faixa exata da tabela estadual.
4. Para incluir atos acessórios, clique em **Adicionar Item** e selecione certidões expedidas, traslados excedentes ou diligências.
5. Na seção de tributos e despesas externas, informe o valor do **ITBI** quitado e a taxa prevista para o **Registro de Imóveis**.
6. Confira a discriminação completa: Emolumentos do Cartório, Estado, IPESP, Tribunal de Justiça, Registro Civil (fundos) e Total Geral.
7. Clique no botão **Salvar**.

* **Importante: Sempre confira o valor venal de referência constante na certidão de dados cadastrais do IPTU para assegurar enquadramento em conformidade com as normas da Corregedoria.**
* **Dica / Caso Real do 0800: Evite o uso de aspas duplas, apóstrofos e quebras de linha manuais em campos de observações para comunicações com SISCOAF e CENSEC, prevenindo rejeições de schema XML.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [XRX] dependencia_cruzada_rotina
* **Bloqueio anterior:** passo 1 — Dependência Cruzada de Rotina: O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem l → **superado** (agora: passo 2, Dependência Cruzada de Rotina)
