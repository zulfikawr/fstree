import { resolve } from 'node:path';

export interface ParsedArgs {
  path: string;
  depth?: number;
  ignore: string[];
  showSize: boolean;
  showHidden: boolean;
  out?: string;
}

export function parseArgs(args: string[]): ParsedArgs {
  const result: ParsedArgs = {
    path: '.',
    ignore: ['node_modules', '.git', 'dist'],
    showSize: false,
    showHidden: false,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === '--depth' && args[i + 1]) {
      result.depth = parseInt(args[i + 1], 10);
      i++;
    } else if (arg === '--ignore' && args[i + 1]) {
      result.ignore = args[i + 1].split(',');
      i++;
    } else if (arg === '--size') {
      result.showSize = true;
    } else if (arg === '--hidden') {
      result.showHidden = true;
    } else if (arg === '--out' && args[i + 1]) {
      result.out = args[i + 1];
      i++;
    } else if (!arg.startsWith('-')) {
      result.path = arg;
    }
  }

  result.path = resolve(result.path);
  return result;
}
