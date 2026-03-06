import { readdir, stat } from 'node:fs/promises';
import { join, basename } from 'node:path';

export interface FileNode {
  name: string;
  path: string;
  type: 'file' | 'dir';
  size?: number;
  children?: FileNode[];
}

export interface WalkerOptions {
  depth?: number;
  ignore?: string[];
  showHidden?: boolean;
}

const DEFAULT_IGNORE = ['node_modules', '.git', 'dist'];

export async function walk(
  dirPath: string,
  options: WalkerOptions = {},
  currentDepth = 0
): Promise<FileNode> {
  const { depth, showHidden = false } = options;
  const ignore = options.ignore ?? (showHidden ? [] : DEFAULT_IGNORE);
  const name = basename(dirPath);
  const stats = await stat(dirPath);

  if (!stats.isDirectory()) {
    return {
      name,
      path: dirPath,
      type: 'file',
      size: stats.size,
    };
  }

  const node: FileNode = {
    name,
    path: dirPath,
    type: 'dir',
    children: [],
  };

  if (depth !== undefined && currentDepth >= depth) {
    return node;
  }

  const entries = await readdir(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    if (!showHidden && entry.name.startsWith('.')) continue;
    if (ignore.includes(entry.name)) continue;

    const childPath = join(dirPath, entry.name);
    if (entry.isDirectory()) {
      node.children?.push(await walk(childPath, options, currentDepth + 1));
    } else {
      const childStats = await stat(childPath);
      node.children?.push({
        name: entry.name,
        path: childPath,
        type: 'file',
        size: childStats.size,
      });
    }
  }

  // Sort: directories first, then files, then alphabetically
  node.children?.sort((a, b) => {
    if (a.type === b.type) {
      return a.name.localeCompare(b.name);
    }
    return a.type === 'dir' ? -1 : 1;
  });

  return node;
}
