---
id: R-37.1
titulo: 'Integração Cartflow: Conferência, Aprovação e Apontamento de Pendências de Documentos no Protocolo'
modulo: comunicacao
secao: R
auditoria_ui:
  data_execucao: '2026-11-30'
  status: dependencia_dados_banco
  review_tags: ['DDD']
  carga: read_only
  worker_id: 'worker-4'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência de Dados no Banco de Homologação (Grade Vazia)'
  contexto_pressuposto:
    entidade: 'protocolo'
    passo: 2
    aberto: true
    listagem: '#/protocolo'
    acao_linha: 'alterar'
    rota: '#/protocolo/alterar/2085'
    motivo: 'protocolo existente aberto em leitura a partir de Notas > Consultas > Protocolos (escrevente "Erik Marques" + Mês de recepção = "Outubro"; grade sem linhas ao abrir a tela; após acionar "Filtrar" a grade passou a ter 2 linha(s) (nada foi gravado); ação "alterar"); nada foi gravado'
  prints_geradas: 4
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Visualizar']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 2
        alvo_documentado: 'Documentos / Anexos'
        elemento_real: 'Anexos'
        camada: llm_a11y_fallback
        confianca: 0.95
        texto_alterado: false
        evidencia: 'dom-measured | text:anexos | x=639, y=104, 36x16'
  historico_reauditoria:
    - data: '2026-11-30'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'dependencia_dados_banco'
      tags_atuais: ['DDD']
      bloqueio_superado: false
      bloqueio_anterior:
        passo: 4
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 4 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.'
      bloqueio_atual:
        passo: 3
        tipo: 'Dependência de Dados no Banco de Homologação (Grade Vazia)'
      curas_reaproveitadas:
        - passo: 2
          alvo: 'Documentos / Anexos'
          real: 'Configurações > Cadastros auxiliares > Tipo de documento'
          confirmada_ao_vivo: false
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([DDD]):**  
> A auditoria automática foi interrompida: **Dependência de Dados no Banco de Homologação (Grade Vazia)**.
>
> **Motivo Técnico:** No passo 3, a validação não pôde prosseguir: grade com 5 coluna(s) visível(is) (Arquivo, Tipo, Envia signo?, Envia RI?, Tamanho) e 0 linhas de dados. Não existe botão Adicionar/Novo na tela. Nenhuma rotina do KB cria esses registros.

#### Descrição:
Esta rotina orienta a gestão documental interna no Orion TN 6.0 para conferência dos arquivos recebidos pelo Cartflow, funcionando como um repositório GED nativo atrelado ao número do protocolo. O escrevente realiza a conferência em tela, aprova documentos válidos ou sinaliza pendências com justificativa padronizada, notificando o usuário automaticamente para regularização.

#### Roteiro Técnico para Execução Manual:
1. Equipe de Produtos: popular o banco de homologação com ao menos um registro nesta tela.
2. Reexecutar a auditoria da rotina R-37.1.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No módulo **Notas**, acesse a aba **Protocolos** e abra o protocolo originado ou associado ao pedido do Cartflow.
   [aqui vai a print "passo-01.png"]
   [aqui vai a print "passo-01-b.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Protocolos**
2. Acesse a aba **Documentos / Anexos** para visualizar a árvore de arquivos categorizados pelo checklist (Identificação, Estado Civil, Imóvel, Certidões Fiscais).
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, llm_a11y_fallback):** O manual cita **"Documentos / Anexos"**, porém na tela atual do Orion TN o elemento se chama **"Anexos"** (confiança: 95% — Aba Anexos corresponde diretamente a Documentos / Anexos entre as abas da tela). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Arquivo, Tipo, Envia signo?, Envia RI?, Tamanho).
3. Clique no ícone de **Visualizar** sobre o arquivo para abrir o visualizador de alta resolução integrado em tela (com recursos de zoom, rotação e navegação de páginas).
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Arquivo, Tipo, Envia signo?, Envia RI?, Tamanho).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Visualizar] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
4. Estando o documento correto e com data de emissão válida, clique no botão **Aprovar Documento**; o arquivo receberá o selo verde de aprovação com identificação do escrevente.
5. Se o documento estiver ilegível, vencido ou incompleto, clique no botão **Sinalizar Pendência**, selecione o motivo da recusa no menu suspenso (ex: `Certidão com validade expirada` ou `Documento ilegível/cortado`) e insira a instrução corretiva para a parte.
6. Ao confirmar a pendência, o Cartflow disparará automaticamente uma mensagem no WhatsApp do cliente informando o motivo e enviando o link direto para reenvio exclusivo do arquivo pendente.

* **Observação: O Orion TN possui GED nativo integrado, o que significa que todos os documentos aprovados ficam perenemente anexados ao protocolo, consultáveis por partes, livro, folha ou CPF a qualquer tempo, sem requerer digitalização paralela externa.**
* **Importante: Caso você aprove um documento por equívoco, basta clicar no botão **Remover Aprovação** para estornar o status e apontar a pendência necessária antes de lavrar o ato.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [DDD] dependencia_dados_banco
* **Bloqueio anterior:** passo 4 — Dependência Cruzada de Rotina: O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 4 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo. → **mantido** (agora: passo 3, Dependência de Dados no Banco de Homologação (Grade Vazia))
* **Cura reaproveitada (passo 2):** "Documentos / Anexos" → "Configurações > Cadastros auxiliares > Tipo de documento" — não reconfirmada nesta execução (a dica não foi usada)
