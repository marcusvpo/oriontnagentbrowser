---
id: D-3.1
titulo: 'Visualizar Dashboard de Protocolos'
modulo: notas
secao: D
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: read_only
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Qualificação', 'Minuta', 'Assinatura', 'Conclusão']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Dashboard de Protocolos'
        elemento_real: 'Notas > Consultas > Protocolos'
        camada: menu_path_resolution
        confianca: 0.9
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwyeuj2lcm9j6p-29] | x=686, y=212, 327x21'
      - passo: 2
        alvo_documentado: 'Qualificação'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Minuta'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Assinatura'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Conclusão'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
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
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 2, o manual cita "Qualificação", "Minuta", "Assinatura", "Conclusão", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploraçã'
      bloqueio_atual:
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Notas > Dashboard de Protocolos'
          real: 'Notas > Consultas > Protocolos'
          confirmada_ao_vivo: true
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-27T03:18:54.136Z'
    rota: '#/protocolo'
    titulo_painel: 'Consultar Processos e-Recepção'
    em_modal: true
    secoes: []
    abas: []
    campos: []
    botoes: []
    alvos_do_passo: ['Recepção', 'Qualificação', 'Minuta', 'Assinatura', 'Conclusão']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Recepção', 'Qualificação', 'Minuta', 'Assinatura', 'Conclusão']
    pistas_mapa_rotas:
      - alvo: 'Recepção'
        menu: 'Notas > Consultas > Movimentação financeira por protocolo'
        rota: '#/movimentacaoFinanceira'
        encontrado_em: 'table'
        rotulo_real: 'Recepção'
    contexto_catalogo_nivel1:
      id_tela: '021'
      menu: 'Notas > Consultas > Protocolos'
      rota: '#/protocolo'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Protocolo']
      tabelas: ['Protocolo', 'Nº Recibo', 'Livro', 'Folha inicial', 'Folha final', 'Escrevente', 'Espécie', 'Natureza', 'Nome', 'Status']
      pistas_consultivas:
        - alvo: 'Recepção'
          tipo: 'field'
          rotulo: 'Período de recepção'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.92
        - alvo: 'Recepção'
          tipo: 'field'
          rotulo: 'Mês de recepção'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.92
        - alvo: 'Assinatura'
          tipo: 'field'
          rotulo: 'Assinatura pendente'
          onde: 'accordion:Mais filtros'
          em_subestado_nao_visitado: true
          similaridade: 0.92
        - alvo: 'Assinatura'
          tipo: 'field'
          rotulo: 'Escrevente que colheu as assinaturas'
          onde: 'modal:Adicionar'
          em_subestado_nao_visitado: false
          similaridade: 0.92
      alvos_em_subestados: ['Assinatura']
      alvos_ausentes_nivel2: ['Qualificação', 'Minuta', 'Conclusão']
    sugestao_reescrita: 'Sugestão de reescrita: Recepção, Qualificação, Minuta, Assinatura, Conclusão não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Qualificação", "Minuta", "Assinatura", "Conclusão", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Firmas > Cadastros > Cartão de assinatura (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/protocolo**, título **Consultar Processos e-Recepção** (modal aberto). Leitura ao vivo do DOM; nada foi acionado.
> * Nenhuma seção, aba, campo ou botão visível foi lido nesta tela.
> * **Sem correspondência funcional na tela:** **Recepção**, **Qualificação**, **Minuta**, **Assinatura**, **Conclusão**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Recepção" aparece em **Notas > Consultas > Movimentação financeira por protocolo** (#/movimentacaoFinanceira, tabela **Recepção**).
> * **Contexto do Catálogo Nível 2 (`021`, consultivo):** tela **Notas > Consultas > Protocolos** | tabelas: **Protocolo**, **Nº Recibo**, **Livro**, **Folha inicial**, **Folha final** | pistas para alvos ausentes no recorte atual: "Recepção" ~ campo **Período de recepção** em superfície principal (92%); "Recepção" ~ campo **Mês de recepção** em superfície principal (92%); "Assinatura" ~ campo **Assinatura pendente** em accordion **Mais filtros** (92%); "Assinatura" ~ campo **Escrevente que colheu as assinaturas** em modal/formulário **Adicionar** (92%).
> * **Alvos em sub-estados não visitados (Catálogo Nível 2):** **Assinatura** (existem na tela sob aba/accordion/modal específico; o passo deve explicitar a abertura).
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Qualificação**, **Minuta**, **Conclusão** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Recepção**, **Qualificação**, **Minuta**, **Assinatura**, **Conclusão** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
O Dashboard de Protocolos é o painel de gestão à vista do módulo de Notas. Exibe em formato kanban ou cards todos os atos em andamento, utilizando codificação por cores para sinalizar protocolos no prazo (verde), em atenção (amarelo) e com prazo excedente (vermelho).

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No menu principal do Orion TN, acesse **Notas > Dashboard de Protocolos**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Dashboard de Protocolos"**, porém na versão atual do Orion TN a tela fica em **"Notas > Consultas > Protocolos"** (confiança: 90% — Semântica fechada sobre o catálogo canônico (Camada 3, ADR-037): "Notas > Consultas > Protocolos" — folha "Protocolos": radicais [protocolo] no texto (cobertura 100%), Dice com o título 0.5, ancestrais 100%, bônus de módulo 1; margem 0.32 sobre "Notas > Novo protocolo" (candidato a confirmar na árvore lida ao vivo)). O texto do manual não foi alterado.
   > [!NOTE] **Coerência pós-pouso (ADR-037):** a tela alcançada contém "Recepção" (= "Período de recepção", phrase).
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
2. Visualize a divisão dos cards por etapa operacional (**Recepção**, **Qualificação**, **Minuta**, **Assinatura** e **Conclusão**).
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Qualificação"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Minuta"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Assinatura"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Conclusão"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Qualificação", "Minuta", "Assinatura", "Conclusão"
3. Utilize os **Filtros de Cabeçalho** para segmentar a visualização por escrevente responsável, período ou natureza do ato.
4. Identifique os alertas visuais de prazo: verde (no prazo regular), amarelo (limite próximo) e vermelho (prazo legal vencido).
5. Clique sobre qualquer card para abrir diretamente os detalhes e a edição do protocolo correspondente.

* **Observação: As faixas temporais que definem a mudança de cores podem ser calibradas nas parametrizações gerais do módulo de Notas.**
* **Dica / Caso Real do 0800: Ajuste o espaçamento entrelinhas para 1.15 e margens para 2.0 cm na configuração de página do traslado para eliminar páginas residuais e otimizar o consumo de folhas oficiais.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo não registrado — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 2, o manual cita "Qualificação", "Minuta", "Assinatura", "Conclusão", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploraçã → **mantido** (agora: passo 2, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
* **Cura reaproveitada (passo 1):** "Notas > Dashboard de Protocolos" → "Notas > Consultas > Protocolos" — reconfirmada ao vivo nesta execução (medida de novo pelo próprio motor, sem depender da dica)
