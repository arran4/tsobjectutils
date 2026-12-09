import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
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

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'tsobjectutils-docs-'));
try {
  const examples = [];
  const guides = [
    'docs/getting-started.md',
    'docs/conversions.md',
    'docs/typed-inputs.md',
  ];
  for (const guide of guides) {
    const markdown = fs.readFileSync(guide, 'utf8');
    for (const match of markdown.matchAll(/```typescript\r?\n([\s\S]*?)```/g)) {
      const file = path.join(temp, 'example-' + examples.length + '.mts');
      fs.writeFileSync(file, match[1]);
      examples.push(file);
    }
  }
  assert(examples.length > 0, 'No guide examples found');
  const program = ts.createProgram(examples, {
    module: ts.ModuleKind.NodeNext,
    target: ts.ScriptTarget.ES2022,
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    types: [],
    paths: { '@arran4/tsobjectutils': [path.resolve('src/index.ts')] },
  });
  const diagnostics = ts.getPreEmitDiagnostics(program);
  if (diagnostics.length) {
    console.error(
      ts.formatDiagnosticsWithColorAndContext(diagnostics, {
        getCanonicalFileName: (file) => file,
        getCurrentDirectory: ts.sys.getCurrentDirectory,
        getNewLine: () => '\n',
      })
    );
    throw Error('Documentation examples did not type-check');
  }
  console.log('Type-checked ' + examples.length + ' guide examples');
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
