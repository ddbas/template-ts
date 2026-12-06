import { expect, test } from "vitest";
import { squared } from "../src/index";

test("squares 2 to equal 4", () => {
  expect(squared(2)).toBe(4);
});
