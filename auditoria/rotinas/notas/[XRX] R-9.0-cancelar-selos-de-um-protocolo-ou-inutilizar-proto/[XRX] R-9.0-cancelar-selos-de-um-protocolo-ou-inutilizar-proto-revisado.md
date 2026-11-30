---
id: R-9.0
titulo: 'Cancelar Selos de um Protocolo ou Inutilizar Protocolo'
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
  rotinas_pre_requisito: ['D-3.19', 'D-3.23', 'D-3.22']
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['"X" (Excluir)']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Protocolo'
        elemento_real: 'Notas > Protocolos'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwyiotzl8i37l1-18] | x=503, y=67, 183x21'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Não há nenhum registro carregado na tela."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.

#### Descrição:
Permite excluir atos individuais de um protocolo gerando selo digital de cancelamento perante o Tribunal de Justiça, ou inutilizar o protocolo por completo quando o ato não for concretizado pelas partes.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.19 (Criar Protocolo de Nota) para criar o registro necessário.
2. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
3. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina R-9.0.

* **Rotinas pré-requisito (executar antes):** **D-3.19**, **D-3.23**, **D-3.22**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. **Para cancelar selos de atos específicos:** Acesse **Notas > Protocolo**, abra o ato e acesse a aba de **Custas**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Protocolo"**, porém na versão atual do Orion TN a tela fica em **"Notas > Protocolos"** (confiança: 88% — Equivalência de folha: "Protocolo" ≡ "Protocolos" (mesma chave de folha sob "Notas")). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não há nenhum registro carregado na tela."; grade vazia ().
2. Localize a linha do ato que deve ser cancelado e clique no botão **"X" (Excluir)**.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não há nenhum registro carregado na tela."; grade vazia ().
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual ["X" (Excluir)] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. O sistema gerará automaticamente o selo digital de cancelamento correspondente e fará a comunicação de estorno com o TJ.
4. **Para inutilizar um protocolo por completo:** Abra o protocolo em **Notas > Protocolo** e clique no botão **Inutilizar Protocolo** na barra de ferramentas superior.
5. Confirme a operação; o sistema emitirá o selo de cancelamento (sigla **XA**), alterando o status do protocolo em definitivo para **"Inutilizado"**.

* **Importante: Protocolos com status "Inutilizado" são bloqueados pelo sistema e não podem ser reabertos ou reaproveitados para lavratura.**
* **Dica / Caso Real do 0800: Ao realizar a carga de selos ou papéis no **Orion Estoque**, confira sempre os dígitos verificadores e a série física antes de confirmar para evitar desalinhamento na sequência mecânica de lavratura.**
