# fstree

A zero-dependency Bun/Node CLI tool that renders a visual file/folder tree in the terminal and exports it as a file.

## Features

- **Zero dependencies** (uses stdlib only).
- **Cross-platform** support (Windows, macOS, Linux).
- **Fast** performance with Bun.
- **Multiple output formats**: Terminal (ASCII/Unicode), Markdown, JSON, and Plain Text.
- **Configurable**: Limit depth, ignore specific files/folders, show hidden files, and file sizes.

## CLI Usage

```sh
# Basic — print tree of current directory
bun run src/index.ts

# Target a specific path
bun run src/index.ts ./src

# Limit depth
bun run src/index.ts --depth 3

# Exclude node_modules, .git, etc.
bun run src/index.ts --ignore node_modules,.git,dist

# Show file sizes
bun run src/index.ts --size

# Export to file
bun run src/index.ts --out tree.txt
bun run src/index.ts --out tree.md     # markdown code block
bun run src/index.ts --out tree.json   # JSON structure

# Show hidden files
bun run src/index.ts --hidden
```

## Output Example

```
fstree/
├── package.json
├── src/
│   ├── cli.ts
│   ├── exporter.ts
│   ├── index.ts
│   ├── renderer.ts
│   └── walker.ts
├── tests/
│   ├── renderer.test.ts
│   └── walker.test.ts
└── tsconfig.json
```

## Programmatic API

```ts
import { walk } from './src/walker.ts';
import { renderTree } from './src/renderer.ts';

const tree = await walk('./src', { depth: 3, ignore: ['node_modules'] });
console.log(renderTree(tree));
```

## License

MIT
