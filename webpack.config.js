import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import CopyWebpackPlugin from 'copy-webpack-plugin';
import TerserPlugin from 'terser-webpack-plugin';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// A function config receives the CLI's --mode, so `npm run build` really is a production build
export default (env, argv) => {
  const isProduction = argv.mode === 'production';
  return {
    mode: isProduction ? 'production' : 'development',
    devtool: isProduction ? false : 'source-map',
    entry: './src/index.jsx',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: '[name].bundle.js',
      chunkFilename: '[name].chunk.js',
      publicPath: '/',
    },
    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          // node_modules and the Emscripten glue code (src/wasm/generated) are already plain JavaScript
          exclude: [/node_modules/, /src[\\/]wasm[\\/]generated/],
          use: {
            loader: 'babel-loader',
            options: {
              sourceMaps: true,
              // Babel 8's preset-react emits development-only JSX (jsxDEV) unless told it is a production build
              envName: isProduction ? 'production' : 'development',
            }
          },
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
        {
          // scenegraph.js loads scenegraph.wasm with new URL(…, import.meta.url): emit it as a file
          test: /\.wasm$/,
          type: 'asset/resource',
          generator: {filename: '[name][ext]'},
        },
      ],
    },
    resolve: {
      extensions: ['.js', '.jsx', '.wasm'],
    },
    optimization: {
      splitChunks: {
        chunks: 'all', // Split all chunks
      },
      minimize: isProduction, // Enable minimization only in production
      minimizer: isProduction ?
        [
          new TerserPlugin({
            terserOptions: {
              compress: {
                drop_console: true, // Drop console.log statements in production
              },
            },
          }),
        ] :
        [],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: './public/index.html',
        filename: 'index.html',
        favicon: './public/favicon.ico',
      }),
      new CopyWebpackPlugin({
        patterns: [{ from: 'public/favicon.ico', to: 'favicon.ico' }],
      }),
    ],
    devServer: {
      static: path.join(__dirname, 'dist'),
      compress: true,
      port: 3000,
      hot: true,
      historyApiFallback: true,
    },
  };
};
