import HtmlWebpackPlugin from "html-webpack-plugin";
import { GenerateSW } from "workbox-webpack-plugin";

export default {
  plugins: [
    new HtmlWebpackPlugin({
      template: "./template.html",
    }),
    new GenerateSW(),
  ],
};
