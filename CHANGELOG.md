# 更新日志

本文件记录项目的所有重要变更。

## 未发布

### 新增

- 请求级配置支持 `cancelScope`，可区分调用方的自动取消范围，且不会发送给 Axios。
- 为全部 11 种请求方法增加安全调用版本：`safeGet`、`safeDelete`、`safeHead`、`safeOptions`、`safePost`、`safePut`、`safePatch`、`safePurge`、`safeLink`、`safeUnlink` 和 `safeQuery`。
- 安全方法复用原请求方法的参数、拦截器、loading、请求队列和取消逻辑；成功返回 `[null, response.data]`，失败返回 `[error, undefined]`。
- 导出 `SafeFetchFunc`、`SafeFetchMethods` 和 `SafeFetchResult` 类型，便于 API 模块声明安全请求的返回值。

### 变更

- 增加 `npm run build:test` 测试构建，将未压缩、内含依赖并带 source map 的 CJS/ESM 产物输出到 `dist/`；正式发布构建仍输出轻量产物到 `lib/`。
- 将 Axios 依赖从 `1.20.0` 升级至 `1.22.0`。
- 精简发布包：将 Axios 和 `crypto-es` 外置为运行时依赖，压缩发布 bundle，并移除发布包中的 source map 和示例声明文件。
- 将 CommonJS 产物改为 `.cjs` 扩展名，确保在 `"type": "module"` 包中可通过 `require` 加载。
- 非 `Error` 类型的请求异常会被包装为 `Error`，原始异常保存在 `cause` 中；原有请求方法的 reject 行为不变。

### 文档

- 补充在 API 模块中选择安全请求方法，并在页面、钩子或事件处理中 `await` 解构结果的示例。

## [0.2.0] - 2026-09-09

### 新增

- 支持 Axios 的全部请求方法，包括 `head`、`options`、`purge`、`link`、`unlink` 和 `query`。
- 增加 `cancelRequest` 配置，可由调用方决定是否启用请求取消和同 key 自动取消。
- 每个 `createFetch` 实例默认使用独立请求队列，也支持显式传入共享队列。

### 变更

- 收窄请求配置类型，并从包入口导出 `FetchFunc`、`FetchStruct` 和 `MethodName` 类型。

### 修复

- 确保 loading 钩子或 Axios 同步异常不会导致请求队列残留。
- 防止 loading 隐藏钩子异常覆盖原始请求结果。

### 文档

- 补充 loading 的设计说明和相关用法。

## [0.1.3] - 2026-09-08

### 变更

- 更新 `0.1` 版本线的包版本号。

## [0.1.2] - 2026-09-08

### 新增

- 增加 TypeScript 响应泛型和 `ConfigProps` 使用示例。
- 从包入口导出 `ConfigProps` 类型。
- 补充请求级配置、错误处理、loading 和请求队列使用文档。

### 变更

- 将错误拼写的 `ConfigPorps` 类型替换为 `ConfigProps`。
- 将 `axios` 升级至 `1.20.0`。
- 优化请求队列清理逻辑和请求数据规范化处理。

## [0.1.1] - 2026-04-17

### 变更

- 更新 `0.1` 版本线的包版本号。

## [0.1.0] - 2026-04-17

### 新增

- 首个基于 Axios 的请求封装版本。
- 提供统一的 `get`、`post`、`delete`、`put` 和 `patch` 请求方法。
- 支持请求队列和重复请求取消。
- 支持请求拦截器和响应拦截器配置。
- 支持可选的 loading 回调。

[0.2.0]: https://github.com/iotaoo/itoa-fetch/releases/tag/v0.2.0
[0.1.3]: https://github.com/iotaoo/itoa-fetch/releases/tag/v0.1.3
[0.1.2]: https://github.com/iotaoo/itoa-fetch/commit/df47c898db83b07b6d798e72483f6c59130a46fe
[0.1.1]: https://github.com/iotaoo/itoa-fetch/releases/tag/v0.1.1
[0.1.0]: https://github.com/iotaoo/itoa-fetch/releases/tag/v0.1.0
