---
id: V-7.0.2
titulo: 'Geração de Minuta com Variáveis Dinâmicas de Gênero, Número e Papel de Cônjuge (Transmitente e Anuente)'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: read_only
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  contexto_pressuposto:
    entidade: 'protocolo'
    passo: 1
    aberto: true
    listagem: '#/protocolo'
    acao_linha: 'alterar'
    rota: '#/protocolo/alterar/2085'
    motivo: 'protocolo existente aberto em leitura a partir de Notas > Consultas > Protocolos (escrevente "Erik Marques" + Mês de recepção = "Outubro"; grade sem linhas ao abrir a tela; após acionar "Filtrar" a grade passou a ter 2 linha(s) (nada foi gravado); ação "alterar"); nada foi gravado'
  prints_geradas: 4
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 4
        alvo_documentado: 'Visualizar:'
        elemento_real: 'Consultar'
        camada: dom_synonym_heuristic
        confianca: 0.8
        texto_alterado: false
      - passo: 4
        alvo_documentado: 'Editar:'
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
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: false
      bloqueio_anterior:
        passo: 1
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita "Editor de Texto", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploraçã'
      bloqueio_atual:
        passo: 1
        tipo: 'Dependência Cruzada de Rotina'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
    - data: '2026-11-27'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'atualizacao_editorial'
      tags_atuais: ['ATT']
      bloqueio_superado: true
      bloqueio_anterior:
        passo: 1
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem l'
      bloqueio_atual:
        passo: 4
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 4
    capturado_em: '2026-11-27T17:17:24.838Z'
    rota: '#/protocolo/alterar/2085'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Protocolo - 1710 - Em andamento']
    abas: []
    campos:
      - rotulo: 'Livro'
        tipo: 'text'
      - rotulo: 'Folha inicial'
        tipo: 'text'
      - rotulo: 'Compl. Folha Inicial'
        tipo: 'text'
      - rotulo: 'Folha final'
        tipo: 'text'
      - rotulo: 'Compl. Folha Final'
        tipo: 'text'
      - rotulo: 'ckbToggleDadosProtocolo'
        tipo: 'checkbox'
      - rotulo: 'Protocolo'
        tipo: 'text'
      - rotulo: 'Data recepção'
        tipo: 'text'
      - rotulo: 'Status'
        tipo: 'text'
      - rotulo: 'Situação'
        tipo: 'select'
      - rotulo: 'Recibo'
        tipo: 'text'
      - rotulo: 'Data recibo'
        tipo: 'text'
      - rotulo: 'Data 1ª lavratura'
        tipo: 'text'
      - rotulo: 'Escrevente'
        tipo: 'select'
      - rotulo: 'Espécie'
        tipo: 'select'
      - rotulo: 'Natureza'
        tipo: 'select'
      - rotulo: 'Status do ato'
        tipo: 'select'
      - rotulo: 'Tipo invalidação ato'
        tipo: 'select'
      - rotulo: 'Data do contrato'
        tipo: 'text'
      - rotulo: 'Escrevente assinante (Substituto):'
        tipo: 'select'
      - rotulo: 'Auxiliar do escrevente:'
        tipo: 'select'
      - rotulo: 'Escrevente que colheu as assinaturas'
        tipo: 'select'
      - rotulo: 'Pessoa física'
        tipo: 'radio'
      - rotulo: 'Pessoa jurídica'
        tipo: 'radio'
      - rotulo: 'Mensalista'
        tipo: 'radio'
      - rotulo: 'CPF ou CIN'
        tipo: 'text'
      - rotulo: 'Nome'
        tipo: 'text'
      - rotulo: 'Tomador'
        tipo: 'checkbox'
      - rotulo: 'Informar intermediador'
        tipo: 'checkbox'
      - rotulo: 'Tipo de endereço'
        tipo: 'select'
      - rotulo: 'CEP'
        tipo: 'text'
      - rotulo: 'Logradouro'
        tipo: 'text'
      - rotulo: 'Número'
        tipo: 'text'
      - rotulo: 'Complemento'
        tipo: 'text'
      - rotulo: 'Bairro'
        tipo: 'text'
      - rotulo: 'País'
        tipo: 'select'
      - rotulo: 'UF'
        tipo: 'select'
      - rotulo: 'Cidade'
        tipo: 'text'
      - rotulo: 'Cód. IBGE'
        tipo: 'text'
      - rotulo: 'Tipo de telefone'
        tipo: 'select'
      - rotulo: 'Telefone'
        tipo: 'text'
      - rotulo: 'Tipo de e-mail'
        tipo: 'select'
      - rotulo: 'E-mail'
        tipo: 'text'
      - rotulo: 'Observação'
        tipo: 'textarea'
      - rotulo: 'ckbToggleDadosComunicacaoId'
        tipo: 'checkbox'
      - rotulo: 'ckbToggleDadosParteProtocolo'
        tipo: 'checkbox'
      - rotulo: 'ckbToggleCadastrarImovelId'
        tipo: 'checkbox'
      - rotulo: 'ckbToggleCadastrarBemEDireitoId'
        tipo: 'checkbox'
      - rotulo: 'Vigência'
        tipo: 'select'
      - rotulo: 'Número da guia'
        tipo: 'text'
      - rotulo: 'ckbToggleCustasProtocolo'
        tipo: 'checkbox'
      - rotulo: 'ckbToggleDepositoPrevioProtocolo'
        tipo: 'checkbox'
      - rotulo: 'ckbToggleEnquadramentoCOAFProtocolo'
        tipo: 'checkbox'
      - rotulo: 'ckbToggleEditor'
        tipo: 'checkbox'
      - rotulo: 'Modelos'
        tipo: 'select'
      - rotulo: 'selecionarModeloEditor0'
        tipo: 'checkbox'
    botoes: ['Carregar lista de modelos', 'Adicionar', 'Importar minuta', 'Traslado Digital', 'Traslado', 'Livro', 'Prévia do Livro']
    alvos_do_passo: []
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: []
    print_contexto: 'passo-04.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 4, o manual cita "Editar:", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 4: rota **#/protocolo/alterar/2085**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo - 1710 - Em andamento**.
> * **Campos:** **Livro**, **Folha inicial**, **Compl. Folha Inicial**, **Folha final**, **Compl. Folha Final**, **ckbToggleDadosProtocolo**, **Protocolo**, **Data recepção**, **Status**, **Situação**, **Recibo**, **Data recibo**, **Data 1ª lavratura**, **Escrevente**, **Espécie**, **Natureza**, **Status do ato**, **Tipo invalidação ato**, **Data do contrato**, **Escrevente assinante (Substituto):**, **Auxiliar do escrevente:**, **Escrevente que colheu as assinaturas**, **Pessoa física**, **Pessoa jurídica**, **Mensalista** (+31).
> * **Botões:** **Carregar lista de modelos**, **Adicionar**, **Importar minuta**, **Traslado Digital** (desabilitado), **Traslado** (desabilitado), **Livro**, **Prévia do Livro**.
> * **Referência visual:** passo-04.png (tela exata no momento do bloqueio).

#### Descrição:
Rotina operacional para criação da minuta do ato notarial no **ORION TN**, demonstrando a atuação do motor de variáveis dinâmicas que realiza a validação e concordância automática de gênero e número (singular/plural e masculino/feminino) no corpo do documento, além de ajustar as qualificações e cláusulas conforme a definição de participação do cônjuge (transmitente, anuente ou nenhum).

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 4 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card do **Editor de Texto** do protocolo, localizar o campo de seleção de modelos.
   [aqui vai a print "passo-01.png"]
2. Selecionar o modelo de minuta desejado (ex: Minuta de Compra e Venda) e clicar no botão **Adicionar**.
   [aqui vai a print "passo-02.png"]
3. O sistema realizará o processamento e a mescla dos dados qualificados (partes, imóvel, valores e negócio jurídico) e disponibilizará o registro da minuta no card.
   [aqui vai a print "passo-03.png"]
4. No card da minuta gerada, estão disponíveis as seguintes ações operacionais:
   [aqui vai a print "passo-04.png"]
   > [!NOTE] **Demarcações na print:** (1) **Excluir** · (2) **Alterar** · (3) **Consultar**
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, dom_synonym_heuristic):** O manual cita **"Visualizar:"**, porém na tela atual do Orion TN o elemento se chama **"Consultar"** (confiança: 80% — botão de ícone da primeira linha da grade, identificado só pela classe do ícone (sem nome no DOM)). O texto do manual não foi alterado.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Editar:"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Editar:"
   * **Excluir:** remove a versão da minuta gerada.
   * **Alterar** / **Editar:** abre o documento para edição no LibreOffice Online.
   * **Visualizar:** abre a minuta em modo somente leitura.
   * **Enviar por e-mail:** dispara a minuta diretamente ao e-mail dos interessados.
   * **Assinar digitalmente:** direciona o documento para rotinas de assinatura digital.
   * **Status de impressão:** monitora o andamento da impressão do ato.
   * **Fazer download da prévia:** baixa o arquivo PDF da minuta na máquina local.
   * **Enviar por WhatsApp:** encaminha o documento por mensagem instantânea.
   * **Preenchimento do protocolo com IA:** executa a extração e qualificação automática via Inteligência Artificial.
5. Para conferir e ajustar variáveis dinâmicas e concordância gramatical:
   * Clicar no botão **Editar** (ou ícone de lápis) para abrir o corpo da minuta.
   * O sistema aplica regras automáticas de validação de gênero e número:
   * **Cônjuge como "Nenhum":** no cadastro da parte, se o cônjuge estiver marcado como "Nenhum", a minuta apresentará apenas o titular no singular (ex: *"outorgante vendedor Bruno Fernandes"*).
   * **Cônjuge como "Transmitente":** ao alterar a marcação do cônjuge para "Transmitente" no cadastro da parte e gerar a minuta novamente, o sistema flexiona o texto automaticamente para o plural composto (ex: *"outorgantes vendedores Bruno Fernandes e sua cônjuge, Paula"*).
   * **Flexão de Gênero Feminino:** para compradores ou vendedoras do sexo feminino, o sistema flexiona automaticamente para o feminino (ex: *"outorgada compradora Roberta Magalhães"*).
6. Ajuste de campos institucionais e financeiros:
   * Se campos como o cargo do escrevente assinante ou o valor total do ITBI não constarem na minuta, o motivo é a ausência de preenchimento nas respectivas guias do protocolo.
   * *Regra de Ouro:* Embora seja possível digitar esses dados manualmente no editor, a alteração manual no texto não atualiza o banco de dados do protocolo. Deve-se sempre preencher os campos diretamente no formulário do protocolo (escrevente na guia de dados e ITBI na guia de custas/emolumentos) e gerar a minuta novamente para que os dados fiquem salvos e sincronizados.

* **Excluir: remove a versão da minuta gerada.**
* **Alterar** / **Editar: abre o documento para edição no LibreOffice Online.**
* **Visualizar: abre a minuta em modo somente leitura.**
* **Enviar por e-mail: dispara a minuta diretamente ao e-mail dos interessados.**
* **Assinar digitalmente: direciona o documento para rotinas de assinatura digital.**
* **Status de impressão: monitora o andamento da impressão do ato.**
* **Fazer download da prévia: baixa o arquivo PDF da minuta na máquina local.**
* **Enviar por WhatsApp: encaminha o documento por mensagem instantânea.**
* **Preenchimento do protocolo com IA: executa a extração e qualificação automática via Inteligência Artificial.**
* **Cônjuge como "Nenhum": no cadastro da parte, se o cônjuge estiver marcado como "Nenhum", a minuta apresentará apenas o titular no singular (ex: *"outorgante vendedor Bruno Fernandes"*).**
* **Cônjuge como "Transmitente": ao alterar a marcação do cônjuge para "Transmitente" no cadastro da parte e gerar a minuta novamente, o sistema flexiona o texto automaticamente para o plural composto (ex: *"outorgantes vendedores Bruno Fernandes e sua cônjuge, Paula"*).**
* **Flexão de Gênero Feminino: para compradores ou vendedoras do sexo feminino, o sistema flexiona automaticamente para o feminino (ex: *"outorgada compradora Roberta Magalhães"*).**
* **Observação: A parametrização correta de cônjuge (Transmitente/Anuente/Nenhum) garante a emissão juridicamente perfeita das cláusulas de transmissão e declarações de outorga uxória/marital.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo 1 — Dependência Cruzada de Rotina: O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem l → **superado** (agora: passo 4, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
