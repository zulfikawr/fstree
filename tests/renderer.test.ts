import { expect, test, describe } from "bun:test";
import { renderTree, formatSize } from "../src/renderer.ts";
import type { FileNode } from "../src/walker.ts";

describe("Renderer", () => {
  const mockTree: FileNode = {
    name: "root",
    path: "/root",
    type: "dir",
    children: [
      {
        name: "file1.txt",
        path: "/root/file1.txt",
        type: "file",
        size: 1024,
      },
      {
        name: "subdir",
        path: "/root/subdir",
        type: "dir",
        children: [
          {
            name: "file2.txt",
            path: "/root/subdir/file2.txt",
            type: "file",
            size: 2048,
          },
        ],
      },
    ],
  };

  test("should render tree structure correctly", () => {
    const rendered = renderTree(mockTree);
    expect(rendered).toContain("root/");
    expect(rendered).toContain("├── file1.txt");
    expect(rendered).toContain("└── subdir/");
    expect(rendered).toContain("    └── file2.txt");
  });

  test("should include file sizes when showSize is true", () => {
    const rendered = renderTree(mockTree, { showSize: true });
    expect(rendered).toContain("file1.txt (1.0 KB)");
    expect(rendered).toContain("file2.txt (2.0 KB)");
  });

  test("should format sizes correctly", () => {
    expect(formatSize(500)).toBe("500 B");
    expect(formatSize(1024)).toBe("1.0 KB");
    expect(formatSize(1024 * 1024)).toBe("1.0 MB");
  });
});
