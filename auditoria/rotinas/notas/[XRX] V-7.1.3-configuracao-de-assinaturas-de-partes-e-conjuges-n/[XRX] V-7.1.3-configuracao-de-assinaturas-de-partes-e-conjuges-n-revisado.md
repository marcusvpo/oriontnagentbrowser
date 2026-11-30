---
id: V-7.1.3
titulo: 'Configuração de Assinaturas de Partes e Cônjuges no Protocolo de Notas'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-1'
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
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwylvjbibhvu5w-18] | x=503, y=67, 183x21'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 2 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.

#### Descrição:
Procedimento para parametrização das assinaturas de outorgantes, outorgados, intervenientes, anuentes e seus respectivos cônjuges na aba de partes do protocolo. Esta configuração é fundamental para que o **ORION TN** monte automaticamente os nomes, qualificações, modalidades de subscrição (presencial, a rogo ou eletrônica) e os respectivos traços de assinatura nas prévias, no livro e no traslado.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.19 (Criar Protocolo de Nota).
2. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo).
3. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo).
4. Com o protocolo aberto, reexecutar a auditoria da rotina V-7.1.3.

* **Rotinas pré-requisito (executar antes):** **D-3.19**, **D-3.23**, **D-3.22**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o protocolo em andamento através do menu **Notas > Protocolo** e clique no botão de edição.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Protocolo"**, porém na versão atual do Orion TN a tela fica em **"Notas > Protocolos"** (confiança: 88% — Equivalência de folha: "Protocolo" ≡ "Protocolos" (mesma chave de folha sob "Notas")). O texto do manual não foi alterado.
2. Clique na aba **Partes** para visualizar a listagem de todas as pessoas físicas e jurídicas vinculadas ao ato.
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Partes] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. Para cada parte cadastrada, localize o campo de controle de assinatura e defina a modalidade aplicável:
   * **Assina Presencialmente:** Marque esta opção caso a parte compareça fisicamente ao cartório para assinar no livro físico.
   * **Assina Eletronicamente:** Marque esta opção caso a assinatura seja colhida de forma digital via e-Notariado / certificado digital ICP-Brasil.
   * **Assina a Rogo:** Marque esta opção em casos de impossibilidade física ou analfabetismo, vinculando o respectivo assinante a rogo e as testemunhas conforme as normas da Corregedoria.
4. Se a parte cadastrada for casada ou mantiver união estável, localize o agrupamento de informações do cônjuge identificado pelo ícone de **Coração** (**Cônjuge**).
5. No cadastro do cônjuge, configure:
   * **Assina:** Marque a caixa de seleção indicando se o cônjuge subscreverá o ato.
   * **Modalidade de Assinatura:** Selecione **Presencialmente** ou **Eletronicamente**.
   * **Participação do Cônjuge:** Selecione a natureza jurídica da participação (**Transmitindo**, **Adquirindo**, **Anuindo** ou **Nenhuma**).
6. Repita a conferência para todas as partes e cônjuges envolvidos no negócio.
7. Clique no botão **Salvar** do protocolo para gravar as definições de assinatura.

* **Assina Presencialmente: Marque esta opção caso a parte compareça fisicamente ao cartório para assinar no livro físico.**
* **Assina Eletronicamente: Marque esta opção caso a assinatura seja colhida de forma digital via e-Notariado / certificado digital ICP-Brasil.**
* **Assina a Rogo: Marque esta opção em casos de impossibilidade física ou analfabetismo, vinculando o respectivo assinante a rogo e as testemunhas conforme as normas da Corregedoria.**
* **Assina: Marque a caixa de seleção indicando se o cônjuge subscreverá o ato.**
* **Modalidade de Assinatura: Selecione **Presencialmente** ou **Eletronicamente**.**
* **Participação do Cônjuge: Selecione a natureza jurídica da participação (**Transmitindo**, **Adquirindo**, **Anuindo** ou **Nenhuma**).**
* **Observação: As alterações realizadas nas assinaturas e participações das partes e cônjuges só serão refletidas nas visualizações prévias e nas versões de impressão do livro e do traslado após o salvamento formal do protocolo.**
* **Dica / Caso Real do 0800: Para falhas em leitores biométricos (Futronic/SecuGen), reinicie o processo do **IntegradorSPCM** na bandeja do Windows e certifique-se de conectar o cabo em portas USB 3.0 diretas.**
