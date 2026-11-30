---
id: R-12.0
titulo: 'Comunicação de Protocolos de Notas para o COAF (SISCOAF)'
modulo: notas
secao: R
auditoria_ui:
  data_execucao: '2026-11-30'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-4'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['M-39.0', 'D-3.19', 'D-3.23']
  prints_geradas: 5
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 5
      alvos_ausentes: ['Interrogação (?)']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 2
        alvo_documentado: 'Número do Protocolo'
        elemento_real: 'Protocolo'
        camada: a11y_fuzzy_match
        confianca: 0.82
        texto_alterado: false
        evidencia: 'dom-measured | text:protocolo | x=491, y=94, 164x40'
  historico_reauditoria:
    - data: '2026-11-30'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: false
      bloqueio_anterior:
        passo: 5
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'No passo 5, a tela está sem dados (grade com 8 coluna(s) visível(is) (Protocolo, Natureza, Data de lavratura, Data comunicação, Data cancelamento, Nº Ocorrência) e 0 linhas de dados; controles inativos: "Filtrar" (Período de pesquisa inválido), "Comunicar" (Não há protocolos para comunicar); pré-fil'
      bloqueio_atual:
        passo: 5
        tipo: 'Dependência Cruzada de Rotina'
      curas_reaproveitadas:
        - passo: 2
          alvo: 'Número do Protocolo'
          real: 'Protocolo'
          confirmada_ao_vivo: true
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 5, a tela está sem dados (grade com 8 coluna(s) visível(is) (Protocolo, Natureza, Data de lavratura, Data comunicação, Data cancelamento, Nº Ocorrência) e 0 linhas de dados; mensagem da tela: "Não existem protocolo cadastrados."; controles inativos: "Filtrar" (Período de pesquisa inválido), "Comunicar" (Não há protocolos para comunicar); pré-filtro automático tentado antes de declarar a grade vazia: o botão "Filtrar" está desabilitado ("Período de pesquisa inválido") mesmo com o filtro amplo; a grade permaneceu sem linhas). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: M-39.0 — Cadastrar Nova Situação de Protocolo; D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo.

#### Descrição:
Esta funcionalidade gerencia o cumprimento do Provimento CNJ nº 88/2019 e alterações, permitindo identificar protocolos que atingem os parâmetros de comunicação obrigatória e transmiti-los com segurança ao SISCOAF.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina M-39.0 (Cadastrar Nova Situação de Protocolo) para criar o registro necessário.
2. Executar antes a rotina D-3.19 (Criar Protocolo de Nota) para criar o registro necessário.
3. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina R-12.0.

* **Rotinas pré-requisito (executar antes):** **M-39.0**, **D-3.19**, **D-3.23**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o caminho: **Administração > Comunicações > COAF**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Comunicações** · (3) **COAF**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (Protocolo, Natureza, Data de lavratura, Data comunicação, Data cancelamento, Nº Ocorrência).
2. Defina os filtros de busca informando o **Período do Ato** ou o **Número do Protocolo** específico e clique em **Filtrar**.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Período do Ato** · (2) **Protocolo** · (3) **Filtrar**
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"Número do Protocolo"**, porém na tela atual do Orion TN o elemento se chama **"Protocolo"** (confiança: 82% — Rótulo visível na tela equivalente por inclusão de nome (82%)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (Protocolo, Natureza, Data de lavratura, Data comunicação, Data cancelamento, Nº Ocorrência).
3. Na listagem de atos exibida, confira os protocolos enquadrados e clique no botão **Comunicar**.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (Protocolo, Natureza, Data de lavratura, Data comunicação, Data cancelamento, Nº Ocorrência).
4. Acompanhe a barra de progresso do envio na tela:
   [aqui vai a print "passo-04.png"]
   > [!NOTE] As opções **Verde:**, **Vermelha:** não estavam visíveis na tela durante a auditoria (dependem de um registro selecionado na listagem). Print sem demarcação.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (Protocolo, Natureza, Data de lavratura, Data comunicação, Data cancelamento, Nº Ocorrência).
   * **Verde:** Comunicação aceita e processada com sucesso pelo SISCOAF.
   * **Vermelha:** Comunicação com erro ou rejeição de validação.
5. Em caso de status vermelho, clique sobre o ícone de **Interrogação (?)** na linha do protocolo para visualizar a mensagem detalhada da inconsistência e realizar a correção.
   [aqui vai a print "passo-05.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (Protocolo, Natureza, Data de lavratura, Data comunicação, Data cancelamento, Nº Ocorrência).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Interrogação (?)] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar

* **Verde: Comunicação aceita e processada com sucesso pelo SISCOAF.**
* **Vermelha: Comunicação com erro ou rejeição de validação.**
* **Importante: Verifique se as partes possuem qualificação cadastral completa (CPF/CNPJ, profissão e endereço) antes de disparar o envio.**
* **Dica / Caso Real do 0800: Evite o uso de aspas duplas, apóstrofos e quebras de linha manuais em campos de observações para comunicações com SISCOAF e CENSEC, prevenindo rejeições de schema XML.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [XRX] dependencia_cruzada_rotina
* **Bloqueio anterior:** passo 5 — Dependência Cruzada de Rotina: No passo 5, a tela está sem dados (grade com 8 coluna(s) visível(is) (Protocolo, Natureza, Data de lavratura, Data comunicação, Data cancelamento, Nº Ocorrência) e 0 linhas de dados; controles inativos: "Filtrar" (Período de pesquisa inválido), "Comunicar" (Não há protocolos para comunicar); pré-fil → **mantido** (agora: passo 5, Dependência Cruzada de Rotina)
* **Cura reaproveitada (passo 2):** "Número do Protocolo" → "Protocolo" — reconfirmada ao vivo nesta execução (medida de novo pelo próprio motor, sem depender da dica)
