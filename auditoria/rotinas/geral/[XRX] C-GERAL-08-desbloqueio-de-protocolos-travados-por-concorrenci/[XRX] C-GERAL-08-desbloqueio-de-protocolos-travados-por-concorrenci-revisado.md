---
id: C-GERAL-08
titulo: 'Desbloqueio de Protocolos Travados por Concorrência Simultânea em Múltiplas Abas do Chrome'
modulo: geral
secao: C
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.19', 'D-3.23', 'D-3.22']
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  rbac:
    perfil_exigido: ['Administrador', 'Tabelião']
    origem_requisito: 'passo 5'
    estado: satisfied
    atendido: true
    perfil_pleno_comprovado_por: 'marcus'
    sessao_usuario: 'marcus'
    sessao_cargo: 'Teste'
    sessao_perfis: ['Perfil de acesso - Gerência webCaixa', 'Perfil de acesso - Gerência webEstoque', 'Perfil de acesso - Gerência webFirmas']
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Última Hora', 'Imagens e arquivos em cache', 'Limpar dados']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 2 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.

#### Descrição:
Para prevenir que dois escreventes sobrescrevam alterações concorrentes no mesmo negócio jurídico, o Orion TN aplica um bloqueio otimista de registro (*lock*). Se o próprio operador abrir o protocolo em mais de uma aba do Google Chrome ou fechar o navegador sem clicar em "Cancelar / Liberar", a sessão permanecerá retida temporariamente no servidor até a expiração do token.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.19 (Criar Protocolo de Nota).
2. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo).
3. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo).
4. Com o protocolo aberto, reexecutar a auditoria da rotina C-GERAL-08.

* **Rotinas pré-requisito (executar antes):** **D-3.19**, **D-3.23**, **D-3.22**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Feche todas as abas e janelas adicionais do Google Chrome que estejam acessando o Orion TN.
   [aqui vai a print "passo-01.png"]
2. Pressione `Ctrl + Shift + Delete` no Chrome, selecione **Última Hora**, marque a opção **Imagens e arquivos em cache** e confirme em **Limpar dados**.
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Última Hora, Imagens e arquivos em cache, Limpar dados] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. Faça novamente o login no sistema na aba principal.
4. Acesse o menu **Notas** > **Protocolo** e tente acessar o número do ato.
5. Se a mensagem de bloqueio de concorrência persistir, solicite ao usuário com perfil de **Administrador / Tabelião** que acesse **Administração** > **Gerenciador de Sessões e Locks**.
6. Na grade de bloqueios ativos, localize a linha contendo o número do protocolo e o nome do usuário travado.
7. Clique no botão **Liberar Lock de Registro** (ou **Derrubar Bloqueio Concorrente**).
8. Retorne à tela de protocolo e confirme que os campos foram plenamente reabertos para digitação.

* **Dica: Recomende aos colaboradores que nunca mantenham o mesmo protocolo aberto em múltiplos navegadores ao mesmo tempo, utilizando sempre o fluxo de abrir, salvar e fechar a tela.**
