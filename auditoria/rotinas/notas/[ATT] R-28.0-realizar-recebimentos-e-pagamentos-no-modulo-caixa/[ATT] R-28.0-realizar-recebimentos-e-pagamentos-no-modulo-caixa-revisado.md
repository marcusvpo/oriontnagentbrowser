---
id: R-28.0
titulo: 'Realizar Recebimentos e Pagamentos no Módulo Caixa'
modulo: notas
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Balcão de Firmas', 'Notas - Protocolo', 'Notas - Certidões e Serviços']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Orion Caixa > Administração > Pagamentos'
        elemento_real: 'Administração > Pagamentos'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwymtage7solmg-7] | x=776, y=67, 157x21'
      - passo: 2
        alvo_documentado: 'Balcão de Firmas'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Notas - Protocolo'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Notas - Certidões e Serviços'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-27T07:01:26.748Z'
    rota: '#/pagamentoGeral/cadastrar'
    titulo_painel: 'Abertura de caixa'
    em_modal: true
    secoes: ['Abertura de caixa']
    abas: []
    campos:
      - rotulo: 'Setor'
        tipo: 'select'
      - rotulo: 'Valor em dinheiro'
        tipo: 'text'
      - rotulo: 'Valor em cheque'
        tipo: 'text'
      - rotulo: 'Responsável'
        tipo: 'select'
      - rotulo: 'Data de abertura'
        tipo: 'text'
      - rotulo: 'Observações'
        tipo: 'textarea'
    botoes: ['Abrir caixa', 'Cancelar']
    alvos_do_passo: ['Setor', 'Balcão de Firmas', 'Notas - Protocolo', 'Notas - Certidões e Serviços']
    correspondencias_sugeridas:
      - alvo: 'Setor'
        elemento_real: 'Setor'
        tipo: 'campo'
        similaridade: 1
    alvos_sem_correspondencia: ['Balcão de Firmas', 'Notas - Protocolo', 'Notas - Certidões e Serviços']
    sugestao_reescrita: 'Sugestão de reescrita: Setor existe na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparece. Balcão de Firmas, Notas - Protocolo, Notas - Certidões e Serviços não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Balcão de Firmas", "Notas - Protocolo", "Notas - Certidões e Serviços", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Administração > Consultas > Protocolo; Administração > Consultas > Certidões e serviços; Configurações > Geral > Cadastros auxiliares > Outros serviços (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/pagamentoGeral/cadastrar**, título **Abertura de caixa** (modal aberto). Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Abertura de caixa**.
> * **Campos:** **Setor**, **Valor em dinheiro**, **Valor em cheque**, **Responsável**, **Data de abertura**, **Observações**.
> * **Botões:** **Abrir caixa**, **Cancelar**.
> * **Correspondência sugerida para "Setor":** **Setor** (campo, 100% — termo(s) em comum: setor).
> * **Sem correspondência funcional na tela:** **Balcão de Firmas**, **Notas - Protocolo**, **Notas - Certidões e Serviços**.
> * Sugestão de reescrita: **Setor** existe na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparece. **Balcão de Firmas**, **Notas - Protocolo**, **Notas - Certidões e Serviços** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
A tela de Pagamentos do módulo Caixa centraliza a liquidação financeira de todos os setores do cartório, permitindo carregar o pedido, adicionar serviços avulsos, registrar múltiplas formas de pagamento e emitir recibos fiscais.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Orion Caixa > Administração > Pagamentos**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Pagamentos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Orion Caixa > Administração > Pagamentos"**, porém na versão atual do Orion TN a tela fica em **"Administração > Pagamentos"** (confiança: 88% — Item "Pagamentos" localizado na árvore de navegação em outra rota (1 de 2 segmentos ancestrais coincidem)). O texto do manual não foi alterado.
2. No topo da tela, selecione o **Setor** correspondente ao atendimento: **Balcão de Firmas**, **Notas - Protocolo** ou **Notas - Certidões e Serviços**.
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Balcão de Firmas"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Notas - Protocolo"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Notas - Certidões e Serviços"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Balcão de Firmas", "Notas - Protocolo", "Notas - Certidões e Serviços"
3. Digite o **Número do Pedido** ou do protocolo; as informações e valores dos serviços serão carregados na tela.
4. Se necessário, utilize as opções adicionais para incluir serviços complementares ou lançar itens em **Outros Serviços**.
5. Selecione a **Forma de Pagamento** (Dinheiro, Cartão de Crédito/Débito, Pix ou Faturado), informe o **Valor Recebido** e clique no botão **Concluir**.
6. Após a mensagem de sucesso, clique no botão **Imprimir Recibo** para entregar a via comprovante ao solicitante.

* **Observação: O sistema permite combinar diferentes formas de pagamento para a quitação de um mesmo pedido.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
