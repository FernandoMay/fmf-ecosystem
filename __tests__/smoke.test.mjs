import { describe, it } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

describe('fmf-ecosystem', () => {
  it('should have package.json with valid name', async () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf-8'));
    assert.strictEqual(pkg.name, 'fmf-ecosystem');
    assert.ok(pkg.scripts.build);
  });

  it('should have src directory', () => {
    assert.ok(fs.existsSync(path.join(root, 'src')));
  });
});
