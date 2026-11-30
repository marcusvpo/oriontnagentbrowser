---
id: M-20.0
titulo: 'Criar um Novo Cadastro de Pessoa Jurídica'
modulo: geral
secao: M
auditoria_ui:
  data_execucao: '2026-11-30'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Dados da Empresa']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Firmas > Cadastro > Pessoa jurídica'
        elemento_real: 'Administração > Cadastro de Pessoas Jurídicas'
        camada: menu_path_resolution
        confianca: 0.84
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmx3rl39i67pzh9-81] | x=664, y=233, 192x21'
      - passo: 2
        alvo_documentado: 'Dados da Empresa'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  historico_reauditoria:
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
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho de menu real **Administração > Cadastro de Pessoas Jurídicas** foi aberto (rota #/pessoaJuridica), mas a tela não tem a aba/seção "Pessoa jurídica" citada pelo manual. Abas e seções lidas ao vivo na tela: (nenhuma'
      bloqueio_atual:
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Firmas > Cadastro > Pessoa jurídica'
          real: 'Administração > Cadastro de Pessoas Jurídicas'
          confirmada_ao_vivo: true
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-30T21:14:59.821Z'
    rota: '#/pessoaJuridica/cadastrar'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Cadastro de Pessoa Jurídica', 'Representantes', 'Arquivos anexos']
    abas: []
    campos:
      - rotulo: 'Data do cadastro'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Razão social'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'CNPJ'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Nome fantasia'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Inscrição estadual'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'CEP'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Logradouro'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Número'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Complemento'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Bairro'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'UF'
        tipo: 'select'
        secao: 'Representantes'
      - rotulo: 'Cidade'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Telefone'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'E-mail'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Site'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Digitador'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Última alteração contratual'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Data NIRE'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Data registro NIRE'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Nº Cartão'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'Nome'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'CPF ou CIN'
        tipo: 'text'
        secao: 'Representantes'
      - rotulo: 'selecionarAnexopessoaJuridica'
        tipo: 'file'
        secao: 'Representantes'
    botoes: ['Selecionar', 'Capturar', 'Digitalizar ', 'Concluir', 'Voltar']
    alvos_do_passo: ['Dados da Empresa', 'CNPJ', 'Razão Social', 'Nome Fantasia', 'Inscrição Estadual']
    correspondencias_sugeridas:
      - alvo: 'CNPJ'
        elemento_real: 'CNPJ'
        tipo: 'campo'
        secao: 'Representantes'
        similaridade: 0.85
      - alvo: 'Razão Social'
        elemento_real: 'Razão social'
        tipo: 'campo'
        secao: 'Representantes'
        similaridade: 0.85
      - alvo: 'Nome Fantasia'
        elemento_real: 'Nome fantasia'
        tipo: 'campo'
        secao: 'Representantes'
        similaridade: 0.85
      - alvo: 'Inscrição Estadual'
        elemento_real: 'Inscrição estadual'
        tipo: 'campo'
        secao: 'Representantes'
        similaridade: 0.85
    alvos_sem_correspondencia: ['Dados da Empresa']
    sugestao_reescrita: 'Sugestão de reescrita: CNPJ, Razão social, Nome fantasia, Inscrição estadual existem na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparecem. Dados da Empresa não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Dados da Empresa", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Configurações > Dados do cartório (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/pessoaJuridica/cadastrar**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Cadastro de Pessoa Jurídica**, **Representantes**, **Arquivos anexos**.
> * **Campos:** **Data do cadastro** (Representantes), **Razão social** (Representantes), **CNPJ** (Representantes), **Nome fantasia** (Representantes), **Inscrição estadual** (Representantes), **CEP** (Representantes), **Logradouro** (Representantes), **Número** (Representantes), **Complemento** (Representantes), **Bairro** (Representantes), **UF** (Representantes), **Cidade** (Representantes), **Telefone** (Representantes), **E-mail** (Representantes), **Site** (Representantes), **Digitador** (Representantes), **Última alteração contratual** (Representantes), **Data NIRE** (Representantes), **Data registro NIRE** (Representantes), **Nº Cartão** (Representantes), **Nome** (Representantes), **CPF ou CIN** (Representantes), **selecionarAnexopessoaJuridica** (Representantes).
> * **Botões:** **Selecionar**, **Capturar**, **Digitalizar **, **Concluir** (desabilitado), **Voltar**.
> * **Correspondência sugerida para "CNPJ":** **CNPJ** (campo, 85% — termo(s) em comum: cnpj; na seção "Representantes").
> * **Correspondência sugerida para "Razão Social":** **Razão social** (campo, 85% — termo(s) em comum: razao, social; na seção "Representantes").
> * **Correspondência sugerida para "Nome Fantasia":** **Nome fantasia** (campo, 85% — termo(s) em comum: nome, fantasia; na seção "Representantes").
> * **Correspondência sugerida para "Inscrição Estadual":** **Inscrição estadual** (campo, 85% — termo(s) em comum: inscricao, estadual; na seção "Representantes").
> * **Sem correspondência funcional na tela:** **Dados da Empresa**.
> * Sugestão de reescrita: **CNPJ**, **Razão social**, **Nome fantasia**, **Inscrição estadual** existem na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparecem. **Dados da Empresa** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
Permite cadastrar formalmente uma nova Pessoa Jurídica, registrando CNPJ, Razão Social, CNAE/Objeto, domicílio fiscal, anexando atos constitutivos e estruturando seus representantes e procuradores legais.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Firmas > Cadastro > Pessoa jurídica** e clique em **Adicionar**.
   [aqui vai a print "passo-01.png"]
   [aqui vai a print "passo-01-b.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Cadastro de Pessoas Jurídicas** · (3) **Adicionar**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Firmas > Cadastro > Pessoa jurídica"**, porém na versão atual do Orion TN a tela fica em **"Administração > Cadastro de Pessoas Jurídicas"** (confiança: 84% — Grafo vivo de rotas (orion-route-graph.json): "Pessoa jurídica" é a própria tela "Administração > Cadastro de Pessoas Jurídicas" (mesma chave de folha; seção "Pessoas Jurídicas")). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (Arquivo, Tipo, Tamanho).
2. Na aba **Dados da Empresa**, informe o **CNPJ**, **Razão Social**, **Nome Fantasia** e **Inscrição Estadual** (ou marque a opção 'Isento').
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **CNPJ** · (2) **Razão Social** · (3) **Nome Fantasia** · (4) **Inscrição Estadual**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Dados da Empresa"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (Arquivo, Tipo, Tamanho).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Dados da Empresa"
3. Na seção de endereço, digite o **CEP** para autocompletar logradouro, número, bairro e município, e informe telefone e e-mail corporativo.
4. Na aba **Anexos**, anexe a cópia digitalizada do Contrato Social, Estatuto ou Certidão Simplificada da Junta Comercial.
5. Na aba **Representantes**, selecione os cartões de assinatura das pessoas físicas que assinam pela sociedade e indique suas funções (ex: Administrador, Procurador).
6. Clique no botão **Salvar** para concluir o cadastro.

* **Importante: A validação do CNPJ é checada automaticamente pelo Orion TN para prevenir duplicidades na base cartorial.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo não registrado — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho de menu real **Administração > Cadastro de Pessoas Jurídicas** foi aberto (rota #/pessoaJuridica), mas a tela não tem a aba/seção "Pessoa jurídica" citada pelo manual. Abas e seções lidas ao vivo na tela: (nenhuma → **mantido** (agora: passo 2, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
* **Cura reaproveitada (passo 1):** "Firmas > Cadastro > Pessoa jurídica" → "Administração > Cadastro de Pessoas Jurídicas" — reconfirmada ao vivo nesta execução (medida de novo pelo próprio motor, sem depender da dica)
