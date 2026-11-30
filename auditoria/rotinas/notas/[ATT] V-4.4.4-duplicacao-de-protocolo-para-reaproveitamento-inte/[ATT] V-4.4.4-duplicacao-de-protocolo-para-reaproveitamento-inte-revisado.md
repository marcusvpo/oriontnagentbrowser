---
id: V-4.4.4
titulo: 'Duplicação de Protocolo para Reaproveitamento Integral de Partes'
modulo: notas
secao: V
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
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Protocolo']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T05:57:33.286Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Protocolo']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Protocolo']
    pistas_mapa_rotas:
      - alvo: 'Protocolo'
        menu: 'Configurações > Parametrizações'
        rota: '#/configuracoes'
        encontrado_em: 'tab'
        rotulo_real: 'Protocolo'
      - alvo: 'Protocolo'
        menu: 'Notas > Novo protocolo'
        rota: '#/protocolo/cadastrar'
        encontrado_em: 'section'
        rotulo_real: 'Protocolo'
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      alvos_ausentes_nivel2: ['Protocolo']
    sugestao_reescrita: 'Sugestão de reescrita: Protocolo não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "Protocolo", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Notas > Novo protocolo; Notas > Consultas > Movimentação financeira por protocolo; Relatórios > Livro Protocolo; Configurações > Cadastros auxiliares > Situação do protocolo (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Protocolo**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Protocolo" aparece em **Configurações > Parametrizações** (#/configuracoes, aba **Protocolo**); "Protocolo" aparece em **Notas > Novo protocolo** (#/protocolo/cadastrar, seção **Protocolo**).
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Protocolo** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Protocolo** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
O recurso de duplicação de protocolo do **ORION TN** permite criar um novo protocolo de forma instantânea contendo todas as partes e qualificações cadastradas no ato de origem. Essa funcionalidade é amplamente utilizada em atos notariais complexos, como escrituras com sucessivas cessões de direitos em um mesmo instrumento, garantindo que o operador não precise redigitar qualificações extensas. O vínculo entre os atos é consolidado no momento da emissão do recibo através da atribuição do mesmo número de **Livro** e **Folha**.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Abrir no sistema o **Protocolo** que já contenha todas as partes devidamente cadastradas e qualificadas.
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Protocolo] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Na barra de ferramentas superior da tela do protocolo, localizar e clicar no botão **Duplicar protocolo**.
3. O sistema exibirá uma mensagem de confirmação: *"Deseja copiar todos os dados desse protocolo?"*.
4. Clicar no botão **Sim** (ou **Confirmar**) para autorizar a duplicação.
5. O sistema abrirá automaticamente uma **nova guia** no navegador de internet carregando um protocolo recém-criado com novo identificador numérico, contendo todas as partes e dados qualificativos já preenchidos.
6. Na nova guia, efetuar os ajustes e personalizações necessárias para o novo ato (como objeto, valores, tipo de negócio ou eventuais inversões de polos).
7. Prosseguir com a elaboração da minuta e conferência dos dados.
8. Ao finalizar e gerar o recibo de custas do novo protocolo, informar o mesmo **Livro** e **Folha** do ato anterior, estabelecendo o vínculo notarial e financeiro entre os protocolos duplicados.

* **Observação: A duplicação cria um protocolo autônomo com número próprio, mantendo a integridade dos dados do protocolo original.**
* **Observação: O trabalho em abas separadas do navegador permite manter o protocolo original aberto em uma guia enquanto se edita o novo protocolo na outra.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**
