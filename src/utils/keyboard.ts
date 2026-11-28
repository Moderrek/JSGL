/**
 * Keys whose default browser action (scrolling the page) gets in the way of a game.
 * Only these keys have their default action blocked.
 */
const PAGE_SCROLL_KEYS = new Set([
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "Space",
    "PageUp",
    "PageDown",
    "Home",
    "End",
]);

/**
 * The part of a DOM `KeyboardEvent` that the keyboard helpers need.
 */
export type KeyboardEventLike = Pick<
    KeyboardEvent,
    "code" | "ctrlKey" | "metaKey" | "altKey" | "target"
>;

/**
 * Converts `KeyboardEvent.code` to the key name used by {@link Input}.
 * @example
 * toKeyName("KeyW"); // "w"
 * toKeyName("ArrowUp"); // "arrowup"
 */
export function toKeyName(code: string): string {
    return code.toLowerCase().replace("key", "");
}

/**
 * Checks if the event comes from a place where the user types text,
 * like `<input>`, `<textarea>`, `<select>` or a `contenteditable` element.
 * The game should not react to these key presses.
 */
export function isTypingTarget(target: EventTarget | null): boolean {
    if (target === null || typeof target !== "object") return false;
    const element = target as Partial<HTMLElement>;
    if (element.isContentEditable === true) return true;
    const tagName = element.tagName?.toUpperCase();
    return (
        tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT"
    );
}

/**
 * Checks if the browser's default action for this key should be blocked.
 * Only page scrolling keys are blocked, and never together with Ctrl, Meta or Alt,
 * so shortcuts like Ctrl+R, F5 or F12 keep working.
 */
export function shouldPreventDefault(event: KeyboardEventLike): boolean {
    if (event.ctrlKey || event.metaKey || event.altKey) return false;
    if (isTypingTarget(event.target)) return false;
    return PAGE_SCROLL_KEYS.has(event.code);
}
