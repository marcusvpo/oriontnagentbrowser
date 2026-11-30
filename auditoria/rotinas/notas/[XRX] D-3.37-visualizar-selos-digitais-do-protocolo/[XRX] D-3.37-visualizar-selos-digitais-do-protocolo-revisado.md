---
id: D-3.37
titulo: 'Visualizar Selos Digitais do Protocolo'
modulo: notas
secao: D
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
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Selos Digitais']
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
> **Motivo Técnico:** O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 1 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.

#### Descrição:
Esta tela reúne todos os selos digitais de fiscalização aplicados ao ato notarial (selo principal da escritura, selos de traslados, certidões anexas e comunicações). Exibe o código alfanumérico, código de segurança, data de geração, status de envio e link do portal do TJ.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.19 (Criar Protocolo de Nota).
2. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo).
3. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo).
4. Com o protocolo aberto, reexecutar a auditoria da rotina D-3.37.

* **Rotinas pré-requisito (executar antes):** **D-3.19**, **D-3.23**, **D-3.22**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Abra o protocolo desejado e clique no card ou botão **Selos Digitais**.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Selos Digitais] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Analise a listagem discriminada contendo:
   * **Tipo de Selo** (Ato Notarial, Traslado ou Certidão)
   * **Código do Selo** e **Código de Segurança**
   * **Data e Hora da Geração**
   * **Status no TJ** (Comunicado, Aguardando Envio ou Rejeitado).
3. Clique sobre qualquer selo para inspecionar o espelho da transmissão XML ou visualizar o QR Code.
4. Caso conste status pendente, clique no botão **Forçar Comunicação Imediata**.

* **Tipo de Selo** (Ato Notarial, Traslado ou Certidão)
   * **Código do Selo** e **Código de Segurança**
   * **Data e Hora da Geração**
   * **Status no TJ** (Comunicado, Aguardando Envio ou Rejeitado).
3. Clique sobre qualquer selo para inspecionar o espelho da transmissão XML ou visualizar o QR Code.
4. Caso conste status pendente, clique no botão **Forçar Comunicação Imediata**.

* **Observação: O QR Code impresso no documento permite que qualquer cidadão confira a autenticidade do ato apontando a câmera do celular.**
* **Dica / Caso Real do 0800: Ao realizar a carga de selos ou papéis no **Orion Estoque**, confira sempre os dígitos verificadores e a série física antes de confirmar para evitar desalinhamento na sequência mecânica de lavratura.**
