---
id: C-CENTRAL-05
titulo: 'Correção de Vínculo de Representante Legal na Carga CENSEC CTP / RCTO'
modulo: centrais
secao: C
auditoria_ui:
  data_execucao: '2026-11-30'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-4'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['M-61.0']
  contexto_pressuposto:
    entidade: 'protocolo'
    passo: 2
    aberto: false
    motivo: 'sem escrevente + Mês de recepção = "Novembro": o botão "Filtrar" está desabilitado ("Você não tem permissão para ver protocolos de todos escreventes e seu usuário não é um usuário escrevente") mesmo com o filtro amplo; a grade permaneceu sem linhas; sem escrevente + Mês de recepção = "Outubro": o botão "Filtrar" está desabilitado ("Você não tem permissão para ver protocolos de todos escreventes e seu usuário não é um usuário escrevente") mesmo com o filtro amplo; a grade permaneceu sem linhas; sem escrevente + Mês de recepção = "Setembro": o botão "Filtrar" está desabilitado ("Você não tem permissão para ver protocolos de todos escreventes e seu usuário não é um usuário escrevente") mesmo com o filtro amplo; a grade permaneceu sem linhas'
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Representantes Legais']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 2
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Mais filtros'
          deduzido_do_dom: false
          resultado: sem_efeito
        - tipo: button
          rotulo: 'Adicionar'
          deduzido_do_dom: false
          resultado: sem_efeito
  historico_reauditoria:
    - data: '2026-11-17'
      ambiente_anterior: 'não registrado (anterior ao ADR-025)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: true
      bloqueio_anterior:
        passo: 2
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 2 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.'
      bloqueio_atual:
        passo: 3
        tipo: 'Dependência Cruzada de Rotina'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Notas > Protocolo'
          real: 'Notas'
          confirmada_ao_vivo: false
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
    - data: '2026-11-18'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: false
      bloqueio_anterior:
        passo: 3
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 3 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.'
      bloqueio_atual:
        passo: 3
        tipo: 'Dependência Cruzada de Rotina'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Notas > Protocolo'
          real: 'Notas > Protocolos'
          confirmada_ao_vivo: true
          usada_como_dica: true
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
    - data: '2026-11-30'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: false
      bloqueio_anterior:
        passo: 3
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 3 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.'
      bloqueio_atual:
        passo: 3
        tipo: 'Dependência Cruzada de Rotina'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Notas > Protocolo'
          real: 'Notas > Protocolos'
          confirmada_ao_vivo: false
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 3, a tela está sem dados (grade com 10 coluna(s) visível(is) (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente) e 0 linhas de dados; mensagem da tela: "Não existem protocolo cadastrados."; controles inativos: "Filtrar" (Selecione um escrevente e preencha ao menos um dos filtros obrigatórios), "Imprimir" (Realize uma busca com resultados antes de prosseguir com a impressão); pré-filtro automático tentado antes de declarar a grade vazia: o botão "Filtrar" está desabilitado ("Você não tem permissão para ver protocolos de todos escreventes e seu usuário não é um usuário escrevente") mesmo com o filtro amplo; a grade permaneceu sem linhas). Há botão "Adicionar" na tela, mas o auto-seed estava desligado nesta execução. Outra rotina do sistema gera esses registros: M-61.0 — Adicionar Nova Natureza.

#### Descrição:
Na Central de Testamentos e Procurações (CTP), outorgantes pessoas jurídicas não podem outorgar poderes diretamente sem a indicação da pessoa física que as representa (sócio, administrador ou procurador).

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina M-61.0 (Adicionar Nova Natureza) para criar o registro necessário.
2. Reexecutar a auditoria da rotina C-CENTRAL-05.

* **Rotinas pré-requisito (executar antes):** **M-61.0**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Abra o protocolo da procuração no menu **Notas > Consultas > Protocolos**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados.".
2. Acesse a aba **Partes** e localize a Pessoa Jurídica outorgante.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
3. Selecione a empresa e clique na sub-aba **Representantes Legais**.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Representantes Legais] não localizado no DOM nem na Árvore de Acessibilidade, nem após 2 gatilho(s) revelador(es) seguro(s)
4. Caso o sócio já esteja listado mas o sistema não valide: exclua o vínculo e adicione novamente.
5. Selecione a pessoa física representante, marque o checkbox **Representante Ativo no Ato** e indique o título de representação (ex.: Administrador / Diretor).
6. Clique em **Salvar Vínculo** e, em seguida, em **Salvar Protocolo**.
7. Retorne ao módulo **Comunicações > CENSEC CTP**, recalcule a carga quinzenal e faça a transmissão.

* **Boas Práticas: Sempre cadastre primeiro a pessoa física do administrador e vincule-a à pessoa jurídica antes de puxar a empresa para a minuta.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [XRX] dependencia_cruzada_rotina
* **Bloqueio anterior:** passo 3 — Dependência Cruzada de Rotina: O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 3 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo. → **mantido** (agora: passo 3, Dependência Cruzada de Rotina)
* **Cura reaproveitada (passo 1):** "Notas > Protocolo" → "Notas > Protocolos" — não reconfirmada nesta execução (a dica não foi usada)
