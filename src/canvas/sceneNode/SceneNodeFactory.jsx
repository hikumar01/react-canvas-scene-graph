import Rectangle from './Rectangle';
import Circle from './Circle';

export default class SceneNodeFactory {
    static createNode(data) {
        const {id, type, x, y, fill, stroke, strokeWidth, children} = data;

        if (type === 'rectangle') {
            return new Rectangle(id, x, y, data.width, data.height, fill, stroke, strokeWidth, children);
        } else if (type === 'circle') {
            return new Circle(id, x, y, data.r, fill, stroke, strokeWidth, children);
        }

        return null;
    }
}
