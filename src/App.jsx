import React from 'react';
import CanvasSceneGraph from './canvas/CanvasSceneGraph.jsx';
import SceneGraphRenderer from './wasm/SceneGraphRenderer.jsx';

// Both scene graphs in one app: the hash (#javascript / #webassembly) selects the view,
// so each one can be bookmarked and the browser's back button works.
const views = [
    {id: 'javascript', title: 'JavaScript scene graph', Component: CanvasSceneGraph},
    {id: 'webassembly', title: 'WebAssembly scene graph', Component: SceneGraphRenderer}
];

const viewFromHash = () => views.find((view) => `#${view.id}` === window.location.hash) ?? views[0];

export default class App extends React.Component {
    state = {view: viewFromHash()};

    componentDidMount() {
        window.addEventListener('hashchange', this.handleHashChange);
    }

    componentWillUnmount() {
        window.removeEventListener('hashchange', this.handleHashChange);
    }

    handleHashChange = () => {
        this.setState({view: viewFromHash()});
    };

    render() {
        const {view} = this.state;
        const View = view.Component;
        return (
            <>
                <nav className='tabs'>
                    {views.map(({id, title}) => (
                        <a key={id} href={`#${id}`} aria-current={id === view.id ? 'page' : undefined}>
                            {title}
                        </a>
                    ))}
                </nav>
                {/* key: remount the view when switching so each one starts fresh */}
                <View key={view.id} />
            </>
        );
    }
}
