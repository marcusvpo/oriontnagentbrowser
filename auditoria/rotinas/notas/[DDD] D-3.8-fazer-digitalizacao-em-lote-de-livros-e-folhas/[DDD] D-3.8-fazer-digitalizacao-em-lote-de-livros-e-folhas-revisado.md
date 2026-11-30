---
id: D-3.8
titulo: 'Fazer Digitalização em Lote de Livros e Folhas'
modulo: notas
secao: D
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_dados_banco
  review_tags: ['DDD']
  carga: mutation
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  tipo_bloqueio: 'Dependência de Ambiente/Hardware'
  prints_geradas: 0
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([DDD]):**  
> A auditoria automática foi interrompida: **Dependência de Ambiente/Hardware**.
>
> **Motivo Técnico:** A digitalização em lote de livros e folhas exige as folhas numeradas no scanner de alta produção da serventia (passo 3) antes de Digitalizar/Gravar Lote: hardware TWAIN indisponível no ambiente web de homologação.

#### Descrição:
A digitalização em lote de livros notariais processa grandes volumes de páginas físicas de escrituras e procurações. O Orion TN lê a numeração impressa do livro e das folhas, associando as imagens aos respectivos protocolos para viabilizar certidões reprográficas instantâneas.

#### Roteiro Técnico para Execução Manual:
1. Reproduzir o passo a passo original desta rotina na estação de atendimento, com o periférico ou o serviço local disponível.
2. Conferir o resultado com a equipe de Produtos e, se persistir, abrir chamado no Suporte Siplan informando módulo, código da rotina e comportamento observado.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Cadastros > Digitalização em Lote > Livros**.
2. Preencha o **Número do Livro** (ex: Livro 250) e defina a **Página Inicial** e **Página Final** a digitalizar.
3. Posicione as folhas numeradas no scanner de alta produção.
4. Clique em **Digitalizar** ou **Importar Arquivos**.
5. O sistema processará as imagens e vinculará cada folha ao protocolo notarial que utilizou aquela numeração.
6. Confira a grade de conferência e clique em **Gravar Lote**.

* **Observação: As imagens gravadas alimentam diretamente o módulo de certidões, permitindo emitir reprográficas com um clique sem necessidade de manuseio do livro físico.**
* **Dica / Caso Real do 0800: Ajuste o espaçamento entrelinhas para 1.15 e margens para 2.0 cm na configuração de página do traslado para eliminar páginas residuais e otimizar o consumo de folhas oficiais.**
