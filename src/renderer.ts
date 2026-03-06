import type { FileNode } from './walker.ts';

export interface RendererOptions {
  showSize?: boolean;
}

export function formatSize(bytes: number): string {
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let size = bytes;
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }
  return `${size.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

export function renderTree(
  node: FileNode,
  options: RendererOptions = {},
  prefix: string = '',
  isLast: boolean = true,
  isRoot: boolean = true
): string {
  const currentPrefix = isRoot ? '' : isLast ? '└── ' : '├── ';
  const name = node.type === 'dir' ? `${node.name}/` : node.name;
  const sizeStr = options.showSize && node.size !== undefined ? ` (${formatSize(node.size)})` : '';
  
  let result = `${prefix}${currentPrefix}${name}${sizeStr}\n`;

  if (node.children) {
    const nextPrefix = isRoot ? '' : isLast ? `${prefix}    ` : `${prefix}│   `;
    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      const isLastChild = i === node.children.length - 1;
      result += renderTree(child, options, nextPrefix, isLastChild, false);
    }
  }

  return result;
}
