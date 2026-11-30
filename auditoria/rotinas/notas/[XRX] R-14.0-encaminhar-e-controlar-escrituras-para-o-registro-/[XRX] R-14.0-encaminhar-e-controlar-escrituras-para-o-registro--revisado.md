---
id: R-14.0
titulo: 'Encaminhar e Controlar Escrituras para o Registro de Imóveis com Integração ONR'
modulo: notas
secao: R
auditoria_ui:
  data_execucao: '2026-11-30'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-4'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['V-5.1.5', 'D-3.19', 'D-3.23']
  contexto_pressuposto:
    entidade: 'protocolo'
    passo: 2
    aberto: true
    listagem: '#/protocolo'
    acao_linha: 'alterar'
    rota: '#/protocolo/alterar/2085'
    motivo: 'protocolo existente aberto em leitura a partir de Notas > Consultas > Protocolos (escrevente "Erik Marques" + Mês de recepção = "Outubro"; grade sem linhas ao abrir a tela; após acionar "Filtrar" a grade passou a ter 2 linha(s) (nada foi gravado); ação "alterar"); nada foi gravado'
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas'
        elemento_real: 'Notas > Consultas > Protocolos'
        camada: menu_path_resolution
        confianca: 0.8
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmx3qdf708m2fwy-29] | x=686, y=212, 327x21'
      - passo: 2
        alvo_documentado: 'Notas > Escrituras para Registro'
        elemento_real: 'Administração > Envio de escrituras para Registro'
        camada: menu_path_resolution
        confianca: 0.67
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmx3qhl0h15g4fq-61] | x=665, y=87, 192x20'
  historico_reauditoria:
    - data: '2026-11-30'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'dependencia_cruzada_rotina'
      tags_atuais: ['XRX']
      bloqueio_superado: false
      bloqueio_anterior:
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'No passo 2, a tela está sem dados (grade com 8 coluna(s) visível(is) (Protocolo, Tipo de envio, Data de envio, Cartório de R.I, Protocolo no R.I, Previsão de retorno) e 0 linhas de dados; controles inativos: "Filtrar" (Preencha ao menos um campo obrigatório para liberar o botão), "Imprimir" (Sem res'
      bloqueio_atual:
        passo: 2
        tipo: 'Dependência Cruzada de Rotina'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Notas'
          real: 'Notas > Consultas > Protocolos'
          confirmada_ao_vivo: true
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 8 coluna(s) visível(is) (Protocolo, Tipo de envio, Data de envio, Cartório de R.I, Protocolo no R.I, Previsão de retorno) e 0 linhas de dados; controles inativos: "Filtrar" (Preencha ao menos um campo obrigatório para liberar o botão), "Imprimir" (Sem resultados para imprimir.), "Salvar" (Nenhum registro selecionado), "Comunicar" (Nenhum registro selecionado)). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: V-5.1.5 — Inclusão de Múltiplos Imóveis, Exclusão e Clonagem de Imóveis no Protocolo; D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo.

#### Descrição:
O módulo de Escrituras para Registro do Orion TN 6.0 opera integrado via API ao ONR/SAEC, automatizando o envio de títulos notariais aos Cartórios de Registro de Imóveis. O sistema rastreia todo o ciclo de vida do registro imobiliário em 5 estágios padronizados (Encaminhado, Protocolado no RI com numeração automática, Devolvido com Exigência, Registrado e Entregue à parte).

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina V-5.1.5 (Inclusão de Múltiplos Imóveis, Exclusão e Clonagem de Imóveis no Protocolo) para criar o registro necessário.
2. Executar antes a rotina D-3.19 (Criar Protocolo de Nota) para criar o registro necessário.
3. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina R-14.0.

* **Rotinas pré-requisito (executar antes):** **V-5.1.5**, **D-3.19**, **D-3.23**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No módulo **Notas**, acesse a aba **Protocolos** e abra a escritura lavrada que contenha o imóvel devidamente cadastrado.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas"**, porém na versão atual do Orion TN a tela fica em **"Notas > Consultas > Protocolos"** (confiança: 80% — Semântica fechada sobre o catálogo canônico (Camada 3, ADR-037): "Notas > Consultas > Protocolos" — folha "Protocolos": radicais [protocolo] no texto (cobertura 100%), Dice com o título 0, ancestrais 100%, bônus de módulo 1; margem 0.12 sobre "Administração > Envio de escrituras para Registro" (candidato a confirmar na árvore lida ao vivo)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem protocolo cadastrados."; grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
2. No cabeçalho do protocolo, clique no botão **Encaminhar para Registro de Imóveis** (ou acesse o menu **Notas > Escrituras para Registro**).
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Envio de escrituras para Registro**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Escrituras para Registro"**, porém na versão atual do Orion TN a tela fica em **"Administração > Envio de escrituras para Registro"** (confiança: 67% — Item "Envio de escrituras para Registro" localizado na árvore de navegação em outra rota (0 de 1 segmentos ancestrais coincidem)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Tipo de envio, Data de envio, Cartório de R.I, Protocolo no R.I, Previsão de retorno).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Notas > Escrituras para Registro"
3. Na tela de envio, confira os dados da serventia imobiliária de destino e certifique-se de que o **Traslado Digital em PDF** e os documentos correlatos (guias de ITBI, certidões) estão vinculados na aba **Anexos**.
4. Clique no botão **Transmitir via ONR** para enviar eletronicamente os dados e arquivos à central registral.
5. Acompanhe a evolução na tela de **Escrituras para Registro**: o sistema receberá via webservice o número da prenotação/protocolo do RI e mudará o status para **Protocolado no RI**.
6. Em caso de apontamento de pendência, o status mudará para **Devolvido com Exigência**, exibindo a íntegra da nota devolutiva; quando concluído, atualizará para **Registrado**, permitindo registrar a entrega formal à parte.

* **Observação: O vínculo do número do protocolo do RI é realizado de forma 100% síncrona/automática através da integração da API, dispensando que o escrevente consulte e digite manualmente a prenotação externa.**
* **Importante: Caso ocorra alguma nota devolutiva, você pode sanar o apontamento no próprio Orion TN, anexar o aditamento ou certidão complementar e reenviar o título sem criar novo protocolo do zero.**
* **Dica / Caso Real do 0800: Evite o uso de aspas duplas, apóstrofos e quebras de linha manuais em campos de observações para comunicações com SISCOAF e CENSEC, prevenindo rejeições de schema XML.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [XRX] dependencia_cruzada_rotina
* **Bloqueio anterior:** passo não registrado — Dependência Cruzada de Rotina: No passo 2, a tela está sem dados (grade com 8 coluna(s) visível(is) (Protocolo, Tipo de envio, Data de envio, Cartório de R.I, Protocolo no R.I, Previsão de retorno) e 0 linhas de dados; controles inativos: "Filtrar" (Preencha ao menos um campo obrigatório para liberar o botão), "Imprimir" (Sem res → **mantido** (agora: passo 2, Dependência Cruzada de Rotina)
* **Cura reaproveitada (passo 1):** "Notas" → "Notas > Consultas > Protocolos" — reconfirmada ao vivo nesta execução (medida de novo pelo próprio motor, sem depender da dica)
