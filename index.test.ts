import { describe, it, expect } from "bun:test";
import DefaultMap from "./index";

describe("DefaultMap", () => {
  it("returns the default value for a missing key", () => {
    const map = new DefaultMap<string, number>(0);
    expect(map.get("missing")).toBe(0);
  });

  it("returns the set value when a key exists", () => {
    const map = new DefaultMap<string, number>(0);
    map.set("key", 42);
    expect(map.get("key")).toBe(42);
  });

  it("does not store the default on access", () => {
    const map = new DefaultMap<string, number>(0);
    map.get("key");
    expect(map.has("key")).toBe(false);
    expect(map.size).toBe(0);
  });

  it("accepts initial entries like Map", () => {
    const map = new DefaultMap<string, number>(0, [
      ["a", 1],
      ["b", 2],
    ]);
    expect(map.get("a")).toBe(1);
    expect(map.get("b")).toBe(2);
    expect(map.get("c")).toBe(0);
  });

  it("works with string defaults", () => {
    const map = new DefaultMap<string, string>("n/a");
    expect(map.get("missing")).toBe("n/a");
  });
});
