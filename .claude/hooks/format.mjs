import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ESLint } from 'eslint';
import * as prettier from 'prettier';

const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const lintableFile = /\.(c|m)?(j|t)sx?$/;

let input = '';
for await (const chunk of process.stdin) input += chunk;

const filePath = JSON.parse(input).tool_input?.file_path;

async function fixWithEslint(file) {
  const eslint = new ESLint({ cwd: projectDir, fix: true });
  if (await eslint.isPathIgnored(file)) return;
  const results = await eslint.lintFiles([file]);
  await ESLint.outputFixes(results);
}

async function formatWithPrettier(file) {
  const { ignored, inferredParser } = await prettier.getFileInfo(file, {
    ignorePath: join(projectDir, '.prettierignore'),
  });
  if (ignored || !inferredParser) return;

  const options = await prettier.resolveConfig(file);
  const source = await readFile(file, 'utf8');
  const formatted = await prettier.format(source, { ...options, filepath: file });
  if (formatted !== source) await writeFile(file, formatted);
}

if (filePath) {
  if (lintableFile.test(filePath)) await fixWithEslint(filePath);
  await formatWithPrettier(filePath);
}
