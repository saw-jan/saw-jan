const path = require("path");
const { ProvidePlugin } = require("webpack");

module.exports = {
  entry: "./src/index.html",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "app.bundle.js",
    clean: true,
  },
  experiments: {
    html: true,
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
        },
      },
      {
        test: /\.s[ac]ss$/,
        use: ["style-loader", "css-loader", "sass-loader"],
      },
      {
        test: /\.(png|webp|woff|woff2|ttf|eot)$/i,
        type: "asset/resource",
      },
      {
        test: /\.svg$/i,
        use: ["@svgr/webpack"],
      },
    ],
  },
  plugins: [
    new ProvidePlugin({
      React: "react",
    }),
  ],
};
