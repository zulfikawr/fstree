import { expect, test, describe } from "bun:test";
import { parseArgs } from "../src/cli.ts";
import { resolve } from "node:path";

describe("CLI parseArgs", () => {
  test("should parse basic path", () => {
    const args = parseArgs(["./src"]);
    expect(args.path).toBe(resolve("./src"));
  });

  test("should parse flags", () => {
    const args = parseArgs(["--size", "--hidden"]);
    expect(args.showSize).toBe(true);
    expect(args.showHidden).toBe(true);
  });

  test("should parse values", () => {
    const args = parseArgs(["--depth", "2", "--ignore", "node_modules,dist"]);
    expect(args.depth).toBe(2);
    expect(args.ignore).toEqual(["node_modules", "dist"]);
  });

  test("should handle missing values gracefully", () => {
    const args = parseArgs(["--out", "tree.txt", "path/to/dir"]);
    expect(args.out).toBe("tree.txt");
    expect(args.path).toBe(resolve("path/to/dir"));
  });
});
