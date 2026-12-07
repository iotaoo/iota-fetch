// rollup.config.js
import json from "@rollup/plugin-json";
import terser from "@rollup/plugin-terser";
import babel from "@rollup/plugin-babel";
import typescript from "@rollup/plugin-typescript";
import commonjs from "@rollup/plugin-commonjs";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import livereload from "rollup-plugin-livereload"; // hot
import serve from "rollup-plugin-serve";
// to file
const isTestBuild = process.env.BUILD_TARGET === "test";
const isWatch = process.env.ROLLUP_WATCH === "true";
const outputDir = isTestBuild ? "./dist/" : "./lib/";
const includeSourceMaps = isTestBuild || isWatch;

export default {
  input: "src/main.ts",
  external: isTestBuild ? [] : ["axios", "crypto-es"],
  output: [
    {
      file: outputDir + "bundle.cjs",
      format: "cjs",
      sourcemap: includeSourceMaps,
      plugins: includeSourceMaps ? [] : [terser()],
    },
    {
      format: "es",
      file: outputDir + "bundle.esm.js",
      sourcemap: includeSourceMaps,
      plugins: includeSourceMaps ? [] : [terser()],
    },
  ],
  plugins: [
    typescript({
      tsconfig: "./tsconfig.json",
      compilerOptions: {
        sourceMap: includeSourceMaps,
        declaration: !isTestBuild,
        outDir: outputDir,
      },
    }),
    json(),
    commonjs({
      include: ["node_modules"],
    }),
    nodeResolve({
      browser: true,
      moduleDirectories: ["node_modules"],
    }),
    // babel 配置
    babel({
      // 只转换源代码，不运行外部依赖
      exclude: "node_modules/**",
      babelHelpers: "bundled",
    }),
    ...(isWatch
      ? [
          // server (仅在 watch/start 时启用)
          livereload(),
          serve({
            open: true,
            port: 10811,
            contentBase: ["", "./public"],
          }),
        ]
      : []),
  ],
};
