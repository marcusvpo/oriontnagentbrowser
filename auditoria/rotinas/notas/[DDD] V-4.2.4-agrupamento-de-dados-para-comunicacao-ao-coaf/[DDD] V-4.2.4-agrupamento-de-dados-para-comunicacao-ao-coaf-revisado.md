---
id: V-4.2.4
titulo: 'Agrupamento de Dados para Comunicação ao COAF'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_dados_banco
  review_tags: ['DDD']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência de Dados no Banco de Homologação (Grade Vazia)'
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Dados do COAF']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([DDD]):**  
> A auditoria automática foi interrompida: **Dependência de Dados no Banco de Homologação (Grade Vazia)**.
>
> **Motivo Técnico:** No passo 1, a validação não pôde prosseguir: grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada.". Não existe botão Adicionar/Novo na tela. Nenhuma rotina do KB cria esses registros.

#### Descrição:
Orienta o preenchimento do agrupamento de dados do Conselho de Controle de Atividades Financeiras (COAF) na ficha da parte. Detalha a conformidade com as normas do CNJ sobre Prevenção à Lavagem de Dinheiro e Financiamento do Terrorismo (PLD/FT) e as travas de obrigatoriedade configuráveis que impedem o encerramento do ato sem esses dados.

#### Roteiro Técnico para Execução Manual:
1. Equipe de Produtos: popular o banco de homologação com ao menos um registro nesta tela.
2. Reexecutar a auditoria da rotina V-4.2.4.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card da parte, localize na barra lateral ou nos blocos de qualificação a seção **Dados do COAF**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Dados do COAF] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Clique no bloco para expandir os campos de declaração e enquadramento (como enquadramento como Pessoa Exposta Politicamente - PEP, declaração de propósito negocial, origem de recursos, etc.).
3. Verifique se os campos possuem o **Asterisco (*)** de obrigatoriedade:
   * Se o **Cartório** estiver parametrizado com travas de conformidade rigorosas, o preenchimento será indispensável para liberar a gravação e a emissão do recibo.
4. Preencha todos os campos requeridos conforme as declarações colhidas das partes e documentos comprobatórios.
5. Prossiga com o salvamento da qualificação.

* **Observação: As informações prestadas no agrupamento do COAF são compiladas automaticamente pelo **ORION TN** para a geração das comunicações periódicas ou operações suspeitas destinadas às centrais notariais competentes.**
* **Dica / Caso Real do 0800: Evite o uso de aspas duplas, apóstrofos e quebras de linha manuais em campos de observações para comunicações com SISCOAF e CENSEC, prevenindo rejeições de schema XML.**
