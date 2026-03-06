import { resolve } from 'node:path';
import { parseArgs as utilParseArgs } from 'node:util';

export interface ParsedArgs {
  path: string;
  depth?: number;
  ignore?: string[];
  showSize: boolean;
  showHidden: boolean;
  out?: string;
}

export function parseArgs(args: string[]): ParsedArgs {
  const { values, positionals } = utilParseArgs({
    args,
    options: {
      depth: { type: 'string' },
      ignore: { type: 'string' },
      size: { type: 'boolean' },
      hidden: { type: 'boolean' },
      out: { type: 'string' },
    },
    allowPositionals: true,
  });

  return {
    path: resolve(positionals[0] || '.'),
    depth: values.depth ? parseInt(values.depth, 10) : undefined,
    ignore: values.ignore ? (values.ignore).split(',') : undefined,
    showSize: !!values.size,
    showHidden: !!values.hidden,
    out: values.out,
  };
}
