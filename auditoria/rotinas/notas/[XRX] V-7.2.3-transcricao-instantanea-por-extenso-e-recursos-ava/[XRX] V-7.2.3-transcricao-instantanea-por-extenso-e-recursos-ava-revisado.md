---
id: V-7.2.3
titulo: 'Transcrição Instantânea por Extenso e Recursos Avançados no Orion Editor'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.19', 'D-3.23', 'D-3.22']
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Editor']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Editor'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** O manual trabalha sobre um protocolo que precisa existir antes (criado em outra rotina) e o alvo do passo 1 não estava na tela. Rotinas que o criam: D-3.19 — Criar Protocolo de Nota; D-3.23 — Gerar Recibo de Protocolo; D-3.22 — Registrar Custas do Protocolo.

#### Descrição:
O Orion Editor na versão 6.0 conta com a ferramenta integrada de Transcrição por Extenso de 1 clique em sua barra de ferramentas principal. Com esse recurso, o escrevente digita valores monetários (como R$ 100.000,00) ou grandezas métricas (como 134,88 m²) e obtém a transcrição notarial por extenso exata instantaneamente.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.19 (Criar Protocolo de Nota).
2. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo).
3. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo).
4. Com o protocolo aberto, reexecutar a auditoria da rotina V-7.2.3.

* **Rotinas pré-requisito (executar antes):** **D-3.19**, **D-3.23**, **D-3.22**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No módulo **Notas**, abra o protocolo do ato e clique na aba **Editor** para acessar a minuta notarial.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Editor"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Editor"
2. No corpo do texto, digite o numeral que deseja transcrever (exemplo: `100.000,00` ou `134,88`).
3. Selecione o número com o cursor ou posicione o cursor imediatamente após a quantia digitada.
4. Na barra de ferramentas superior do **Orion Editor**, clique no ícone **Transcrever por Extenso** (ou botão **Extenso**).
5. Escolha o formato desejado no menu suspenso rápido (como **Moeda (R$)** para valores financeiros ou **Metros Quadrados (m²)** para medidas de imóveis) e clique em **Inserir**.
6. O sistema substituirá ou complementará o número com a redação formal por extenso padronizada no padrão notarial.

* **Observação: Para valores monetários, o sistema transcreve automaticamente no formato: `R$ 100.000,00 (cem mil reais)`. Para medidas de área, transcreve: `134,88 m² (cento e trinta e quatro metros quadrados e oitenta e oito decímetros quadrados)`.**
* **Importante: Não é necessário abrir ferramentas externas de texto; a conversão é nativa do Orion Editor e preserva a tipografia e o alinhamento das cláusulas da serventia.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**
