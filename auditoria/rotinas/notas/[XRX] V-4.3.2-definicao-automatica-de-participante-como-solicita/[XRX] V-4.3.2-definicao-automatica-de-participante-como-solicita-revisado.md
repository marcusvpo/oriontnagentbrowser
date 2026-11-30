---
id: V-4.3.2
titulo: 'Definição Automática de Participante como Solicitante do Protocolo'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.19', 'D-3.23', 'D-3.22']
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Partes']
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
> **Motivo Técnico:** No passo 1, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.

#### Descrição:
Instrui como utilizar o atalho de vinculação direta que transfere a qualificação de uma das partes do ato (geralmente o outorgado/adquirente em escrituras de compra e venda) para o campo de Solicitante do protocolo. Essa rotina elimina o retrabalho de redigitação ou buscas duplicadas na emissão do recibo financeiro.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.19 (Criar Protocolo de Nota) para criar o registro necessário.
2. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
3. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina V-4.3.2.

* **Rotinas pré-requisito (executar antes):** **D-3.19**, **D-3.23**, **D-3.22**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Na guia **Partes** do protocolo, localize e expanda o card da parte que figurará como responsável pelo pagamento/solicitação do ato (ex.: Outorgado Comprador).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Partes] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Dentro do card da parte, localize e clique no botão **Definir como Solicitante** (ou opção equivalente no menu de ações da parte).
3. O sistema transferirá automaticamente todos os dados cadastrais da referida parte (Nome, CPF/CNPJ, Endereço e Contato) para o campo **Solicitante** na capa principal do protocolo.
4. Recolha o painel da parte clicando na seta lateral.
5. Clique no botão **Salvar** do protocolo para consolidar a vinculação.
6. Prossiga normalmente para o card de custas e emissão do recibo.

* **Observação: Essa integração garante que o recibo do protocolo seja emitido com total fidelidade aos dados já qualificados e validados no corpo da escritura.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
