import { join, normalize } from "node:path";
import { beforeEach, expect, test, vi } from "vitest";

vi.mock("node:fs/promises", () => ({
  readdir: vi.fn(),
}));

import { readdir } from "node:fs/promises";
import processFilters from "../src/filter.js";

const basedir = normalize(join(import.meta.dirname, ".."));
const mockCwd = vi.spyOn(process, "cwd").mockImplementation(() => "/cwd");

const mockReaddir = (hierarchy) => {
  readdir.mockImplementation(async (startDir) => {
    return hierarchy[startDir].map((e) => {
      return typeof e === "string"
        ? { name: e, isDirectory: () => false, isFile: () => true }
        : { name: e.sub, isDirectory: () => true, isFile: () => false };
    });
  });
};

const mockFailingReaddir = (err) => {
  readdir.mockRejectedValue(err);
};

beforeEach(() => {
  mockCwd.mockClear();
});

test("filter for non-existent file", () => {
  const err = new Error("non-existent file");
  err.code = "ENOENT";
  mockFailingReaddir(err);
  return expect(processFilters("bad")).rejects.toThrow(`invalid starting directory ${join("/cwd")}`);
});

test("filter for generic read error", () => {
  const err = new Error("generic read error");
  mockFailingReaddir(err);
  return expect(processFilters("bad")).rejects.toThrowErrorMatchingSnapshot();
});

test("filter for single file", () => {
  mockReaddir({ [join("/cwd")]: ["a", "b", "c", ".a", "a.a", "a."] });
  return processFilters("*.a").then((result) => {
    expect(result).toEqual([join("/cwd", "a.a")]);
  });
});

test("filter with absolute filepath", () => {
  mockReaddir({ [basedir]: ["a"] });
  return processFilters(join(basedir, "a")).then((result) => {
    expect(mockCwd).toHaveBeenCalledTimes(0);
    expect(result).toEqual([join(basedir, "a")]);
  });
});

test("filter with relative filepath", () => {
  mockReaddir({ [join("/cwd")]: ["a"] });
  return processFilters("a").then((result) => {
    expect(mockCwd).toHaveBeenCalledTimes(1);
    expect(result).toEqual([join("/cwd", "a")]);
  });
});

test("filter withSubDir", () => {
  mockReaddir({
    [join("/cwd")]: [{ sub: "a" }, "a", "b", "c", ".a", "a.a", "a."],
    [join("/cwd", "a")]: [{ sub: "b" }, { sub: "c" }, "a", "b", "c", ".a", "a.a", "a."],
    [join("/cwd", "a", "b")]: ["a", "b", "c", ".a", "a.a", "a."],
    [join("/cwd", "a", "c")]: ["a", "b", "c", ".a", "a."],
  });
  return processFilters("**/*.a").then((result) => {
    expect(result).toEqual([join("/cwd", "a.a"), join("/cwd", "a", "a.a"), join("/cwd", "a", "b", "a.a")]);
  });
});

test("filter with all files expansion", () => {
  mockReaddir({ [join("/cwd")]: ["a", "b", "c", ".a", "a.a", "a."] });
  return processFilters("*.*").then((result) => {
    expect(mockCwd).toHaveBeenCalledTimes(1);
    expect(result).toEqual([
      join("/cwd", "a"),
      join("/cwd", "b"),
      join("/cwd", "c"),
      join("/cwd", ".a"),
      join("/cwd", "a.a"),
      join("/cwd", "a."),
    ]);
  });
});

test("filter with all files with ext expansion", () => {
  mockReaddir({ [join("/cwd")]: ["a", "b", "c", ".a", "a.a", "a."] });
  return processFilters("*.*").then((result) => {
    expect(mockCwd).toHaveBeenCalledTimes(1);
    expect(result).toEqual([
      join("/cwd", "a"),
      join("/cwd", "b"),
      join("/cwd", "c"),
      join("/cwd", ".a"),
      join("/cwd", "a.a"),
      join("/cwd", "a."),
    ]);
  });
});

test("filter with multiple inputs", () => {
  mockReaddir({ [join("/cwd")]: ["a", "b", "c", ".a", "a.a", "a."] });
  return processFilters("a", "b", "*.a").then((result) => {
    expect(mockCwd).toHaveBeenCalledTimes(3);
    expect(result).toEqual([join("/cwd", "a"), join("/cwd", "b"), join("/cwd", "a.a")]);
  });
});
