import { writeFile } from 'node:fs/promises';
import { extname } from 'node:path';
import type { FileNode } from './walker.js';
import { renderTree, type RendererOptions } from './renderer.js';

export async function exportTree(
  node: FileNode,
  outputPath: string,
  options: RendererOptions = {}
): Promise<void> {
  const extension = extname(outputPath).toLowerCase();

  let content: string;

  switch (extension) {
    case '.json':
      content = JSON.stringify(node, null, 2);
      break;
    case '.md':
      content = '```\n' + renderTree(node, options) + '```';
      break;
    case '.txt':
    default:
      content = renderTree(node, options);
      break;
  }

  await writeFile(outputPath, content, 'utf8');
}
