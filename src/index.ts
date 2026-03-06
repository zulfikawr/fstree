#!/usr/bin/env bun
import { walk } from './walker.js';
import { renderTree } from './renderer.js';
import { parseArgs } from './cli.js';
import { exportTree } from './exporter.js';

async function main() {
  const args = parseArgs(process.argv.slice(2));

  try {
    const tree = await walk(args.path, {
      depth: args.depth,
      ignore: args.ignore,
      showHidden: args.showHidden,
    });

    const output = renderTree(tree, { showSize: args.showSize });
    
    if (args.out) {
      await exportTree(tree, args.out, { showSize: args.showSize });
      console.log(`Tree exported to: ${args.out}`);
    } else {
      process.stdout.write(output);
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error: ${error.message}`);
    } else {
      console.error('An unknown error occurred.');
    }
    process.exit(1);
  }
}

main().catch((error: unknown) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
