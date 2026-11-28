import { describe, expect, it } from "vitest";
import { validateDisplaySize } from "../src/virtualDisplay.js";

// validateDisplaySize is pure: these tests start no Xvfb and run on any OS.
describe("validateDisplaySize", () => {
  it("accepts the smallest and largest sizes", () => {
    expect(validateDisplaySize(320, 240)).toEqual({ width: 320, height: 240 });
    expect(validateDisplaySize(7680, 4320)).toEqual({ width: 7680, height: 4320 });
  });

  it("rounds odd sizes down to even numbers", () => {
    expect(validateDisplaySize(1001, 601)).toEqual({ width: 1000, height: 600 });
  });

  it.each([
    [319, 240],
    [320, 239],
    [7681, 4320],
    [7680, 4321],
    [Number.NaN, 720],
    [1280, Number.NaN],
    [Number.POSITIVE_INFINITY, 720],
    [1280, Number.NEGATIVE_INFINITY],
  ])("rejects %sx%s with the allowed range in the message", (width, height) => {
    expect(() => validateDisplaySize(width, height)).toThrow(
      `virtual display size must be between 320x240 and 7680x4320 (got ${width}x${height})`,
    );
  });
});
