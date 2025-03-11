export default class ColorPicker {
    constructor() {
        this.input = null;
    }

    showColorPicker = (x, y, node, onColorChange) => {
        this.removeColorPicker();

        this.input = document.createElement('input');
        Object.assign(this.input.style, {
            position: 'absolute',
            left: `${x}px`,
            top: `${y}px`,
            zIndex: '1000'
        });

        this.input.type = 'color';
        this.input.value = node.fill;

        this.input.addEventListener('input', (e) => {
            if (node && onColorChange) {
                onColorChange(node.id, {fill: e.target.value});
            }
        });

        this.input.addEventListener('change', this.removeColorPicker);
        this.input.addEventListener('blur', this.removeColorPicker);

        document.body.appendChild(this.input);

        this.input.focus();
        this.input.click();
    };

    removeColorPicker = () => {
        this.input?.remove();
        this.input = null;
    };
}
