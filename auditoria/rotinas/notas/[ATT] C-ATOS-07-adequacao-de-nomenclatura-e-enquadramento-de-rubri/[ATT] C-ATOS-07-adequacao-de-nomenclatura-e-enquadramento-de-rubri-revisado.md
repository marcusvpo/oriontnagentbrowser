---
id: C-ATOS-07
titulo: 'Adequação de Nomenclatura e Enquadramento de Rubricas Tarifárias de Custas'
modulo: notas
secao: C
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 4
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 4
      alvos_ausentes: ['Descrição de Exibição Interna', 'Escritura Padrão - ZEIS / Área Social']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Configurações > Custas e Emolumentos > Itens da Tabela'
        elemento_real: 'Configurações > Tabela de custas > Itens'
        camada: menu_path_resolution
        confianca: 0.7
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwyem59ddjtowz-95] | x=677, y=109, 173x20'
      - passo: 3
        alvo_documentado: 'Editar'
        elemento_real: 'Alterar'
        camada: dom_synonym_heuristic
        confianca: 0.8
        texto_alterado: false
  historico_reauditoria:
    - data: '2026-11-27'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'atualizacao_editorial'
      tags_anteriores: ['ATT']
      status_atual: 'atualizacao_editorial'
      tags_atuais: ['ATT']
      bloqueio_superado: false
      bloqueio_anterior:
        passo: 4
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 4, o manual cita "Descrição de Exibição Interna", "Escritura Padrão - ZEIS / Área Social", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o'
      bloqueio_atual:
        passo: 4
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      curas_reaproveitadas:
        - passo: 3
          alvo: 'Editar'
          real: 'Alterar'
          confirmada_ao_vivo: true
          usada_como_dica: false
        - passo: 1
          alvo: 'Configurações > Custas e Emolumentos > Itens da Tabela'
          real: 'Configurações > Tabela de custas > Itens'
          confirmada_ao_vivo: true
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 4
    capturado_em: '2026-11-27T03:13:06.213Z'
    rota: '#/item/alterar/391'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Alteração de item']
    abas: []
    campos:
      - rotulo: 'Situação'
        tipo: 'select'
      - rotulo: 'Especialidade'
        tipo: 'select'
      - rotulo: 'Vigência'
        tipo: 'select'
      - rotulo: 'Item'
        tipo: 'text'
      - rotulo: 'Descrição'
        tipo: 'text'
      - rotulo: 'Valor inicial'
        tipo: 'text'
      - rotulo: 'Valor final'
        tipo: 'text'
      - rotulo: 'Tabelião'
        tipo: 'text'
      - rotulo: 'TOTAL'
        tipo: 'text'
      - rotulo: 'Observações'
        tipo: 'textarea'
    botoes: ['Excluir', 'Adicionar', 'Concluir', 'Voltar']
    alvos_do_passo: ['Descrição de Exibição Interna', 'Escritura Padrão - ZEIS / Área Social']
    correspondencias_sugeridas:
      - alvo: 'Descrição de Exibição Interna'
        elemento_real: 'Descrição'
        tipo: 'campo'
        similaridade: 0.47
    alvos_sem_correspondencia: ['Escritura Padrão - ZEIS / Área Social']
    sugestao_reescrita: 'Sugestão de reescrita: no passo 4, substituir Descrição de Exibição Interna por Descrição (campo). Escritura Padrão - ZEIS / Área Social não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-04.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 4, o manual cita "Descrição de Exibição Interna", "Escritura Padrão - ZEIS / Área Social", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 4: rota **#/item/alterar/391**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Alteração de item**.
> * **Campos:** **Situação**, **Especialidade**, **Vigência**, **Item**, **Descrição**, **Valor inicial**, **Valor final**, **Tabelião**, **TOTAL**, **Observações**.
> * **Botões:** **Excluir**, **Adicionar**, **Concluir**, **Voltar**.
> * **Correspondência sugerida para "Descrição de Exibição Interna":** **Descrição** (campo, 47% — termo(s) em comum: descricao).
> * **Sem correspondência funcional na tela:** **Escritura Padrão - ZEIS / Área Social**.
> * Sugestão de reescrita: no passo 4, substituir **Descrição de Exibição Interna** por **Descrição** (campo). **Escritura Padrão - ZEIS / Área Social** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-04.png (tela exata no momento do bloqueio).

#### Descrição:
Muitas vezes, a tabela oficial do tribunal utiliza redações técnicas herméticas. O Orion TN permite ajustar o nome de exibição interno sem alterar o código de integração fiscal do tribunal.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 4 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Configurações > Custas e Emolumentos > Itens da Tabela**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Configurações** · (2) **Tabela de custas** · (3) **Itens**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Configurações > Custas e Emolumentos > Itens da Tabela"**, porém na versão atual do Orion TN a tela fica em **"Configurações > Tabela de custas > Itens"** (confiança: 70% — Semântica fechada sobre o catálogo canônico (Camada 3, ADR-037): "Configurações > Tabela de custas > Itens" — folha "Itens": radicais [item] no texto (cobertura 100%), Dice com o título 0, ancestrais 100%, bônus de módulo 0; margem 0.3 sobre "Configurações > Tabela de custas > Grupo de item" (candidato a confirmar na árvore lida ao vivo)). O texto do manual não foi alterado.
2. Utilize o filtro de busca pelo código da tabela estadual do TJ correspondente ao ato pretendido.
   [aqui vai a print "passo-02.png"]
3. Ao localizar o item, clique no botão **Editar**.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, dom_synonym_heuristic):** O manual cita **"Editar"**, porém na tela atual do Orion TN o elemento se chama **"Alterar"** (confiança: 80% — botão de ícone da primeira linha da grade, identificado só pela classe do ícone (sem nome no DOM)). O texto do manual não foi alterado.
4. No campo **Descrição de Exibição Interna**, acrescente a especificação prática (ex.: **Escritura Padrão - ZEIS / Área Social**).
   [aqui vai a print "passo-04.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Descrição de Exibição Interna, Escritura Padrão - ZEIS / Área Social] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
5. Mantenha o campo **Código Oficial do Tribunal** inalterado para resguardar a transmissão eletrônica.
6. Clique no botão **Salvar**.
7. Abra qualquer protocolo e verifique que o item agora é localizado instantaneamente pela busca por palavra-chave.

* **Padronização: Padronizar as descrições reduz em mais de 70% as dúvidas de balcão e orçamentos emitidos com cobrança a menor.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo 4 — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 4, o manual cita "Descrição de Exibição Interna", "Escritura Padrão - ZEIS / Área Social", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o → **mantido** (agora: passo 4, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
* **Cura reaproveitada (passo 3):** "Editar" → "Alterar" — reconfirmada ao vivo nesta execução (medida de novo pelo próprio motor, sem depender da dica)
* **Cura reaproveitada (passo 1):** "Configurações > Custas e Emolumentos > Itens da Tabela" → "Configurações > Tabela de custas > Itens" — reconfirmada ao vivo nesta execução (medida de novo pelo próprio motor, sem depender da dica)
