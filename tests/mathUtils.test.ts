import { afterEach, describe, expect, it, vi } from "vitest";

import { floor, RandomInRange } from "@/utils/math/MathUtils";
import Vector2 from "@/structs/Vector2";

describe("floor", () => {
    it("rounds positive numbers down", () => {
        expect(floor(2.7)).toBe(2);
        expect(floor(3)).toBe(3);
    });

    it("rounds negative numbers down, not towards zero", () => {
        expect(floor(-1.5)).toBe(-2);
        expect(floor(-0.1)).toBe(-1);
    });

    it("works for numbers larger than 32-bit integers", () => {
        expect(floor(3_000_000_000.5)).toBe(3_000_000_000);
    });
});

describe("Vector2.floor", () => {
    it("floors negative coordinates", () => {
        const vector = new Vector2(-1.5, 2.5).floor();

        expect(vector.x).toBe(-2);
        expect(vector.y).toBe(2);
    });
});

describe("RandomInRange", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("returns min for the lowest random value", () => {
        vi.spyOn(Math, "random").mockReturnValue(0);

        expect(RandomInRange(-5, 5)).toBe(-5);
    });

    it("never returns max", () => {
        vi.spyOn(Math, "random").mockReturnValue(0.9999);

        expect(RandomInRange(-5, 5)).toBe(4);
    });

    it("returns integers in a negative range", () => {
        vi.spyOn(Math, "random").mockReturnValue(0.5);

        expect(RandomInRange(-10, -4)).toBe(-7);
    });
});
