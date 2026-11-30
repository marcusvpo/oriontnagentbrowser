---
id: V-3.4.5
titulo: 'Cópia de Selo Digital, QR Code e Consulta Pública de Validação no TJ'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['V-3.1.1']
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Lavrado']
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
> **Motivo Técnico:** No passo 1, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: V-3.1.1 — Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo.

#### Descrição:
Demonstra como utilizar as ferramentas de cópia rápida do Selo Digital e QR Code do protocolo finalizado para inclusão no encerramento de escrituras e traslados confeccionados em editores de texto externos (como Microsoft Word ou LibreOffice), além de verificar a transmissão através da consulta pública oficial do Tribunal de Justiça.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina V-3.1.1 (Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo) para criar o registro necessário.
2. Reexecutar a auditoria da rotina V-3.4.5.

* **Rotinas pré-requisito (executar antes):** **V-3.1.1**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o protocolo com o recibo e selo já gerados (status **Lavrado**).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Lavrado] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Para copiar apenas o número do Selo Digital:
   * Localize o campo do Selo e clique no botão **Copiar Selo**.
   * O botão ficará destacado em **verde**, confirmando que o código alfanumérico foi transferido para a área de transferência do computador.
   * Abra o seu editor externo (Word, LibreOffice, etc.) e pressione **Ctrl+V** no texto de encerramento da escritura.
3. Para copiar o Selo e o QR Code em conjunto (para traslados externos):
   * Clique no botão dedicado de **Copiar QR Code e Selo**.
   * Cole o conjunto diretamente no documento de traslado no seu editor.
4. Para visualizar ou validar o ato no portal do órgão fiscalizador:
   * Clique no botão de **Visualização do QR Code**.
   * Na tela suspensa, você poderá:
   * Clicar em **Copiar QR Code** (imagem);
   * Clicar em **Copiar URL** (link de validação digital);
   * Clicar no botão **Consulta Pública no TJ** para abrir diretamente no navegador a página oficial do **Tribunal de Justiça** com todos os dados do ato notarial transmitido.

* **Observação: A abertura da consulta pública no portal do TJ confirma em tempo real que o ato notarial foi recepcionado e validado com sucesso pelos servidores do Tribunal.**
* **Dica / Caso Real do 0800: Ao realizar a carga de selos ou papéis no **Orion Estoque**, confira sempre os dígitos verificadores e a série física antes de confirmar para evitar desalinhamento na sequência mecânica de lavratura.**
