---
id: C-MINUTA-06
titulo: 'Gestão de Permissões de Acesso a Modelos de Minutas por Usuário e Perfil'
modulo: notas
secao: C
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  rbac:
    perfil_exigido: ['administrador']
    origem_requisito: 'passo 1'
    estado: satisfied
    atendido: true
    perfil_pleno_comprovado_por: 'marcus'
    sessao_usuario: 'marcus'
    sessao_cargo: 'Teste'
    sessao_perfis: ['Perfil de acesso - Gerência webCaixa', 'Perfil de acesso - Gerência webEstoque', 'Perfil de acesso - Gerência webFirmas']
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Permissões de Acesso / Usuários Autorizados']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Configurações > Modelos de Minutas > Cadastro de Modelos'
        elemento_real: 'Configurações > Usuários'
        camada: menu_path_resolution
        confianca: 0.74
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwyevpaxbrzeib-129] | x=850, y=150, 175x21'
      - passo: 2
        alvo_documentado: 'Editar'
        elemento_real: 'Alterar'
        camada: dom_synonym_heuristic
        confianca: 0.92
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
        passo: 3
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 3, o manual cita "Permissões de Acesso / Usuários Autorizados", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiênci'
      bloqueio_atual:
        passo: 3
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      curas_reaproveitadas:
        - passo: 2
          alvo: 'Editar'
          real: 'Alterar'
          confirmada_ao_vivo: true
          usada_como_dica: false
        - passo: 1
          alvo: 'Configurações > Modelos de Minutas > Cadastro de Modelos'
          real: 'Configurações > Usuários'
          confirmada_ao_vivo: true
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 3
    capturado_em: '2026-11-27T03:20:50.271Z'
    rota: '#/usuario/alterar/1'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Alteração de usuário']
    abas: []
    campos:
      - rotulo: 'Usuário'
        tipo: 'text'
      - rotulo: 'Nome'
        tipo: 'text'
      - rotulo: 'CPF ou CIN'
        tipo: 'text'
      - rotulo: 'Cargo'
        tipo: 'text'
      - rotulo: 'E-mail'
        tipo: 'text'
      - rotulo: 'Telefone principal'
        tipo: 'text'
      - rotulo: 'Telefone'
        tipo: 'text'
      - rotulo: 'Perfil de Usuário'
        tipo: 'select'
      - rotulo: 'Escrevente de Firmas'
        tipo: 'checkbox'
      - rotulo: 'Escrevente de Notas'
        tipo: 'checkbox'
      - rotulo: 'Escrevente e-Recepção'
        tipo: 'checkbox'
      - rotulo: 'Tabelião'
        tipo: 'checkbox'
      - rotulo: 'Supervisor'
        tipo: 'checkbox'
      - rotulo: 'Substituto'
        tipo: 'checkbox'
      - rotulo: 'Auxiliar'
        tipo: 'checkbox'
    botoes: ['Salvar', 'Excluir', 'Voltar']
    alvos_do_passo: ['Permissões de Acesso / Usuários Autorizados']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Permissões de Acesso / Usuários Autorizados']
    sugestao_reescrita: 'Sugestão de reescrita: Permissões de Acesso / Usuários Autorizados não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-03.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 3, o manual cita "Permissões de Acesso / Usuários Autorizados", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Configurações > Perfis e permissões de acesso; Configurações > Usuários (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 3: rota **#/usuario/alterar/1**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Alteração de usuário**.
> * **Campos:** **Usuário**, **Nome**, **CPF ou CIN**, **Cargo**, **E-mail**, **Telefone principal**, **Telefone**, **Perfil de Usuário**, **Escrevente de Firmas**, **Escrevente de Notas**, **Escrevente e-Recepção**, **Tabelião**, **Supervisor**, **Substituto**, **Auxiliar**.
> * **Botões:** **Salvar**, **Excluir**, **Voltar**.
> * **Sem correspondência funcional na tela:** **Permissões de Acesso / Usuários Autorizados**.
> * Sugestão de reescrita: **Permissões de Acesso / Usuários Autorizados** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-03.png (tela exata no momento do bloqueio).

#### Descrição:
Cada modelo de minuta cadastrado no Orion TN possui uma lista de controle de acesso (ACL). Se o modelo for gravado como privativo ou sem permissão para o grupo de escreventes, ele fica invisível para os demais.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 3 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Com usuário administrador, acesse **Configurações > Modelos de Minutas > Cadastro de Modelos**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Configurações** · (2) **Usuários**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Configurações > Modelos de Minutas > Cadastro de Modelos"**, porém na versão atual do Orion TN a tela fica em **"Configurações > Usuários"** (confiança: 74% — Semântica fechada sobre o catálogo canônico (Camada 3, ADR-037): "Configurações > Usuários" — folha "Usuários": radicais [usuario] no texto (cobertura 100%), Dice com o título 0.222, ancestrais 100%, bônus de módulo 0; margem 0.171 sobre "Configurações > Perfis e permissões de acesso" (candidato a confirmar na árvore lida ao vivo)). O texto do manual não foi alterado.
2. Localize o modelo desejado e clique no botão **Editar**.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, dom_synonym_heuristic):** O manual cita **"Editar"**, porém na tela atual do Orion TN o elemento se chama **"Alterar"** (confiança: 92% — botão de ícone da primeira linha da grade, nome real lido do atributo title em x=1378, y=251, 11x13). O texto do manual não foi alterado.
3. Navegue até a aba **Permissões de Acesso / Usuários Autorizados**.
   [aqui vai a print "passo-03.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Permissões de Acesso / Usuários Autorizados] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
4. Marque o checkbox **Todos os Usuários do Setor de Notas** (ou selecione os colaboradores específicos permitidos).
5. Certifique-se de que a opção **Modelo Ativo / Visível** esteja marcada.
6. Clique no botão **Salvar**.
7. Solicite aos escreventes que fechem e reabram o protocolo para atualizar o catálogo de modelos disponíveis.

* **Governança: Revise periodicamente os modelos descontinuados marcando-os como Inativos para evitar o uso de redações desatualizadas.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo 3 — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 3, o manual cita "Permissões de Acesso / Usuários Autorizados", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiênci → **mantido** (agora: passo 3, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
* **Cura reaproveitada (passo 2):** "Editar" → "Alterar" — reconfirmada ao vivo nesta execução (medida de novo pelo próprio motor, sem depender da dica)
* **Cura reaproveitada (passo 1):** "Configurações > Modelos de Minutas > Cadastro de Modelos" → "Configurações > Usuários" — reconfirmada ao vivo nesta execução (medida de novo pelo próprio motor, sem depender da dica)
