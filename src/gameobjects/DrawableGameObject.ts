/* oxlint-disable no-unused-vars -- empty methods with parameters are meant to be overridden */
import GameObject from "@/gameobjects/GameObject";
import type DrawEvent from "@/events/DrawEvent";

/**
 * Drawable game object, which can be drawn on canvas and can interact with other drawables.
 * It is the base class for all game objects which can be drawn on canvas, like {@link Sprite} or {@link Shape}.
 *
 * @class
 * @group Game Objects
 * @author Tymon Woźniak
 *
 * @example
 * class MyDrawableGameObject extends DrawableGameObject {
 *     OnDraw(event: DrawEvent) {
 *        event.renderer.drawRectangle(0, 0, 1, 1);
 *     }
 * }
 */
export class DrawableGameObject extends GameObject {
    /**
     * Checks if two game objects overlap.
     * Each object is treated as a rectangle from `transform.position` with size `transform.scale`
     * (rotation is ignored). Objects that only share an edge, like neighbouring grid cells,
     * are not touching. Invisible objects never touch anything.
     * @example
     * if (DrawableGameObject.IsTouching(player, coin)) {
     *     game.DestroyGameObjectByRef(coin);
     * }
     */
    public static IsTouching(
        o1: DrawableGameObject,
        o2: DrawableGameObject,
    ): boolean {
        if (o1 === o2) return false;
        if (!o1.visible || !o2.visible) return false;

        const a = o1.transform;
        const b = o2.transform;
        const overlapsOnX =
            a.position.x < b.position.x + b.scale.x &&
            b.position.x < a.position.x + a.scale.x;
        const overlapsOnY =
            a.position.y < b.position.y + b.scale.y &&
            b.position.y < a.position.y + a.scale.y;
        return overlapsOnX && overlapsOnY;
    }

    /**
     * Defines is this game object visible in game.
     * @property
     */
    public visible = true;

    /**
     * Invoked at frame when drawing
     * @method
     * @param event - {@link DrawEvent}
     * @virtual
     * @example
     * OnDraw(event){
     *  event.renderer.drawRectangle(0, 0, 1, 1);
     * }
     */
    public OnDraw(event: DrawEvent) {}

    /**
     * Checks if this game object overlaps another one. See {@link DrawableGameObject.IsTouching}.
     * @example
     * if (player.isTouching(coin)) {
     *     game.DestroyGameObjectByRef(coin);
     * }
     */
    public isTouching(anotherGameObject: DrawableGameObject): boolean {
        return DrawableGameObject.IsTouching(this, anotherGameObject);
    }
}

export default DrawableGameObject;
