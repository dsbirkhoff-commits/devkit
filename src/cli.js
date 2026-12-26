#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { formatJson, validateJson, slugify, checkEnv } from './index.js';

const [command, ...args] = process.argv.slice(2);
const usage = `DevKit — practical developer utilities\n\nUsage:\n  devkit json:format <file> [--write]\n  devkit json:validate <file>\n  devkit text:slug <text>\n  devkit env:check [example-file]\n`;

async function main() {
  if (!command || command === '--help' || command === '-h') {
    process.stdout.write(usage);
    return;
  }

  if (command === 'text:slug') {
    const value = args.join(' ');
    if (!value) throw new Error('Provide text to convert.');
    process.stdout.write(`${slugify(value)}\n`);
    return;
  }

  if (command === 'json:format' || command === 'json:validate') {
    const file = args.find((arg) => !arg.startsWith('--'));
    if (!file) throw new Error(`Provide a JSON file.\n\n${usage}`);
    const input = await readFile(file, 'utf8');
    if (command === 'json:validate') {
      const result = validateJson(input);
      if (!result.valid) throw new Error(`Invalid JSON: ${result.error}`);
      process.stdout.write(`Valid JSON: ${file}\n`);
      return;
    }
    const formatted = `${formatJson(input)}\n`;
    if (args.includes('--write')) await writeFile(file, formatted);
    else process.stdout.write(formatted);
    return;
  }

  if (command === 'env:check') {
    const file = args[0] || '.env.example';
    const example = await readFile(file, 'utf8');
    const result = checkEnv(example);
    if (!result.ok) throw new Error(`Missing environment variables: ${result.missing.join(', ')}`);
    process.stdout.write(`Environment looks complete (${result.required.length} required keys).\n`);
    return;
  }

  throw new Error(`Unknown command: ${command}\n\n${usage}`);
}

main().catch((error) => {
  process.stderr.write(`Error: ${error.message}\n`);
  process.exitCode = 1;
});
