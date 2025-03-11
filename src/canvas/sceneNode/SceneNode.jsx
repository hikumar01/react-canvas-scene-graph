export default class SceneNode {
    constructor(id, x, y, fill, stroke, strokeWidth, children = []) {
        this.id = id;
        this.x = x;
        this.y = y;
        this.fill = fill;
        this.stroke = stroke;
        this.strokeWidth = strokeWidth;
        this.children = children;
        this.parentX = this.parentY = 0;
    }

    // eslint-disable-next-line no-unused-vars
    isPointInside(mouseX, mouseY) {
        throw new Error('isPointInside should be implemented in client class');
    }

    render(ctx, nodes, parentX, parentY, updatedValue = null) {
        this.children.forEach((node) => {
            if (nodes.has(node.libId)) {
                nodes.get(node.libId).render(ctx, nodes, parentX, parentY, updatedValue);
            }
        });
    }
}
