---
id: V-4.2.5
titulo: 'Preenchimento Automático da Qualificação por IA e Scanner (OCR)'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_dados_banco
  review_tags: ['DDD']
  carga: read_only
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência de Dados no Banco de Homologação (Grade Vazia)'
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Processar']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([DDD]):**  
> A auditoria automática foi interrompida: **Dependência de Dados no Banco de Homologação (Grade Vazia)**.
>
> **Motivo Técnico:** No passo 3, a validação não pôde prosseguir: grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada.". Não existe botão Adicionar/Novo na tela. Nenhuma rotina do KB cria esses registros.

#### Descrição:
Demonstra o uso do recurso integrado de Inteligência Artificial e Reconhecimento Óptico de Caracteres (OCR) no card de partes. O módulo permite capturar imagens ou documentos em PDF (como RG, CNH, passaporte recebidos por WhatsApp/e-mail ou digitalizados no scanner físico) e converter instantaneamente os dados visuais em campos cadastrais preenchidos, com opção de complementar ou sobrescrever dados existentes.

#### Roteiro Técnico para Execução Manual:
1. Equipe de Produtos: popular o banco de homologação com ao menos um registro nesta tela.
2. Reexecutar a auditoria da rotina V-4.2.5.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card da parte a ser qualificada (ex.: Outorgado), localize o botão **Preenchimento com IA** (posicionado ao lado do ícone de lupa).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
2. Na janela do assistente de IA:
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
   * **Se possuir scanner conectado:** Clique na opção de digitalizar diretamente pelo scanner.
   * **Se possuir o arquivo no computador:** Clique no botão de upload/anexo e selecione o arquivo em formato PDF ou imagem (JPEG, PNG) da carteira de identidade / CNH.
3. Com o documento anexado na tela, clique no botão **Processar**.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Processar] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
4. O sistema executará a rotina de OCR e análise por IA sobre a imagem para reconhecer os campos qualificativos (Nome, CPF, RG, Filiação, Data de Nascimento, Órgão Expedidor, etc.).
5. Ao concluir o processamento, o sistema exibirá uma mensagem de confirmação:
   * **Manter e Complementar:** Preserva os dados já digitados no formulário e preenche apenas os campos vazios com o que a IA reconheceu.
   * **Sobrescrever:** Substitui todos os campos do formulário pelas informações extraídas do documento processado pela IA.
6. Escolha a opção desejada (caso o cadastro estivesse em branco, selecione **Sobrescrever**).
7. Observe o preenchimento automático de todos os campos correspondentes na qualificação da parte.

* **Se possuir scanner conectado: Clique na opção de digitalizar diretamente pelo scanner.**
* **Se possuir o arquivo no computador: Clique no botão de upload/anexo e selecione o arquivo em formato PDF ou imagem (JPEG, PNG) da carteira de identidade / CNH.**
* **Manter e Complementar: Preserva os dados já digitados no formulário e preenche apenas os campos vazios com o que a IA reconheceu.**
* **Sobrescrever: Substitui todos os campos do formulário pelas informações extraídas do documento processado pela IA.**
* **Observação: O módulo de preenchimento por Inteligência Artificial é um serviço avançado que depende de contratação e habilitação prévia junto às equipes comercial e de suporte técnico da Siplanweb.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**
