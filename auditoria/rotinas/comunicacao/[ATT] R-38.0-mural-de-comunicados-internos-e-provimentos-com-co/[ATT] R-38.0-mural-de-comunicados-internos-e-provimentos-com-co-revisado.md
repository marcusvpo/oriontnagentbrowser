---
id: R-38.0
titulo: 'Mural de Comunicados Internos e Provimentos com Confirmação Obrigatória de Leitura (Orion Connect)'
modulo: comunicacao
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T20:40:29.194Z'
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
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho "Administração > Mural de Comunicados" não existe na árvore de navegação real do Orion TN. O menu **Administração** existe na barra de navegação e contém: "Comissões", "Comunicações", "Envio de escrituras para Registro", "Controle de Estoque", "Cadastro de Impedimentos", "Importações de arquivos", "Controle de Livros", "Mensalistas", "Intermediadores", "Cadastro de Pessoas Jurídicas", "Serviços internos realizados", "Certidões solicitadas", "Calendário"; "Mural de Comunicados" não está entre eles. Nenhum item de nome igual ou parecido existe em outro ponto da árvore (140 itens lidos). Semântica fechada sobre o catálogo canônico (Camada 3, ADR-037): SEM_EQUIVALENTE_NA_ARVORE — melhor candidato "Administração > Controle de Estoque > Cadastros > Categoria" com 0.733 (limiar 0.7) e margem 0.1 (mínimo 0.12): sem destino inequívoco; candidatos mais próximos: "Administração > Controle de Estoque > Cadastros > Categoria (0.733)"; "Administração > Serviços internos realizados (0.633)"; "Administração > Importações de arquivos (0.5)". Nenhum campo de texto nem a barra de pesquisa global (CTRL + B) foi usado como substituto. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
O módulo Orion Connect integrado ao Orion TN 6.0 centraliza a governança e a comunicação corporativa do tabelionato por meio do Mural de Comunicados Internos e Provimentos. O administrador publica instruções, normativas ou novos provimentos da Corregedoria Geral de Justiça com exigência de confirmação obrigatória de leitura, mantendo um painel auditável em tempo real com data, horário e usuário de cada ciência registrada.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No menu principal do sistema, acesse **Administração > Mural de Comunicados** (ou clique no ícone do **Mural / Orion Connect** na barra superior).
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Caminho de menu não encontrado na árvore de navegação real: Administração > Mural de Comunicados
2. Para criar uma nova publicação, clique no botão **Novo Comunicado** no topo da tela.
3. Preencha o **Título**, selecione a **Categoria** (exemplo: `Provimento Corregedoria / CNJ`, `Aviso Operacional`, `Atualização de Versão` ou `Ordem de Serviço`) e redija o texto da instrução ou anexe o arquivo PDF da normativa.
4. Marque a caixa de seleção **Exigir Confirmação de Leitura Obrigatória** e selecione o público-alvo (todos os usuários da serventia ou perfis específicos de escreventes de Notas/Firmas).
5. Clique em **Publicar**. Ao acessar o Orion TN, os colaboradores visualizam a notificação em destaque e só concluem a pendência ao clicar no botão **Confirmar Leitura e Ciência**.
6. Para acompanhar o cumprimento, acesse a aba **Painel de Gestão e Auditoria** da publicação para verificar a listagem em tempo real de quem já confirmou (com data e hora exatas) e quem ainda permanece pendente.

* **Observação: O mural possui linha de interação interna auditável onde os escreventes podem postar dúvidas operacionais ou comentários técnicos sobre o provimento, respondidos de forma centralizada pelo tabelião ou substitutos.**
* **Importante: O histórico do mural oferece pesquisa infinita por texto, data ou categoria, servindo como acervo oficial comprobatório de compliance notarial perante inspeções correicionais judiciais.**
* **Dica / Caso Real do 0800: Mantenha o Orion TN atualizado e limpe periodicamente o cache do navegador (%temp%) para evitar congelamento de telas e conflito de bibliotecas em rede.**
