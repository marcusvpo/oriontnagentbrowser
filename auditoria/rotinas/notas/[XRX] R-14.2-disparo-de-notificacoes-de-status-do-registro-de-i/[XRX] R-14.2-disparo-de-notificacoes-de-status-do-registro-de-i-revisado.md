---
id: R-14.2
titulo: 'Disparo de Notificações de Status do Registro de Imóveis via WhatsApp'
modulo: notas
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['V-5.1.5']
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 1, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Não há nenhum registro carregado na tela."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: V-5.1.5 — Inclusão de Múltiplos Imóveis, Exclusão e Clonagem de Imóveis no Protocolo.

#### Descrição:
O recurso de mensageria integrada do Orion TN 6.0 permite disparar comunicados automatizados via WhatsApp aos participantes da escritura sobre cada avanço da tramitação no Cartório de Registro de Imóveis. O escrevente utiliza templates validados pela serventia com variáveis dinâmicas de número de prenotação, resumo de exigências e confirmação de registro concluído.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina V-5.1.5 (Inclusão de Múltiplos Imóveis, Exclusão e Clonagem de Imóveis no Protocolo) para criar o registro necessário.
2. Reexecutar a auditoria da rotina R-14.2.

* **Rotinas pré-requisito (executar antes):** **V-5.1.5**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No módulo **Notas**, acesse a tela **Escrituras para Registro** (ou abra o protocolo da escritura correspondente).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Notas"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não há nenhum registro carregado na tela."; grade vazia ().
   > [!WARNING] **Bloqueio de auditoria neste passo:** Cura de navegação descartada pela coerência pós-pouso: A tela alcançada por semântica fechada sobre o catálogo (Camada 3) ("Notas" -> "Notas > Consultas > Protocolos" (#/protocolo)) não contém "Protocolado no RI", "Devolvido com Exigência", "Registrado", "Notificar via WhatsApp", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Protocolo", "Período de recepção", "Mês de recepção", "Escrevente", "Escrevente assinante (Substituto):", "Auxiliar do escrevente", "Espécie", "Natureza", "Mais filtros", "Filtrar", "Limpar", "Imprimir", "Nº Recibo", "Livro".
2. Localize o ato cuja etapa de tramitação no RI foi atualizada (exemplo: **Protocolado no RI**, **Devolvido com Exigência** ou **Registrado**).
3. Na linha do registro ou no menu de ações, clique no ícone **Notificar via WhatsApp** (ícone verde de mensageria).
4. Na tela de disparo, selecione o destinatário desejado entre os contatos vinculados (adquirente, transmitente, advogado ou corretor cadastrado).
5. O sistema preencherá automaticamente o modelo com as variáveis do ato (nome da parte, número da escritura, livro/folha, número de protocolo/prenotação no RI e teor da exigência/conclusão).
6. Revise o texto na tela de conferência e clique em **Enviar Mensagem** para realizar o disparo instantâneo.

* **Observação: O histórico de todos os disparos, com data, horário de envio, telefone de destino e status de entrega, fica arquivado na linha do tempo de andamentos do protocolo.**
* **Importante: A integração utiliza conexões homologadas (API Meta / Z-API), garantindo conformidade com a LGPD e prevenindo o bloqueio do número institucional do cartório.**
* **Dica / Caso Real do 0800: Evite o uso de aspas duplas, apóstrofos e quebras de linha manuais em campos de observações para comunicações com SISCOAF e CENSEC, prevenindo rejeições de schema XML.**
