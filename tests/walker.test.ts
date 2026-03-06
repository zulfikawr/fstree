import { expect, test, describe, beforeAll, afterAll } from "bun:test";
import { mkdir, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { walk } from "../src/walker.ts";

const TEST_DIR = "test-fs-root";

describe("Walker", () => {
  beforeAll(async () => {
    await mkdir(TEST_DIR, { recursive: true });
    await writeFile(join(TEST_DIR, "file1.txt"), "hello");
    await mkdir(join(TEST_DIR, "subdir"));
    await writeFile(join(TEST_DIR, "subdir", "file2.txt"), "world");
    await mkdir(join(TEST_DIR, ".hidden"));
    await writeFile(join(TEST_DIR, ".hidden", "hidden_file.txt"), "secret");
  });

  afterAll(async () => {
    await rm(TEST_DIR, { recursive: true, force: true });
  });

  test("should correctly walk the directory structure", async () => {
    const tree = await walk(TEST_DIR);
    expect(tree.name).toBe(TEST_DIR);
    expect(tree.type).toBe("dir");
    expect(tree.children?.length).toBe(2); // subdir, file1.txt (excludes .hidden)
    
    const subdir = tree.children?.find(c => c.name === "subdir");
    expect(subdir).toBeDefined();
    expect(subdir?.children?.length).toBe(1);
    expect(subdir?.children?.[0].name).toBe("file2.txt");
  });

  test("should include hidden files when showHidden is true", async () => {
    const tree = await walk(TEST_DIR, { showHidden: true });
    expect(tree.children?.some(c => c.name === ".hidden")).toBe(true);
  });

  test("should respect depth limit", async () => {
    const tree = await walk(TEST_DIR, { depth: 0 });
    expect(tree.children?.length).toBe(0);
  });

  test("should respect ignore patterns", async () => {
    const tree = await walk(TEST_DIR, { ignore: ["subdir"] });
    expect(tree.children?.some(c => c.name === "subdir")).toBe(false);
  });
});
