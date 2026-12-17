# Migracao Para A Nuvem

## Estado Em 17/12/2026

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
