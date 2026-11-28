import { describe, expect, it } from "vitest";

import {
    isTypingTarget,
    shouldPreventDefault,
    toKeyName,
} from "@/utils/keyboard";
import type { KeyboardEventLike } from "@/utils/keyboard";

const keyEvent = (
    code: string,
    options: Partial<KeyboardEventLike> = {},
): KeyboardEventLike => ({
    code,
    ctrlKey: false,
    metaKey: false,
    altKey: false,
    target: null,
    ...options,
});

// Plain objects that look like DOM elements, so the tests run without a browser
const element = (tagName: string, isContentEditable = false) =>
    ({ tagName, isContentEditable }) as unknown as EventTarget;

describe("toKeyName", () => {
    it("turns letter codes into lowercase letters", () => {
        expect(toKeyName("KeyW")).toBe("w");
    });

    it("lowercases other codes", () => {
        expect(toKeyName("ArrowUp")).toBe("arrowup");
        expect(toKeyName("Space")).toBe("space");
    });
});

describe("isTypingTarget", () => {
    it("detects text fields", () => {
        expect(isTypingTarget(element("INPUT"))).toBe(true);
        expect(isTypingTarget(element("TEXTAREA"))).toBe(true);
        expect(isTypingTarget(element("SELECT"))).toBe(true);
        expect(isTypingTarget(element("DIV", true))).toBe(true);
    });

    it("ignores other elements", () => {
        expect(isTypingTarget(element("CANVAS"))).toBe(false);
        expect(isTypingTarget(element("BODY"))).toBe(false);
        expect(isTypingTarget(null)).toBe(false);
    });
});

describe("shouldPreventDefault", () => {
    it("blocks keys that scroll the page", () => {
        expect(shouldPreventDefault(keyEvent("ArrowDown"))).toBe(true);
        expect(shouldPreventDefault(keyEvent("Space"))).toBe(true);
    });

    it("does not block letters and browser keys", () => {
        expect(shouldPreventDefault(keyEvent("KeyW"))).toBe(false);
        expect(shouldPreventDefault(keyEvent("F5"))).toBe(false);
        expect(shouldPreventDefault(keyEvent("F12"))).toBe(false);
        expect(shouldPreventDefault(keyEvent("Tab"))).toBe(false);
    });

    it("does not block shortcuts with Ctrl, Meta or Alt", () => {
        expect(shouldPreventDefault(keyEvent("KeyR", { ctrlKey: true }))).toBe(
            false,
        );
        expect(
            shouldPreventDefault(keyEvent("ArrowLeft", { altKey: true })),
        ).toBe(false);
        expect(shouldPreventDefault(keyEvent("Space", { metaKey: true }))).toBe(
            false,
        );
    });

    it("does not block keys typed into a text field", () => {
        expect(
            shouldPreventDefault(
                keyEvent("Space", { target: element("INPUT") }),
            ),
        ).toBe(false);
    });
});
