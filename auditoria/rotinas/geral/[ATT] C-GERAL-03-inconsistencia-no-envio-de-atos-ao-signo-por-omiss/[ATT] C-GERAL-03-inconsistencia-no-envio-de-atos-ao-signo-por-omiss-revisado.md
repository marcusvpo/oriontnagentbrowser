---
id: C-GERAL-03
titulo: 'Inconsistência no Envio de Atos ao SIGNO por Omissão Cadastral de Cônjuge ou Regime de Bens'
modulo: geral
secao: C
auditoria_ui:
  data_execucao: '2026-11-30'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  contexto_pressuposto:
    entidade: 'protocolo'
    passo: 2
    aberto: true
    rota: '#/protocolo/cadastrar'
    motivo: 'a sessão já estava na tela de um protocolo'
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Partes', 'Alterar']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Protocolo'
        elemento_real: 'Notas > Protocolos'
        camada: menu_path_resolution
        confianca: 0.9
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmx3oto6d2q5cjs-18] | x=503, y=67, 183x21'
  historico_reauditoria:
    - data: '2026-11-30'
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
        motivo: 'No passo 2, o manual cita "Partes", "Alterar", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Explora'
      bloqueio_atual:
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Notas > Protocolo'
          real: 'Notas > Protocolos'
          confirmada_ao_vivo: true
          usada_como_dica: true
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-30T20:00:08.666Z'
    rota: '#/protocolo/cadastrar'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Protocolo']
    abas: []
    campos:
      - rotulo: 'ckbToggleDadosProtocolo'
        tipo: 'checkbox'
      - rotulo: 'Data recepção'
        tipo: 'text'
      - rotulo: 'Status'
        tipo: 'text'
      - rotulo: 'Situação'
        tipo: 'select'
      - rotulo: 'Recibo'
        tipo: 'text'
      - rotulo: 'Data recibo'
        tipo: 'text'
      - rotulo: 'Data 1ª lavratura'
        tipo: 'text'
      - rotulo: 'Escrevente'
        tipo: 'select'
      - rotulo: 'Espécie'
        tipo: 'select'
      - rotulo: 'Natureza'
        tipo: 'select'
      - rotulo: 'Data do contrato'
        tipo: 'text'
      - rotulo: 'Escrevente assinante (Substituto):'
        tipo: 'select'
      - rotulo: 'Auxiliar do escrevente:'
        tipo: 'select'
      - rotulo: 'Escrevente que colheu as assinaturas'
        tipo: 'select'
      - rotulo: 'Pessoa física'
        tipo: 'radio'
      - rotulo: 'Pessoa jurídica'
        tipo: 'radio'
      - rotulo: 'Mensalista'
        tipo: 'radio'
      - rotulo: 'CPF ou CIN'
        tipo: 'text'
      - rotulo: 'Nome'
        tipo: 'text'
      - rotulo: 'Tomador'
        tipo: 'checkbox'
      - rotulo: 'Informar intermediador'
        tipo: 'checkbox'
      - rotulo: 'Tipo de endereço'
        tipo: 'select'
      - rotulo: 'CEP'
        tipo: 'text'
      - rotulo: 'Logradouro'
        tipo: 'text'
      - rotulo: 'Número'
        tipo: 'text'
      - rotulo: 'Complemento'
        tipo: 'text'
      - rotulo: 'Bairro'
        tipo: 'text'
      - rotulo: 'País'
        tipo: 'select'
      - rotulo: 'UF'
        tipo: 'select'
      - rotulo: 'Cidade'
        tipo: 'text'
      - rotulo: 'Cód. IBGE'
        tipo: 'text'
      - rotulo: 'Tipo de telefone'
        tipo: 'select'
      - rotulo: 'Telefone'
        tipo: 'text'
      - rotulo: 'Tipo de e-mail'
        tipo: 'select'
      - rotulo: 'E-mail'
        tipo: 'text'
      - rotulo: 'Observação'
        tipo: 'textarea'
    botoes: []
    alvos_do_passo: ['Partes', 'Alterar']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Partes', 'Alterar']
    pistas_mapa_rotas:
      - alvo: 'Partes'
        menu: 'Notas > Consultas > Índice de escrituras e procurações'
        rota: '#/indice'
        encontrado_em: 'field'
        rotulo_real: 'Parte'
      - alvo: 'Alterar'
        menu: 'Configurações > Dados do cartório'
        rota: '#/cartorio/cadastrar'
        encontrado_em: 'button'
        rotulo_real: 'Alterar'
    contexto_catalogo_nivel1:
      id_tela: '014'
      menu: 'Notas > Novo protocolo'
      rota: '#/protocolo/cadastrar'
      nivel: 2
      estado_nivel2: 'no_substates'
      abas: []
      secoes: ['Protocolo']
      tabelas: []
      alvos_ausentes_nivel2: ['Partes', 'Alterar']
    sugestao_reescrita: 'Sugestão de reescrita: Partes, Alterar não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Partes", "Alterar", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Configurações > Cadastros auxiliares > Perfil de partes; Olá, Marcus > Alterar senha (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/protocolo/cadastrar**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo**.
> * **Campos:** **ckbToggleDadosProtocolo**, **Data recepção**, **Status**, **Situação**, **Recibo**, **Data recibo**, **Data 1ª lavratura**, **Escrevente**, **Espécie**, **Natureza**, **Data do contrato**, **Escrevente assinante (Substituto):**, **Auxiliar do escrevente:**, **Escrevente que colheu as assinaturas**, **Pessoa física**, **Pessoa jurídica**, **Mensalista**, **CPF ou CIN**, **Nome**, **Tomador**, **Informar intermediador**, **Tipo de endereço**, **CEP**, **Logradouro**, **Número** (+11).
> * **Sem correspondência funcional na tela:** **Partes**, **Alterar**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Partes" aparece em **Notas > Consultas > Índice de escrituras e procurações** (#/indice, campo **Parte**); "Alterar" aparece em **Configurações > Dados do cartório** (#/cartorio/cadastrar, botão **Alterar**).
> * **Contexto do Catálogo Nível 2 (`014`, consultivo):** tela **Notas > Novo protocolo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Partes**, **Alterar** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Partes**, **Alterar** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
O barramento nacional do SIGNO (Colégio Notarial do Brasil) executa validações rigorosas de schema XML antes de conceder a chancela do selo digital. Quando uma parte envolvida é qualificada como Casada ou em União Estável, o padrão do selo exige a presença dos nós de dados do cônjuge (CPF e nome) e o código do regime patrimonial de bens (ex: Comunhão Parcial, Separação Total), rejeitando transmissões com campos em branco.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No Orion TN, acesse **Notas** > submenu **Protocolo** e abra o ato rejeitado.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Protocolo"**, porém na versão atual do Orion TN a tela fica em **"Notas > Protocolos"** (confiança: 90% — Rota comprovada numa auditoria anterior e reconfirmada na árvore de navegação real desta execução). O texto do manual não foi alterado.
2. Clique na aba **Partes**, selecione o participante qualificado como casado(a) e clique em **Alterar**.
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Partes, Alterar] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. Na seção **Identificação Civil**, confirme o campo **Estado Civil** definido como *Casado(a)*.
4. No campo **Cônjuge Vinculado**, clique na lupa de busca (`F3`) e selecione o cadastro do respectivo cônjuge com qualificação e CPF válidos.
5. No campo **Regime de Bens**, selecione expressamente o regime patrimonial adotado na certidão de casamento e informe a **Data do Casamento**.
6. Caso a parte seja separada judicialmente ou divorciada, ajuste o estado civil para a opção exata para desobrigar os campos de cônjuge.
7. Clique no botão **Confirmar** para fechar a ficha da parte e, em seguida, clique em **Salvar Protocolo**.
8. Acesse o menu **Comunicações** > **SIGNO / Selo Digital**, selecione o protocolo na grade de pendências e clique no botão **Reprocessar e Transmitir**.

* **Dica: Sempre preencha a qualificação cadastral das partes pelas abas formais do protocolo em vez de confiar apenas em inserções manuais no corpo do editor de texto da minuta.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo 2 — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 2, o manual cita "Partes", "Alterar", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Explora → **mantido** (agora: passo 2, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
* **Cura reaproveitada (passo 1):** "Notas > Protocolo" → "Notas > Protocolos" — reconfirmada ao vivo nesta execução (a dica anterior localizou o nó)
