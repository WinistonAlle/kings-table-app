# Checklist do produto

Atualizado em 17/12/2026. Escopo integral: docs/PROJETO-app.md, docs/PROJETO-site.md,
docs/AUTENTICACAO.md, docs/PROXIMA-ETAPA.md e catalogo FEATURES da landing.
Web primeiro; mobile depois. Historico antigo nao substitui evidencia atual.

### Auditoria Remota Em 17/12/2026 - Em Andamento

- Mesmo projeto reativado ate ACTIVE_HEALTHY, organizacao winiston dev,
  plano free. Historico remoto real tem quatro versoes, prefixo compativel
  com as 67 canonicas; 63 pendentes. Sem db push, reparo de historico ou DDL.
- Inicial de 53 statements reconstruida byte a byte (MD5 c1d4a55b62ab72fe77b1a01c3f0e4d81),
  segunda migration identica; dois CHECKs seguintes conferidos diretamente,
  so comentarios/espacos diferentes. Schema remoto lido: 11 tabelas/RLS,
  93 colunas, 41 constraints, 24 policies, duas funcoes; 13 contagens exatas
  zeradas, incluindo usuarios Auth e objetos Storage. Advisor security sem
  lints; isso nao comprova ausencia de riscos nem isolamento A/B real.
- Evidencias privadas em output/cloud-preflight-2026-12-17-hYWu3f/, modo
  0600: audit, history e comparison. Sem dados pessoais/chaves. Nao e backup
  pg_dump/restauracao comprovada. Extensoes, grants, trigger e publicacao
  conferidos; pg_jsonschema e pg_cron disponiveis mas nao instalados.
- Usuario autorizou migrar depois de conferencia/ensaio com rollback, sem
  gastos, apagar dados ou publicar site. Ensaio preparado com 63 migrations
  e suites de presets/cash/reentrada em savepoints, rollback externo e
  guards. Ainda NAO executado; nao comprova migrations ou testes no remoto.
- CLI padrao usa outra conta: consulta readonly explicita ao alvo recebeu
  403. Perfil isolado packages/db/cli-profile.json passou no parser e pediu
  token proprio, sem herdar outro login. Fluxo de login aguarda codigo
  temporario. MCP segue acessivel. Nao contornar permissao, renumerar
  migrations ou mudar conta padrao dos outros projetos.
- D02/D03/D08/D11 permanecem abertos. Sem alteracao de schema, ambiente,
  flags, URLs ou publicacao. Detalhes atualizados em MIGRACAO-NUVEM.md.

### Retomada E Preparacao Da Nuvem Em 17/12/2026 - Em Andamento

- LEIA-PRIMEIRO.md prevalece sobre os procedimentos locais antigos: nao
  reiniciar Colima/Docker. Projeto existente hjxjxhnpcukwimiksbbz confirmado
  INACTIVE pelo MCP; list_migrations expirou, sem conclusao sobre o schema.
- Usuario autorizou reativacao sem gastos. restore_project retornou sucesso;
  consultas seguintes ainda COMING_UP. Nenhuma migration aplicada nem
  variavel de ambiente/flag/Vercel alterada nesta etapa.
- Novo preflight offline inventaria 67 migrations canonicas com SHA-256 e
  compara um snapshot explicito do historico. Nao conecta, aplica SQL ou le
  segredos. Historico ausente/pausado nao equivale a banco vazio; lacunas e
  versoes desconhecidas bloqueiam a sequencia. Schema nao e comparado por
  esse comando. Procedimento e gates em docs/MIGRACAO-NUVEM.md.
- Seis testes de preflight e quatro de observacao de processos SQL passaram
  no Node (10/10). CLI real sem historico terminou 2, pending null; flags de
  escrita recusadas. Tipos e suite integral do app passaram nesta retomada;
  nao representam validacao de Auth/HTTP remoto ou rollout na nuvem.
- Grafo atualizado por AST sem API/LLM: 3505 nos, 10942 arestas, 193
  comunidades. .graphifyignore exclui exports/QA/.env/chaves; fontes geradas
  e .env ausentes do grafo conferidos. Backup gerado pelo proprio Graphify;
  nenhum export ou dado do usuario apagado. 114 SQLs seguem sem parser.
- D02/D03/D08/D11 seguem em andamento/pendentes conforme suas linhas: faltam
  banco ativo, historico/schema reais, backup/ensaio e rollout autorizado,
  alem dos cenarios de sincronizacao ainda abertos. LEIA-PRIMEIRO mantido.

## Estados

- pendente: requisito completo ainda nao implementado, mesmo com uma parte existente.
- em andamento: implementacao ou verificacao ativa.
- implementado: codigo existe para o escopo indicado; validacao integral ainda falta.
- validado: evidencia atual cobre o requisito inteiro, incluindo erros e fluxo real.

Nenhuma area ampla e validada apenas por build ou teste unitario. Resultados
historicos estao nos documentos de passagem; os caminhos abaixo sao relativos
a apps/app quando nao indicado. Atualizar cada item ao concluir sua verificacao.

## Prioridades e dependencias

1. Fechar qualidade do relogio em andamento: invariantes, congelamento, TV,
   audio, responsividade, movimento reduzido e encerramento.
2. Consolidar persistencia e identidade online antes de QR, RSVP e controle remoto.
   Definir dono/co-host/participante, operacoes idempotentes, concorrencia,
   fila offline e recuperacao; nao substituir sincronizacao por backup manual.
3. Completar jogadores, regras de entradas, financeiro e auditoria autenticada.
4. Ligas/temporadas e comunicacao; formatos e calculadoras; IA depois da base.
5. Plataforma avancada, jogo online e mobile continuam no escopo, nao excluidos.

## Catalogo Integral

Os 106 itens da landing sao requisitos do sistema, nao prova de disponibilidade.
A descricao preserva o escopo original; a coluna de evidencia identifica apenas
as partes encontradas. Pendencias de configuracao/custo nunca autorizam gastos.

### Criação de mesas

| ID | Requisito e criterio de entrega | Estado | Evidencia ou lacuna |
|---|---|---|---|
| F001 | **Nome e buy-in livre**: Defina o nome da mesa e qualquer valor de entrada, inclusive com centavos. | implementado | types/index.ts; app/tournament/create.tsx; teste-estrutura.ts |
| F002 | **Estruturas de blinds**: Use Deep Stack, Regular, Turbo ou Hyper como sugestão, edite cada nível ou crie sua estrutura do zero. | implementado | StructureEditor.tsx e presets locais; criacao web na conta personalizada (V32). V39 adiciona base SQL/transporte/helper para substituir estrutura antes do inicio, com corridas/rollback e Auth/HTTP locais reais. V40 integra editor em mesa online existente; V41 cobre rede/fila/reload, conflito/arquivo e recibo perdido sem duplicacao. V42 integra selecao de presets confirmados, copia independente e pendencia bloqueada; V44 salva novo preset sem alterar mesa, com rede/reload/retry; V45 cobre leitura local interrompida apos fila e recibo perdido deste salvamento. Saida durante registro, troca sem reload, remoto e outros browsers ainda pendentes. |
| F003 | **Intervalos e ante**: Escolha a duração de cada nível, os intervalos, os valores de small blind, big blind e ante. | implementado | StructureEditor.tsx; lib/estrutura.ts |
| F004 | **Regras da casa**: Configure reentradas, rebuys, add-ons, bounties, limites e o ritmo da noite. | pendente | Reentradas e add-ons locais existem; faltam regras completas de rebuy/bounty e limites. |
| F005 | **Biblioteca de configurações**: Salve, duplique e compartilhe estruturas, conjuntos de fichas e tabelas de premiação por código. | em andamento | Presets locais e biblioteca web da conta sob flag, com resolucao/copia de conflitos (V25), selecao na mesa (V42), reserva/retry estavel (V43), salvamento direto do rascunho (V44), recuperacao da leitura local/recibo perdido na UI (V45) e duplicacao explicita independente (V46). Faltam saida durante registro, troca sem reload, edicao geral, fichas, premios e codigo compartilhavel; rollout remoto pendente. |
| F006 | **Calendário de noites**: Organize data, horário, local e etapas em um calendário, com lembretes e integração com sua agenda. | pendente | Agenda local por noite; faltam calendario, lembretes e integracao. |
| F007 | **Convites e presença**: Convide por link, código ou WhatsApp e acompanhe quem confirmou, está em dúvida ou não vai. | em andamento | Gestao local/WhatsApp; comandos `invite.add/attendance/remove/checkIn` integrados a UI web da conta sob flag (V38), com duplicidade, check-in reutilizando jogador, fila duravel, conflito real e retry de resposta perdida em Auth/HTTP/IndexedDB locais reais. Faltam link, codigo, RSVP pelo convidado, Realtime, co-host e validacao remota. |
| F008 | **Lista de espera**: Organize vagas, desistências e entrada tardia sem perder a ordem dos participantes. | em andamento | Excesso entra em espera; vagas liberadas promovem pela ordem de ingresso na fila. Retornar a espera vai para o fim; a posicao usa waiting_since (data original para legado) e UUID no desempate. V38 integra a UI web sob flag e confere mesa cheia, promocao, retorno a fila, retirada e reload com Auth/HTTP locais reais. Contagem de reservas deduplica jogador/convidado conforme SQL; unitarios preservam microssegundos. Entrada tardia local e SQL existem. Faltam ingresso pelo convidado remoto, entrada de convidados durante partida, Realtime, outros browsers e projeto remoto. |
| F009 | **Sorteio de assentos**: Distribua os jogadores automaticamente ou escolha os lugares manualmente. | implementado | SeatManager.tsx; lib/assentos.ts; teste-assentos.ts |
| F010 | **Múltiplas mesas**: Balanceie jogadores, mova participantes e desfaça mesas conforme o campo diminui. | pendente | Assentos por mesa locais; faltam balanceamento, quebra e avisos. |
| F011 | **Identidade da mesa**: Escolha cores, naipes, ícones, imagens, temas e identidade visual para cada grupo ou clube. | pendente | Naipe/cor locais; faltam imagens, temas, icones e branding por grupo. |
| F012 | **Do início ao encerramento**: Acompanhe preparação, início, andamento, aprovação dos resultados e fechamento da noite. | pendente | Fluxo local existe; falta aprovacao formal do resultado. |

### Relógio e blinds

| ID | Requisito e criterio de entrega | Estado | Evidencia ou lacuna |
|---|---|---|---|
| F013 | **Agora e a seguir**: Veja tempo restante, nível, small blind, big blind, ante e o próximo nível. | implementado | blinds/[id].tsx; display/[id].tsx |
| F014 | **Um relógio por torneio**: Troque de mesa preservando a estrutura, o nível e o tempo de cada torneio. | implementado | blindsStore.ts; teste-clock-controls.ts |
| F015 | **Pausar e retomar**: Pause, retome, avance ou volte um nível quando a mesa precisar. | implementado | lib/timer.ts; teste-timer.ts |
| F016 | **Tempo ao voltar**: Ao desbloquear a tela ou reabrir o app, o relógio acompanha o tempo realmente decorrido. | implementado | lib/timer.ts; teste-persistencia.ts |
| F017 | **Modo TV e projetor**: Exiba relógio, blinds, intervalos, jogadores restantes e premiação em tela cheia. | em andamento | Apresentacao local existe; validacao atual em andamento, remoto pendente. |
| F018 | **Controle pelo celular**: O organizador controla a noite enquanto a TV, o tablet e os jogadores acompanham. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F019 | **Sincronização ao vivo**: Mantenha as telas alinhadas pelo mesmo tempo de referência, sem relógios correndo separados. | em andamento | Nucleo de relogio autoritativo no Supabase local: ancora independente de updated_at, leitura pela hora do servidor, comandos transacionais e corridas validadas. UI, Realtime, reconciliacao offline e remoto ainda pendentes. |
| F020 | **Intervalos programados**: Inclua pausas na estrutura e acompanhe o tempo de descanso até a retomada. | implementado | lib/estrutura.ts; lib/timer.ts |
| F021 | **Alertas visuais**: Destaques nos segundos finais e na mudança de nível ajudam a perceber o próximo blind. | em andamento | Pulso/clarao existentes; modo reduzido aplicado tambem ao anel e estado final explicito. Conferencia visual em Chromium desktop e 390 px em 24/09; faltam validar virada/ultimos segundos visualmente e outros navegadores. |
| F022 | **Avisos sonoros e voz**: Receba anúncios de mudança de nível, último minuto e início ou fim do intervalo. | em andamento | Web: som e voz pt-BR com controles separados e testes, incluindo salto manual de nivel pausado, ultimo minuto, intervalo e fim da estrutura. Chromium no preview: criar mesa, ativar voz, avancar nivel, conferir fala capturada e ausencia de fala ao desligar; falha de sintese mostrou aviso sem quebrar o relogio. Capturas 390/1440 px inspecionadas, sem overflow horizontal. Anuncios so ocorrem com a aba visivel; voz depende de gesto/voz do navegador. Faltam audio/voz nativos, aviso confiavel em segundo plano e validacao em outros navegadores/aparelhos. |
| F023 | **Hand-for-hand**: Controle a bolha com rodadas sincronizadas e congelamento do relógio quando necessário. | em andamento | Congelamento local e comando transacional integrado a UI web da conta sob flag (V34); saida pausada e bloqueio de retomada testados com Auth/HTTP locais reais. Coordenacao de rodadas multimesa e remoto continuam pendentes. |
| F024 | **Shot clock**: Acompanhe o tempo de decisão nas mesas que usam limite por ação. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F025 | **Atividades no celular**: Acompanhe o torneio com notificações e Live Activities, incluindo Dynamic Island em aparelhos compatíveis. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F026 | **Tela ligada e baixo consumo**: Mantenha a apresentação ativa, com opções de baixo consumo, contraste e movimento reduzido. | pendente | Keep-awake existe; pulso, clarao e anel do relogio respeitam preferencia do sistema, inclusive mudanca em tempo real. Falta opcao de baixo consumo, ajuste de contraste e auditoria de movimento do restante da apresentacao. |

### Ranking de liga

| ID | Requisito e criterio de entrega | Estado | Evidencia ou lacuna |
|---|---|---|---|
| F027 | **Classificação automática**: Reúna posições, pontos, pódio e resultados das noites encerradas. | pendente | Ranking local por nome; identidade de jogador e liga ainda pendentes. |
| F028 | **Pontuação da sua liga**: Defina fórmulas, pontos por posição, participação, vitória, ITM e bônus por bounty. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F029 | **Temporadas e etapas**: Organize campeonatos, calendário de etapas e várias ligas independentes. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F030 | **Melhor de N e descartes**: Conte os melhores resultados, descarte as piores etapas e configure critérios de desempate. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F031 | **Ranking projetado**: Acompanhe como a classificação pode mudar durante a noite, antes do resultado final. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F032 | **Perfil por jogador**: Consulte participações, vitórias, prêmios, saldo, ITM e retorno sobre o investimento. | pendente | Agregados por nome locais; falta perfil persistente individual. |
| F033 | **Evolução e tendências**: Compare desempenho por período, temporada, formato, mesa e local. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F034 | **Confrontos diretos**: Veja resultados contra cada adversário e o histórico das rivalidades do grupo. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F035 | **Badges e conquistas**: Reconheça vitórias, consistência, eliminações, marcos e destaques da temporada. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F036 | **Prêmios de temporada**: Defina reconhecimentos e premiações para além de uma única noite. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F037 | **Página pública da liga**: Compartilhe calendário, classificação, resultados, prêmios e acompanhamento ao vivo. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F038 | **Estatísticas por local**: Compare noites e desempenho entre casas, clubes e outros ambientes de jogo. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F039 | **Enquetes e comunicados**: Combine datas, regras e decisões do campeonato com o grupo. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |

### Jogadores e entradas

| ID | Requisito e criterio de entrega | Estado | Evidencia ou lacuna |
|---|---|---|---|
| F040 | **Cadastro simples**: Adicione participantes por nome, apelido, avatar e contato, sem complicar a entrada na mesa. | em andamento | Entrada/correcao de nome locais e web na conta sob flag. V33: Chromium com Auth/HTTP local confirmou nomes, duplicidade, retirada, persistencia/conflito e isolamento. Faltam apelido, avatar, contato e validacao remota. |
| F041 | **Perfis sem duplicação**: Identifique cadastros repetidos e reúna o histórico de uma mesma pessoa. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F042 | **Entradas e recompras**: Registre buy-ins, reentradas, rebuys, add-ons e observações por jogador. | em andamento | Contadores locais e gestao web na conta sob flag. V33: compras/correcao, limites, eventos SQL reais, reload/RPC interrompido e isolamento passaram Chromium local. Faltam rebuy distinto, observacoes, custos independentes, UI em torneio rodando e remoto. |
| F043 | **Eliminação e colocação**: Marque saídas, atribua posições e corrija uma eliminação registrada por engano. | implementado | Fluxo local e entrada tardia testados no app/Chromium. `player.eliminate` e `player.undoElimination` transacionais passaram SQL e Auth/HTTP no Supabase local, incluindo ordem de desfazer, reenvio, conflito, isolamento e corrida com entrada tardia. Falta ativar e reconciliar na UI online, validar em remoto e aprovar resultado formalmente. |
| F044 | **Painel do jogador**: Veja assento, mesa, blinds, relógio, posição, premiação e avisos em um único lugar. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F045 | **Acesso por QR Code**: Entre por QR Code, link, PIN ou magic link, sem precisar instalar um aplicativo. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F046 | **Movimentações de mesa**: Receba avisos de troca de assento ou mesa e confirme que a mudança foi recebida. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F047 | **Permissões por função**: Separe os acessos de anfitrião, co-host, organizador, participante e convidado. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F048 | **Equipe de operação**: Distribua funções de proprietário, administrador, floor e dealer nos eventos maiores. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F049 | **Passagem de organização**: Compartilhe o controle ou entregue a operação a outro anfitrião durante a noite. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F050 | **Confirmações de ações**: Confira eliminações, pagamentos, premiações e encerramentos antes de concluir. | pendente | Confirmacoes locais; remocao de entrada preserva atividade financeira mesmo apos reversao do status e recarga. Ainda faltam validar todos os fluxos e autorizacao online. |
| F051 | **Acompanhamento de convidados**: Compartilhe uma visão somente de leitura para amigos e espectadores. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F052 | **Lembretes e avisos**: Receba convites, confirmações de presença, anúncios e atualizações da noite. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |

### Controle de pagamentos

| ID | Requisito e criterio de entrega | Estado | Evidencia ou lacuna |
|---|---|---|---|
| F053 | **Pago, pendente ou contestado**: Acompanhe o estado de cada pagamento e confirme os valores recebidos. | em andamento | Estado por jogador local e web na conta sob flag. V33: total confirmado, evento SQL, compra voltando a pendente, confirmacao recusada/aceita e recibo perdido/retry sem duplicacao passaram Chromium com Auth/HTTP local. Faltam granularidade por recebimento, comprovantes/historico na UI, remoto e reconciliacao completa. |
| F054 | **Total por jogador**: Veja o valor devido por entradas, reentradas e add-ons. | implementado | lib/payouts.ts; lib/exportacao.ts |
| F055 | **Pagamentos parciais**: Registre pagamentos em partes, observações e o saldo que ainda falta acertar. | pendente | Acerto final parcial existe; falta recebimento parcial de entradas durante a noite. |
| F056 | **Arrecadação da noite**: Acompanhe o bolo, o total recebido e as pendências. | implementado | lib/exportacao.ts; teste-exportacao.ts |
| F057 | **Quem pagou quem**: Mantenha um registro dos acertos entre jogadores e organizadores. | implementado | NightSettlement.tsx; lib/acerto.ts; teste-acerto.ts |
| F058 | **Cash-in e cash-out**: Registre entradas, saídas e saldos individuais nas noites de cash game. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F059 | **Acerto inteligente**: Organize quem deve pagar quem e reduza a quantidade de transferências necessárias. | pendente | Sugestoes locais e registros existem; minimo global e cash game ainda pendentes. |
| F060 | **Comprovantes por foto com IA**: Analise a foto para sugerir valor e destinatário; o organizador confere e confirma antes de registrar o pagamento. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F061 | **Relatórios financeiros**: Consulte saldos por pessoa, mesa, período, liga e temporada. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F062 | **Resumo no WhatsApp**: Compartilhe um fechamento pronto com valores, pendências e transferências sugeridas. | implementado | NightExport.tsx; lib/exportacao.ts |
| F063 | **Avisos financeiros**: Receba notificações de buy-ins, cash-outs e mudanças de pagamento. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F064 | **Histórico de alterações**: Confira quem registrou ou corrigiu cada lançamento e recupere ações importantes. | pendente | Auditoria local; faltam autoria autenticada e eventos online. |

### Premiação e resultados

| ID | Requisito e criterio de entrega | Estado | Evidencia ou lacuna |
|---|---|---|---|
| F065 | **Premiação automática**: Distribua o bolo conforme o campo e confira os valores de cada posição. | implementado | Distribuicao local em centavos; comando online local encerra a mesa, grava premios e os limpa ao desfazer. SQL cobre campos de 2/3/6/10 jogadores, add-on, soma exata e rollback; Auth/HTTP compara resultado de 4 jogadores ao calculo local. Falta integracao da UI online e validacao remota. |
| F066 | **Percentuais ou valores fixos**: Crie sua tabela de premiação ou escolha uma predefinição salva. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F067 | **Arredondamento correto**: Mantenha a soma dos prêmios igual ao valor total da premiação. | implementado | lib/payouts.ts usa centavos inteiros; testes locais cobrem bolos de R$ 0,01 a R$ 25,00 e resultado no navegador apos reload. SQL local reproduz as faixas de 2/3/6/10 jogadores e add-on; Auth/HTTP compara a distribuicao para quatro jogadores. Falta validacao cruzada mais ampla e remoto. |
| F068 | **Acordos de chop**: Proponha divisões de prêmio e registre a aceitação ou recusa dos jogadores. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F069 | **Calculadora de ICM**: Compare divisões considerando fichas e faixas de premiação. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F070 | **Equity, pote e side pot**: Confira probabilidades, potes paralelos e divisões em situações com vários all-ins. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F071 | **Cash game**: Organize compras, saídas, saldos, várias mesas e lista de espera. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F072 | **Bounty e rebuys**: Controle recompensas por eliminação, recompras, reentradas e add-ons. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F073 | **Satélites e multimesa**: Configure diferentes formatos de torneio e eventos com vários campos. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F074 | **Campeão e posições**: Identifique o vencedor, registre colocações e aprove os resultados finais. | pendente | Resultado automatico; aprovacao formal ainda pendente. |
| F075 | **Pagamento dos prêmios**: Registre quem recebeu cada prêmio e o que ainda precisa ser acertado. | pendente | Acertos locais registrados; falta conciliacao especifica dos premios. |
| F076 | **Página pública da noite**: Compartilhe andamento, classificação, resultados e premiação por link. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F077 | **Resultado para compartilhar**: Prepare o resumo com posições, eliminados, estatísticas e acertos para o grupo. | pendente | Resumo local existe; estatisticas completas ainda pendentes. |
| F078 | **Impressão da operação**: Gere listas de assentos, participantes e premiação para acompanhar o evento. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |

### Histórico e plataforma

| ID | Requisito e criterio de entrega | Estado | Evidencia ou lacuna |
|---|---|---|---|
| F079 | **Histórico completo**: Consulte posições, prêmios, pagamentos e resultados de cada noite. | implementado | history.tsx; NightAudit.tsx |
| F080 | **Busca e filtros**: Encontre mesas abertas e encerradas por nome, período, local ou formato. | pendente | Nome/estado locais; faltam periodo, local e formato. |
| F081 | **Conta e recuperação**: Acesse seu perfil, recupere o acesso e gerencie as sessões da conta. | em andamento | Telas/Auth implementados; V37 valida espera limitada, resposta antiga ignorada e retry do gate com Auth/HTTP locais reais, sem apagar sessao/dados. E-mail real, renovacao, gestao de sessoes e remoto pendentes. |
| F082 | **Sincronização entre aparelhos**: Reúna os dados da mesa nos dispositivos do anfitrião, da equipe e dos jogadores. | pendente | Nucleo de presets validado no browser/local. Catalogo de mesas tem leitura paginada, cache isolado e sessao por conta que coordena fila/envio/leitura, testados com Auth/HTTP local de duas contas; conflitos permanecem visiveis na sessao. Ainda faltam reconciliacao do store da mesa, Auth lifecycle, equipe/jogadores, Realtime e remoto. |
| F083 | **Operação offline**: Continue organizando a noite sem sinal e sincronize os registros quando a conexão voltar. | pendente | Fila de presets com IndexedDB/HTTP reais testada, incluindo reconexao/reload online. Gravacoes locais dos tres stores agora avisam quando falham e permitem retry da ultima versao em memoria; isso nao e sincronizacao offline. Fila de presets nao ativada nos stores; abertura/reload do aplicativo sem rede e demais comandos ainda pendentes. |
| F084 | **Backup automático**: Preserve os dados com backups no servidor e recuperação de versões anteriores. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F085 | **Restauração pontual**: Recupere um estado específico do histórico e configure a retenção dos backups. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F086 | **Auditoria e desfazer**: Veja autor, horário, valor anterior e valor novo de cada alteração importante. | pendente | Auditoria e algumas reversoes locais; autoria e cobertura completa pendentes. |
| F087 | **Importação e exportação**: Importe e exporte jogadores, torneios, pagamentos, estruturas, ranking e resultados em CSV. | pendente | CSV local de mesas/blinds/auditoria/acertos; importacao e ranking pendentes. |
| F088 | **Calendários e PDFs**: Importe séries, agendas e estruturas de arquivos, com sugestões da IA para conferir. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F089 | **API e webhooks**: Conecte o King’s Table a outras ferramentas e receba eventos nas suas integrações. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F090 | **Domínio e marca próprios**: Personalize a página pública do clube com domínio, cores e identidade visual. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F091 | **Console de dealer e floor**: Ofereça à equipe de operação um painel dedicado para eventos maiores. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F092 | **Idiomas, moedas e fusos**: Escolha moeda, idioma, fuso horário e formatos de data e valores. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F093 | **Acessibilidade**: Ajuste contraste, texto e movimento, com navegação por teclado e leitor de tela. | pendente | Melhorias locais; auditoria completa e ajustes do usuario pendentes. |
| F094 | **Privacidade e dados**: Gerencie sessões, exportação de dados pessoais, exclusão de conta e diagnósticos. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F095 | **Cloud, híbrido e on-premise**: Adapte a infraestrutura à operação de clubes e organizações profissionais. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F096 | **Primeira mesa sem complicação**: Encontre criação, jogadores, pagamentos e relógio em um fluxo curto e organizado. | implementado | MesasHeader.tsx; tournament/create.tsx |

### Rainha IA e estudos

| ID | Requisito e criterio de entrega | Estado | Evidencia ou lacuna |
|---|---|---|---|
| F097 | **Conversa com a Rainha**: Explore posição, pot odds, MDF, 3-bet e estratégia com uma assistente de poker. | pendente | Respostas locais, nao modelo de IA conectado. |
| F098 | **Memória do jogador**: Leve seu histórico, objetivos e evolução para conversas personalizadas. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F099 | **Análise de mãos**: Revise ações, tamanhos de aposta, cartas e decisões depois da noite. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F100 | **Trilhas de estudo**: Organize temas, exercícios e revisões conforme o que você quer melhorar. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F101 | **Registro e envio de cartas**: Guarde mãos, envie cartas e preserve o contexto de cada jogada. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F102 | **VPIP e win rate**: Acompanhe frequência de participação, resultados e tendências do seu jogo. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F103 | **Rabbit hunt e revisão**: Registre cartas de revisão e explore cenários das mãos que terminaram antes do river. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F104 | **Histórico de mãos**: Consulte e exporte as mãos registradas para estudar em outras ferramentas. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F105 | **IA para organizar a noite**: Receba sugestões de estrutura, ritmo, premiação e lembretes conforme o grupo. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |
| F106 | **Mesa online com voz e vídeo**: Leve o encontro para uma mesa virtual com jogo integrado e comunicação entre os participantes. | pendente | Sem evidencia suficiente de implementacao do requisito completo. |

## Requisitos Complementares Dos Documentos

| ID | Requisito | Estado | Dependencia/evidencia |
|---|---|---|---|
| D01 | Backup manual por conta, restauracao confirmada e recuperacao local anterior | implementado | CloudBackup.web.tsx; account-backup.ts; restore-transaction.ts; RPC/RLS e fluxo Chrome com Auth/HTTP reais no Supabase local: salvar mesa, restaurar em segunda sessao, reload, desfazer, conta B isolada e revisao concorrente recusada. UI compara dados locais/online e avisa antes de substituir copia maior. Em 23/09, teste local simulou falha parcial/cota e interrupcao: diario reverte os tres arquivos antes da hidratacao; 22 suites, tipos, export web e build site passaram. Em 24/09, fluxo no Chromium com Auth/HTTP locais e export isolado: salvar 1 mesa online, manter 2 locais, injetar `QuotaExceededError` em `localStorage.setItem` durante a restauracao, confirmar erro e igualdade exata das cinco chaves locais (inclusive diario ausente), restaurar sem falha e desfazer apos reload. Novo preflight no Chromium: salvar mesa sem jogador online, injetar falha local ao adicionar jogador, confirmar que o disco continuou sem jogador e que a restauracao foi recusada sem perder o estado em memoria; salvar esse estado online ainda funcionou, retry local gravou o jogador e a restauracao posterior concluiu. Testes locais cobrem espera de escritas pendentes, resgate online e edicao intercalada com gravacao ou rollback tardio: a edicao permanece na memoria e no disco, sem diario pendente. Suite completa, tipos, export e build passaram; preview abriu em 390 e 1440 px. Falta repetir concorrencia durante restore no Chromium autenticado, cota fisica esgotada, falha real de rede, outros navegadores e remoto; nao substitui F084/F085. |
| D02 | Login, cadastro, confirmacao, renovacao, recuperacao, logout e sessao landing/app | em andamento | AUTENTICACAO.md; login/logout positivos e cookie compartilhado em /app validados com Auth local real. Em 23/09, expiracao simulada nos metadados do cookie renovou access/refresh tokens no servidor; refresh token invalido limpou o cookie e bloqueou site/app. JWT realmente vencido, confirmacao por e-mail, recuperacao e Auth remoto ainda pendentes. |
| D03 | Sincronizacao sem drift, concorrencia, isolamento, idempotencia e recuperacao offline | em andamento | SINCRONIZACAO.md; presets web sob flag e revisao testada com UI/HTTP/Auth/IndexedDB locais reais. `tournament.create/update/start`, `player.add/update/remove/payment.set/entries.adjust/eliminate/undoElimination`, `invite.add/attendance/remove/checkIn` e controles `clock.*` transacionais passaram SQL e Auth/HTTP local; resultados cobrem centavos, rollback, reenvio, isolamento e corrida real com entrada tardia. Leitor por mesa validou isolamento, paginas de jogadores/convidados e revisao estavel; recusa posicoes/premios incoerentes e referencias invalidas. Catalogo por conta e cache IndexedDB passaram paginacao, isolamento Auth/HTTP local, upgrade v3, rollback e preservacao da fila. Cache de detalhes v5 grava snapshot e resumo atomicamente, rejeita revisao divergente, invalida detalhe ultrapassado e preserva tombstones; testes IndexedDB simulados e Auth/HTTP local passaram. Sessao de torneios coordena envio por conta e leitura, preserva cache/pendencias no offline, conflitos e respostas tardias; teste Auth/HTTP local confirmou envio e releitura sem misturar contas. Reserva transacional da revisao no IndexedDB recusou duas operacoes diferentes para a mesma revisao em abas concorrentes; reenvio de ID igual permaneceu idempotente. Visao por mesa distingue comando pendente, conflito, exclusao projetada e recibo confirmado ainda ausente do catalogo; nao projeta campos do torneio nem substitui o store local. Leitura separada do relogio calcula tempo pela hora do servidor. Retirada online recusa historico financeiro mesmo apos reversao/correcao; escrita direta em jogadores, convidados e eventos bloqueada. Transporte de mesa/relogio/convidados ainda nao ligado a UI; padrao desativado. Remoto, migracao legado, Realtime e offline integral pendentes. |
| D04 | Transferencias completas/parciais, estorno de registro e saldo restante | implementado | acerto.ts; NightSettlement.tsx; auditoria/CSV/backup e testes locais. |
| D05 | Despesas, taxas, conciliacao e estornos financeiros reais | pendente | Definir modelo contabil completo; estorno de registro nao devolve dinheiro. |
| D06 | Biblioteca de premios, chop, aprovacao/recusa e fechamento formal | pendente | Modelo versionado de premiacao e autorizacoes. |
| D07 | Planos Home/Clube/Pro/Passe, anual, teste 14 dias e limites de recursos | pendente | Precos na landing; nao ha checkout nem ativacao. Integracao/cobranca somente com aprovacao. |
| D08 | Deploy, dominio, SMTP e configuracao de producao | pendente | Requer aprovacao antes de publicar/contratar; nao alterar localhost 3001/8081. |
| D09 | Lista de espera da landing com duplicados, validacao e privacidade | pendente | Migracao de lista ainda nao aplicada; verificar rota e autorizacao antes de integrar. |
| D10 | Tokens compartilhados site/app e revisao de dependencias vulneraveis | pendente | PROXIMA-ETAPA/REPOSITORIO; preservar identidade e React compativel com Expo. |
| D11 | Backups automaticos, retencao, restauracao pontual e fila local de eventos | pendente | Backup atual e uma unica copia manual; desenho de versoes/eventos necessario. |
| D12 | Aplicativo iOS/Android, acessibilidade nativa e testes em aparelhos reais | pendente | Depois de consolidar web; export web nao valida nativo. |
| D13 | Falha de salvamento local visivel e recuperavel | implementado | Adaptador de AsyncStorage serializa escritas por chave, retém a ultima versao falha em memoria, avisa em todas as telas e permite tentar novamente; web alerta ao fechar enquanto uma escrita esta pendente ou falhou. Sair da conta/modo teste aguarda ate 5 s as escritas pendentes e recusa a saida se ainda houver falha. Teste unitario cobre falhas repetidas, versao mais recente, troca de conta, escrita lenta, timeout e ordem de gravacao. Chromium em 390 px: QuotaExceededError injetado ao adicionar jogador, copia em disco permaneceu antiga, aviso e bloqueio de saida apareceram; retry gravou o jogador e reload o preservou. Desktop 1440 px sem overflow. Faltam cota fisicamente esgotada, outros navegadores e aparelho nativo. |

## Registro Da Etapa Atual

- Retirada local nao pode apagar uma entrada que ja teve pagamento,
  reentrada ou add-on, mesmo se o estado atual voltou a pendente/zero.
  Marcador persistente no jogador e historico de auditoria para dados
  legados (incluindo renomeacoes); backup valida/preserva o marcador.
  Suite do app, TypeScript e export web passaram. Chromium em modo teste
  confirmou pago, contestado, pendente, retirada recusada e recarga; telas
  390/1440 px inspecionadas sem overflow. Auditorias legadas sem identidade
  estavel podem bloquear por coincidencia de nome; nao existe fluxo de
  estorno financeiro real nem integracao online dessa regra.
- `player.remove` implementado no contrato online local, sem ativacao na UI:
  so retira entrada unica pendente antes da noite, sem resultado nem
  comprovante; atualiza revisao, recibo e auditoria na mesma transacao.
  Postgres local validou RLS, rollback forcado da auditoria e corrida real
  entre duas conexoes. Auth/HTTP local validou duas contas, escrita direta
  negada e reenvio apos resposta perdida. Suite do app e TypeScript passaram.
  A migracao nao foi aplicada no remoto; pagamentos historicos, acertos,
  convites, reconciliacao com estado local e UI sincronizada ainda faltam.
- Remocao local de jogador agora so aceita entrada unica, pendente e de noite
  ainda nao iniciada, sem resultado nem acerto associado. A regra fica no
  dominio e no store; a tela explica o bloqueio ao tocar em Remover. Suite do
  app e build do site passaram; Chrome em modo teste confirmou remocao valida,
  bloqueio de entrada paga e layout sem overflow em 390/1440 px. Nao cobre
  estorno financeiro, historico de pagamento revertido nem remocao online;
  F050 continua pendente e D03, em andamento.
- Presets web integrados ao AuthGate e criar mesa sob ativacao controlada,
  desativada por padrao. Chrome/GoTrue/JWT/PostgREST/IndexedDB reais no QA:
  salvar, offline/retomada, reload online, usar no editor, conflito bloqueado,
  exclusao cancelada/confirmada, conta B isolada apos reload e logout pela UI.
  Capturas 390/1440 inspecionadas. Locais anteriores intactos, remoto intacto.
  Resolucao de conflitos/migracao/Realtime ainda pendentes; detalhes em SINCRONIZACAO.
- Coordenador de presets por conta implementado no nucleo: cache, sender e
  reader; stop cancela e impede resposta tardia, pulls mesclados atomicamente.
  Sender de presets nao reserva comandos de mesas. 21 suites, tipos/build
  passaram; Auth/HTTP local real validou recuperacao e edicao confirmada.
  AuthGate/stores/telas, eventos de reconexao e migracao local ainda pendentes.
- Leitor de presets do servidor implementado, nao ativado nas telas: keyset
  paginado, validacao do escopo/payload, cancelamento e tombstones. 20 suites,
  TypeScript e export web passaram; HTTP/Auth local real validou duas paginas,
  isolamento e mescla de revisao/remocao no cache simulado. Integracao aos
  stores/Auth, reconciliacao e Realtime continuam pendentes; remoto intacto.
- Cache de presets implementado no nucleo, nao ativado nas telas: upgrade
  IndexedDB v2 preserva fila v1; revisoes reservadas atomicamente entre abas;
  base confirmada e projecao pendente separadas. Confirmacao/cache atomicos,
  quota com rollback, conflitos e tombstones preservados. Integracao aos
  stores/AuthGate, leitura/reconciliacao remota e estados visuais pendentes.
- Leitura transacional da biblioteca por conta implementada: inclui estruturas
  criadas/removidas pendentes e conflitos, sem misturar contas com o mesmo ID.
  Unitarios e IndexedDB real no Chrome passaram; persistencia em reopen conferida.
  Nao substitui consulta inicial do servidor ou integracao aos controles atuais.
- Chrome real validou o nucleo de presets com Auth/JWT, HTTP e IndexedDB
  reais juntos: fila offline, reload depois de reconectar, envio em duas
  abas, isolamento da conta B e stop apos commit seguido de retomada do
  mesmo ID. Tres revisoes/auditorias, sem duplicacao. Fixtures removidas.
  Isso nao testa telas de login/presets nem reload do aplicativo sem rede.
- Transporte tipado de presets implementado e testado. HTTP local real com
  duas contas GoTrue/JWT: isolamento, conflito e sender recuperando resposta
  perdida apos commit (IndexedDB simulado). 19 suites offline, TypeScript e
  export web passaram. Nao ativado em stores/AuthGate, sem escrita remota.
- API de presets no banco local: validacao, edicao/remocao com revisoes,
  recibos idempotentes, auditoria e tombstones atomicos. Testes SQL reais,
  incluindo duas conexoes concorrentes e falha forcada de auditoria; sem
  issues no advisor de seguranca local. Sem alteracao remota ou de interface.
- Banco local canonico configurado e replay das quatro migracoes passou
  em PostgreSQL 17, inclusive reset do novo banco de QA. Runner SQL cobre
  isolamento, tamanho/versao e duas transacoes realmente concorrentes.
  Fixtures removidas; nenhum schema/dado remoto alterado. Nao valida Auth
  real nem a API de operacoes, ainda pendente.
- Nucleo local da fila implementado, nao ativado na interface: envelopes
  imutaveis, transacoes IndexedDB, reservas temporarias, FIFO por entidade,
  recibos locais e sender cancelavel. 17 suites; testes usam IndexedDB e
  transporte simulados. Chrome real conferiu armazenamento em duas abas.
  Nenhum envio remoto ou alteracao nos stores/AuthGate nesta etapa.
- Identidade: entidades novas usam UUID v4; dados e referencias legadas
  preservados, convidados nao se tornam perfis Auth. 15 suites, TypeScript,
  export web e criacao/reload na UI passaram. Nativo nao validado em aparelho.
- Historico: quatro versoes remotas em pasta canonica, inicial reconstruida
  dos statements registrados; MD5 conferido. Nenhuma escrita remota nesta
  etapa. Replay completo em banco novo validado; integracao de comandos pendente.
- Isolamento local: carregamento serializado, falhas de hidratacao bloqueadas
  e respostas Auth antigas descartadas. Unitarios e Playwright passaram;
  Auth do teste de corrida e simulado. Cadastro/e-mail real ainda pendentes.
- Aviso DOM collapsable corrigido no anel SVG; navegador revalidado com
  zero erros e dois avisos antigos de shadow/pointerEvents do React Native.
- Criacao local: IDs de mesas nao colidem com outras mesas existentes na conta
  quando criadas no mesmo milissegundo. Teste cobre rehydrate, jogador isolado
  e exclusao independente. Identidade global entre aparelhos e idempotencia
  de operacoes remotas continuam pendentes; esta correcao nao as substitui.
- Relogio/hand-for-hand: implementacao local e testes de invariantes existem;
  fluxo local de congelamento/TV/reload conferido. Coordenacao remota,
  rodadas multimesa e cobertura do encerramento ainda exigem verificacao.
- A captura visual anterior excedeu o tempo limite. Dados temporarios foram
  removidos no finally; essa execucao nao provou o fluxo posterior de som/TV.
- Audio atual e apenas web, manual, nesta sessao e com pagina visivel. Voz,
  segundo plano, alertas remotos e suporte nativo nao estao entregues.
- Operacoes destrutivas, publicacao em producao, cobranca e servicos pagos
  requerem consulta. Preservar alteracoes locais, dados e backups existentes.

## Verificacoes Incrementais

| ID | Escopo especifico da verificacao | Estado | Evidencia atual |
|---|---|---|---|
| V01 | Congelamento local, start bloqueado, saida pausada, troca A/B e rehydrate | validado | teste-clock-controls.ts, executado em 16/09; nao valida multimesa remota. |
| V02 | Detecao de minuto, nivel e fim, sem duplicar a cada tick | validado | clock-alerts.ts e teste-clock-controls.ts; pipeline web criou osciladores no teste e no salto de nivel. Nao prova audio audivel no hardware do usuario. |
| V03 | TV somente leitura do estado do torneio e hand-for-hand persistido no reload | validado | Playwright atual; screenshot clock-controls-tv.png; controles de alteracao ausentes. |
| V04 | Layout do controle em 320/390/1440 e leitura visual em 390/1440 | validado | Playwright sem overflow; capturas clock-controls-mobile.png e clock-controls-tv.png inspecionadas em sessao nova. |
| V05 | TypeScript, 23 suites e export web das alteracoes atuais | validado | npx tsc --noEmit; npm run testes; expo export web, todos passaram em 24/09. |
| V06 | Voz, audio nativo/segundo plano e coordenacao multimesa/remota | pendente | Nao implementados nem validados; F022/F023 permanecem em andamento. |
| V07 | Criacoes locais no mesmo milissegundo, inclusive apos rehydrate | validado | teste-contas.ts: IDs distintos, jogador isolado e exclusao independente; nao cobre concorrencia entre aparelhos. |
| V08 | Trocas locais concorrentes, erro de leitura e recuperacao da fila | validado | teste-contas.ts: leitura controlada, scopes dos tres stores e dados da conta A preservados. |
| V09 | Resposta Auth antiga descartada e conta B isolada na UI mobile | validado | Playwright com Auth simulado; account-isolation-mobile.png inspecionada. Nao valida fluxo Auth real. |
| V10 | UUIDs de registros novos e preservacao das referencias legadas, web | validado | teste-identidade.ts; 15 suites; UI de criacao/jogador/reload; identity-390.png e identity-1440.png inspecionadas. Nao valida sincronizacao nem nativo. |
| V11 | Versoes de migracoes locais correspondem ao historico remoto consultado | validado | Quatro arquivos em packages/db/supabase/migrations; inicial com 53 statements e MD5 c1d4a55b62ab72fe77b1a01c3f0e4d81 conferido no servidor e arquivo. Nao valida replay. |
| V12 | Nucleo IndexedDB: concorrencia, leases, FIFO, isolamento e reload | validado | teste-sync-outbox.ts com quota/rollback e IndexedDB simulado; Playwright/Chrome em duas abas com IndexedDB real. Nao valida API, Auth ou sincronizacao entre aparelhos. |
| V13 | Sender: cancelamento, run concorrente, retry finito e resposta atrasada | validado | teste-sync-sender.ts com transporte/IndexedDB simulados. Lifecycle Auth e transporte Supabase ainda nao integrados. |
| V14 | Replay das quatro migracoes e concorrencia real do backup em banco local novo | validado | CLI canonica, db start/reset local e historico conferido; npm run test:local --workspace @kings-table/db: RLS, validacao, lock entre duas conexoes, vencedor e 40001; fixtures removidas. Nao valida Auth e-mail nem sincronizacao do dominio. |
| V15 | API SQL local de presets: revisoes, recibos/auditoria atomicos, tombstones e concorrencia | validado | preset_operations.sql + test-local.mjs em Postgres real: retry simultaneo sem efeito duplicado, revisao disputada com 40001, payload invalido, access deny, defaults, rollback da auditoria. Advisor security local sem issues. Nao valida Auth HTTP, UI nem remoto. |
| V16 | Transporte de presets e sender contra Auth/HTTP local real | validado | teste-sync-preset-transport.ts: SDK/HTTP simulado, recibos e abort. teste-sync-preset-http-local.ts: duas contas reais locais, JWT/PostgREST, acesso e retry apos commit sem duplicacao; outbox simulado. Sem prova de e-mail/SMTP, browser/UI, Auth remoto ou sincronizacao dos stores. |
| V17 | Nucleo de presets no Chrome: Auth/HTTP/IndexedDB reais, offline e duas abas | validado | browser-preset-sync-code.js + entry.ts, fixtures locais admin com login por senha no browser: fila preservada, reload online, lease sem duplicacao, conta B negada, stop apos commit e retry do mesmo ID; revisao/auditoria 3. Nao valida UI, cadastro/e-mail ou abertura offline do aplicativo. |
| V18 | Cache/projecao de presets e reserva atomica de revisoes | validado | teste-sync-preset-cache.ts: upgrade v1 sem perda, duas conexoes, quota/rollback, conflito, isolamento, tombstone e reopen. Runner Chrome com Auth/HTTP local: cache confirmado revisao 3 e fila sem pendencias; projecao offline recuperada em reload online. Nao valida integracao aos stores/telas nem API remota. |
| V19 | Leitura consistente da biblioteca local de presets por conta | validado | presetViews, teste-sync-preset-cache.ts e browser-preset-library-code.js: criacoes/exclusoes pendentes, conflitos, mesmo ID em contas distintas, duas conexoes e reopen com IndexedDB real no Chrome. 19 suites e TypeScript passaram. Nao valida UI/Auth/HTTP; confirmacao do runner de biblioteca e apenas local. |
| V20 | Leitura paginada de presets do servidor e tombstones | validado | teste-sync-preset-reader.ts (HTTP simulado): paginas curtas, cursor, validacao e abort. teste-sync-preset-http-local.ts: GoTrue/JWT/PostgREST reais, duas paginas de um item, conta B isolada, cache revisao 4 e remocao revisao 5 (IndexedDB simulado). Nao valida telas, SMTP, Realtime ou snapshot de biblioteca durante alteracoes concorrentes. |
| V21 | Coordenacao de presets por conta e recuperacao atomica de cache | validado | teste-sync-preset-session.ts: sender com escopo, sync concorrente, falha/reconexao, rollback de pull, abort no meio da escrita e stop com resposta tardia (HTTP/IndexedDB simulados). teste-sync-preset-http-local.ts: coordenador com GoTrue/JWT/PostgREST reais, recuperacao de biblioteca e edicao confirmada (IndexedDB simulado). Nao valida AuthGate, UI ou reconexao automatica. |
| V22 | Presets na UI web com ativacao controlada e backend local real | validado | AuthGate/PresetSync/create: salvar, pendencia offline, online/reload, usar no editor, conflito de revisao com uso bloqueado, cancelar/confirmar exclusao, conta B isolada apos login+reload e logout UI. Chrome com Auth/HTTP/IndexedDB reais; origem de QA separada. Capturas 390/1440 inspecionadas. Flag desligada no padrao; nao valida remoto, resolucao de conflitos, troca sem reload ou e-mail/SMTP. |
| V23 | IndexedDB bloqueado e retry do provider na UI | validado | Chrome com Auth local real: abertura negada por SecurityError injetado e conexao v2 em outra aba impedindo upgrade v3. O segundo caso revelou retry preso na sessao falha; corrigido com reconstrucao do provider e timeout de 5 s so apos evento blocked. Fechada a aba bloqueadora, um clique em Atualizar estruturas recuperou a biblioteca sem reload; teste automatizado do upgrade bloqueado, 390 px sem overflow e captura inspecionada. Nao testa outros navegadores, cota esgotada nem recuperacao do app inteiro offline. |
| V24 | Nucleo atomico de revisao de conflitos de presets | validado | resolvePreset/projectPreset/Session.resolve; 22 suites, TypeScript e export web passaram. Teste simulado cobre rejeicao definitiva, snapshot, rollback/quota/abort, corrida, isolamento, tombstone e reopen. Chrome/IndexedDB reais: duas conexoes, uma copia, arquivo, isolamento e reopen. Sem Auth/HTTP/UI nesta verificacao; migracao v2 real e UX de abas antigas ainda pendentes. |
| V25 | Decisao de conflitos na UI e backend real | implementado | Provider/UI com confirmacao, comparacao conta/intencao, nome da copia e historico acessivel. Chrome com Auth/HTTP/IndexedDB locais reais: conflito 40001, manter conta/copia, reload e conta B isolada. Em 23/09: cancelamento da confirmacao manteve fila e remoto; segunda aba resolveu enquanto a primeira estava desatualizada, que recusou nova decisao e limpou o erro apos refresh. Remoto permaneceu rev3; historico arquivou as duas intencoes uma vez. Criacao contra ID privado da conta B foi recusada com 42501; a conta A salvou copia nova na revisao 1, arquivou segunda tentativa e continuou sem acesso a estrutura B. Falha QuotaExceededError injetada no put da decisao preservou a fila e nao criou copia parcial; retry confirmou copia rev1 e remoto B ficou intacto. A UI mostra erro de espaco claro, distingue ausencia de versao confirmada, oculta exclusao sem efeito e passou sem overflow em 390 px. Capturas 390/1440 inspecionadas. Faltam cota fisica real, outras falhas de gravacao/concorrencia, outros navegadores e validacao remota de producao. Flag padrao desligada. |
| V26 | Site e app web na mesma origem local, com sessao compartilhada | validado | Next em localhost:3302 com GoTrue local e export Expo em /app: login por senha, /acessar autenticado, app reconhecendo a conta, logout e acesso direto sem sessao. Modo de teste local e navegacao para criar mesa passaram em localhost:3301; telas 390/1440 inspecionadas. Em 23/09, cookie com metadados de expiracao passados renovou access/refresh tokens em /acessar; token de refresh invalido levou site/app ao login. A porta 3001 estava ocupada por outro projeto e foi preservada. Nao valida dominio publico, e-mail/SMTP ou JWT realmente vencido. |
| V27 | Cache de detalhes por mesa, isolado e monotônico | validado | `teste-sync-tournament-snapshot-cache.ts`: upgrade v4 preservando fila, duas abas, mesma revisão divergente, lote atômico, abort, isolamento, tombstone e reload em IndexedDB simulado. `teste-sync-tournament-http-local.ts`: snapshot real via Auth/JWT/PostgREST local, detalhe invalidado por catálogo mais novo e recarregado. Tipos e suíte do app passaram. Não valida IndexedDB real no navegador, UI, reconciliação offline nem remoto. |
| V28 | Leitura de detalhes no ciclo da conta | validado | `TournamentSyncSession.refreshTournament/cachedTournament/waitForIdle`; testes simulados de pedidos simultâneos, conta/alvo, ausência, rede/armazenamento, retry e saída com leitura em curso passaram. Auth/HTTP local confirmou leitura e cache após comando real; suíte completa e TypeScript passaram. IndexedDB neste teste é simulado. Integração web posterior em V29; não representa sincronização concluída. |
| V29 | Consulta web das mesas da conta | implementado | TournamentSyncProvider, AuthGate e OnlineTables sob flag desativada por padrão. Chrome com Auth/HTTP locais e IndexedDB real: lista/detalhes por conta, REST interrompido, cache após reload, retry, localStorage preservado e troca A/B seguida de navegação passaram. Capturas 1440x900 e 390x844 inspecionadas, sem overflow horizontal; suíte completa e TypeScript passaram. Falta troca sem recarga, resposta tardia durante logout do provider, quota física, remoto e outros browsers. Não representa edição sincronizada nem reconciliação completa. |
| V30 | Recuperação explícita da fila de mesas | implementado | `SyncOutbox.resolveTournament` e `TournamentSyncSession.resolve`: manter versão da conta arquiva comandos rejeitados/conflitantes e dependentes em transação única, preservando intenção, tentativas, motivo e decisão. Guards de catálogo/fila/conta, recusa de envio incerto e bloqueio sem atualização da sessão; testes simulados de quota, abort, tombstone e saída durante gravação. Chromium com IndexedDB real confirmou corrida entre duas abas, histórico, isolamento e reload. V31 integra decisão e fluxo Auth/HTTP para agendamento; faltam quota física, outros browsers e reconciliação integral. |
| V31 | Edição web do agendamento da conta | implementado | `OnlinePlanning`, provider e preparação de payload por revisão: data/horário, local, limite considerando jogadores e convidados confirmados. Estados de fila/envio/conflito, decisão explícita e histórico de tentativas; atualização/fechamento da consulta protegem campos não registrados. Chromium com Auth/HTTP local e IndexedDB real: gravação, validação, RPC interrompido, reload/retry, edição concorrente real, recusa/aceitação da decisão e nova edição após recuperação passaram; revisão final 5 confirmou ausência de duplicação e localStorage local permaneceu idêntico. Confirmação nativa teve respostas controladas pelo runner. Capturas 1440/390 px inspecionadas, sem overflow horizontal. Flag continua desligada; faltam outros browsers, remoto, quota real e proteção de rascunho ao navegar fora da tela. Não representa edição integral da mesa nem sincronização concluída. |
| V32 | Criacao web na conta e recuperacao da tentativa | implementado | Payload estrito/normalizado, IDs de mesa/comando estaveis no retry, escolha aparelho/conta sob flag e mesa em preparacao sem iniciar relogio online. Limite local/online de reentradas configuravel 0..100. Chromium com Auth/HTTP local e IndexedDB real: RPC interrompido, reload, commit com recibo perdido, retry sem duplicar, buy-in em centavos, estrutura do zero/intervalo, rejeicao SQL com falha injetada na requisicao, arquivo explicito preservando intencao, isolamento A/B e localStorage identico. Capturas 1440/390 inspecionadas sem overflow. Confirmacao teve respostas controladas pelo runner. Faltam remoto, quota fisica, outros browsers e integracao operacional de jogadores/relogio. Flag padrao desligada; nao representa sincronizacao completa. |
| V33 | Gestao web de jogadores, compras e pagamento na conta | implementado | `OnlinePlayers` e helpers por revisao integram adicionar/renomear/retirar entrada, reentrada/add-on/correcao e estado do pagamento. Chromium com Auth/HTTP/IndexedDB locais reais: nomes/duplicidade, retirada sem historico, confirmacao recusada/aceita, compras voltando a pendente, bloqueio de correcao paga, RPC interrompido/reload/retry, recibo perdido sem duplicacao, conflito concorrente real/decisao/arquivo, conta B isolada e localStorage identico. Revisao final 14 e eventos SQL conferidos (3 compras/3 pagamentos). Protecao de rascunho de agendamento contra edicao de jogador e paineis unicos por revisao; capturas 1440/390 inspecionadas sem overflow. Confirmacao nativa tem respostas controladas. Faltam comprovantes/historico na UI, entrada tardia no torneio rodando, remoto, outros browsers e quota fisica. Flag desligada; restante da sincronizacao segue pendente. |
| V34 | Relogio, inicio e eliminacoes web na conta | implementado | `OnlineClock`, helpers e sessao de leitura integram comandos com referencia do servidor, tempo monotonic, intervalo, pausa/retomada, nivel/reset e hand-for-hand. Unitarios cobrem revisao/estado/ancora, coalescing, erro/retry e cancelamento de resposta tardia. Chromium com Auth/HTTP/IndexedDB locais reais: inicio pausado, contagem, pausa, intervalo manual, hand/reset, RPC interrompido/reload/retry, pausa externa/revisao antiga bloqueada, ultima queda encerrando com 14700 centavos e undo reabrindo pausado sem premios, isolamento A/B e localStorage igual apos hidratacao. Estado final revisao 16 conferido; capturas 1440/390 inspecionadas sem overflow. Confirmacoes controladas pelo runner. Guard SQL tratado em V35; flag desligada e demais limites permanecem: virada/fim automaticos visuais, timeout de leitura real no navegador, TV/audio online, multimesa, Realtime, remoto e outros browsers. Nao representa sincronizacao concluida. |
| V35 | Inicio exige jogador registrado no servidor | validado | Migracao 20261001181551 apenas local; teste SQL dedicado e suite completa conferem inicio vazio, repeticao, retirada do ultimo jogador, recusa atomica sem revisao/recibo/auditoria, inicio pausado, idempotencia e isolamento. Duas conexoes reais validam inicio/retirada nas duas ordens, perdedor 40001 e retry vazio 55000. Auth/JWT/PostgREST local conferiu rejeicao do transporte e estado sem efeitos; demais controles/resultados e retries perdidos passaram. Advisor security local sem issues. Nao aplicado remotamente; nao valida UI nova, rollout nem sincronizacao completa. |
| V36 | Viradas automaticas, fim e timeout do relogio online na UI | validado | Runner Chromium com Auth/HTTP/IndexedDB locais reais e tempo real (tres niveis de 1 min): virada para intervalo e blind seguinte, reload no nivel corrente, fim 00:00 sem encerrar partida nem mudar revisao 4. Leitura abortada no limite: um pedido, estado de espera/aviso, controle bloqueado, recuperacao sem avancar localmente. HTTP atrasado 14 s comprovou deadline 12 s, aviso/bloqueio/retry; uma leitura atrasada. Stores locais iguais apos hidratacao, capturas 390/1440 inspecionadas sem overflow. Suite/tipos/export/build passaram. Flag desligada; nao cobre segundo plano real, audio/TV online, Realtime, remoto, quota ou outros navegadores. |
| V37 | Deadline e recuperacao do acesso web | validado | `waitForAccess`, AuthGate e runner `browser-access-deadline-code.js`: login por senha real no Supabase local, duas leituras HTTP 200 retidas, limite de 12 s com UI bloqueada, resposta atrasada ignorada, retry recuperado; HTTP 503 injetado na leitura bloqueou acesso e novo retry recuperou. Cookies e localStorage identicos apos hidratacao. Botao centralizado conferido por geometria e capturas 390/1440 inspecionadas, sem overflow mobile. Suite completa, tipos, export normal e build site passaram; contas temporarias removidas, remoto intacto. Nao prova causa unica do loading relatado nem fontes travadas, SMTP, expiracao real de JWT, sessao remota ou outros browsers. |
| V38 | Convidados, espera e check-in web na conta | implementado | `OnlineInvites`, helper e runner integram comandos existentes por revisao, nomes/status, reserva deduplicada e chegada reutilizando jogador. Chromium com Auth/HTTP/IndexedDB locais reais: mesa cheia, posicoes da espera, promocao por ausencia/retirada, retorno ao fim, chegada com buy-in pendente, jogador existente sem duplicar, duplicidade rejeitada, edicoes paralelas bloqueadas, conflito externo e arquivo explicito. Commit com resposta perdida/reload recuperado apos lease real de 30 s e atualizacao manual, sem duplicar; revisao/auditoria final 15. Conta B isolada, stores locais iguais apos hidratacao. Capturas 320/390/1440 inspecionadas sem overflow mobile; unitarios incluem microssegundos/desempate e lifecycle. Suite/tipos/export/build passaram; fixtures removidas, remoto intacto e flag desligada. Nao cobre RSVP externo, link/codigo, Realtime, co-host, outros browsers, quota fisica ou convidados entrando durante partida. |
| V39 | Base de substituicao da estrutura antes do inicio | validado | Migracao 20261001191608 aplicada apenas localmente; SQL dedicado e suite local passaram: blinds/intervalos, validacao, revisao, recibos, autoria, rollback da auditoria e isolamento. Conexoes Postgres reais disputaram editar/iniciar nas duas ordens e repetiram o mesmo comando sem duplicacao. Auth/JWT/PostgREST locais conferiram transporte, recibo perdido, retry, conflito e recusa depois do inicio. Helper/unitarios, suite completa, tipos e export web passaram; advisor security local sem issues. Nao integra editor na UI nem comprova fluxo browser/IndexedDB, alteracao durante partida, remoto ou rollout. Flag normal desligada; F002 nao esta integralmente validada. |
| V40 | Editor web da estrutura de uma mesa da conta | implementado | OnlineStructure, StructureEditor disabled e guards entre paineis; tentativas identificadas no historico. Chromium com Auth/HTTP/IndexedDB locais reais: blinds 37/74, duracoes 7/3 min, edicoes paralelas desativadas, confirmacoes de cancelar/salvar recusadas preservando rascunho, salvar confirmado e reload. Revisao 3, 420 s pausado e uma auditoria clock.structure conferidos no servidor. Capturas 320/390/1440 inspecionadas sem overflow; suite completa e tipos passaram. Fixtures removidas; normalizacao do preview mantem flag desligada. Falta validar erro/retry, conflito/arquivo e troca de conta na UI deste editor, presets nesta edicao, remoto e outros browsers. Nao representa sincronizacao concluida. |
| V41 | Recuperacao do editor online de estrutura no navegador | validado | Runner browser-tournament-structure-recovery-code.js, Chromium com Auth/HTTP/IndexedDB locais reais: RPC interrompido sem efeito remoto, fila preservada/reload/reenvio; alteracao concorrente real com conflito, recusa/aceite da decisao de manter conta, arquivo rotulado e nova edicao apos recuperacao. Commit com resposta perdida/reload, espera real de 31 s pelo lease e retry sem duplicacao: revisao final 6, seis auditorias com revisoes distintas, 720 s e nenhuma pendencia. Confirmacoes controladas via window.confirm no runner. Troca A/B seguida de reload nao levou mesa nem rascunho; stores locais identicos apos hidratacao, captura mobile do arquivo inspecionada. Fixtures/launcher privados removidos, remoto intacto. Nao cobre troca sem recarga, falha de IndexedDB deste editor, quota fisica, segundo plano, outros browsers, remoto, presets nesta edicao ou edicao durante partida. |
| V42 | Presets confirmados na edicao da estrutura da mesa | implementado | PresetAccountLibrary com restricoes opcionais de selecao preserva criacao; OnlineStructure exige confirmacao e copia os niveis para o rascunho. Runner Chromium com Auth/HTTP/IndexedDB locais reais: recusar troca preserva niveis, aceitar nao grava mesa, personalizar/salvar nao altera preset, RPC de preset interrompido bloqueia uso da pendencia e retry libera versao confirmada. Cancelar copia recuperada deixa mesa rev3 e preset rev2; conta B apos reload nao ve estrutura A. Confirmacoes controladas via window.confirm. Capturas 390/1440 inspecionadas sem overflow; suite completa/tipos passaram. Faltam salvamento de novo preset neste editor, resposta atrasada durante saida, quota fisica, outras abas/browsers e remoto; flags normais desligadas. |
| V43 | Reserva atomica e retry estavel de presets preparados | validado | enqueuePreset e PresetSyncSession.enqueue com conta/revisao/payload e identidade imutavel. Testes com IndexedDB simulado: mesma tentativa repetida, duas identidades disputando revisao, remocao, rollback de quota sem consumir sequencia e falha apos fila gravada recuperada com mesmo ID. Duas abas Chromium com IndexedDB real em banco de QA separado conferiram um vencedor de revisao, repeticao sem duplicar, escopo e reload; banco removido. Prova separada de Auth/JWT/PostgREST locais reais com IndexedDB simulado confirmou reenvio da operacao ja confirmada mantendo revisao 3. Integracao posterior provider/UI em V44; nao prova quota fisica, remoto ou sincronizacao completa. |
| V44 | Novo preset a partir do editor online da mesa | implementado | SaveAccountStructure e provider.enqueue preservam comando preparado, separam biblioteca/mesa e protegem campos durante envio/retry local. Runner browser-tournament-preset-save-code.js com Chromium/Auth/HTTP/IndexedDB locais reais: RPC interrompida, pendencia/reload/reenvio, um preset rev1, mesa rev2 inalterada, reutilizacao/cancelamento e conta B isolada apos reload. Confirmacao de selecao/cancelamento controlada via window.confirm. Capturas 390/1440 inspecionadas sem overflow; suite/tipos/export/build passaram. Fixtures/launcher removidos; preview normal restaurado e flags desligadas. Ainda faltam falha de confirmacao IndexedDB na UI, resposta perdida deste fluxo, saida durante envio, troca sem reload, outros browsers e remoto. |
| V45 | Recuperacao de falha local apos fila gravada e recibo perdido no salvamento de preset | validado | Runner browser-tournament-preset-save-recovery-code.js em Chromium/Auth/HTTP/IndexedDB locais reais. Falha de getAll injetada apos add da operacao: fila existente conferida, campos/nome/salvar mesa/cancelar bloqueados, retry reutilizando o ID e um preset rev1. Segunda tentativa com commit HTTP real e resposta abortada: reload, espera real de 31 s pelo lease e atualizacao deixaram dois presets rev1 e duas operacoes confirmadas, sem alterar mesa rev2/blinds originais. Captura mobile de retry inspecionada sem overflow; suite/tipos/export QA/build passaram. Fixtures/launcher removidos e preview normal preservado. Nao prova quota fisica, saida durante gravacao local, troca sem reload, outras abas/browsers ou remoto; F005 segue em andamento. |
| V46 | Duplicacao explicita de preset confirmado | implementado | preparePresetCopyDraft exige versao ativa, identidade coerente e nenhuma pendencia/reconciliacao, clona niveis e preserva limite Unicode de nome; teste na suite completa. PresetAccountLibrary oferece duplicacao nomeada com origem/revisao e salvamento estavel reutilizado. Runner browser-preset-duplicate-code.js com Chromium/Auth/HTTP/IndexedDB locais reais conferiu nome vazio bloqueado, fechamento recusado sem perder rascunho, RPC interrompida/reload/reenvio, dois IDs rev1, uso/edicao na mesa sem alterar presets e isolamento A/B apos reload. Capturas 390/1440 inspecionadas sem overflow; tipos/suite/export/build passaram. Fixtures/launcher removidos e flags normais desligadas. Nao prova falha local/recibo perdido especificos desta integracao, saida durante envio, troca sem reload, mudanca concorrente da origem, quota fisica, outras abas/browsers ou remoto; F005 segue em andamento. |
