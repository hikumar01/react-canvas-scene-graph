import React, {createRef} from 'react';
import SceneNodeFactory from './sceneNode/SceneNodeFactory.jsx';
import Property from './Util/Property.jsx';
import PropTypes from 'prop-types';
import {mockSceneGraph} from './mockData.jsx';

export default class SceneGraph extends React.Component {
    static propTypes = {
        width: PropTypes.number.isRequired,
        height: PropTypes.number.isRequired,
        background: PropTypes.string.isRequired,
        stroke: PropTypes.string.isRequired,
        strokeWidth: PropTypes.number.isRequired
    };

    constructor(props) {
        super(props);
        this.ctx = null;
        this.canvasRef = createRef();
        this.root = [];
        this.parsedNodes = new Map();
        this.state = {
            selectedNode: undefined
        };
        this.initializeSceneGraph();
    }

    componentWillUnmount() {
        this.canvasRef.current.removeEventListener('click', this.handleCanvasClick);
    }

    getSceneGraph = () => {
        return Promise.resolve(mockSceneGraph);
    };

    initializeSceneGraph = async () => {
        const sceneGraphData = await this.getSceneGraph();
        this.root = sceneGraphData.root;
        this.parsedNodes = this.parseSceneGraph(sceneGraphData);
        this.renderSceneGraph();
        this.canvasRef.current.addEventListener('click', this.handleCanvasClick);
    };

    parseSceneGraph = (graph) => {
        const nodes = new Map();
        Object.keys(graph.nodes).forEach((nodeId) => {
            nodes.set(nodeId, SceneNodeFactory.createNode(graph.nodes[nodeId]));
        });
        return nodes;
    };

    findSelectedNodesWithPoint = (mouseX, mouseY) => {
        const selected = [];
        this.parsedNodes.forEach((node, nodeId) => {
            const ret = node.isPointInside(mouseX, mouseY);
            if (ret && ret.isInside) {
                selected.push({id: nodeId, area: ret.area});
            }
        });
        return selected;
    };

    findSmallestSelectedNode = (selectedNodes) => {
        let smallestNode = null;
        selectedNodes.forEach((node) => {
            if (!smallestNode || node.area < smallestNode.area) {
                smallestNode = node;
            }
        });
        return smallestNode;
    };

    handleCanvasClick = (event) => {
        const canvas = this.canvasRef.current;
        if (!canvas) {
            return;
        }

        const rect = canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        const selectedNodes = this.findSelectedNodesWithPoint(mouseX, mouseY);
        const smallestSelectedNode = this.findSmallestSelectedNode(selectedNodes);
        this.setState({
            selectedNode: smallestSelectedNode ? {
                id: smallestSelectedNode.id,
                cursor: {x: mouseX, y: mouseY}
            } : undefined
        });
    };

    renderSceneGraph = () => {
        const canvas = this.canvasRef.current;
        if (!canvas) {
            return;
        }
        this.ctx = canvas.getContext('2d');

        this.ctx.clearRect(0, 0, canvas.width, canvas.height);
        this.root.forEach((childId) => {
            if (this.parsedNodes.get(childId)) {
                this.parsedNodes.get(childId).render(this.ctx, this.parsedNodes, 0, 0);
            }
        });
    };

    updateSceneGraph = (nodeId, updatedValue) => {
        if (!nodeId) {
            this.renderSceneGraph();
        } else if (this.parsedNodes.has(nodeId)) {
            const node = this.parsedNodes.get(nodeId);
            Object.assign(node, updatedValue);
            this.renderSceneGraph();
            // Avoid full rendering
            // node.render(this.ctx, this.parsedNodes, node.parentX, node.parentY, updatedValue);
        }
    };

    render() {
        const {width, height, background, stroke, strokeWidth} = this.props;
        return (
            <>
                <canvas
                    ref={this.canvasRef}
                    width={width}
                    height={height}
                    style={{background, border: `${strokeWidth}px solid ${stroke}`}}
                />
                {width && <div>hello</div>}
                {this.state.selectedNode && <Property
                    node={this.parsedNodes.get(this.state.selectedNode.id)}
                    cursor={this.state.selectedNode.cursor}
                    updateSceneGraph={this.updateSceneGraph}/>}
            </>
        );
    }
}
