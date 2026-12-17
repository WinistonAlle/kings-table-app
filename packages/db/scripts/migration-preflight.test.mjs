import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';
import { compareHistory, migrationInventory, projectId } from './migration-preflight.mjs';

const versions = ['20260420000001', '20260916000000', '20261010000000'];
const local = versions.map(version => ({ version }));
const snapshot = values => ({ projectId, status: 'ACTIVE_HEALTHY',
  migrations: values.map(version => ({ version })) });

test('missing or paused remote is not treated as an empty database', () => {
  assert.equal(compareHistory(local, null).history, 'unavailable');
  assert.equal(compareHistory(local, null).pending, null);
  assert.equal(compareHistory(local, { ...snapshot([]), status: 'INACTIVE' }).pending, null);
});
test('only an exact remote prefix produces a pending sequence', () => {
  const report = compareHistory(local, snapshot(versions.slice(0, 2).reverse()));
  assert.equal(report.history, 'compatible');
  assert.deepEqual(report.pending, [versions[2]]);
  assert.deepEqual(compareHistory(local, snapshot(versions)).pending, []);
  assert.deepEqual(compareHistory(local, snapshot([])).pending, versions);
});
test('unknown versions and gaps block a proposed sequence', () => {
  for (const remote of [[versions[1]], [versions[0], '20261217000000'],
    [versions[0], versions[2]]]) {
    const report = compareHistory(local, snapshot(remote));
    assert.equal(report.history, 'divergent');
    assert.equal(report.pending, null);
    assert.ok(report.blockers.length);
  }
});
test('foreign, malformed and duplicate snapshots are refused', () => {
  for (const remote of [{ ...snapshot([]), projectId: 'another-project' },
    { ...snapshot([]), migrations: null }, snapshot(['2026']), snapshot([20260420000001]),
    snapshot([versions[0], versions[0]])]) {
    assert.throws(() => compareHistory(local, remote));
  }
});
test('inventory reads the canonical SQL bytes without modifying files', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'kt-preflight-'));
  const url = pathToFileURL(`${dir}/`);
  try {
    await assert.rejects(migrationInventory(url), /Nenhuma migration/);
    await writeFile(join(dir, `${versions[0]}_first.sql`), 'select 1;\n');
    await writeFile(join(dir, 'README.md'), 'Not a migration');
    const before = await migrationInventory(url);
    assert.equal(before.length, 1);
    assert.equal(before[0].bytes, 10);
    assert.match(before[0].sha256, /^[a-f0-9]{64}$/);
    assert.deepEqual(await migrationInventory(url), before);
    await writeFile(join(dir, `${versions[0]}_duplicate.sql`), 'select 2;');
    await assert.rejects(migrationInventory(url), /duplicada/);
    await rm(join(dir, `${versions[0]}_duplicate.sql`));
    await writeFile(join(dir, '0001_legacy.sql'), 'select 2;');
    await assert.rejects(migrationInventory(url), /invalida/);
    await rm(join(dir, '0001_legacy.sql'));
    await writeFile(join(dir, `${versions[1]}_empty.sql`), '  \n');
    await assert.rejects(migrationInventory(url), /vazia/);
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test('CLI inventories the real repo but fails closed without remote evidence', () => {
  const cli = new URL('./migration-preflight.mjs', import.meta.url);
  const result = spawnSync(process.execPath, [cli.pathname], { encoding: 'utf8' });
  assert.equal(result.status, 2, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.history, 'unavailable');
  assert.equal(report.pending, null);
  assert.equal(report.schemaCompared, false);
  assert.equal(report.readOnly, true);
  assert.ok(report.migrations.length > 0);
  const invalid = spawnSync(process.execPath, [cli.pathname, '--apply'], { encoding: 'utf8' });
  assert.equal(invalid.status, 1);
  assert.equal(invalid.stdout, '');
  assert.match(invalid.stderr, /Nenhum SQL foi executado/);
});
