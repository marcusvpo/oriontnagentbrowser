---
id: R-13.0
titulo: 'Lançamento de Depósito Prévio em Protocolos de Notas'
modulo: notas
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.51', 'D-3.74', 'D-3.19']
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Cifrão ($)', 'Lançamento de Depósito Prévio', 'Caixa']
      alvos_revelados: ['Caixa']
      resultado: alvo_revelado
      gatilhos_na_tela: 2
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Adicionar'
          deduzido_do_dom: false
          resultado: revelou_o_alvo
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 2
        alvo_documentado: 'Caixa'
        elemento_real: 'Caixa'
        camada: investigative_reveal
        confianca: 1
        texto_alterado: false
        gatilho_revelador: 'button | Adicionar | x=1256, y=301, 165x24'
        evidencia: 'dom-measured | text:caixa | x=1073, y=104, 28x16'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Não há nenhum registro carregado na tela."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: D-3.51 — Fazer Lançamento de Depósito Prévio; D-3.74 — Gerar Livro de Depósito Prévio; D-3.19 — Criar Protocolo de Nota.

#### Descrição:
Permite registrar a entrada de valores adiantados pelo cliente para custeio de emolumentos e certidões, mantendo o montante em trânsito no Livro de Depósito Prévio até a conclusão e emissão do recibo definitivo da escritura.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.51 (Fazer Lançamento de Depósito Prévio) para criar o registro necessário.
2. Executar antes a rotina D-3.74 (Gerar Livro de Depósito Prévio) para criar o registro necessário.
3. Executar antes a rotina D-3.19 (Criar Protocolo de Nota) para criar o registro necessário.
4. Reexecutar a auditoria da rotina R-13.0.

* **Rotinas pré-requisito (executar antes):** **D-3.51**, **D-3.74**, **D-3.19**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Consultas > Protocolos** ou **Notas > Protocolos em Aberto** e localize o ato.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
2. Clique no ícone de **Cifrão ($)** na barra superior do protocolo para abrir a tela de **Lançamento de Depósito Prévio** (ou acesse via módulo **Caixa**).
   [aqui vai a print "passo-02.png"]
   [aqui vai a print "passo-02-b.png"]
   > [!NOTE] **Demarcações na print:** (1) **Adicionar** · (2) **Caixa**
   > [!NOTE] **Sub-passo descoberto (Exploração Investigativa):** **"Caixa"** não estava visível na tela inicial do passo; passou a ser exibido após acionar o(a) botão **"Adicionar"**, medido ao vivo na tela. O gatilho está demarcado em "passo-02.png" e o elemento revelado, na sub-captura seguinte. O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não há nenhum registro carregado na tela."; grade vazia ().
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Cifrão ($)", "Lançamento de Depósito Prévio"
3. Na janela exibida, confirme ou ajuste a **Data do Lançamento** e digite o **Valor Depositado**.
4. Selecione a forma de liquidação e clique no botão **Concluir / Confirmar**.
5. O valor ficará registrado no protocolo como crédito "em trânsito" e terá sua saída formalizada no Livro de Depósito no momento da emissão do recibo fiscal final.

* **Observação: O abatimento do depósito ocorre de forma automática quando a conta final do protocolo for liquidada no Caixa.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
