import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const projectId = 'hjxjxhnpcukwimiksbbz';

export async function migrationInventory(directory = new URL('../supabase/migrations/', import.meta.url)) {
  const files = (await readdir(directory)).filter(name => name.endsWith('.sql')).sort();
  if (!files.length) throw new Error('Nenhuma migration canonica encontrada.');
  const seen = new Set();
  const inventory = [];
  for (const file of files) {
    const match = /^(\d{14})_(.+)\.sql$/.exec(file);
    if (!match || seen.has(match[1])) throw new Error(`Migration invalida ou versao duplicada: ${file}`);
    seen.add(match[1]);
    const sql = await readFile(new URL(file, directory));
    if (!sql.toString('utf8').trim()) throw new Error(`Migration vazia: ${file}`);
    inventory.push({ version: match[1], name: match[2], file, bytes: sql.length,
      sha256: createHash('sha256').update(sql).digest('hex') });
  }
  return inventory;
}

// Matching versions is only a history check, never proof of equal schemas or safe rollout.
export function compareHistory(local, snapshot) {
  const versions = local.map(item => item.version);
  if (!snapshot) return { history: 'unavailable', pending: null,
    blockers: ['Historico remoto nao consultado.'] };
  if (snapshot.projectId !== projectId) throw new Error('Snapshot de outro projeto.');
  if (snapshot.status !== 'ACTIVE_HEALTHY') return { history: 'unavailable', pending: null,
    blockers: ['Projeto remoto nao esta ACTIVE_HEALTHY.'] };
  if (!Array.isArray(snapshot.migrations)) throw new Error('Lista de migrations remotas ausente.');
  const applied = snapshot.migrations.map(item => {
    if (!item || typeof item.version !== 'string' || !/^\d{14}$/.test(item.version)) {
      throw new Error('Versao remota invalida.');
    }
    return item.version;
  }).sort();
  if (new Set(applied).size !== applied.length) throw new Error('Historico remoto com versao duplicada.');
  const known = new Set(versions);
  const unexpected = applied.filter(version => !known.has(version));
  const missingBeforeApplied = versions.filter(version => !applied.includes(version) && version < applied.at(-1));
  const blockers = [];
  if (unexpected.length) blockers.push(`Versoes remotas desconhecidas: ${unexpected.join(', ')}`);
  if (missingBeforeApplied.length) blockers.push(`Lacunas antes da ultima versao aplicada: ${missingBeforeApplied.join(', ')}`);
  return { history: blockers.length ? 'divergent' : 'compatible', blockers,
    pending: blockers.length ? null : versions.filter(version => !applied.includes(version)) };
}

async function main(args) {
  if (args.length && (args.length !== 2 || args[0] !== '--history')) {
    throw new Error('Uso: node scripts/migration-preflight.mjs [--history snapshot.json]');
  }
  const migrations = await migrationInventory();
  const snapshot = args.length ? JSON.parse(await readFile(resolve(args[1]), 'utf8')) : null;
  const comparison = compareHistory(migrations, snapshot);
  console.log(JSON.stringify({ projectId, readOnly: true, schemaCompared: false,
    ...comparison, migrations,
    requiredBeforeApply: ['Consultar historico e schema remotos atuais.',
      'Conferir RLS, funcoes, extensoes, Storage e Realtime.',
      'Confirmar backup recuperavel e dados locais a preservar.',
      'Validar replay em ambiente isolado e aprovar rollout.'],
  }, null, 2));
  if (comparison.history !== 'compatible') process.exitCode = 2;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch(() => {
    console.error('Preflight recusado: argumento, inventario ou snapshot invalido. Nenhum SQL foi executado.');
    process.exitCode = 1;
  });
}
