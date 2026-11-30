---
id: C-GERAL-09
titulo: 'Procedimento de Triagem e Encaminhamento de Incidentes de Banco de Dados ao Suporte N2 Siplan'
modulo: geral
secao: C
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
> **Motivo Técnico:** O procedimento de triagem não tem caminho de menu nem tela própria: depende da tecla Print Screen da estação (passo 2), de um diálogo de erro real com Detalhes Técnicos/Ver Log que só existe quando o incidente ocorre (passo 3) e do atendimento externo do 0800 Siplan com acesso remoto do analista N2 (passos 5 a 7): serviço externo e estação de trabalho indisponíveis no ambiente web de homologação.

#### Descrição:
Determinados incidentes decorrem de falhas estruturais, corrupção pontual de índices de banco de dados, deadlocks de concorrência profunda ou inconsistências de integridade que não possuem comandos de resolução disponíveis na interface visual do operador. Nesses casos, o assistente adota uma postura empática e resolutiva: acolhe a urgência do cartório, realiza a triagem prévia dos itens de tela e fornece o texto exato do diagnóstico para encaminhamento ao suporte técnico especializado (N2 / Engenharia da Siplan).

#### Roteiro Técnico para Execução Manual:
1. Reproduzir o passo a passo original desta rotina na estação de atendimento, com o periférico ou o serviço local disponível.
2. Conferir o resultado com a equipe de Produtos e, se persistir, abrir chamado no Suporte Siplan informando módulo, código da rotina e comportamento observado.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Verifique se a falha decorre de campos obrigatórios não preenchidos, regras de validação cadastral ou permissões de usuário (esgote primeiro as verificações de tela aplicáveis).
2. Pressione a tecla `Print Screen` da estação de trabalho para registrar a mensagem exata exibida na tela de erro.
3. Se a mensagem contiver o botão **Detalhes Técnicos / Ver Log**, clique nele e acione o botão **Copiar Log para Área de Transferência**.
4. Anote o número do protocolo, livro ou folha exata envolvida no incidente.
5. Acesse o portal do cliente Siplan ou entre em contato pelo telefone/WhatsApp oficial do suporte (0800 Siplan).
6. Envie a seguinte descrição padronizada de triagem:
   * **Serventia:** [Nome e Código do Cartório]
   * **Módulo e Versão:** Orion TN 6.0
   * **Ato / Protocolo Afetado:** [Número do protocolo ou livro]
   * **Ação Executada:** [Descrever o clique ou comando exato que disparou o erro]
   * **Log de Erro Capturado:** [Colar o texto copiado do log de banco de dados].
7. Aguarde a conexão remota do analista N2 da Siplan para aplicação do patch corretivo ou script de banco de dados homologado.

* **Dica: Nunca tente executar comandos manuais no banco de dados (`DROP`, `UPDATE` via pgAdmin) por conta própria sem a supervisão e homologação expressa da engenharia da Siplan, sob risco de corrupção do acervo notarial.**
