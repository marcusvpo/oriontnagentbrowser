---
id: V-2.4.1
titulo: 'Conversão Direta de Orçamento Completo em Protocolo Notarial'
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
  rotinas_pre_requisito: ['D-3.12', 'D-3.13', 'M-47.0']
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Gerar Protocolo']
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
> **Motivo Técnico:** O manual trabalha sobre um orçamento que precisa existir antes (criado em outra rotina) e o alvo do passo 1 não estava na tela. Rotinas que o criam: D-3.12 — Fazer Orçamento Rápido; D-3.13 — Fazer Orçamento Completo; M-47.0 — Cadastrar Orçamento Rápido.

#### Descrição:
Procedimento para transformar um Orçamento Completo previamente cadastrado em um novo Protocolo Notarial no **ORION TN**, reaproveitando integralmente os dados do solicitante, espécie, natureza do ato, base de cálculo e todas as custas apuradas sem necessidade de redigitação.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.12 (Fazer Orçamento Rápido).
2. Executar antes a rotina D-3.13 (Fazer Orçamento Completo).
3. Executar antes a rotina M-47.0 (Cadastrar Orçamento Rápido).
4. Com o orcamento aberto, reexecutar a auditoria da rotina V-2.4.1.

* **Rotinas pré-requisito (executar antes):** **D-3.12**, **D-3.13**, **M-47.0**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Ao concluir a elaboração do orçamento completo ou ao acessar o orçamento registrado, localize no rodapé a opção **Gerar Protocolo**.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Gerar Protocolo] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Clique na opção **Gerar Protocolo**.
3. O sistema exibirá uma caixa de confirmação com a mensagem: *"Deseja converter este orçamento em protocolo?"*.
4. Clique em **Sim** para confirmar a conversão.
5. O sistema processará a criação do ato notarial e exibirá no canto da tela uma notificação informando o **Número do Protocolo** recém-gerado.
6. Anote ou memorize o número do protocolo exibido.
7. Acesse o menu de protocolos do sistema para dar continuidade ao preenchimento de partes, minutas e impressões do ato utilizando o número gerado.

* **Observação: O sistema não abre a tela do protocolo de forma automática após a confirmação; ele permanece na tela de orçamento e apresenta uma notificação destacando o número do protocolo criado.**
* **Observação: Embora seja perfeitamente possível abrir um protocolo direto sem orçamento prévio, a geração a partir do orçamento garante agilidade e integridade fiscal no cartório ao reaproveitar todos os valores e parâmetros já aprovados pela parte.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
