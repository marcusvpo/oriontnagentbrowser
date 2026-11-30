---
id: C-GERAL-05
titulo: 'Parametrização de Regras e Fórmulas de Custas para Cobrança de 1/5 de Emolumentos'
modulo: geral
secao: C
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T20:56:08.862Z'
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
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho "Tabelas > Custas e Emolumentos" não existe na árvore de navegação real do Orion TN. O menu raiz "Tabelas" não existe na barra de navegação (menus lidos: "Dashboard", "Firmas", "Notas", "Relatórios", "Administração", "Históricos", "Configurações", "9+", "0", "Olá, [usuário]", "Olá Marcus , seja bem-vindo!"). Nenhum item de nome igual ou parecido existe em outro ponto da árvore (140 itens lidos). Semântica fechada sobre o catálogo canônico (Camada 3, ADR-037): SEM_EQUIVALENTE_NA_ARVORE — melhor candidato "Configurações > Parametrizações" com 0.644 (limiar 0.7) e margem 0.444 (mínimo 0.12): sem destino inequívoco; candidatos mais próximos: "Configurações > Parametrizações (0.644)"; "Notas > Nova certidão e serviço (0.2)". Nenhum campo de texto nem a barra de pesquisa global (CTRL + B) foi usado como substituto. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Os Regimentos de Custas Estaduais preveem que, em caso de revogação ou desistência dos interessados após a elaboração da minuta notarial, será devido ao cartório 1/5 (20%) dos emolumentos cabíveis pelo ato completo. Para garantir a repartição tributária matemática e transparente entre o oficial e os fundos públicos, uma fórmula de cálculo multiplicadora deve ser cadastrada e associada a uma natureza específica.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Tabelas** > submenu **Custas e Emolumentos**.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Caminho de menu não encontrado na árvore de navegação real: Tabelas > Custas e Emolumentos
2. Selecione a **Tabela de Custas Vigente** e clique na aba **Fórmulas e Regras Especiais**.
3. Clique no botão **Nova Fórmula / Inserir**.
4. Preencha o **Nome da Regra** como: `Cobrança Proporcional de Atos Incompletos - 1/5 (20%)`.
5. No campo **Fator Multiplicador de Emolumentos**, informe o índice decimal `0.2000` (assegurando que o sistema aplique a fração proporcional também aos fundos públicos do TJ e taxas estaduais).
6. Clique no botão **Gravar Fórmula**.
7. Acesse o menu **Tabelas** > **Naturezas de Atos Notariais** e localize ou crie a natureza: *Desistência de Escritura / Ato Incompleto (1/5)*.
8. No campo **Fórmula de Cálculo Vinculada**, selecione a regra recém-criada (**1/5 das Custas**) e clique em **Salvar**.
9. Ao abrir um protocolo dessa espécie, o Orion TN aplicará automaticamente o redutor no orçamento e no módulo de Caixa.

* **Dica: Exija sempre a certidão de arquivamento ou termo de desistência assinado pelas partes anexado ao protocolo para lastrear a cobrança perante a Corregedoria.**
