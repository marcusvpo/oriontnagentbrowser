---
id: D-1.24
titulo: 'Realizar Pagamento de Notas'
modulo: notas
secao: D
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T06:59:29.998Z'
    rota: '#/inicio'
    titulo_painel: 'Caixa'
    em_modal: false
    secoes: ['Vencidas']
    abas: []
    campos: []
    botoes: []
    alvos_do_passo: []
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: []
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho "Administração > Menu de Pagamentos > Notas" não existe na árvore de navegação real do Orion TN. O menu **Administração** existe na barra de navegação e contém: "Controle de caixa", "Pagamentos", "Conciliação", "Tesouraria", "Consultas", "Contratos e fornecedores", "Despesas", "Calendário"; "Menu de Pagamentos" não está entre eles. Nenhum item de nome igual ou parecido existe em outro ponto da árvore (47 itens lidos). Semântica fechada sobre o catálogo canônico (Camada 3, ADR-037): SEM_EQUIVALENTE_NA_ARVORE — melhor candidato "Administração > Envio de escrituras para Registro" com 0.3 (limiar 0.7) e margem 0.3 (mínimo 0.12): sem destino inequívoco; candidatos mais próximos: "Administração > Envio de escrituras para Registro (0.3)". Nenhum campo de texto nem a barra de pesquisa global (CTRL + B) foi usado como substituto. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **Caixa**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Vencidas**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
O pagamento de notas processa a quitação dos emolumentos, taxas estaduais e valores de ITBI apurados no protocolo notarial. A rotina localiza o protocolo, abate eventuais depósitos prévios e registra a baixa do saldo devedor na conta do caixa.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse **Administração > Menu de Pagamentos > Notas**.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Caminho de menu não encontrado na árvore de navegação real: Administração > Menu de Pagamentos > Notas
2. Clique em **Localizar Protocolo** e digite o número do protocolo da escritura ou procuração.
3. O sistema carregará a planilha de valores: emolumentos, taxas, repasses e o **Saldo a Pagar**.
4. Selecione a **Forma de Pagamento** (Dinheiro, Cartão, PIX ou Parcela Express) e confirme o valor líquido.
5. Caso o cliente pague com múltiplas formas, lance cada modalidade e confira o valor residual.
6. Clique no botão **Concluir Pagamento** para efetivar a baixa e imprimir o recibo do protocolo.

* **Importante: A quitação no caixa atualiza imediatamente a aba de Movimentação Financeira dentro do protocolo no módulo de Notas.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
