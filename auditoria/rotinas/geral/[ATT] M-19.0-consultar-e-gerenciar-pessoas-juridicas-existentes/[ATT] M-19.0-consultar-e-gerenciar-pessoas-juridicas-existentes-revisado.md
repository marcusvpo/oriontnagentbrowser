---
id: M-19.0
titulo: 'Consultar e Gerenciar Pessoas Jurídicas Existentes'
modulo: geral
secao: M
auditoria_ui:
  data_execucao: '2026-11-30'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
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
      alvos_ausentes: ['Status']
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
        alvo_documentado: 'Firmas > Cadastro > Pessoa jurídica ou Notas > Cadastro > Pessoa jurídica'
        elemento_real: 'Administração > Cadastro de Pessoas Jurídicas'
        camada: menu_path_resolution
        confianca: 0.84
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmx3rgn3t3mvyi4-81] | x=664, y=233, 192x21'
      - passo: 2
        alvo_documentado: 'Status'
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
      bloqueio_superado: false
      bloqueio_anterior:
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho de menu real **Administração > Cadastro de Pessoas Jurídicas** foi aberto (rota #/pessoaJuridica), mas a tela não tem a aba/seção "Pessoa jurídica" citada pelo manual. Abas e seções lidas ao vivo na tela: (nenhuma'
      bloqueio_atual:
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Firmas > Cadastro > Pessoa jurídica ou Notas > Cadastro > Pessoa jurídica'
          real: 'Administração > Cadastro de Pessoas Jurídicas'
          confirmada_ao_vivo: true
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-30T21:11:51.751Z'
    rota: '#/pessoaJuridica'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Pessoas Jurídicas']
    abas: []
    campos:
      - rotulo: 'Nome fantasia'
        tipo: 'text'
      - rotulo: 'Razão social'
        tipo: 'text'
      - rotulo: 'CNPJ'
        tipo: 'text'
      - rotulo: 'Inativos'
        tipo: 'checkbox'
      - rotulo: 'totalPorPagina'
        tipo: 'select'
    botoes: ['Filtrar', 'Limpar', 'Adicionar', 'Voltar']
    alvos_do_passo: ['Razão Social', 'Nome Fantasia', 'CNPJ', 'Status', 'Ativo', 'Inativo']
    correspondencias_sugeridas:
      - alvo: 'Razão Social'
        elemento_real: 'Razão social'
        tipo: 'campo'
        similaridade: 1
      - alvo: 'Nome Fantasia'
        elemento_real: 'Nome fantasia'
        tipo: 'campo'
        similaridade: 1
      - alvo: 'CNPJ'
        elemento_real: 'CNPJ'
        tipo: 'campo'
        similaridade: 1
      - alvo: 'Inativo'
        elemento_real: 'Inativos'
        tipo: 'campo'
        similaridade: 0.97
    alvos_sem_correspondencia: ['Status', 'Ativo']
    pistas_mapa_rotas:
      - alvo: 'Status'
        menu: 'Firmas > Abertura de pedido'
        rota: '#/aberturaPedidos'
        encontrado_em: 'field'
        rotulo_real: 'Status'
      - alvo: 'Status'
        menu: 'Firmas > Reconhecimento de firmas'
        rota: '#/pedidoFirmas/cadastrar'
        encontrado_em: 'field'
        rotulo_real: 'Status'
    contexto_catalogo_nivel1:
      id_tela: '066'
      menu: 'Administração > Cadastro de Pessoas Jurídicas'
      rota: '#/pessoaJuridica'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Pessoas Jurídicas']
      tabelas: ['Nome fantasia', 'Razão social', 'CNPJ', 'Responsável', 'Situação']
      alvos_ausentes_nivel2: ['Status', 'Ativo']
    sugestao_reescrita: 'Sugestão de reescrita: no passo 2, substituir Inativo por Inativos (campo). Razão social, Nome fantasia, CNPJ existem na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparecem. Status, Ativo não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Status", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. Antes do bloqueio, a Exploração Investigativa acionou 1 de 1 gatilho(s) revelador(es) seguro(s) da tela (botão "Adicionar"); nenhum revelou o elemento, e o estado da tela foi restaurado. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/pessoaJuridica**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Pessoas Jurídicas**.
> * **Campos:** **Nome fantasia**, **Razão social**, **CNPJ**, **Inativos**, **totalPorPagina**.
> * **Botões:** **Filtrar** (desabilitado), **Limpar** (desabilitado), **Adicionar**, **Voltar**.
> * **Correspondência sugerida para "Razão Social":** **Razão social** (campo, 100% — termo(s) em comum: razao, social).
> * **Correspondência sugerida para "Nome Fantasia":** **Nome fantasia** (campo, 100% — termo(s) em comum: nome, fantasia).
> * **Correspondência sugerida para "CNPJ":** **CNPJ** (campo, 100% — termo(s) em comum: cnpj).
> * **Correspondência sugerida para "Inativo":** **Inativos** (campo, 97% — termo(s) em comum: inativo).
> * **Sem correspondência funcional na tela:** **Status**, **Ativo**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Status" aparece em **Firmas > Abertura de pedido** (#/aberturaPedidos, campo **Status**); "Status" aparece em **Firmas > Reconhecimento de firmas** (#/pedidoFirmas/cadastrar, campo **Status**).
> * **Contexto do Catálogo Nível 2 (`066`, consultivo):** tela **Administração > Cadastro de Pessoas Jurídicas** | tabelas: **Nome fantasia**, **Razão social**, **CNPJ**, **Responsável**, **Situação**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Status**, **Ativo** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: no passo 2, substituir **Inativo** por **Inativos** (campo). **Razão social**, **Nome fantasia**, **CNPJ** existem na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparecem. **Status**, **Ativo** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
Centraliza a pesquisa e a manutenção do cadastro de Pessoas Jurídicas (empresas, condomínios, órgãos públicos), controlando suas informações societárias, contatos, status ativo/inativo e prepostos autorizados.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Firmas > Cadastro > Pessoa jurídica** (ou **Notas > Cadastro > Pessoa jurídica**).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Cadastro de Pessoas Jurídicas**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Firmas > Cadastro > Pessoa jurídica ou Notas > Cadastro > Pessoa jurídica"**, porém na versão atual do Orion TN a tela fica em **"Administração > Cadastro de Pessoas Jurídicas"** (confiança: 84% — Grafo vivo de rotas (orion-route-graph.json): "Pessoa jurídica" é a própria tela "Administração > Cadastro de Pessoas Jurídicas" (mesma chave de folha; seção "Pessoas Jurídicas")). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados.".
2. Na área de pesquisa, informe a **Razão Social**, **Nome Fantasia**, **CNPJ** ou filtre por **Status** (**Ativo** ou **Inativo**).
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Razão Social** · (2) **Nome Fantasia** · (3) **CNPJ** · (4) **Ativo** · (5) **Inativo**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Status"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados.".
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Status"
3. Clique em **Filtrar** para listar as pessoas jurídicas registradas.
4. Na linha da empresa desejada, escolha a ação necessária:
   * **Visualizar**: exibe quadro societário, representantes cadastrados, endereço e contrato social anexado.
   * **Editar**: permite atualizar Razão Social, endereço, e-mail de faturamento e procuradores.
   * **Inativar**: desativa a entidade impedindo novas vinculações no cartório.
5. Para registrar uma nova entidade empresarial, clique no botão **Adicionar**.

* **Observação: A inativação da PJ não afeta os cartões de assinatura das pessoas físicas, mas impede a emissão de novos reconhecimentos na qualidade de representante daquela sociedade.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo não registrado — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho de menu real **Administração > Cadastro de Pessoas Jurídicas** foi aberto (rota #/pessoaJuridica), mas a tela não tem a aba/seção "Pessoa jurídica" citada pelo manual. Abas e seções lidas ao vivo na tela: (nenhuma → **mantido** (agora: passo 2, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
* **Cura reaproveitada (passo 1):** "Firmas > Cadastro > Pessoa jurídica ou Notas > Cadastro > Pessoa jurídica" → "Administração > Cadastro de Pessoas Jurídicas" — reconfirmada ao vivo nesta execução (medida de novo pelo próprio motor, sem depender da dica)
