---
id: D-1.15
titulo: 'Gerar Relatório de Caixa'
modulo: caixa
secao: D
auditoria_ui:
  data_execucao: '2026-11-30'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: read_only
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 4
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 4
      alvos_ausentes: ['Usuário', 'Especialidade']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 2
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Relatórios > Relatório de Caixa'
        elemento_real: 'Relatórios > Caixa'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmx3tjvzbfzu3ta-20] | x=853, y=46, 154x21'
      - passo: 2
        alvo_documentado: 'Período de Consulta'
        elemento_real: 'Período'
        camada: a11y_fuzzy_match
        confianca: 0.7
        texto_alterado: false
        evidencia: 'dom-measured | text:período | x=726, y=81, 109x40'
      - passo: 4
        alvo_documentado: 'Usuário'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 4
        alvo_documentado: 'Especialidade'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  historico_reauditoria:
    - data: '2026-11-30'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'atualizacao_editorial'
      tags_anteriores: ['ATT']
      status_atual: 'atualizacao_editorial'
      tags_atuais: ['ATT']
      bloqueio_superado: true
      bloqueio_anterior:
        passo: 1
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho "Relatórios > Relatório de Caixa" não existe na árvore de navegação real do Orion TN. O menu **Relatórios** existe na barra de navegação e contém: "Caixa", "Controle de cheques", "Provedor de pagamentos"; "Relatór'
      bloqueio_atual:
        passo: 4
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 4
    capturado_em: '2026-11-30T22:10:37.736Z'
    rota: '#/inicio'
    titulo_painel: 'Relatórios de caixa'
    em_modal: true
    secoes: ['Relatórios de caixa']
    abas: []
    campos:
      - rotulo: 'Setor'
        tipo: 'select'
      - rotulo: 'Analítico'
        tipo: 'radio'
      - rotulo: 'Sintético'
        tipo: 'radio'
      - rotulo: 'Fechamento de caixa'
        tipo: 'radio'
      - rotulo: 'Período'
        tipo: 'text'
      - rotulo: 'Total por recibo/caixa'
        tipo: 'checkbox'
      - rotulo: 'Total por serviço/caixa'
        tipo: 'checkbox'
      - rotulo: 'Total pagamento por caixa'
        tipo: 'checkbox'
      - rotulo: 'Total geral serviços'
        tipo: 'checkbox'
      - rotulo: 'Total geral por caixa'
        tipo: 'checkbox'
      - rotulo: 'Total por tipo de pagamento'
        tipo: 'checkbox'
      - rotulo: 'Total por fatura mensalista'
        tipo: 'checkbox'
      - rotulo: 'Caixa'
        tipo: 'select'
      - rotulo: 'Forma de pagamento'
        tipo: 'select'
      - rotulo: 'PDF'
        tipo: 'radio'
      - rotulo: 'Excel'
        tipo: 'radio'
    botoes: ['Encerrar caixa', 'Imprimir', 'Fechar']
    alvos_do_passo: ['Forma de Pagamento', 'Usuário', 'Especialidade']
    correspondencias_sugeridas:
      - alvo: 'Forma de Pagamento'
        elemento_real: 'Forma de pagamento'
        tipo: 'campo'
        similaridade: 1
      - alvo: 'Forma de Pagamento'
        elemento_real: 'Total por tipo de pagamento'
        tipo: 'campo'
        similaridade: 0.6
      - alvo: 'Forma de Pagamento'
        elemento_real: 'Total pagamento por caixa'
        tipo: 'campo'
        similaridade: 0.49
    alvos_sem_correspondencia: ['Usuário', 'Especialidade']
    pistas_mapa_rotas:
      - alvo: 'Usuário'
        menu: 'Configurações > Usuários'
        rota: '#/usuario'
        encontrado_em: 'section'
        rotulo_real: 'Usuários'
    sugestao_reescrita: 'Sugestão de reescrita: Forma de pagamento existe na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparece. Usuário, Especialidade não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-04.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 4, o manual cita "Usuário", "Especialidade", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento (2 caixa(s) de seleção sem relação com o elemento não foram acionadas). O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 4: rota **#/inicio**, título **Relatórios de caixa** (modal aberto). Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Relatórios de caixa**.
> * **Campos:** **Setor**, **Analítico**, **Sintético**, **Fechamento de caixa**, **Período**, **Total por recibo/caixa**, **Total por serviço/caixa**, **Total pagamento por caixa**, **Total geral serviços**, **Total geral por caixa**, **Total por tipo de pagamento**, **Total por fatura mensalista**, **Caixa**, **Forma de pagamento**, **PDF**, **Excel**.
> * **Botões:** **Encerrar caixa** (desabilitado), **Imprimir** (desabilitado), **Fechar**.
> * **Correspondência sugerida para "Forma de Pagamento":** **Forma de pagamento** (campo, 100% — termo(s) em comum: forma, pagamento); **Total por tipo de pagamento** (campo, 60% — termo(s) em comum: pagamento); **Total pagamento por caixa** (campo, 49% — termo(s) em comum: pagamento).
> * **Sem correspondência funcional na tela:** **Usuário**, **Especialidade**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Usuário" aparece em **Configurações > Usuários** (#/usuario, seção **Usuários**).
> * Sugestão de reescrita: **Forma de pagamento** existe na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparece. **Usuário**, **Especialidade** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-04.png (tela exata no momento do bloqueio).

#### Descrição:
O Relatório de Caixa permite extrair a posição financeira completa das operações da serventia, exibindo entradas, saídas, formas de liquidação e agrupamentos por operador, guichê ou tipo de ato notarial.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 4 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Relatórios > Relatório de Caixa**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Relatórios** · (2) **Caixa**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Relatórios > Relatório de Caixa"**, porém na versão atual do Orion TN a tela fica em **"Relatórios > Caixa"** (confiança: 88% — Equivalência de folha: "Relatório de Caixa" ≡ "Caixa" (mesma chave de folha sem o radical do menu pai sob "Relatórios")). O texto do manual não foi alterado.
2. Defina o **Período de Consulta** informando a data inicial e final desejadas.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"Período de Consulta"**, porém na tela atual do Orion TN o elemento se chama **"Período"** (confiança: 70% — Rótulo visível na tela equivalente por inclusão de nome (70%)). O texto do manual não foi alterado.
3. Escolha o **Tipo de Relatório**: **Sintético** (resumo com totais) ou **Analítico** (detalhado lançamento a lançamento).
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Demarcações na print:** (1) **Tipo de Relatório** · (2) **Sintético** · (3) **Analítico**
4. Aplique os filtros complementares desejados (**Forma de Pagamento**, **Usuário** ou **Especialidade**).
   [aqui vai a print "passo-04.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Usuário"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Especialidade"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Usuário", "Especialidade"
5. Clique em **Gerar Relatório** para visualização em tela, impressão ou exportação.

* **Importante: Para conferência de encerramento diário, o formato analítico detalha cada protocolo com seu respectivo recibo e valor líquido.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo 1 — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho "Relatórios > Relatório de Caixa" não existe na árvore de navegação real do Orion TN. O menu **Relatórios** existe na barra de navegação e contém: "Caixa", "Controle de cheques", "Provedor de pagamentos"; "Relatór → **superado** (agora: passo 4, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
