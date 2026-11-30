---
id: R-1.0
titulo: 'Visão Geral, Navegação e Menus do Sistema ORION TN'
modulo: geral
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: read_only
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas:'
        elemento_real: 'Notas'
        camada: a11y_fuzzy_match
        confianca: 0.98
        texto_alterado: false
        evidencia: 'dom-measured | text:notas | x=634, y=1, 53x40'
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T21:16:07.183Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Barra de Módulos (Menu Superior):']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Barra de Módulos (Menu Superior):']
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      alvos_ausentes_nivel2: ['Barra de Módulos (Menu Superior):']
    sugestao_reescrita: 'Sugestão de reescrita: Barra de Módulos (Menu Superior): não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "Notas:", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Notas (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Barra de Módulos (Menu Superior):**.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Barra de Módulos (Menu Superior):** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Barra de Módulos (Menu Superior):** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
O **ORION TN** opera em ambiente 100% web através do navegador, permitindo trabalhar com múltiplas abas abertas simultaneamente para diferentes atendimentos sem perder dados. Sua interface é organizada em menus intuitivos que conectam todos os serviços do cartório de notas e balcão de firmas.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. **Barra de Módulos (Menu Superior):** Acesse diretamente a área de trabalho desejada:
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"Notas:"**, porém na tela atual do Orion TN o elemento se chama **"Notas"** (confiança: 98% — Similaridade semântica na árvore de acessibilidade (95%)). O texto do manual não foi alterado.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Notas:"
   * **Notas:** Abertura e consulta de protocolos de escrituras, procurações, testamentos, qualificação de partes/imóveis e o Editor integrado de minutas, livros e traslados.
   * **Firmas:** Serviços rápidos de balcão, busca e cadastro de cartões de assinatura, reconhecimento de firmas e emissão de termos de comparecimento (DUT/CRV).
   * **Caixa:** Recebimentos de serviços, emissão de recibos, controle de depósitos prévios e movimentações financeiras.
   * **Estoque (Stock):** Distribuição e controle de selos físicos/digitais e papéis de segurança vinculados aos escreventes e máquinas.
   * **Administração:** Configurações da serventia, grupos de permissões de usuários e gestão de mensalistas.
2. **Navegação por Submenus:** Ao selecionar um módulo, explore as opções organizadas em **Cadastros**, **Consultas** e **Serviços**.
3. **Múltiplas Abas do Navegador:** Abra consultas, protocolos ou fichas em novas abas para atender diferentes clientes simultaneamente sem perder o trabalho em andamento.
4. **Filtros de Pesquisa:** Utilize as barras de pesquisa e filtros combinados (por período, número de protocolo, CPF/CNPJ, nome ou escrevente) para localizar registros imediatamente.

* **Notas: Abertura e consulta de protocolos de escrituras, procurações, testamentos, qualificação de partes/imóveis e o Editor integrado de minutas, livros e traslados.**
* **Firmas: Serviços rápidos de balcão, busca e cadastro de cartões de assinatura, reconhecimento de firmas e emissão de termos de comparecimento (DUT/CRV).**
* **Caixa: Recebimentos de serviços, emissão de recibos, controle de depósitos prévios e movimentações financeiras.**
* **Estoque (Stock): Distribuição e controle de selos físicos/digitais e papéis de segurança vinculados aos escreventes e máquinas.**
* **Administração: Configurações da serventia, grupos de permissões de usuários e gestão de mensalistas.**
* **Observação: Para realizar qualquer ato específico (como abrir escritura ou reconhecer firma), selecione o módulo correspondente no topo da tela ou use as teclas de atalho configuradas.**
* **Dica / Caso Real do 0800: Mantenha o Orion TN atualizado e limpe periodicamente o cache do navegador (%temp%) para evitar congelamento de telas e conflito de bibliotecas em rede.**
