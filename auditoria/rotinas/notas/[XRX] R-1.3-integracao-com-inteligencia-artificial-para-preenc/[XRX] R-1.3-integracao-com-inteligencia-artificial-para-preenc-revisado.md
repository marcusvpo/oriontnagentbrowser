---
id: R-1.3
titulo: 'Integração com Inteligência Artificial para Preenchimento de Partes e Atos Notariais'
modulo: notas
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-3'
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
      alvos_ausentes: ['Notas', 'Protocolos', 'Novo Protocolo']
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
A ferramenta de Inteligência Artificial do Orion TN 6.0 processa lotes de documentos de identificação (CNH, RG, certidões) através de motores avançados (OpenAI e Google Gemini), estruturando automaticamente a qualificação das partes. Além de extrair dados cadastrais e vínculos familiares, o sistema realiza checagem síncrona na Receita Federal e sinaliza Pessoas Expostas Politicamente (PEP) para conformidade com o COAF.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.19 (Criar Protocolo de Nota).
2. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo).
3. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo).
4. Com o protocolo aberto, reexecutar a auditoria da rotina R-1.3.

* **Rotinas pré-requisito (executar antes):** **D-3.19**, **D-3.23**, **D-3.22**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No módulo **Notas**, acesse a aba **Protocolos** e abra o protocolo desejado ou clique em **Novo Protocolo**.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Notas, Protocolos, Novo Protocolo] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Na aba **Partes**, localize o painel de participantes e clique no botão **Preencher com IA** (ou ícone de Inteligência Artificial).
3. Na janela de upload, clique em **Selecionar Arquivos** ou arraste múltiplos documentos digitalizados simultaneamente (como CNH, RG e certidão de casamento em PDF ou imagem) e confirme em **Processar com IA**.
4. Após o processamento dos motores cognitivos, selecione a opção desejada na caixa de diálogo: clique em **Manter e Complementar** (para preservar dados já digitados e preencher lacunas) ou **Sobrescrever Todos os Dados** (para aplicar integralmente a leitura da IA).
5. Verifique a qualificação importada, o status de regularidade do CPF validado junto à **Receita Federal** e os alertas de compliance (**PEP / COAF**), clicando em **Salvar Partes** para concluir.

* **Observação: O sistema identifica automaticamente o estado civil e associa o cônjuge como anuente ou interveniente caso uma certidão de casamento seja incluída no lote processado.**
* **Importante: Sempre revise os campos essenciais para emissão de certidões e transmissões fiscais (como profissão, regime de bens e data de casamento) antes da lavratura final da escritura.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**
