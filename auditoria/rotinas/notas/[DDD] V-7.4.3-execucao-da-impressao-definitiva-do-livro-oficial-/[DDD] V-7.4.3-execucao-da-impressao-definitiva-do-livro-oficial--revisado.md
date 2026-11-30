---
id: V-7.4.3
titulo: 'Execução da Impressão Definitiva do Livro Oficial e Atualização Automática de Folhas'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_dados_banco
  review_tags: ['DDD']
  carga: read_only
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  tipo_bloqueio: 'Dependência de Ambiente/Hardware'
  prints_geradas: 0
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([DDD]):**  
> A auditoria automática foi interrompida: **Dependência de Ambiente/Hardware**.
>
> **Motivo Técnico:** Os passos 3 a 8 dependem da impressora física abastecida com as folhas oficiais do livro, do serviço local da estação e da caixa de diálogo de impressão do Windows (Impressão Definitiva): periférico e serviço local indisponíveis no ambiente web de homologação.

#### Descrição:
Procedimento para envio da impressão oficial do livro de notas para a impressora física nas folhas de segurança do cartório no momento da colheita de assinaturas das partes. Esta rotina congela o texto do ato contra edições não autorizadas, gerencia a fila de impressão local e sincroniza automaticamente a numeração da folha final na base de dados do protocolo.

#### Roteiro Técnico para Execução Manual:
1. Reproduzir o passo a passo original desta rotina na estação de atendimento, com o periférico ou o serviço local disponível.
2. Conferir o resultado com a equipe de Produtos e, se persistir, abrir chamado no Suporte Siplan informando módulo, código da rotina e comportamento observado.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No momento em que as partes comparecerem para assinar o ato, acesse o protocolo em **Notas > Protocolo**, abra a aba **Editor** e clique na **Canetinha** da linha do **Livro**.
2. Faça a leitura e conferência final do documento com as partes, verificando a exatidão das cláusulas, qualificação, hashes da **CNIB**, valores e cotas.
3. Abasteça a impressora física com as folhas oficiais/folhas de segurança do livro notarial correspondentes à numeração informada.
4. Na barra de ferramentas inferior do editor, clique no botão **Impressão Definitiva**.
   * Ao acionar este comando, o sistema congela o texto do livro contra alterações diretas.
5. O sistema estabelecerá comunicação com o serviço local da máquina e acionará a caixa de diálogo de impressão do **Windows**:
   * **Alerta Operacional:** Caso a janela de seleção de impressora não salte automaticamente em primeiro plano sobre o navegador, localize e clique no ícone do **Java** piscando ou minimizado na barra de tarefas do Windows para exibir a janela.
6. Na janela de impressão do Windows, selecione a impressora do livro e confirme a impressão.
7. **Atenção:** **NÃO FECHE A GUIA DO NAVEGADOR MANUALMENTE**. Aguarde o próprio sistema processar o envio dos dados para a impressora e fechar a guia do editor automaticamente.
8. Ao concluir o envio, o **ORION TN** contabiliza a quantidade exata de páginas impressas e atualiza automaticamente o campo **Folha Final** no cadastro do protocolo.

* **Alerta Operacional: Caso a janela de seleção de impressora não salte automaticamente em primeiro plano sobre o navegador, localize e clique no ícone do **Java** piscando ou minimizado na barra de tarefas do Windows para exibir a janela.**
* **Importante: Caso o seu cartório utilize rotinas especiais de impressão (como impressão intercalada de páginas ímpares e depois pares, ou confirmação manual página por página), não tente realizar essas operações manualmente nas propriedades do driver da impressora. Solicite previamente a parametrização dessas rotinas ao suporte técnico da Siplan, permitindo que o sistema controle o fluxo de alimentação e confirmação de folhas de forma nativa e segura.**
* **Dica / Caso Real do 0800: Ajuste o espaçamento entrelinhas para 1.15 e margens para 2.0 cm na configuração de página do traslado para eliminar páginas residuais e otimizar o consumo de folhas oficiais.**
