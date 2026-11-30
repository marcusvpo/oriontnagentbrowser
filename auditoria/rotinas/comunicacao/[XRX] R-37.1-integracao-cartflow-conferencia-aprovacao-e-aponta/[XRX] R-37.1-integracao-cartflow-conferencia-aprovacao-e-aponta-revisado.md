---
id: R-37.1
titulo: 'Integração Cartflow: Conferência, Aprovação e Apontamento de Pendências de Documentos no Protocolo'
modulo: comunicacao
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.19', 'D-3.23', 'D-3.22']
  prints_geradas: 5
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 4
      alvos_ausentes: ['Aprovar Documento']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 2
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: tab
          rotulo: 'Notas de versão'
          deduzido_do_dom: false
          resultado: sem_efeito
        - tipo: tab
          rotulo: 'Sigilo e confidencialidade'
          deduzido_do_dom: false
          resultado: sem_efeito
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 2
        alvo_documentado: 'Documentos / Anexos'
        elemento_real: 'Configurações > Cadastros auxiliares > Tipo de documento'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwzg2znp8mx6r0-123] | x=659, y=441, 191x21'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 4 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.

#### Descrição:
Esta rotina orienta a gestão documental interna no Orion TN 6.0 para conferência dos arquivos recebidos pelo Cartflow, funcionando como um repositório GED nativo atrelado ao número do protocolo. O escrevente realiza a conferência em tela, aprova documentos válidos ou sinaliza pendências com justificativa padronizada, notificando o usuário automaticamente para regularização.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.19 (Criar Protocolo de Nota).
2. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo).
3. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo).
4. Com o protocolo aberto, reexecutar a auditoria da rotina R-37.1.

* **Rotinas pré-requisito (executar antes):** **D-3.19**, **D-3.23**, **D-3.22**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No módulo **Notas**, acesse a aba **Protocolos** e abra o protocolo originado ou associado ao pedido do Cartflow.
   [aqui vai a print "passo-01.png"]
   [aqui vai a print "passo-01-b.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Protocolos**
2. Acesse a aba **Documentos / Anexos** para visualizar a árvore de arquivos categorizados pelo checklist (Identificação, Estado Civil, Imóvel, Certidões Fiscais).
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Configurações** · (2) **Cadastros auxiliares** · (3) **Tipo de documento**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Documentos / Anexos"**, porém na versão atual do Orion TN a tela fica em **"Configurações > Cadastros auxiliares > Tipo de documento"** (confiança: 88% — Tela citada sem caminho (Camada 2, ADR-037): mesma chave de folha "Documentos / Anexos" ≡ "Configurações > Cadastros auxiliares > Tipo de documento" (catálogo canônico 06.05.02; candidato a confirmar na árvore lida ao vivo)). O texto do manual não foi alterado.
3. Clique no ícone de **Visualizar** sobre o arquivo para abrir o visualizador de alta resolução integrado em tela (com recursos de zoom, rotação e navegação de páginas).
   [aqui vai a print "passo-03.png"]
4. Estando o documento correto e com data de emissão válida, clique no botão **Aprovar Documento**; o arquivo receberá o selo verde de aprovação com identificação do escrevente.
   [aqui vai a print "passo-04.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Aprovar Documento] não localizado no DOM nem na Árvore de Acessibilidade, nem após 2 gatilho(s) revelador(es) seguro(s)
5. Se o documento estiver ilegível, vencido ou incompleto, clique no botão **Sinalizar Pendência**, selecione o motivo da recusa no menu suspenso (ex: `Certidão com validade expirada` ou `Documento ilegível/cortado`) e insira a instrução corretiva para a parte.
6. Ao confirmar a pendência, o Cartflow disparará automaticamente uma mensagem no WhatsApp do cliente informando o motivo e enviando o link direto para reenvio exclusivo do arquivo pendente.

* **Observação: O Orion TN possui GED nativo integrado, o que significa que todos os documentos aprovados ficam perenemente anexados ao protocolo, consultáveis por partes, livro, folha ou CPF a qualquer tempo, sem requerer digitalização paralela externa.**
* **Importante: Caso você aprove um documento por equívoco, basta clicar no botão **Remover Aprovação** para estornar o status e apontar a pendência necessária antes de lavrar o ato.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
