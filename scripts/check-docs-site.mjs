import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const source = fs.readFileSync('src/index.ts', 'utf8');
const ast = ts.createSourceFile(
  'src/index.ts',
  source,
  ts.ScriptTarget.Latest,
  true
);
const names = new Set(
  ast.statements
    .filter(
      (node) =>
        (ts.isFunctionDeclaration(node) || ts.isTypeAliasDeclaration(node)) &&
        node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    )
    .map((node) => node.name.text)
);
const files = fs.readdirSync('.site', { recursive: true });
const pages = new Set(files.map((file) => path.basename(file)));
assert(pages.has('index.html'), 'Missing site home page');
for (const name of names) {
  assert(pages.has(name + '.html'), 'Missing API page: ' + name);
}
assert(pages.has('.nojekyll'), 'Missing Pages .nojekyll marker');
console.log('Verified API pages for ' + names.size + ' exports');
