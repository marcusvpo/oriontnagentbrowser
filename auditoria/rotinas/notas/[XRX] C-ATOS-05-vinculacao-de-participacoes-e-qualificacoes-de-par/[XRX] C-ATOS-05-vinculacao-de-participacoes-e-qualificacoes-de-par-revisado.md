---
id: C-ATOS-05
titulo: 'Vinculação de Participações e Qualificações de Partes não Listadas na Natureza do Ato'
modulo: notas
secao: C
auditoria_ui:
  data_execucao: '2026-11-30'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['M-44.0', 'V-3.4.1']
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Participações Permitidas / Papéis de Partes']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 17
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Configurações > Cadastros Auxiliares > Naturezas de Atos'
        elemento_real: 'Configurações > Cadastros auxiliares > Natureza'
        camada: menu_path_resolution
        confianca: 0.9
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmx3r74ar3bnhs4-108] | x=659, y=254, 191x21'
      - passo: 2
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
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por equivalência canônica explícita (Camada 1) ("Configurações > Cadastros Auxiliares > Naturezas de Atos" -> "Configurações > Cadastros auxiliares > Natureza" (#/natureza)) não contém "Inventário e Partilh'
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
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: false
      bloqueio_anterior:
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por equivalência canônica explícita (Camada 1) ("Configurações > Cadastros Auxiliares > Naturezas de Atos" -> "Configurações > Cadastros auxiliares > Natureza" (#/natureza)) não contém "Inventário e Partilh'
      bloqueio_atual:
        passo: 3
        tipo: 'Dependência Cruzada de Rotina'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 3, a tela está sem dados (grade com 1 coluna(s) visível(is) (Perfil de partes) e 0 linhas de dados; controles inativos: "Filtrar" (Digite ao menos 3 caracteres para realizar a busca)). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: M-44.0 — Cadastrar Novo Perfil de Partes; V-3.4.1 — Adição e Exclusão de Múltiplas Naturezas de Cálculo nas Custas.

#### Descrição:
No Orion TN, os tipos de participação disponíveis no protocolo são condicionados à parametrização da respectiva natureza jurídica. Se a natureza não tiver o papel associado em seu cadastro auxiliar, ele fica invisível para seleção.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina M-44.0 (Cadastrar Novo Perfil de Partes) para criar o registro necessário.
2. Executar antes a rotina V-3.4.1 (Adição e Exclusão de Múltiplas Naturezas de Cálculo nas Custas) para criar o registro necessário.
3. Reexecutar a auditoria da rotina C-ATOS-05.

* **Rotinas pré-requisito (executar antes):** **M-44.0**, **V-3.4.1**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Configurações > Cadastros Auxiliares > Naturezas de Atos**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Configurações** · (2) **Cadastros auxiliares** · (3) **Natureza**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Configurações > Cadastros Auxiliares > Naturezas de Atos"**, porém na versão atual do Orion TN a tela fica em **"Configurações > Cadastros auxiliares > Natureza"** (confiança: 90% — Equivalência canônica "Configurações > Cadastros Auxiliares > Naturezas de Atos" -> "Configurações > Cadastros auxiliares > Natureza": "Natureza" é o único irmão em Cadastros auxiliares com o radical natureza (tela #/natureza: Espécie, Natureza, Comunicação)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados.".
2. Localize a natureza desejada (ex.: **Inventário e Partilha**) e clique no botão **Editar**.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, dom_synonym_heuristic):** O manual cita **"Editar"**, porém na tela atual do Orion TN o elemento se chama **"Alterar"** (confiança: 80% — botão de ícone da primeira linha da grade, identificado só pela classe do ícone (sem nome no DOM)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Perfil de partes).
3. Acesse a aba **Participações Permitidas / Papéis de Partes**.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Perfil de partes).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Participações Permitidas / Papéis de Partes] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
4. Na lista de participações disponíveis, marque os checkboxes dos papéis necessários (ex.: **Advogado / Assistente**, **Testemunha Instrumentária**, **Cessionário**).
5. Clique no botão **Salvar**.
6. Retorne ao protocolo em **Notas > Protocolo**, abra a aba **Partes** e observe que as novas participações já estão disponíveis para seleção.

* **Agilidade: Configure todas as participações prováveis na natureza padrão para evitar paradas durante a lavratura no balcão.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [XRX] dependencia_cruzada_rotina
* **Bloqueio anterior:** passo não registrado — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por equivalência canônica explícita (Camada 1) ("Configurações > Cadastros Auxiliares > Naturezas de Atos" -> "Configurações > Cadastros auxiliares > Natureza" (#/natureza)) não contém "Inventário e Partilh → **mantido** (agora: passo 3, Dependência Cruzada de Rotina)
