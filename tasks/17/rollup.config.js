import postcss from "rollup-plugin-postcss";
import nodeResolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import html from "@rollup/plugin-html";

export default {
  input: "./src/index.js",
  output: { dir: "dist/rollup", format: "es" },
  plugins: [
    postcss({
      extract: true,
      modules: {
        generateScopedName: "[path][name]_[hash:base64:5]",
      },
    }),
    html({
      template: ({ files }) => `<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <title>TODO App</title>
    <link rel="stylesheet" href="./${files.css[0].fileName}">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./${files.js[0].fileName}"></script>
  </body>
</html>`,
    }),
  ],
};
