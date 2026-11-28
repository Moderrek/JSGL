import { describe, expect, it } from "vitest";

import DrawableGameObject from "@/gameobjects/DrawableGameObject";

const box = (x: number, y: number, width = 1, height = 1) => {
    const object = new DrawableGameObject();
    object.transform.position.set(x, y);
    object.transform.scale.set(width, height);
    return object;
};

describe("DrawableGameObject.isTouching", () => {
    it("detects overlapping objects", () => {
        expect(box(0, 0, 2, 2).isTouching(box(1, 1))).toBe(true);
    });

    it("detects a big object covering a small one", () => {
        const big = box(0, 0, 10, 10);
        const small = box(4, 4);

        expect(big.isTouching(small)).toBe(true);
        expect(small.isTouching(big)).toBe(true);
    });

    it("gives the same answer in both directions", () => {
        // The top-left corner of `b` is outside `a`, but they still overlap
        const a = box(2, 2, 3, 3);
        const b = box(1, 1, 2, 2);

        expect(a.isTouching(b)).toBe(true);
        expect(b.isTouching(a)).toBe(true);
    });

    it("does not count neighbouring grid cells as touching", () => {
        expect(box(0, 0).isTouching(box(1, 0))).toBe(false);
        expect(box(0, 0).isTouching(box(0, 1))).toBe(false);
    });

    it("returns false for objects far apart", () => {
        expect(box(0, 0).isTouching(box(5, 5))).toBe(false);
    });

    it("returns false when overlapping on only one axis", () => {
        expect(box(0, 0, 3, 1).isTouching(box(1, 4))).toBe(false);
    });

    it("never touches itself", () => {
        const object = box(0, 0);

        expect(object.isTouching(object)).toBe(false);
    });

    it("ignores invisible objects", () => {
        const hidden = box(0, 0);
        hidden.visible = false;

        expect(box(0, 0).isTouching(hidden)).toBe(false);
    });
});
