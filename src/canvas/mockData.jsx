export const mockSceneGraph = {
    version: '1.0',
    root: ['rect1', 'rect2', 'rect3'],
    nodes: {
        rect1: {
            id: 'rect1', type: 'rectangle', x: 10, y: 10, width: 100, height: 100,
            fill: 'red', stroke: 'green', strokeWidth: 2,
            children: [{libId: 'circle1'}, {libId: 'circle2'}]
        },
        rect2: {
            id: 'rect2', type: 'rectangle', x: 120, y: 10, width: 100, height: 100,
            fill: 'green', stroke: 'red', strokeWidth: 2,
            children: [{libId: 'circle3'}]
        },
        rect3: {
            id: 'rect3', type: 'rectangle', x: 10, y: 120, width: 100, height: 100,
            fill: 'grey', stroke: 'black', strokeWidth: 2,
            children: [{libId: 'rect4'}]
        },
        rect4: {
            id: 'rect4', type: 'rectangle', x: 25, y: 25, width: 50, height: 50,
            fill: 'red', stroke: 'green', strokeWidth: 2,
            children: []
        },
        circle1: {
            id: 'circle1', type: 'circle', x: 28, y: 50, r: 15,
            fill: 'pink', stroke: 'blue', strokeWidth: 1,
            children: []
        },
        circle2: {
            id: 'circle2', type: 'circle', x: 72, y: 50, r: 15,
            fill: 'yellow', stroke: 'black', strokeWidth: 1,
            children: []
        },
        circle3: {
            id: 'circle3', type: 'circle', x: 50, y: 50, r: 15,
            fill: 'pink', stroke: 'blue', strokeWidth: 1,
            children: []
        }
    }
};
