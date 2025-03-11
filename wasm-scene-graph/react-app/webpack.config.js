const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

// A function config receives the CLI's --mode, so `npm run build` really is a production build
module.exports = (env, argv) => {
    const isDevelopment = argv.mode !== 'production';

    return {
        entry: path.resolve(__dirname, 'src/App.jsx'),
        output: {
            path: path.resolve(__dirname, 'dist'),
            filename: 'bundle.js',
            clean: true
        },
        devtool: isDevelopment ? 'source-map' : false,
        module: {
            rules: [
                {
                    test: /\.jsx?$/,
                    exclude: [/node_modules/, /src[\\/]wasm/], // the Emscripten glue code is already plain JS
                    use: {
                        loader: 'babel-loader',
                        options: {
                            presets: ['@babel/preset-react'],
                            // Babel 8's preset-react emits development-only JSX (jsxDEV) unless told it is a production build
                            envName: isDevelopment ? 'development' : 'production'
                        }
                    }
                },
                {
                    test: /\.css$/,
                    use: ['style-loader', 'css-loader']
                },
                {
                    // scenegraph.js loads scenegraph.wasm with new URL(…, import.meta.url): emit it as a file
                    test: /\.wasm$/,
                    type: 'asset/resource',
                    generator: {
                        filename: '[name][ext]'
                    }
                }
            ]
        },
        plugins: [
            new HtmlWebpackPlugin({
                template: './public/index.html',
                filename: 'index.html',
                favicon: './public/favicon.ico'
            })
        ],
        resolve: {
            extensions: ['.js', '.jsx', '.wasm']
        },
        devServer: {
            static: './public',
            port: 8080,
            open: false
        }
    };
};
