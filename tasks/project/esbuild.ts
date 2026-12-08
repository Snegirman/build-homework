import esbuild from "esbuild";
import { htmlPlugin } from "@craftamap/esbuild-plugin-html";
import { readFile, writeFile } from "node:fs/promises";

const options: esbuild.BuildOptions = {
  entryPoints: ["./src/index.tsx"],
  bundle: true,
  sourcemap: "external",
  outdir: "./dist/esbuild",
  publicPath: "/esbuild/",
  entryNames: "[name]_[hash]",
  chunkNames: "[name]_[hash]",
  assetNames: "[name]_[hash]",
  plugins: [
    htmlPlugin({
      files: [
        {
          entryPoints: ["src/index.tsx"],
          filename: "index.html",
          htmlTemplate: `<div id="root"></div>`,
        },
      ],
    }),
  ],
};

esbuild
  .build(options)
  .then(async () => {
    const file = new URL("./dist/esbuild/index.html", import.meta.url);
    const data = await readFile(file, "utf-8");
    const newData = data.replaceAll(
      "<script",
      '<script nonce="{{NONCE_VALUE}}"',
    );
    await writeFile(file, newData);
  })
  .catch(() => process.exit(1));
