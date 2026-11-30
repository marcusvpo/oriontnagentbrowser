---
id: D-3.24
titulo: 'Duplicar Protocolo'
modulo: notas
secao: D
auditoria_ui:
  data_execucao: '2026-11-30'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Consultas > Consulta Avançada de Protocolos'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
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
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por semântica fechada sobre o catálogo (Camada 3) ("Notas > Consultas > Consulta Avançada de Protocolos" -> "Notas > Consultas > Protocolos" (#/protocolo)) não contém "Duplicar Protocolo", "Partes", "Imóvei'
      bloqueio_atual:
        passo: 1
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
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
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por semântica fechada sobre o catálogo (Camada 3) ("Notas > Consultas > Consulta Avançada de Protocolos" -> "Notas > Consultas > Protocolos" (#/protocolo)) não contém "Duplicar Protocolo", "Partes", "Imóvei'
      bloqueio_atual:
        passo: 1
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-30T20:40:10.979Z'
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
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por semântica fechada sobre o catálogo (Camada 3) ("Notas > Consultas > Consulta Avançada de Protocolos" -> "Notas > Consultas > Protocolos" (#/protocolo)) não contém "Duplicar Protocolo", "Imóveis", "Minuta", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Protocolo", "Período de recepção", "Mês de recepção", "Escrevente", "Escrevente assinante (Substituto):", "Auxiliar do escrevente", "Espécie", "Natureza", "Mais filtros", "Filtrar", "Limpar", "Imprimir", "Nº Recibo", "Livro". Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
A duplicação de protocolo permite replicar integralmente os dados de qualificação de partes, descrições imobiliárias e modelos de minuta de um ato notarial já existente para um novo protocolo. Essa rotina gera um novo número oficial sem copiar dados financeiros ou selos.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse **Notas > Consultas > Consulta Avançada de Protocolos** e abra o protocolo base.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Notas > Consultas > Consulta Avançada de Protocolos"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Cura de navegação descartada pela coerência pós-pouso: A tela alcançada por semântica fechada sobre o catálogo (Camada 3) ("Notas > Consultas > Consulta Avançada de Protocolos" -> "Notas > Consultas > Protocolos" (#/protocolo)) não contém "Duplicar Protocolo", "Imóveis", "Minuta", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Protocolo", "Período de recepção", "Mês de recepção", "Escrevente", "Escrevente assinante (Substituto):", "Auxiliar do escrevente", "Espécie", "Natureza", "Mais filtros", "Filtrar", "Limpar", "Imprimir", "Nº Recibo", "Livro".
2. Na barra superior de comandos, clique no botão **Duplicar Protocolo**.
3. Uma tela de confirmação será exibida; selecione o que deseja reaproveitar (**Partes**, **Imóveis** e/ou **Minuta**).
4. Clique em **Confirmar Duplicação**.
5. O sistema gerará um novo protocolo com numeração sequencial própria contendo todos os dados selecionados.
6. Faça as alterações pontuais necessárias no novo protocolo e clique em **Salvar**.

* **Importante: A rotina cria um processo novo e independente; selos consumidos, recibos e movimentações de caixa do protocolo original NÃO são transferidos.**
* **Dica / Caso Real do 0800: Para falhas em leitores biométricos (Futronic/SecuGen), reinicie o processo do **IntegradorSPCM** na bandeja do Windows e certifique-se de conectar o cabo em portas USB 3.0 diretas.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo não registrado — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por semântica fechada sobre o catálogo (Camada 3) ("Notas > Consultas > Consulta Avançada de Protocolos" -> "Notas > Consultas > Protocolos" (#/protocolo)) não contém "Duplicar Protocolo", "Partes", "Imóvei → **mantido** (agora: passo 1, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
