---
id: D-3.52
titulo: 'Fazer Pagamento do Protocolo no Caixa'
modulo: notas
secao: D
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T07:02:14.758Z'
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
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho "Menu de Pagamentos > Notas" não existe na árvore de navegação real do Orion TN. O menu raiz "Menu de Pagamentos" não existe na barra de navegação (menus lidos: "Administração", "Relatórios", "Históricos", "Configurações", "7", "0", "Olá, [usuário]", "Olá Marcus , seja bem-vindo!"). Nenhum item de nome igual ou parecido existe em outro ponto da árvore (47 itens lidos). Semântica fechada sobre o catálogo canônico (Camada 3, ADR-037): SEM_EQUIVALENTE_NA_ARVORE — a semântica fechada indicou "Notas > Consultas > Protocolos", que não existe (ou não é único) na árvore lida ao vivo; candidatos mais próximos: "Notas > Consultas > Protocolos (0.88)". Nenhum campo de texto nem a barra de pesquisa global (CTRL + B) foi usado como substituto. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **Caixa**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Vencidas**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
A rotina processa a quitação final dos emolumentos e encargos do protocolo notarial diretamente na estação de caixa. O sistema compensa os depósitos prévios já existentes, calcula a diferença a cobrar (ou devolver) e gera o recibo fiscal definitivo.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No protocolo concluído ou no módulo **Orion Caixa**, acesse **Menu de Pagamentos > Notas**.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Caminho de menu não encontrado na árvore de navegação real: Menu de Pagamentos > Notas
2. Informe o **Número do Protocolo** para carregar os lançamentos.
3. Analise o demonstrativo: **Total de Custas**, **Depósito Abatido** e **Saldo Devedor Residual**.
4. Selecione a **Forma de Pagamento** (ou múltiplas formas para pagamentos divididos) e confirme o valor recebido.
5. Marque a opção de **Impressão de Recibo Definitivo**.
6. Clique no botão **Concluir Pagamento** para processar a baixa e zerar o saldo do protocolo.

* **Importante: Se o valor do depósito prévio for maior que o custo final do ato, o sistema processará automaticamente a devolução de saldo ao apresentante.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
