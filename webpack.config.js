const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const webpack = require("webpack");
const fs = require("fs");

module.exports = async () => ({
  devtool: "source-map",

  entry: {
    polyfill: ["core-js/stable", "regenerator-runtime/runtime"],
    react: ["react", "react-dom"],
    taskpane: {
      import: "./src/taskpane/index.tsx",
      dependOn: "react",
    },
  },

  output: { clean: true },

  resolve: {
    extensions: [".ts", ".tsx", ".js", ".html"],
  },

  module: {
    rules: [
      { test: /\.tsx?$/, exclude: /node_modules/, use: "ts-loader" },
      { test: /\.html$/, exclude: /node_modules/, use: "html-loader" },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin({
      filename: "taskpane.html",
      template: "./src/taskpane/taskpane.html",
      chunks: ["polyfill", "react", "taskpane"],
    }),

    new CopyWebpackPlugin({
      patterns: [{ from: "manifest.xml", to: "manifest.xml" }],
    }),

    new webpack.ProvidePlugin({
      Promise: ["es6-promise", "Promise"],
    }),
  ],

  devServer: {
    port: 3000,
    hot: true,
    server: {
      type: "https",
      options: {
        key: fs.readFileSync(
          `${process.env.HOME}/.office-addin-dev-certs/localhost.key`
        ),
        cert: fs.readFileSync(
          `${process.env.HOME}/.office-addin-dev-certs/localhost.crt`
        ),
      },
    },
    proxy: {
      "/api": {
        target: "https://localhost:8000",
        secure: false,
        changeOrigin: true,
      },
    },
  },
});
