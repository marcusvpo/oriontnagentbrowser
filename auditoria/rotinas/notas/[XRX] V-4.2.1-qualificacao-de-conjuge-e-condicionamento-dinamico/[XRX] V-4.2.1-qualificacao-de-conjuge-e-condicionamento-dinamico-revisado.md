---
id: V-4.2.1
titulo: 'Qualificação de Cônjuge e Condicionamento Dinâmico pelo Estado Civil'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['C-MINUTA-04']
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['"Casado"']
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
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: C-MINUTA-04 — Criação e Parametrização de Modelos Dinâmicos de Minutas com Variáveis de Sistema.

#### Descrição:
Apresenta o fluxo de preenchimento dos dados do cônjuge no cadastro de partes do protocolo através da barra lateral de agrupamentos. Detalha a regra de condicionamento dinâmico de interface: a aba de cônjuge (ícone de coração) é ativada apenas quando o estado civil da parte for definido como "Casado" (ou equivalente), ocultando-se automaticamente quando for "Solteiro", "Divorciado" ou "Viúvo".

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina C-MINUTA-04 (Criação e Parametrização de Modelos Dinâmicos de Minutas com Variáveis de Sistema) para criar o registro necessário.
2. Reexecutar a auditoria da rotina V-4.2.1.

* **Rotinas pré-requisito (executar antes):** **C-MINUTA-04**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card de qualificação da parte (ex.: Outorgante), localize e selecione o campo **Estado Civil**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
2. Ao definir o estado civil como **"Casado"**:
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual ["Casado", Coração, "Solteiro"] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
   * Observe que o sistema exibirá automaticamente na barra lateral à esquerda o ícone de **Coração** (Dados do Cônjuge).
   * Se o estado civil for alterado para **"Solteiro"**, o ícone de coração será ocultado imediatamente pelo sistema.
3. Clique sobre o ícone de **Coração** na barra lateral para abrir a tela de qualificação do cônjuge.
4. Caso a parte tenha sido importada da ficha de firmas, verifique os dados do cônjuge carregados automaticamente.
5. Para preencher ou complementar manualmente:
   * Digite o **Nome**, **CPF**, **RG**, **Nacionalidade**, **Profissão** e demais dados qualificativos do cônjuge.
   * Utilize o ícone de **Lupa** caso deseje buscar os dados do cônjuge em cadastros prévios do cartório.
6. Para alternar entre a visualização da parte principal e a do cônjuge, clique no ícone **Dados da Parte** ou no ícone de **Coração** na barra lateral.
7. Conclua as alterações para salvar os dados no protocolo.

* **Observação: As informações do cônjuge registradas neste ato ficam gravadas no protocolo específico e passarão a compor a base de dados para futuros reaproveitamentos cadastrais.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**
