import SceneNode from './SceneNode';

export default class Circle extends SceneNode {
    constructor(id, x, y, r, fill, stroke, strokeWidth, children = []) {
        super(id, x, y, fill, stroke, strokeWidth, children);
        this.r = r;
    }

    isPointInside(mouseX, mouseY) {
        const dx = mouseX - this.x - this.parentX;
        const dy = mouseY - this.y - this.parentY;
        const isInside = dx * dx + dy * dy <= this.r * this.r;
        const area = Math.PI * Math.pow(this.r, 2);
        return {isInside, area};
    }

    render(ctx, nodes, parentX, parentY, updatedValue = null) {
        console.debug('render', this.id);
        const absoluteX = this.x + parentX;
        const absoluteY = this.y + parentY;
        this.parentX = parentX;
        this.parentY = parentY;

        ctx.fillStyle = this.fill;
        ctx.strokeStyle = this.stroke;
        ctx.lineWidth = this.strokeWidth;

        ctx.beginPath();
        ctx.arc(absoluteX, absoluteY, this.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        super.render(ctx, nodes, absoluteX, absoluteY);
    }
}
