// rollup.config.mjs
import json from "@rollup/plugin-json";
// import terser from "@rollup/plugin-terser";
import babel from "@rollup/plugin-babel";
import typescript from "rollup-plugin-typescript2";
import commonjs from "rollup-plugin-commonjs";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import livereload from "rollup-plugin-livereload"; // hot
import serve from "rollup-plugin-serve";
// to file
const buildFile = "./lib/";
const isWatch = process.env.ROLLUP_WATCH === "true";

export default {
  input: "src/main.ts",
  output: [
    {
      file: buildFile + "bundle.cjs.js",
      format: "cjs",
      sourcemap: true,
    },
    {
      format: "es",
      file: "lib/bundle.esm.js",
      sourcemap: true,
    },
    // {
    //   file: buildFile + "bundle.min.js",
    //   format: "iife",
    //   name: "version",
    //   plugins: [terser()],
    // },
  ],
  plugins: [
    json(),
    commonjs({
      include: ["node_modules"],
    }),
    // resolve({
    //   // 将模块从node_modules中解析到项目目录下
    //   moduleDirectories: ["node_modules"],
    // }),
    nodeResolve({
      browser: true,
      moduleDirectories: ["node_modules"],
    }),
    // babel 配置
    babel({
      runtimeHelpers: true,
      // 只转换源代码，不运行外部依赖
      exclude: "node_modules/**",
      babelHelpers: "bundled",
    }),
    typescript(/*{ plugin options }*/),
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
