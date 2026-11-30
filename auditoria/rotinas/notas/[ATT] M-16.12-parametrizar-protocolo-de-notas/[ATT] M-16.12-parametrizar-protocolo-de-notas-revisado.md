---
id: M-16.12
titulo: 'Parametrizar Protocolo de Notas'
modulo: notas
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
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
        alvo_documentado: 'Administração > Parâmetros > Protocolo de notas'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T04:14:30.409Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: []
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: []
    pistas_mapa_rotas:
      - alvo: 'Protocolo de notas'
        menu: 'Administração > Envio de escrituras para Registro'
        rota: '#/escritura'
        encontrado_em: 'field'
        rotulo_real: 'Protocolo notas'
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por equivalência canônica explícita (Camada 1) ("Administração > Parâmetros > Protocolo de notas" -> "Configurações > Parametrizações" (#/configuracoes)) não contém "Valor mínimo para comunicação COAF", "Débito automático na lavratura", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Configurações", "Cartão de assinatura", "Cálculo de custas", "Controle de guia", "Geral", "Consumo NFS", "Tipo", "Qtd. na busca", "Produto", "Consumo selo digital", "Configurações da rotina de bloqueio de cartões de assinatura", "Ativar rotina de bloqueio automático de cartões de assinatura", "Horário de execução", "Arredondamento". Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Protocolo de notas" aparece em **Administração > Envio de escrituras para Registro** (#/escritura, campo **Protocolo notas**).
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Regula o ciclo de lavratura de atos notariais na tela de Protocolo de Notas, abrangendo valor de corte para controle antilavagem do COAF, baixa contábil de depósitos prévios e permissões de recibo e papel de segurança.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Administração > Parâmetros > Protocolo de notas**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Configurações** · (2) **Parametrizações**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Administração > Parâmetros > Protocolo de notas"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Cura de navegação descartada pela coerência pós-pouso: A tela alcançada por equivalência canônica explícita (Camada 1) ("Administração > Parâmetros > Protocolo de notas" -> "Configurações > Parametrizações" (#/configuracoes)) não contém "Valor mínimo para comunicação COAF", "Débito automático na lavratura", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Configurações", "Cartão de assinatura", "Cálculo de custas", "Controle de guia", "Geral", "Consumo NFS", "Tipo", "Qtd. na busca", "Produto", "Consumo selo digital", "Configurações da rotina de bloqueio de cartões de assinatura", "Ativar rotina de bloqueio automático de cartões de assinatura", "Horário de execução", "Arredondamento".
2. No campo **Valor mínimo para comunicação COAF**, insira o limite normativo fixado pelo CNJ/COAF (ex: operações acima de R$ 100.000,00 ou pagamentos em espécie).
3. Marque a opção **Débito automático na lavratura** para que o saldo de depósito prévio seja liquidado financeiramente no momento exato em que o ato for dado como lavrado.
4. Na opção **Autorização para recibos**, defina se a emissão de 2ª via de recibo exige permissão/senha de usuário supervisor.
5. Na seção **Papel de Segurança**, marque se o sistema deve exigir o consumo prévio das folhas de traslado no card de custas antes da liberação da certidão ou traslado.
6. Clique no botão **Salvar** para atualizar as diretrizes notariais.

* **Importante: Manter o valor mínimo do COAF atualizado de acordo com os provimentos do CNJ é dever funcional do cartório para evitar penalidades de conformidade.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
