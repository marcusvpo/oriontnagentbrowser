---
id: M-20.0
titulo: 'Criar um Novo Cadastro de Pessoa Jurídica'
modulo: geral
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Firmas > Cadastro > Pessoa jurídica'
        elemento_real: 'Administração > Cadastro de Pessoas Jurídicas'
        camada: menu_path_resolution
        confianca: 0.84
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwzh1epp9a66as-81] | x=664, y=233, 192x21'
      - passo: 1
        alvo_documentado: 'Pessoa jurídica'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T21:07:44.882Z'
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
    alvos_do_passo: []
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: []
    pistas_mapa_rotas:
      - alvo: 'Pessoa jurídica'
        menu: 'Administração > Cadastro de Pessoas Jurídicas'
        rota: '#/pessoaJuridica'
        encontrado_em: 'section'
        rotulo_real: 'Pessoas Jurídicas'
      - alvo: 'Pessoa jurídica'
        menu: 'Firmas > Reconhecimento de firmas'
        rota: '#/pedidoFirmas/cadastrar'
        encontrado_em: 'field'
        rotulo_real: 'Pessoa jurídica'
      - alvo: 'Adicionar'
        menu: 'Firmas > Consultas > Reconhecimentos de firmas'
        rota: '#/pedidoFirmas'
        encontrado_em: 'button'
        rotulo_real: 'Adicionar'
      - alvo: 'Adicionar'
        menu: 'Firmas > Cadastros > Cartão de assinatura'
        rota: '#/ficha'
        encontrado_em: 'button'
        rotulo_real: 'Adicionar'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho de menu real **Administração > Cadastro de Pessoas Jurídicas** foi aberto (rota #/pessoaJuridica), mas a tela não tem a aba/seção "Pessoa jurídica" citada pelo manual. Abas e seções lidas ao vivo na tela: (nenhuma aba ou seção lida). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/pessoaJuridica/cadastrar**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Cadastro de Pessoa Jurídica**, **Representantes**, **Arquivos anexos**.
> * **Campos:** **Data do cadastro** (Representantes), **Razão social** (Representantes), **CNPJ** (Representantes), **Nome fantasia** (Representantes), **Inscrição estadual** (Representantes), **CEP** (Representantes), **Logradouro** (Representantes), **Número** (Representantes), **Complemento** (Representantes), **Bairro** (Representantes), **UF** (Representantes), **Cidade** (Representantes), **Telefone** (Representantes), **E-mail** (Representantes), **Site** (Representantes), **Digitador** (Representantes), **Última alteração contratual** (Representantes), **Data NIRE** (Representantes), **Data registro NIRE** (Representantes), **Nº Cartão** (Representantes), **Nome** (Representantes), **CPF ou CIN** (Representantes), **selecionarAnexopessoaJuridica** (Representantes).
> * **Botões:** **Selecionar**, **Capturar**, **Digitalizar **, **Concluir** (desabilitado), **Voltar**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Pessoa jurídica" aparece em **Administração > Cadastro de Pessoas Jurídicas** (#/pessoaJuridica, seção **Pessoas Jurídicas**); "Pessoa jurídica" aparece em **Firmas > Reconhecimento de firmas** (#/pedidoFirmas/cadastrar, campo **Pessoa jurídica**); "Adicionar" aparece em **Firmas > Consultas > Reconhecimentos de firmas** (#/pedidoFirmas, botão **Adicionar**); "Adicionar" aparece em **Firmas > Cadastros > Cartão de assinatura** (#/ficha, botão **Adicionar**).
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Permite cadastrar formalmente uma nova Pessoa Jurídica, registrando CNPJ, Razão Social, CNAE/Objeto, domicílio fiscal, anexando atos constitutivos e estruturando seus representantes e procuradores legais.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Firmas > Cadastro > Pessoa jurídica** e clique em **Adicionar**.
   [aqui vai a print "passo-01.png"]
   [aqui vai a print "passo-01-b.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Cadastro de Pessoas Jurídicas** · (3) **Adicionar**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Firmas > Cadastro > Pessoa jurídica"**, porém na versão atual do Orion TN a tela fica em **"Administração > Cadastro de Pessoas Jurídicas"** (confiança: 84% — Grafo vivo de rotas (orion-route-graph.json): "Pessoa jurídica" é seção "Pessoas Jurídicas" da tela "Administração > Cadastro de Pessoas Jurídicas"). O texto do manual não foi alterado.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Pessoa jurídica"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Arquivo, Tipo, Tamanho).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Pessoa jurídica"
2. Na aba **Dados da Empresa**, informe o **CNPJ**, **Razão Social**, **Nome Fantasia** e **Inscrição Estadual** (ou marque a opção 'Isento').
3. Na seção de endereço, digite o **CEP** para autocompletar logradouro, número, bairro e município, e informe telefone e e-mail corporativo.
4. Na aba **Anexos**, anexe a cópia digitalizada do Contrato Social, Estatuto ou Certidão Simplificada da Junta Comercial.
5. Na aba **Representantes**, selecione os cartões de assinatura das pessoas físicas que assinam pela sociedade e indique suas funções (ex: Administrador, Procurador).
6. Clique no botão **Salvar** para concluir o cadastro.

* **Importante: A validação do CNPJ é checada automaticamente pelo Orion TN para prevenir duplicidades na base cartorial.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
