---
id: C-GERAL-02
titulo: 'Preenchimento e Validação de Qualificações Fiscais Obrigatórias no ITCMD para Transmissão'
modulo: geral
secao: C
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.19', 'D-3.23', 'D-3.22']
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Partes']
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
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwzgcr8scgnisu-18] | x=503, y=67, 183x21'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 2 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.

#### Descrição:
A comunicação de atos notariais para a SEFAZ exige uma tipificação fiscal específica para cada participante do ato, a qual difere dos papéis notariais tradicionais de outorgante e outorgado. É imperativo que cada pessoa física ou jurídica participante tenha o campo "Papel Fiscal ITCMD" devidamente atribuído (Doador, Donatário, De Cujus, Herdeiro, Meeiro ou Cessionário).

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.19 (Criar Protocolo de Nota).
2. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo).
3. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo).
4. Com o protocolo aberto, reexecutar a auditoria da rotina C-GERAL-02.

* **Rotinas pré-requisito (executar antes):** **D-3.19**, **D-3.23**, **D-3.22**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No Orion TN, abra o protocolo afetado no menu **Notas** > **Protocolo**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Protocolo"**, porém na versão atual do Orion TN a tela fica em **"Notas > Protocolos"** (confiança: 88% — Equivalência de folha: "Protocolo" ≡ "Protocolos" (mesma chave de folha sob "Notas")). O texto do manual não foi alterado.
2. Acesse a aba **Partes** da escritura.
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Partes] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. Selecione a primeira parte listada e clique no botão **Editar / Alterar**.
4. Na seção **Dados Fiscais / SEFAZ**, localize o campo **Qualificação Fiscal ITCMD** e selecione o papel correspondente (ex: para quem transmite o bem: *Doador*; para quem recebe: *Donatário*).
5. Verifique se os dados complementares indispensáveis estão preenchidos: **CPF regular**, **Estado Civil**, **Profissão** e **Endereço Completo com CEP válido**.
6. Repita o mesmo procedimento para todas as partes envolvidas no ato.
7. Na aba **Bens**, confirme se o valor venal de referência da municipalidade e a base de cálculo declarada foram inseridos sem caracteres alfanuméricos estranhos.
8. Clique em **Salvar Protocolo** e proceda à retransmissão no menu **Comunicações** > **SEFAZ**.

* **Dica: Nos atos de inventário e partilha, o *De Cujus* deve constar obrigatoriamente no cadastro com a data exata do falecimento preenchida para o correto cálculo dos acréscimos moratórios pela SEFAZ.**
