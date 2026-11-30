---
id: C-MINUTA-04
titulo: 'Criação e Parametrização de Modelos Dinâmicos de Minutas com Variáveis de Sistema'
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
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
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
        passo: 1
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho "Configurações > Modelos de Minutas > Cadastro de Modelos" não existe na árvore de navegação real do Orion TN. O menu **Configurações** existe na barra de navegação e contém: "Dados do cartório", "Modelos de impre'
      bloqueio_atual:
        passo: 1
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T03:16:41.033Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: []
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: []
    pistas_mapa_rotas:
      - alvo: 'Cadastro de Modelos'
        menu: 'Configurações > Modelos de impressão > Enquadramento COAF'
        rota: '#/modeloComunicacao'
        encontrado_em: 'section'
        rotulo_real: 'Modelos'
      - alvo: 'Cadastro de Modelos'
        menu: 'Configurações > Modelos de impressão > Listagens diversas'
        rota: '#/modelo'
        encontrado_em: 'section'
        rotulo_real: 'Modelos'
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho "Configurações > Modelos de Minutas > Cadastro de Modelos" não existe na árvore de navegação real do Orion TN. O menu **Configurações** existe na barra de navegação e contém: "Dados do cartório", "Modelos de impressão", "Tabela de custas", "Cadastros auxiliares", "Perfis e permissões de acesso", "Usuários", "Parametrizações"; "Modelos de Minutas" não está entre eles. Item de nome igual ou parecido em outra rota (apenas pista, não validado como equivalente): "Configurações > Modelos de impressão > Enquadramento COAF (seção: Modelos)"; "Configurações > Modelos de impressão > Listagens diversas (seção: Modelos)". Semântica fechada sobre o catálogo canônico (Camada 3, ADR-037): SEM_EQUIVALENTE_NA_ARVORE — melhor candidato "Configurações > Parametrizações" com 0.75 (limiar 0.7) e margem 0.1 (mínimo 0.12): sem destino inequívoco; candidatos mais próximos: "Configurações > Parametrizações (0.75)"; "Configurações > Cadastros auxiliares > Natureza (0.65)"; "Configurações > Modelos de impressão > Configuração de impressão (0.367)". Nenhum campo de texto nem a barra de pesquisa global (CTRL + B) foi usado como substituto. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Cadastro de Modelos" aparece em **Configurações > Modelos de impressão > Enquadramento COAF** (#/modeloComunicacao, seção **Modelos**); "Cadastro de Modelos" aparece em **Configurações > Modelos de impressão > Listagens diversas** (#/modelo, seção **Modelos**).
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Os modelos dinâmicos padronizam a redação dos atos e aceleram a lavratura, permitindo que os metadados do protocolo sejam inseridos no texto em tempo de execução sem digitação repetitiva.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Configurações > Modelos de Minutas > Cadastro de Modelos**.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Caminho de menu não encontrado na árvore de navegação real: Configurações > Modelos de Minutas > Cadastro de Modelos
2. Clique no botão **Novo Modelo**, informe o título (ex.: **Escritura Padrão de Compra e Venda - Urbana**) e vincule à respectiva natureza jurídica.
3. No editor de modelos, redija a estrutura jurídica padrão da escritura.
4. Nos locais das informações variáveis, clique no botão **Inserir Variável** na barra de ferramentas:
5. Insira as tags de partes (ex.: `<<QUALIFICACAO_COMPLETA_OUTORGANTES>>`).
6. Insira as tags de bens (ex.: `<<DESCRICAO_COMPLETA_IMOVEIS>>`, `<<VALOR_NEGOCIO_EXTENSO>>`).
7. Clique no botão **Gravar Modelo**.
8. Abra um protocolo daquela natureza e comprove que o modelo é sugerido automaticamente para carregamento na aba Minuta.

* **Eficiência: Utilize modelos estruturados para garantir que cláusulas obrigatórias de combate à lavagem de dinheiro (Provimento 88) constem em todas as escrituras.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo 1 — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho "Configurações > Modelos de Minutas > Cadastro de Modelos" não existe na árvore de navegação real do Orion TN. O menu **Configurações** existe na barra de navegação e contém: "Dados do cartório", "Modelos de impre → **mantido** (agora: passo 1, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
