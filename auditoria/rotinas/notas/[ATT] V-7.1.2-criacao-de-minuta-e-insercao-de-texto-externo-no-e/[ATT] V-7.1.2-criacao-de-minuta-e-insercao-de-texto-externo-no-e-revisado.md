---
id: V-7.1.2
titulo: 'Criação de Minuta e Inserção de Texto Externo no Editor do Protocolo'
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
  prints_geradas: 4
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 4
      alvos_ausentes: ['Canetinha']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  historico_reauditoria:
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
    capturado_em: '2026-11-27T16:11:29.871Z'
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
    alvos_do_passo: ['Canetinha', 'ORION TN']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Canetinha', 'ORION TN']
    sugestao_reescrita: 'Sugestão de reescrita: Canetinha, ORION TN não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-04.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 4, o manual cita "Canetinha", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 4: rota **#/protocolo/alterar/2085**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo - 1710 - Em andamento**.
> * **Campos:** **Livro**, **Folha inicial**, **Compl. Folha Inicial**, **Folha final**, **Compl. Folha Final**, **ckbToggleDadosProtocolo**, **Protocolo**, **Data recepção**, **Status**, **Situação**, **Recibo**, **Data recibo**, **Data 1ª lavratura**, **Escrevente**, **Espécie**, **Natureza**, **Status do ato**, **Tipo invalidação ato**, **Data do contrato**, **Escrevente assinante (Substituto):**, **Auxiliar do escrevente:**, **Escrevente que colheu as assinaturas**, **Pessoa física**, **Pessoa jurídica**, **Mensalista** (+31).
> * **Botões:** **Carregar lista de modelos**, **Adicionar**, **Importar minuta**, **Traslado Digital** (desabilitado), **Traslado** (desabilitado), **Livro**, **Prévia do Livro**.
> * **Sem correspondência funcional na tela:** **Canetinha**, **ORION TN**.
> * Sugestão de reescrita: **Canetinha**, **ORION TN** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-04.png (tela exata no momento do bloqueio).

#### Descrição:
Procedimento para criação de uma versão de minuta a partir de um modelo em branco no card do editor do protocolo, seguido da importação de arquivos de texto elaborados externamente via **Inserir Arquivo**, configuração dos limites do texto (cabeçalho e encerramento até o 'dou fé') e salvamento das edições no LibreOffice integrado.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 4 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Na tela do protocolo em edição, clique na aba **Editor** para ser direcionado ao card de versões de impressão do editor.
   [aqui vai a print "passo-01.png"]
2. No campo de seleção de modelos do card do editor, selecione o modelo de minuta em branco (normalmente cadastrado com o nome **Minuta**).
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Data recepção, Recibo, Data Recibo, Espécie, Natureza).
   * Caso o seu cartório ainda não possua um modelo de minuta em branco configurado, solicite a criação à equipe de suporte técnico da Siplan.
3. Clique no botão **Adicionar**. O sistema gerará uma nova linha na tabela de versões de impressão com o documento em branco.
   [aqui vai a print "passo-03.png"]
4. Na linha correspondente à versão criada, clique no ícone da **Canetinha** (Editar) localizado na coluna de ações. O sistema manterá a aba do protocolo aberta e abrirá uma nova guia no navegador com o editor LibreOffice acoplado ao **ORION TN**.
   [aqui vai a print "passo-04.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Canetinha] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
5. No rodapé da tela do editor, clique no botão **Inserir Arquivo**.
6. Navegue até o diretório local ou de rede onde está armazenado o arquivo da escritura/ato (.docx, .odt, .doc), selecione o documento e confirme a abertura.
   * **Atenção:** Embora a ação de copiar e colar (`Ctrl+C` e `Ctrl+V`) funcione, o uso do botão **Inserir Arquivo** é a recomendação técnica mandatória, pois converte o documento diretamente para o padrão nativo do LibreOffice, evitando a importação de caracteres invisíveis ou incompatíveis.
7. Ajuste o conteúdo do texto minutado conforme as regras de automação do sistema:
   * **Cabeçalho:** Deixe o texto digitado iniciando a partir da qualificação das partes. Não inclua a data e a abertura formal do livro no corpo da minuta, pois esses dados serão adicionados automaticamente na impressão oficial.
   * **Encerramento:** Mantenha o texto digitado rigorosamente até a expressão **"dou fé"**. Não insira traços de assinatura, nomes das partes, nome do escrevente ou tabelas de cotas de emolumentos na minuta, pois todos esses elementos serão gerados dinamicamente na finalização do ato.
8. Realize as edições, revisões ou complementações de texto necessárias utilizando as ferramentas de processamento de texto disponíveis no LibreOffice integrado.
9. Para salvar as alterações, clique no botão **Concluir** localizado na barra inferior do editor.
   * Embora exista o botão **Salvar**, utilize sempre **Concluir** para garantir a persistência definitiva do texto no banco de dados e a sincronização com o protocolo.
10. Aguarde a mensagem de confirmação **Texto salvo com sucesso** e feche a guia do editor no navegador.

* **Atenção: Embora a ação de copiar e colar (`Ctrl+C` e `Ctrl+V`) funcione, o uso do botão **Inserir Arquivo** é a recomendação técnica mandatória, pois converte o documento diretamente para o padrão nativo do LibreOffice, evitando a importação de caracteres invisíveis ou incompatíveis.**
* **Cabeçalho: Deixe o texto digitado iniciando a partir da qualificação das partes. Não inclua a data e a abertura formal do livro no corpo da minuta, pois esses dados serão adicionados automaticamente na impressão oficial.**
* **Encerramento: Mantenha o texto digitado rigorosamente até a expressão **"dou fé"**. Não insira traços de assinatura, nomes das partes, nome do escrevente ou tabelas de cotas de emolumentos na minuta, pois todos esses elementos serão gerados dinamicamente na finalização do ato.**
* **Observação: O texto da minuta permanece totalmente editável até o momento da lavratura e impressão definitiva. A qualquer momento, acesse o protocolo, abra a aba **Editor**, clique no ícone da **Canetinha** da minuta, realize as alterações necessárias e clique em **Concluir**. Caso prefira editar externamente em outro software, ao retornar ao editor do **ORION TN**, apague o conteúdo antigo e utilize novamente o botão **Inserir Arquivo** com o documento atualizado.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo 1 — Dependência Cruzada de Rotina: O manual começa com um protocolo já aberto (passo 1) e nenhum protocolo existente pôde ser aberto no ambiente (escrevente "Erik Marques": o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem l → **superado** (agora: passo 4, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
