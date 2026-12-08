import fs from 'node:fs';
import ts from 'typescript';

const source = fs.readFileSync('src/index.ts', 'utf8');
const ast = ts.createSourceFile(
  'src/index.ts',
  source,
  ts.ScriptTarget.Latest,
  true
);
const isExported = (node) =>
  node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
const overloads = new Set(
  ast.statements
    .filter((node) => ts.isFunctionDeclaration(node) && !node.body)
    .map((node) => node.name?.text)
);
const declarations = [];
for (const node of ast.statements) {
  if (ts.isTypeAliasDeclaration(node)) {
    declarations.push(node.getText(ast));
  } else if (ts.isFunctionDeclaration(node) && isExported(node)) {
    if (node.body && overloads.has(node.name?.text)) continue;
    declarations.push(
      node.body
        ? source.slice(node.getStart(ast), node.body.getStart(ast)).trimEnd() +
            ';'
        : node.getText(ast)
    );
  }
}
const path = 'README.md';
const marker = '## Definitions';
const readme = fs.readFileSync(path, 'utf8');
const offset = readme.indexOf(marker);
if (offset === -1) throw Error('Missing README definitions section');
const generated =
  readme.slice(0, offset) +
  marker +
  '\n\nGenerated from TypeScript source; run `npm run docs:update` to refresh.\n\n' +
  '<!-- prettier-ignore -->\n\n' +
  '```typescript\n' +
  declarations.join('\n\n') +
  '\n```\n';
if (process.argv.includes('--check')) {
  if (readme !== generated) {
    console.error('API definitions differ; run npm run docs:update.');
    process.exitCode = 1;
  }
} else {
  fs.writeFileSync(path, generated);
}
