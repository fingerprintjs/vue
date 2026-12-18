import { fileURLToPath } from 'node:url'
import { config } from 'dotenv'
import HtmlWebpackPlugin from 'html-webpack-plugin'
import { VueLoaderPlugin } from 'vue-loader'
import webpack from 'webpack'

config({ path: fileURLToPath(new URL('../../.env', import.meta.url)), quiet: true })

export default {
  entry: './src/main.ts',
  output: { path: fileURLToPath(new URL('./dist/webpack', import.meta.url)), clean: true },
  resolve: { extensions: ['.ts', '...'] },
  module: {
    rules: [
      { test: /\.vue$/, loader: 'vue-loader' },
      {
        test: /\.ts$/,
        loader: 'ts-loader',
        options: {
          transpileOnly: true,
          compilerOptions: { moduleResolution: 'bundler' },
          appendTsSuffixTo: [/\.vue$/],
        },
      },
      { test: /\.css$/, use: ['style-loader', 'css-loader'] },
    ],
  },
  plugins: [
    new VueLoaderPlugin(),
    new webpack.DefinePlugin({
      'import.meta.env.API_KEY': JSON.stringify(process.env.API_KEY),
      __VUE_OPTIONS_API__: true,
      __VUE_PROD_DEVTOOLS__: false,
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
    }),
    new HtmlWebpackPlugin({
      templateContent: `<!doctype html>
      <html lang="en">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>Fingerprint Vue</title>
        </head>
        <body><div id="app"></div></body>
      </html>`,
    }),
  ],
}
