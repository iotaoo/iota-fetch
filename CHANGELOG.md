# 更新日志

本文件记录项目的所有重要变更。

## 未发布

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
