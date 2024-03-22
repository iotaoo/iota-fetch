// rollup.config.mjs
import json from "@rollup/plugin-json";
// import terser from "@rollup/plugin-terser";
import commonjs from "rollup-plugin-commonjs";
import resolve from "@rollup/plugin-node-resolve";
import babel from "@rollup/plugin-babel";
import typescript from "rollup-plugin-typescript2";

// import livereload from "rollup-plugin-livereload"; // hot
// import serve from "rollup-plugin-serve";

const buildFile = "./lib/";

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
    resolve({
      // 将自定义选项传递给解析插件
      moduleDirectories: ["node_modules"],
    }),
    commonjs(),
    // babel 配置
    babel({
      runtimeHelpers: true,
      // 只转换源代码，不运行外部依赖
      exclude: "node_modules/**",
      babelHelpers: "bundled",
    }),
    typescript(/*{ plugin options }*/),
    // server
    // livereload(),
    // serve({
    //   open: true,
    //   port: 10802,
    //   contentBase: ["", "./public"],
    // }),
  ],
  // 指出哪些模块应该视为外部模块
  external: ["lodash"],
};
