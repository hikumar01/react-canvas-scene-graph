import React from 'react';
import ColorPicker from './ColorPicker.jsx';
import PropTypes from 'prop-types';

export default class Property extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            node: props.node
        };
    }

    handleColorChange = () => {
        const colorPicker = new ColorPicker();
        colorPicker.showColorPicker(this.props.cursor.x, this.props.cursor.y, this.state.node, (id, data) => {
            if (this.state.node.fill === data.fill) {
                return;
            }
            this.props.updateSceneGraph(id, data);
            this.setState({node: {...this.state.node, ...data}});
        });
    };

    getStyle = (node) => {
        const ignoredKeys = ['id', 'fill', 'stroke', 'children', 'parentX', 'parentY'];
        const textBoxes = Object.entries(node)
            .filter(([key]) => !ignoredKeys.includes(key))
            .map(([key, value]) => (
                <div key={key}>
                    <label>{key}</label>
                    <input type='text' defaultValue={value} onChange={(e) => {
                        const val = e.target.value.trim();
                        const newValue = parseFloat(val);
                        if (val && !isNaN(newValue) && newValue >= 0 && value !== newValue) {
                            this.props.updateSceneGraph(node.id, {[key]: newValue});
                            this.setState(prevState => ({
                                node: {...prevState.node, [key]: newValue}
                            }));
                        }
                    }} />
                </div>
            ));
        return textBoxes;
    };

    render() {
        console.log('render property', this.props.node.id);
        return (
            <div>
                <h1>Property</h1>
                <button onClick={this.handleColorChange} style={{margin: 0, padding: 0}}>
                    <div style={{width: '25px', height: '10px', backgroundColor: this.props.node.fill, margin: 0, padding: 0}} />
                </button>
                {this.getStyle(this.props.node)}
            </div>
        );
    }
}

Property.propTypes = {
    node: PropTypes.object.isRequired,
    cursor: PropTypes.shape({
        x: PropTypes.number.isRequired,
        y: PropTypes.number.isRequired
    }).isRequired,
    updateSceneGraph: PropTypes.func.isRequired
};
