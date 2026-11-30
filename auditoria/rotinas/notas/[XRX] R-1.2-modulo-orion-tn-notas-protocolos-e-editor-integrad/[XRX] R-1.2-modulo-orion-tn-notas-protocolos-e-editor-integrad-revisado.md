---
id: R-1.2
titulo: 'Módulo ORION TN: Notas (Protocolos e Editor Integrado)'
modulo: notas
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.23', 'D-3.8', 'V-7.1.2']
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Editor Integrado']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 2
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Adicionar'
          deduzido_do_dom: false
          resultado: sem_efeito
        - tipo: button
          rotulo: 'Mais filtros'
          deduzido_do_dom: false
          resultado: sem_efeito
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 2
        alvo_documentado: 'Dados do Protocolo'
        elemento_real: 'Protocolo'
        camada: a11y_fuzzy_match
        confianca: 0.84
        texto_alterado: false
        evidencia: 'dom-measured | text:protocolo | x=14, y=94, 107x40'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 3, a tela está sem dados (grade com 10 coluna(s) visível(is) (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente) e 0 linhas de dados; controles inativos: "Filtrar" (Selecione um escrevente e preencha ao menos um dos filtros obrigatórios), "Imprimir" (Realize uma busca com resultados antes de prosseguir com a impressão)). Há botão "Adicionar" na tela, mas o auto-seed estava desligado nesta execução. Outra rotina do sistema gera esses registros: D-3.23 — Gerar Recibo de Protocolo; D-3.8 — Fazer Digitalização em Lote de Livros e Folhas; V-7.1.2 — Criação de Minuta e Inserção de Texto Externo no Editor do Protocolo.

#### Descrição:
O módulo de **Notas** é o ambiente dedicado à lavratura de escrituras públicas, procurações, testamentos e atas notariais, integrando a qualificação completa das partes com um editor de texto nativo para geração de minutas, livros e traslados.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
2. Executar antes a rotina D-3.8 (Fazer Digitalização em Lote de Livros e Folhas) para criar o registro necessário.
3. Executar antes a rotina V-7.1.2 (Criação de Minuta e Inserção de Texto Externo no Editor do Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina R-1.2.

* **Rotinas pré-requisito (executar antes):** **D-3.23**, **D-3.8**, **V-7.1.2**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Protocolo** para iniciar um novo atendimento ou **Notas > Consultas > Protocolos** para localizar atos em andamento.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
2. Na tela de protocolo, expanda e preencha os cartões modulares: **Dados do Protocolo**, **Qualificação das Partes**, **Imóveis** e **Negócio Jurídico**.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"Dados do Protocolo"**, porém na tela atual do Orion TN o elemento se chama **"Protocolo"** (confiança: 84% — Rótulo visível na tela equivalente por inclusão de nome (84%)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
3. Após inserir as partes e o objeto, expanda a barra lateral direita e clique no ícone do **Editor Integrado**.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Editor Integrado] não localizado no DOM nem na Árvore de Acessibilidade, nem após 2 gatilho(s) revelador(es) seguro(s)
4. Selecione o tipo de documento que deseja produzir: **Minuta**, **Livro** ou **Traslado**.
5. O sistema carregará as variáveis e cláusulas automaticamente no editor de texto; realize as revisões necessárias e clique em **Salvar**.

* **Observação: O layout modular em cartões permite recolher dados já preenchidos para manter a tela limpa e focada durante a digitação.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**
