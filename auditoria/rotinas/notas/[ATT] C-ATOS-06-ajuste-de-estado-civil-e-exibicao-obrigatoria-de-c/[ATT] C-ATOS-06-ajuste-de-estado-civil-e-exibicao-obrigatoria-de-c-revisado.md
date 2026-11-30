---
id: C-ATOS-06
titulo: 'Ajuste de Estado Civil e Exibição Obrigatória de Cônjuge no Protocolo'
modulo: notas
secao: C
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
      alvos_ausentes: ['Editar', 'Estado Civil', 'Casado(a)', 'União Estável']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Cadastros > Pessoas Físicas'
        elemento_real: 'Configurações > Cadastros auxiliares > Pessoa física'
        camada: menu_path_resolution
        confianca: 0.83
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwyejvjz9j0q4k-113] | x=659, y=358, 191x21'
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
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 2, o manual cita "Editar", "Estado Civil", "Casado(a)", "União Estável", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é ins'
      bloqueio_atual:
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Cadastros > Pessoas Físicas'
          real: 'Configurações > Cadastros auxiliares > Pessoa física'
          confirmada_ao_vivo: true
          usada_como_dica: true
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-27T03:10:09.435Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Editar', 'Estado Civil', 'Casado(a)', 'União Estável']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Editar', 'Estado Civil', 'Casado(a)', 'União Estável']
    pistas_mapa_rotas:
      - alvo: 'Estado Civil'
        menu: 'Configurações > Cadastros auxiliares > Pessoa física > Estado civil'
        rota: '#/estadoCivil'
        encontrado_em: 'section'
        rotulo_real: 'Estado civil'
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      pistas_consultivas:
        - alvo: 'Estado Civil'
          tipo: 'table'
          rotulo: 'Estado'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.63
        - alvo: 'Estado Civil'
          tipo: 'table'
          rotulo: 'Estado'
          onde: 'grid_row'
          em_subestado_nao_visitado: true
          similaridade: 0.63
      alvos_em_subestados: ['Estado Civil']
      alvos_ausentes_nivel2: ['Editar', 'Casado(a)', 'União Estável']
    sugestao_reescrita: 'Sugestão de reescrita: Editar, Estado Civil, Casado(a), União Estável não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Editar", "Estado Civil", "Casado(a)", "União Estável", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Configurações > Cadastros auxiliares > Pessoa física > Estado civil (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Editar**, **Estado Civil**, **Casado(a)**, **União Estável**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Estado Civil" aparece em **Configurações > Cadastros auxiliares > Pessoa física > Estado civil** (#/estadoCivil, seção **Estado civil**).
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo** | pistas para alvos ausentes no recorte atual: "Estado Civil" ~ tabela **Estado** em superfície principal (63%); "Estado Civil" ~ tabela **Estado** em ações da grade (63%).
> * **Alvos em sub-estados não visitados (Catálogo Nível 2):** **Estado Civil** (existem na tela sob aba/accordion/modal específico; o passo deve explicitar a abertura).
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Editar**, **Casado(a)**, **União Estável** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Editar**, **Estado Civil**, **Casado(a)**, **União Estável** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
A exibição do formulário de cônjuge é acionada pelo status do cadastro da pessoa física. Se houver divergência entre o cadastro mestre e o preenchimento no protocolo, o sistema omite o cônjuge ou trava a comunicação.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No **Orion TN**, acesse o menu **Cadastros > Pessoas Físicas** e localize o cliente pelo CPF.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Configurações** · (2) **Cadastros auxiliares** · (3) **Pessoa física**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Cadastros > Pessoas Físicas"**, porém na versão atual do Orion TN a tela fica em **"Configurações > Cadastros auxiliares > Pessoa física"** (confiança: 83% — Rota comprovada numa auditoria anterior e reconfirmada na árvore de navegação real desta execução). O texto do manual não foi alterado.
2. Clique em **Editar** e certifique-se de que o campo **Estado Civil** esteja preenchido como **Casado(a)** ou **União Estável**.
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Editar, Estado Civil, Casado(a), União Estável] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. No campo **Cônjuge / Companheiro(a)**, busque e vincule o cadastro da respectiva pessoa.
4. Preencha obrigatoriamente o **Regime de Bens** e a **Data do Casamento** e clique em **Salvar**.
5. Retorne ao protocolo em **Notas > Protocolo**, remova a parte e insira-a novamente buscando pelo CPF.
6. O Orion TN carregará automaticamente o cônjuge vinculado com toda a qualificação patrimonial perfeita.

* **Normas do Registro de Imóveis: A indicação expressa do regime de bens e da data do matrimônio é requisito indispensável para evitar notas devolutivas no Registro de Imóveis.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo 2 — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 2, o manual cita "Editar", "Estado Civil", "Casado(a)", "União Estável", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é ins → **mantido** (agora: passo 2, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
* **Cura reaproveitada (passo 1):** "Cadastros > Pessoas Físicas" → "Configurações > Cadastros auxiliares > Pessoa física" — reconfirmada ao vivo nesta execução (a dica anterior localizou o nó)
