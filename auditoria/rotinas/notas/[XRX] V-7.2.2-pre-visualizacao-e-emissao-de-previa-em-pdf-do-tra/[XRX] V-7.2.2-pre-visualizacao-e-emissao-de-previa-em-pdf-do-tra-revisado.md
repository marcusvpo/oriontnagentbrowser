---
id: V-7.2.2
titulo: 'Pré-visualização e Emissão de Prévia em PDF do Traslado Notarial'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-2'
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
      alvos_ausentes: ['Minuta', 'Canetinha']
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
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwyly9815de0u8-18] | x=503, y=67, 183x21'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 2 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.

#### Descrição:
Procedimento para geração da visualização prévia do traslado notarial a partir da minuta em andamento no editor. A ferramenta permite ao escrevente auditar o cabeçalho próprio de traslado, o corpo do ato, as menções de encerramento e o número estimado de páginas antes da lavratura definitiva.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.19 (Criar Protocolo de Nota).
2. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo).
3. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo).
4. Com o protocolo aberto, reexecutar a auditoria da rotina V-7.2.2.

* **Rotinas pré-requisito (executar antes):** **D-3.19**, **D-3.23**, **D-3.22**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o protocolo do ato através do menu **Notas > Protocolo** e entre na aba **Editor**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Protocolo"**, porém na versão atual do Orion TN a tela fica em **"Notas > Protocolos"** (confiança: 88% — Equivalência de folha: "Protocolo" ≡ "Protocolos" (mesma chave de folha sob "Notas")). O texto do manual não foi alterado.
2. Na linha correspondente à **Minuta**, clique no ícone da **Canetinha** para carregar o editor de texto.
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Minuta, Canetinha] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. Na barra de ferramentas inferior do editor, localize e clique no botão **Pré-visualizar o Traslado** (segundo botão da barra inferior).
4. Na tela de pré-visualização do traslado exibida, examine os elementos gerados:
   * **Cabeçalho de Traslado:** Visualização da fórmula de abertura de traslado personalizada para o cartório.
   * **Identificadores em Vermelho:** Parâmetros dependentes da lavratura final (como número do livro, folha, data definitiva, **Selo Digital** e **QR Code**) serão exibidos na cor vermelha, indicando pendência de emissão de recibo.
   * **Finalizações e Assinaturas:** Estrutura de encerramento do traslado com menção aos subscritores e às partes.
5. Caso necessite fornecer o documento para leitura das partes, clique em **Baixar** para salvar ou abrir o arquivo em PDF com a respectiva marca-d'água de prévia.
6. Feche a tela de pré-visualização do traslado.

* **Cabeçalho de Traslado: Visualização da fórmula de abertura de traslado personalizada para o cartório.**
* **Identificadores em Vermelho: Parâmetros dependentes da lavratura final (como número do livro, folha, data definitiva, **Selo Digital** e **QR Code**) serão exibidos na cor vermelha, indicando pendência de emissão de recibo.**
* **Finalizações e Assinaturas: Estrutura de encerramento do traslado com menção aos subscritores e às partes.**
* **Observação: Da mesma forma que ocorre na prévia do livro, nenhuma modificação realizada sobre a tela de prévia do traslado será armazenada. Todo e qualquer ajuste no teor das declarações deve ser aplicado exclusivamente no editor da **Minuta**, salvando a alteração pelo botão **Concluir**.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**
