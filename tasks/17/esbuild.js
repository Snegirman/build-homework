import esbuild from "esbuild";
import { htmlPlugin } from "@craftamap/esbuild-plugin-html";
import postCSSPlugin from "esbuild-postcss-plugin";

const options = {
  entryPoints: ["./src/index.js"],
  bundle: true,
  outdir: "dist/esbuild",
  plugins: [
    postCSSPlugin({
      modulesOptions: {
        generateScopedName: "[path][name]_[hash:base64:5]",
      },
    }),
    htmlPlugin({
      files: [
        {
          filename: "index.html",
          entryPoints: ["src/index.js"],
          htmlTemplate: "./template.html",
        },
      ],
    }),
  ],
};

esbuild.build(options).catch(() => process.exit(1));
