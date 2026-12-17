# Migracao Para A Nuvem

## Estado Em 17/12/2026

Reativacao concluida: ACTIVE_HEALTHY. Organizacao `winiston dev`, plano free.
Consulta real confirmou as quatro primeiras migrations como prefixo exato
do inventario de 67 versoes: 63 pendentes, nenhuma lacuna/desconhecida.
Usuario autorizou aplicar gradualmente depois da conferencia e do ensaio
com rollback, sem apagar dados, gastos ou publicacao do site.

Auditoria somente leitura, capturada no banco em
`2026-12-17T14:17:26.904555+00:00`: 11 tabelas publicas, todas com RLS,
93 colunas, 41 constraints, 24 policies e duas funcoes publicas. Contagens
exatas dos 13 dominios consultados (incluindo Auth e objetos de Storage)
zeradas. Bucket payment-proofs privado; tres tabelas na publicacao Realtime.
Advisor security retornou lista vazia, sem equivaler a auditoria completa.
pg_jsonschema e pg_cron disponiveis, ainda nao instalados; a migration de
importacao cash instala pg_jsonschema, mas a captura diaria nao agenda Cron.

Os 53 statements da inicial reconstruidos com `;\n\n` e `;\n` final
correspondem byte a byte ao arquivo canonico, MD5
`c1d4a55b62ab72fe77b1a01c3f0e4d81`. A segunda migration tambem corresponde
byte a byte. As duas seguintes diferem apenas em comentarios/espacos,
conferidos diretamente. Isso nao substitui comparacao completa do schema.

Evidencias privadas, modo 0600, em
`output/cloud-preflight-2026-12-17-hYWu3f/`: audit.json, history.json e
comparison.json. Audit SHA-256
`ea148e66e87318ed4562348b86076ff6eb6b267a50b8f8abc82e6b1994cb90df`.
Contem metadata/schema e contagens, sem registros de usuarios, senhas ou
chaves. NAO e pg_dump nem backup com restauracao comprovada.

Ensaio preparado, ainda NAO executado: rehearsal.sql (484109 bytes),
SHA-256 `5f1ab389cd3ce784401efa54f23b6d11866f2105d5e9025e1ee0f86133b2c8dc`.
Reune as 63 migrations originais e tres suites existentes (presets, criacao
cash e reentrada), cada suite isolada em savepoint. Transacao externa termina
em rollback; guards conferem historico, dados, comandos, RLS e publicacao.
Requer verificacao independente do baseline depois da execucao, inclusive
em caso de erro. Preparar o arquivo NAO valida o SQL nem as suites na nuvem.

CLI 3.1.0 padrao consulta outra conta e recebeu 403 no alvo King's Table.
Novo perfil publico em packages/db/cli-profile.json usa os endpoints
oficiais e namespace kings-table. Usar sempre caminho absoluto de --profile
e SUPABASE_HOME isolado em output/supabase-cli, nunca trocar a conta padrao.
Perfil foi lido pela CLI e respondeu AccessTokenRequiredError, sem reutilizar
a credencial da outra conta. Fluxo de login aguarda codigo temporario do
usuario; nao solicitar senha nem personal access token pelo chat.

Na raiz do monorepo, com a CLI 3.1.0 instalada e disponivel no PATH:

```sh
SUPABASE_HOME="$PWD/output/supabase-cli" supabase --profile "$PWD/packages/db/cli-profile.json" --output-format text login --name kings-table-migracao --no-browser
```

Usar esse mesmo SUPABASE_HOME/perfil nos comandos posteriores. Validar
acesso com db query --read-only e alvo explicito antes de ensaiar ou aplicar.
Nao compartilhar arquivo de token, senha de banco ou personal access token.
O codigo temporario do login e diferente de uma chave de API.
Implementacao oficial da CLI consultada:
https://github.com/supabase/cli/blob/v3.1.0/apps/cli/src/command-internal/profile-load.ts

Nenhuma das 63 migrations foi aplicada, nem .env/flags/Vercel alterados.
LEIA-PRIMEIRO.md permanece valido ate finalizar migracao e verificacao real.

## Historico Da Reativacao

O projeto escolhido continua sendo `hjxjxhnpcukwimiksbbz` (`kings-table`,
sa-east-1). MCP confirmou INACTIVE; a consulta ao historico de migrations
expirou. Com autorizacao explicita do usuario para reativar sem gastos,
restore_project retornou sucesso. Consultas posteriores: COMING_UP.
Isso ainda nao comprova disponibilidade do banco ou igualdade de schema.
Nao foram criados projetos/branches pagos nem alterados planos.

O inventario canonico tem 67 migrations, de
`20260420000001_initial_schema.sql` ate
`20261010202655_tournament_player_reentry.sql`. Nenhuma foi aplicada nesta
etapa. Tipos e suite integral do app passaram novamente; seis testes do
preflight e quatro testes de observacao de processos SQL passaram (10/10).
Isso nao testa Postgres remoto. Os testes antigos de Postgres local sao evidencia historica,
nao validacao do banco remoto atual. Nao iniciar Colima/Docker para continuar.

## Conferencia Sem Escritas

Da raiz do monorepo:

```sh
npm run test:migration-preflight --workspace @kings-table/db
npm run migration:preflight --workspace @kings-table/db
```

O segundo comando apenas le os arquivos canonicos e emite JSON com versao,
nome, tamanho e SHA-256. Sem historico remoto, termina com codigo 2 e
`pending: null`. Nao interpretar timeout ou projeto pausado como banco vazio.
Nao le `.env`, abre conexao, executa SQL ou modifica arquivos.

Quando o projeto estiver ACTIVE_HEALTHY, consultar migrations por MCP e
conferir o schema por consultas somente leitura. Para comparar o historico,
fornecer um arquivo JSON privado em `output/`, sem chaves ou dados pessoais:

```json
{
  "projectId": "hjxjxhnpcukwimiksbbz",
  "status": "ACTIVE_HEALTHY",
  "migrations": [{ "version": "20260420000001" }]
}
```

Esse exemplo NAO registra o historico real. Usar somente dados obtidos da
consulta atual, nunca reconstruir o remoto a partir do checklist antigo.

```sh
npm run migration:preflight --workspace @kings-table/db -- --history /caminho/absoluto/snapshot.json
```

Codigo 0 significa somente historico compativel por versoes. Nao valida SQL
aplicado, permissoes, schema, backup ou seguranca para deploy. Versoes remotas
desconhecidas ou lacunas bloqueiam a sequencia (codigo 2); snapshots de outro
projeto, versoes duplicadas/invalidas e arquivos invalidos sao recusados
(codigo 1). Resposta de erro nao imprime o conteudo do snapshot.

## Portas De Entrada Para O Rollout

1. Confirmar ACTIVE_HEALTHY e obter historico remoto atual.
2. Comparar tabelas, colunas, funcoes, RLS, grants, extensoes, Storage e
   publicacao Realtime com o historico canonico. Nao reaplicar a inicial,
   reparar historico ou executar db push para esconder divergencias.
3. Conferir dados existentes e backup recuperavel. Definir explicitamente
   se ha dados antigos locais a importar; sem apagar os originais.
4. Validar a sequencia em ambiente isolado autorizado. Se precisar de
   recurso pago, pedir aprovacao antes de cria-lo.
5. Revisar e autorizar rollout antes de alterar o schema remoto ou Vercel.
6. Depois, apontar site/app ao mesmo projeto, conferir login, isolamento
   A/B, comandos, concorrencia, reconexao e recuperacao no navegador.
7. Remover o aviso de LEIA-PRIMEIRO apenas quando a migracao estiver
   comprovadamente concluida. D02/D03 continuam em andamento ate la.

Referencia oficial consultada nesta etapa:
https://supabase.com/docs/guides/deployment/database-migrations
