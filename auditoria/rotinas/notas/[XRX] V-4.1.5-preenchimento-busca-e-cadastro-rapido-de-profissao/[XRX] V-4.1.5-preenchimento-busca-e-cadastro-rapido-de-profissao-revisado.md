---
id: V-4.1.5
titulo: 'Preenchimento, Busca e Cadastro Rápido de Profissão das Partes'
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
  rotinas_pre_requisito: ['D-3.12', 'M-47.0', 'M-44.0']
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Profissão']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 1, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: D-3.12 — Fazer Orçamento Rápido; M-47.0 — Cadastrar Orçamento Rápido; M-44.0 — Cadastrar Novo Perfil de Partes.

#### Descrição:
Apresenta a regra de validação mandatória do campo Profissão na qualificação das partes, desenvolvida para evitar sujeiras e duplicidades no banco de dados. Demonstra a pesquisa pela lista padronizada e o procedimento de inclusão rápida de novas profissões caso a ocupação informada ainda não conste no acervo do sistema.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.12 (Fazer Orçamento Rápido) para criar o registro necessário.
2. Executar antes a rotina M-47.0 (Cadastrar Orçamento Rápido) para criar o registro necessário.
3. Executar antes a rotina M-44.0 (Cadastrar Novo Perfil de Partes) para criar o registro necessário.
4. Reexecutar a auditoria da rotina V-4.1.5.

* **Rotinas pré-requisito (executar antes):** **D-3.12**, **M-47.0**, **M-44.0**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card de qualificação da parte, localize o campo **Profissão**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Profissão] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Clique no ícone de **Lupa** ao lado do campo **Profissão** para abrir a janela de busca.
3. Digite o termo de pesquisa da profissão (ex.: "engenheiro", "médico", "advogado") e selecione a profissão padronizada correspondente na lista de resultados.
4. Caso a profissão desejada **não seja encontrada** na base:
   * Clique no botão **+** (Adicionar Profissão) localizado junto ao campo.
   * Na janela de **Inclusão de Profissão**, digite a nomenclatura oficial da nova ocupação.
   * Clique no botão **Concluir** para gravar o cadastro no sistema.
5. O sistema carregará a nova profissão diretamente no campo da parte e a disponibilizará imediatamente para todos os futuros atos e escreventes do cartório.
6. Prossiga com o salvamento da qualificação.

* **Observação: É proibido apenas digitar um texto avulso no campo de profissão sem selecioná-lo pela lupa ou cadastrá-lo pelo botão **+**. O sistema rejeitará a gravação do registro para assegurar a integridade do banco de dados.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
