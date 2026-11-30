---
id: V-4.3.5
titulo: 'Qualificação de Representantes Legais e Procuradores em Pessoa Jurídica e Física'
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
  rotinas_pre_requisito: ['V-4.3.4']
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Representantes']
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
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: V-4.3.4 — Cadastro de Pessoa Jurídica e Gestão do Quadro Societário (Sócios).

#### Descrição:
Orienta a ativação da funcionalidade "Possui Representante" para qualificar procuradores, tutores, curadores, inventariantes e administradores legais, tanto para Pessoas Jurídicas quanto para Pessoas Físicas representadas no ato notarial. Explica o preenchimento, a seleção do tipo de representação, o reaproveitamento via lupa e a indicação de representante padrão.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina V-4.3.4 (Cadastro de Pessoa Jurídica e Gestão do Quadro Societário (Sócios)) para criar o registro necessário.
2. Reexecutar a auditoria da rotina V-4.3.5.

* **Rotinas pré-requisito (executar antes):** **V-4.3.4**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card da parte principal (seja Pessoa Jurídica ou Pessoa Física):
   [aqui vai a print "passo-01.png"]
   > [!NOTE] As opções **Possui Representante** não estavam visíveis na tela durante a auditoria (dependem de um registro selecionado na listagem). Print sem demarcação.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
   * Localize e marque a opção/flag **Possui Representante**.
2. O sistema abrirá imediatamente o agrupamento de **Representantes** (posicionado logo acima do bloco de sócios no caso de PJ).
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Representantes] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. No primeiro card de representante exibido:
   * No campo **Tipo de Representante**, selecione a natureza da representação (ex.: *Procurador*, *Administrador*, *Diretor*, *Tutor*, *Curador*, *Inventariante*).
   * Qualifique o representante informando **CPF**, **Nome Completo**, **RG**, **Estado Civil**, **Profissão** e **Endereço** (utilize o ícone de **Lupa** para puxar dados cadastrais já existentes).
   * Caso haja mais de um representante e este seja o principal signatário, marque a opção **Representante Padrão**.
4. Para incluir outros representantes / procuradores adicionais:
   * Clique no botão **Adicionar Representante**.
   * Preencha a qualificação no novo card gerado.
5. Para remover um representante cadastrado, clique no botão **X** no card correspondente.
6. Salve o protocolo para registrar os vínculos de representação.

* **Observação: Ao redigir a escritura ou termo notarial no editor integrado, o sistema utilizará as informações cadastradas neste bloco para estruturar a cláusula de representação ("neste ato representada por seu procurador/administrador...").**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**
