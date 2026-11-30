---
id: V-7.0.1
titulo: 'Geração e Qualificação de Partes e Imóveis no Editor com Resolução de Pendências em Vermelho'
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
    listagem: '#/protocolo/cadastrar'
    acao_linha: 'Novo protocolo'
    rota: '#/protocolo/cadastrar'
    motivo: 'formulário de Novo protocolo aberto (tela de abertura/cadastro citada pelo manual); nada foi gravado'
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Ctrl + Alt + S']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 2
        alvo_documentado: 'Ctrl + Alt + S'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  historico_reauditoria:
    - data: '2026-11-27'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: false
      bloqueio_anterior:
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 2 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.'
      bloqueio_atual:
        passo: 2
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
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 2 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.'
      bloqueio_atual:
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-27T18:16:33.618Z'
    rota: '#/protocolo/cadastrar'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Protocolo']
    abas: []
    campos:
      - rotulo: 'ckbToggleDadosProtocolo'
        tipo: 'checkbox'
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
    botoes: []
    alvos_do_passo: ['Interessado', 'CPF', 'Nome', 'Salvar', 'Ctrl + Alt + S']
    correspondencias_sugeridas:
      - alvo: 'CPF'
        elemento_real: 'CPF ou CIN'
        tipo: 'campo'
        similaridade: 0.92
      - alvo: 'Nome'
        elemento_real: 'Nome'
        tipo: 'campo'
        similaridade: 1
    alvos_sem_correspondencia: ['Interessado', 'Salvar', 'Ctrl + Alt + S']
    pistas_mapa_rotas:
      - alvo: 'Salvar'
        menu: 'Administração > Envio de escrituras para Registro'
        rota: '#/escritura'
        encontrado_em: 'button'
        rotulo_real: 'Salvar'
      - alvo: 'Salvar'
        menu: 'Administração > Mensalistas > Lançamentos manuais'
        rota: '#/mensalistaLancamentoManual'
        encontrado_em: 'button'
        rotulo_real: 'Salvar'
    contexto_catalogo_nivel1:
      id_tela: '014'
      menu: 'Notas > Novo protocolo'
      rota: '#/protocolo/cadastrar'
      nivel: 2
      estado_nivel2: 'no_substates'
      abas: []
      secoes: ['Protocolo']
      tabelas: []
      alvos_ausentes_nivel2: ['Interessado', 'Salvar', 'Ctrl + Alt + S']
    sugestao_reescrita: 'Sugestão de reescrita: no passo 2, substituir CPF por CPF ou CIN (campo). Nome existe na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparece. Interessado, Salvar, Ctrl + Alt + S não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Ctrl + Alt + S", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/protocolo/cadastrar**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo**.
> * **Campos:** **ckbToggleDadosProtocolo**, **Data recepção**, **Status**, **Situação**, **Recibo**, **Data recibo**, **Data 1ª lavratura**, **Escrevente**, **Espécie**, **Natureza**, **Data do contrato**, **Escrevente assinante (Substituto):**, **Auxiliar do escrevente:**, **Escrevente que colheu as assinaturas**, **Pessoa física**, **Pessoa jurídica**, **Mensalista**, **CPF ou CIN**, **Nome**, **Tomador**, **Informar intermediador**, **Tipo de endereço**, **CEP**, **Logradouro**, **Número** (+11).
> * **Correspondência sugerida para "CPF":** **CPF ou CIN** (campo, 92% — termo(s) em comum: cpf).
> * **Correspondência sugerida para "Nome":** **Nome** (campo, 100% — termo(s) em comum: nome).
> * **Sem correspondência funcional na tela:** **Interessado**, **Salvar**, **Ctrl + Alt + S**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Salvar" aparece em **Administração > Envio de escrituras para Registro** (#/escritura, botão **Salvar**); "Salvar" aparece em **Administração > Mensalistas > Lançamentos manuais** (#/mensalistaLancamentoManual, botão **Salvar**).
> * **Contexto do Catálogo Nível 2 (`014`, consultivo):** tela **Notas > Novo protocolo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Interessado**, **Salvar**, **Ctrl + Alt + S** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: no passo 2, substituir **CPF** por **CPF ou CIN** (campo). **Nome** existe na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparece. **Interessado**, **Salvar**, **Ctrl + Alt + S** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
Procedimento completo para realizar a geração e personalização da qualificação de partes e imóveis diretamente no editor de texto do protocolo notarial. O sistema **ORION TN** permite utilizar modelos pré-qualificados padrão, alternar dinamicamente entre modelos cadastrados (com opção de incluir na posição do cursor ou sobrescrever o texto anterior) e alerta visualmente dados incompletos em cor vermelha para rápida correção cadastral antes da geração da minuta.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No menu de **Notas**, abrir um novo protocolo selecionando a **Espécie** (ex: Escritura) e a **Natureza** (ex: Compra e Venda).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Espécie** · (3) **Natureza**
2. Preencher os dados do solicitante nos campos **Interessado**, **CPF** e **Nome**, salvando o protocolo pelo ícone de **Salvar** à direita ou utilizando o atalho **Ctrl + Alt + S**.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Interessado** · (2) **CPF** · (3) **Nome** · (4) **Salvar**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Ctrl + Alt + S"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Ctrl + Alt + S"
3. Na guia de partes do protocolo, cadastrar os participantes do ato (ex: **Outorgante vendedor** e **Outorgado comprador**) ou selecionar os respectivos **Cartões de Assinatura** existentes.
4. Para gerar a qualificação textual das partes:
   * Clicar no botão **Qualificação**.
   * O sistema carregará o modelo padrão parametrizado nas configurações ou a última qualificação utilizada para a respectiva parte.
5. Para alternar ou personalizar o modelo de qualificação:
   * No painel lateral direito da tela de qualificação, localizar a lista de modelos cadastrados e liberados para os usuários.
   * Selecionar o modelo desejado (ex: modelo de qualificação para pessoa casada).
   * O sistema exibirá uma mensagem de confirmação com duas opções de inserção:
   * **Incluir:** insere o novo texto exatamente onde o cursor do mouse estiver posicionado, preservando os dados anteriores.
   * **Sobrescrever:** limpa integralmente o texto anterior e insere apenas a nova estrutura do modelo selecionado.
6. Resolução de pendências de dados destacados em vermelho:
   * Se o texto gerado na qualificação exibir termos com a fonte na cor **vermelha** (ex: profissão do cônjuge, UF do RG do cônjuge, regime de bens), isso indica que os respectivos campos não foram preenchidos na guia de qualificação da parte no protocolo.
   * Salvar as alterações da tela de qualificação e fechar a janela.
   * Retornar ao cadastro da parte no protocolo e preencher as informações faltantes nos campos correspondentes.
   * Clicar novamente no botão **Qualificação** e efetuar a remesclagem; o sistema atualizará o texto substituindo os alertas em vermelho pelos dados cadastrados.
   * Repetir o procedimento para todas as partes restantes do ato.
7. Qualificação do Imóvel:
   * Na guia de imóveis do protocolo, selecionar o imóvel cadastrado ou inserir um novo bem.
   * Preencher as informações descritivas no campo aberto **Descrição** (que possui variável correspondente para transporte automático ao modelo).
   * Salvar o cadastro do imóvel e clicar no ícone referente ao **Editor** no card do imóvel.
   * O sistema carregará a qualificação do imóvel. Caso queira alternar o modelo, clicar no ícone de **Lupa** no canto superior direito e selecionar o modelo de imóvel desejado na lista.
   * Clicar em **Salvar** para gravar a qualificação do imóvel.

* **Incluir: insere o novo texto exatamente onde o cursor do mouse estiver posicionado, preservando os dados anteriores.**
* **Sobrescrever: limpa integralmente o texto anterior e insere apenas a nova estrutura do modelo selecionado.**
* **Observação: As variáveis mescladas no texto sofrem alterações automáticas com base nas parametrizações da parte, como regime de bens e papel do cônjuge (transmitente, anuente ou nenhum).**
* **Observação: A remesclagem é mandatória após preencher dados faltantes no cadastro para que os campos vermelhos sejam atualizados com os dados reais.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo não registrado — Dependência Cruzada de Rotina: O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 2 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo. → **mantido** (agora: passo 2, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
