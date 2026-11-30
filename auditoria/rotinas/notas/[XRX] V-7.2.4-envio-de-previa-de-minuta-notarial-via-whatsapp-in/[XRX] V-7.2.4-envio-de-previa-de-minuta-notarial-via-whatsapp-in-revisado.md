---
id: V-7.2.4
titulo: 'Envio de Prévia de Minuta Notarial via WhatsApp Integrado'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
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
      alvos_ausentes: ['Editor', 'Protocolo', 'Enviar Prévia via WhatsApp']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 2 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.

#### Descrição:
A ferramenta de Envio de Prévia via WhatsApp do Orion TN 6.0 permite ao escrevente compartilhar o PDF gerado da minuta (com marca d'água de proteção) diretamente da interface do protocolo ou do Orion Editor para os telefones das partes qualificadas. O recurso anexa o documento automaticamente e carrega mensagem contextualizada para conferência prévia dos termos do ato.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.19 (Criar Protocolo de Nota).
2. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo).
3. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo).
4. Com o protocolo aberto, reexecutar a auditoria da rotina V-7.2.4.

* **Rotinas pré-requisito (executar antes):** **D-3.19**, **D-3.23**, **D-3.22**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No módulo **Notas**, abra o protocolo da escritura ou procuração e certifique-se de que a minuta preliminar foi salva.
   [aqui vai a print "passo-01.png"]
2. Na barra de ferramentas do **Editor** ou no cabeçalho do **Protocolo**, clique no botão **Enviar Prévia via WhatsApp** (ou ícone do WhatsApp com anexo de minuta).
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Editor, Protocolo, Enviar Prévia via WhatsApp] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. Na janela de disparo, marque as partes ou advogados cadastrados que devem receber o documento (é possível selecionar múltiplos destinatários simultâneos).
4. O sistema gera a prévia em PDF com a chancela diagonal "PRÉVIA" e anexa o arquivo automaticamente na mensagem.
5. Personalize o template de mensagem, se desejar, incluindo o prazo solicitado para conferência ou instruções para agendamento de assinatura.
6. Clique em **Enviar** para efetuar a transmissão; o protocolo gravará automaticamente uma ocorrência na linha do tempo comprovando o compartilhamento da prévia.

* **Observação: O documento enviado via WhatsApp preserva a formatação notarial e a marca d'água de segurança, assegurando que o rascunho não seja adulterado ou usado como traslado.**
* **Importante: Caso o cliente solicite alterações na minuta após a leitura no WhatsApp, faça os ajustes no Orion Editor, salve uma nova versão e realize novo disparo clicando no mesmo botão.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**
