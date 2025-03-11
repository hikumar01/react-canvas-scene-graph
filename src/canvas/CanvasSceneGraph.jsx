import React from 'react';
import SceneGraph from './SceneGraph';

export default class CanvasSceneGraph extends React.Component {
    constructor(props) {
        super(props);
        this.width = 400; // 230;
        this.height = 400; // 230;
        this.background = '#f9f9f9';
        this.stroke = 'black';
        this.strokeWidth = 1;
    }

    render() {
        return <SceneGraph width={this.width} height={this.height} background={this.background} stroke={this.stroke} strokeWidth={this.strokeWidth} />;
    }
}
