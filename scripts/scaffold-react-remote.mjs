#!/usr/bin/env node
/**
 * Scaffold a React MF remote from the customer template.
 * Usage: node scripts/scaffold-react-remote.mjs <name> <port> <group> <basePath> [defaultRoute]
 */
import { cpSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const [,, name, port, group, basePath, defaultRoute = 'list'] = process.argv;
if (!name || !port || !group || !basePath) {
  console.error(
    'Usage: node scripts/scaffold-react-remote.mjs <name> <port> <group> <basePath> [defaultRoute]',
  );
  process.exit(1);
}

function toCamelCase(value) {
  return value.replace(/[-_]+([a-zA-Z])/g, (_, char) => char.toUpperCase());
}

function toPascalCase(value) {
  const camel = toCamelCase(value);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const target = join(root, 'remotes', name);
const template = join(root, 'customer');

if (existsSync(target)) {
  console.log(`Skip ${name}: already exists`);
  process.exit(0);
}

mkdirSync(target, { recursive: true });
cpSync(template, target, { recursive: true, filter: (src) => !src.includes('node_modules') && !src.includes('dist') });

const camelName = toCamelCase(name);
const pascalName = toPascalCase(name);
const federationName = camelName;

const pkg = JSON.parse(readFileSync(join(target, 'package.json'), 'utf8'));
pkg.name = `@mfe/${name}`;
writeFileSync(join(target, 'package.json'), JSON.stringify(pkg, null, 2) + '\n');

const replacements = [
  [join(target, 'package.json'), [/customer/g, name], [/5001/g, port]],
  [join(target, 'vite.config.ts'), [/name: 'customer'/g, `name: '${federationName}'`], [/5001/g, port]],
  [
    join(target, 'src/menuConfig.ts'),
    [/appId: 'customer'/g, `appId: '${name}'`],
    [/group: 'customer'/g, `group: '${group}'`],
    [/basePath: '\/customer'/g, `basePath: '${basePath}'`],
    [/label: \{ en: 'Customer', fa: 'مشتری' \}/g, `label: { en: '${pascalName}', fa: '${pascalName}' }`],
    [/icon: 'User'/g, `icon: 'File'`],
    [/path: 'list'/g, `path: '${defaultRoute}'`],
    [/path: 'profile'/g, `path: '${defaultRoute}'`],
    [/customer\.read/g, `${name}.read`],
    [/customer\.profile\.read/g, `${name}.read`],
  ],
  [
    join(target, 'src/api/setupApi.ts'),
    [/setupCustomerApi/g, `setup${pascalName}Api`],
    [/customerFetch/g, `${camelName}Fetch`],
    [/customerApi/g, `${camelName}Api`],
    [/'customer'/g, `'${name}'`],
  ],
  [join(target, 'src/App.tsx'), [/setupCustomerApi/g, `setup${pascalName}Api`], [/customer\./g, `${camelName}.`]],
  [join(target, 'src/bootstrap.tsx'), [/customer\./g, `${camelName}.`]],
];

for (const [file, ...reps] of replacements) {
  let content = readFileSync(file, 'utf8');
  for (const [pattern, replacement] of reps) {
    content = content.replace(pattern, replacement);
  }
  writeFileSync(file, content);
}

console.log(`Scaffolded ${target}`);
