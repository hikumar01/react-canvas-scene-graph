import SceneNode from './SceneNode';

export default class Rectangle extends SceneNode {
    constructor(id, x, y, width, height, fill, stroke, strokeWidth, children = []) {
        super(id, x, y, fill, stroke, strokeWidth, children);
        this.width = width;
        this.height = height;
    }

    isPointInside(mouseX, mouseY) {
        const absoluteX = mouseX - this.parentX;
        const absoluteY = mouseY - this.parentY;
        const isInside = absoluteX >= this.x &&
            absoluteX <= this.x + this.width &&
            absoluteY >= this.y &&
            absoluteY <= this.y + this.height;
        const area = this.width * this.height;
        return {isInside, area};
    }

    render(ctx, nodes, parentX, parentY, updatedValue = null) {
        console.debug('render', this.id, this.x);
        const absoluteX = this.x + parentX;
        const absoluteY = this.y + parentY;
        if (updatedValue) {
            const padding = this.strokeWidth / 2 + 1;
            ctx.clearRect(absoluteX - padding, absoluteY - padding, this.width + 2 * padding, this.height + 2 * padding);
            Object.assign(this, updatedValue);
            this.render(ctx, nodes, parentX, parentY);
            return;
        }
        this.parentX = parentX;
        this.parentY = parentY;

        ctx.fillStyle = this.fill;
        ctx.strokeStyle = this.stroke;
        ctx.lineWidth = this.strokeWidth;

        ctx.fillRect(absoluteX, absoluteY, this.width, this.height);
        ctx.strokeRect(absoluteX, absoluteY, this.width, this.height);

        super.render(ctx, nodes, absoluteX, absoluteY, updatedValue);
    }
}
