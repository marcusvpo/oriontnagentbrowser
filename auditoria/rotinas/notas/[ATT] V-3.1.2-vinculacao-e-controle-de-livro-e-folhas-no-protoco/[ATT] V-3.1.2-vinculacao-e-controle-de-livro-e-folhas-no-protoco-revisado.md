---
id: V-3.1.2
titulo: 'Vinculação e Controle de Livro e Folhas no Protocolo Notarial'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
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
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Atenção:', 'Lupa Lateral']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Atenção:'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 1
        alvo_documentado: 'Lupa Lateral'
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
        motivo: 'No passo 1, o manual cita "Livro", "Folha Inicial", "Folha Final", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de p'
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
      bloqueio_superado: false
      bloqueio_anterior:
        passo: 1
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (nenhum protocolo existente aberto (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o fil'
      bloqueio_atual:
        passo: 1
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T14:31:07.563Z'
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
    botoes: []
    alvos_do_passo: ['Livro', 'Folha Inicial', 'Folha Final']
    correspondencias_sugeridas:
      - alvo: 'Livro'
        elemento_real: 'Livro'
        tipo: 'campo'
        similaridade: 1
      - alvo: 'Folha Inicial'
        elemento_real: 'Folha inicial'
        tipo: 'campo'
        similaridade: 1
      - alvo: 'Folha Inicial'
        elemento_real: 'Compl. Folha Inicial'
        tipo: 'campo'
        similaridade: 0.92
      - alvo: 'Folha Inicial'
        elemento_real: 'Folha final'
        tipo: 'campo'
        similaridade: 0.64
      - alvo: 'Folha Final'
        elemento_real: 'Folha final'
        tipo: 'campo'
        similaridade: 1
      - alvo: 'Folha Final'
        elemento_real: 'Compl. Folha Final'
        tipo: 'campo'
        similaridade: 0.92
      - alvo: 'Folha Final'
        elemento_real: 'Folha inicial'
        tipo: 'campo'
        similaridade: 0.64
    alvos_sem_correspondencia: []
    sugestao_reescrita: 'Sugestão de reescrita: Livro, Folha inicial, Folha final existem na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparecem.'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "Atenção:", "Lupa Lateral", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/protocolo/alterar/2085**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo - 1710 - Em andamento**.
> * **Campos:** **Livro**, **Folha inicial**, **Compl. Folha Inicial**, **Folha final**, **Compl. Folha Final**, **ckbToggleDadosProtocolo**, **Protocolo**, **Data recepção**, **Status**, **Situação**, **Recibo**, **Data recibo**, **Data 1ª lavratura**, **Escrevente**, **Espécie**, **Natureza**, **Status do ato**, **Tipo invalidação ato**, **Data do contrato**, **Escrevente assinante (Substituto):**, **Auxiliar do escrevente:**, **Escrevente que colheu as assinaturas**, **Pessoa física**, **Pessoa jurídica**, **Mensalista** (+29).
> * **Correspondência sugerida para "Livro":** **Livro** (campo, 100% — termo(s) em comum: livro).
> * **Correspondência sugerida para "Folha Inicial":** **Folha inicial** (campo, 100% — termo(s) em comum: folha, inicial); **Compl. Folha Inicial** (campo, 92% — termo(s) em comum: folha, inicial); **Folha final** (campo, 64% — termo(s) em comum: folha).
> * **Correspondência sugerida para "Folha Final":** **Folha final** (campo, 100% — termo(s) em comum: folha, final); **Compl. Folha Final** (campo, 92% — termo(s) em comum: folha, final); **Folha inicial** (campo, 64% — termo(s) em comum: folha).
> * Sugestão de reescrita: **Livro**, **Folha inicial**, **Folha final** existem na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparecem. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Procedimento para vincular a numeração de Livro, Folha Inicial e Folha Final ao protocolo no **ORION TN**, compreendendo a automatização da folha inicial pela sequência do livro, a integração com o editor de textos do sistema e a diferenciação entre os campos de preenchimento do ato e o painel de pesquisa lateral.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Na tela de cadastro do protocolo, certifique-se de preencher os campos do ato localizados no corpo da tela (**Livro**, **Folha Inicial**, **Folha Final**):
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Livro** · (2) **Folha Inicial** · (3) **Folha Final**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Atenção:"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Lupa Lateral"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Atenção:", "Lupa Lateral"
   * **Atenção:** Não confunda os campos de cadastro do protocolo com os campos de pesquisa existentes na ferramenta da **Lupa Lateral**.
   * Ao clicar na **Lupa Lateral**, são exibidos campos de busca (Livro, Folha, Protocolo, Nome, Data de recepção e Número de recibo) voltados exclusivamente para pesquisar e carregar atos anteriores na tela. Para cadastrar o novo protocolo, mantenha a busca recolhida no canto direito.
2. No campo **Livro**, digite o número do livro notarial no qual a escritura ou procuração será lavrada.
3. Pressione a tecla **Tab** no teclado.
4. O sistema consultará o acervo do cartório e preencherá automaticamente o campo **Folha Inicial** com a folha subsequente ao último ato lavrado naquele livro específico.
5. O sistema preencherá inicialmente o campo **Folha Final** com o mesmo número da folha inicial.
6. Proceda com a definição da **Folha Final**:
   * **Para Cartórios que utilizam a impressão pelo Editor de Textos do ORION TN**: a **Folha Final** será atualizada de forma totalmente automática pelo sistema de acordo com a quantidade exata de páginas impressas no editor.
   * **Para Cartórios que não utilizam a impressão pelo Editor do sistema**: informe manualmente no campo **Folha Final** o número da folha de encerramento utilizada fora do sistema.

* **Atenção: Não confunda os campos de cadastro do protocolo com os campos de pesquisa existentes na ferramenta da **Lupa Lateral**.**
* **Observação: O preenchimento do Livro, Folha Inicial e Folha Final é um dos requisitos obrigatórios validados pelo sistema para permitir a geração de recibo do protocolo.**
* **Observação: O avanço automático da numeração de folha ao pressionar Tab previne furos de numeração e duplicidade de folhas no livro notarial.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo 1 — Dependência Cruzada de Rotina: O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (nenhum protocolo existente aberto (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o fil → **mantido** (agora: passo 1, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
