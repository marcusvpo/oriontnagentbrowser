---
id: C-ATOS-01
titulo: 'Rejeição Cadastral em Centrais Notariais em Atos sem Imóvel ou com Partes Estrangeiras'
modulo: notas
secao: C
auditoria_ui:
  data_execucao: '2026-11-30'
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
      alvos_ausentes: ['Divórcio Direto S/ Imóvel']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 1
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Adicionar'
          deduzido_do_dom: false
          resultado: sem_efeito
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Configurações > Cadastros Auxiliares > Naturezas de Atos'
        elemento_real: 'Configurações > Cadastros auxiliares > Natureza'
        camada: menu_path_resolution
        confianca: 0.9
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmx3rl3bpafqjum-108] | x=659, y=254, 191x21'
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
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por equivalência canônica explícita (Camada 1) ("Configurações > Cadastros Auxiliares > Naturezas de Atos" -> "Configurações > Cadastros auxiliares > Natureza" (#/natureza)) não contém "Divórcio Direto S/ I'
      bloqueio_atual:
        passo: 1
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
    - data: '2026-11-30'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'atualizacao_editorial'
      tags_anteriores: ['ATT']
      status_atual: 'atualizacao_editorial'
      tags_atuais: ['ATT']
      bloqueio_superado: false
      bloqueio_anterior:
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por equivalência canônica explícita (Camada 1) ("Configurações > Cadastros Auxiliares > Naturezas de Atos" -> "Configurações > Cadastros auxiliares > Natureza" (#/natureza)) não contém "Divórcio Direto S/ I'
      bloqueio_atual:
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-30T21:17:28.073Z'
    rota: '#/natureza'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Natureza']
    abas: []
    campos:
      - rotulo: 'Espécie'
        tipo: 'select'
      - rotulo: 'Natureza'
        tipo: 'text'
      - rotulo: 'Comunicação'
        tipo: 'select'
      - rotulo: 'Informa livro e folhas'
        tipo: 'select'
      - rotulo: 'Repetir livro e folhas'
        tipo: 'select'
      - rotulo: 'Inativos'
        tipo: 'checkbox'
      - rotulo: 'totalPorPagina'
        tipo: 'select'
    botoes: ['Filtrar', 'Limpar', 'Adicionar', 'Voltar']
    alvos_do_passo: ['Divórcio Direto S/ Imóvel']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Divórcio Direto S/ Imóvel']
    contexto_catalogo_nivel1:
      id_tela: '089'
      menu: 'Configurações > Cadastros auxiliares > Natureza'
      rota: '#/natureza'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Natureza']
      tabelas: ['Espécie', 'Natureza', 'Status', 'Informa livro e folha', 'Repetir livro e folhas', 'Imóvel', 'Comunicações']
      alvos_ausentes_nivel2: ['Divórcio Direto S/ Imóvel']
    sugestao_reescrita: 'Sugestão de reescrita: Divórcio Direto S/ Imóvel não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Divórcio Direto S/ Imóvel", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. Antes do bloqueio, a Exploração Investigativa acionou 1 de 1 gatilho(s) revelador(es) seguro(s) da tela (botão "Adicionar"); nenhum revelou o elemento, e o estado da tela foi restaurado. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/natureza**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Natureza**.
> * **Campos:** **Espécie**, **Natureza**, **Comunicação**, **Informa livro e folhas**, **Repetir livro e folhas**, **Inativos**, **totalPorPagina**.
> * **Botões:** **Filtrar** (desabilitado), **Limpar**, **Adicionar**, **Voltar**.
> * **Sem correspondência funcional na tela:** **Divórcio Direto S/ Imóvel**.
> * **Contexto do Catálogo Nível 2 (`089`, consultivo):** tela **Configurações > Cadastros auxiliares > Natureza** | tabelas: **Espécie**, **Natureza**, **Status**, **Informa livro e folha**, **Repetir livro e folhas**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Divórcio Direto S/ Imóvel** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Divórcio Direto S/ Imóvel** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
Quando um ato de separação ou divórcio não envolve bens imóveis, a utilização da natureza padrão de divórcio gera rejeição na central por ausência de dados do bem. Da mesma forma, estrangeiros exigem indicação de UF específica.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No **Orion TN**, acesse **Configurações > Cadastros Auxiliares > Naturezas de Atos**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Configurações** · (2) **Cadastros auxiliares** · (3) **Natureza**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Configurações > Cadastros Auxiliares > Naturezas de Atos"**, porém na versão atual do Orion TN a tela fica em **"Configurações > Cadastros auxiliares > Natureza"** (confiança: 90% — Equivalência canônica "Configurações > Cadastros Auxiliares > Naturezas de Atos" -> "Configurações > Cadastros auxiliares > Natureza": "Natureza" é o único irmão em Cadastros auxiliares com o radical natureza (tela #/natureza: Espécie, Natureza, Comunicação)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados.".
2. Crie ou selecione a natureza específica **Divórcio Direto S/ Imóvel** e, na aba de integrações, desmarque a exigência de bens imobiliários.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados.".
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Divórcio Direto S/ Imóvel] não localizado no DOM nem na Árvore de Acessibilidade, nem após 1 gatilho(s) revelador(es) seguro(s)
3. No protocolo do ato (menu **Notas > Protocolo**):
4. Se houver recibo emitido, estorne-o no **Orion Caixa** para liberar a alteração do protocolo.
5. Altere a natureza do ato para a nova opção configurada sem imóvel.
6. Na aba **Partes**, ao editar o estrangeiro: marque **Nacionalidade** como `Estrangeiro`, insira o Passaporte/RNE no documento e selecione **UF** = `EX`.
7. Salve o protocolo, emita o novo recibo e acesse **Comunicações > Centrais Notariais** para retransmitir com sucesso.

* **Regra Central: A sigla "EX" (Exterior) é o único padrão aceito pelas centrais notariais para dispensar a exigência de CPF de partes domiciliadas fora do país.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo não registrado — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por equivalência canônica explícita (Camada 1) ("Configurações > Cadastros Auxiliares > Naturezas de Atos" -> "Configurações > Cadastros auxiliares > Natureza" (#/natureza)) não contém "Divórcio Direto S/ I → **mantido** (agora: passo 2, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
