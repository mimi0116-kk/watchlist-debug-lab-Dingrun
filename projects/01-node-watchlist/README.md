# Watchlist Debug Lab · 第一节学生版

这是一个有意保留缺陷的练习项目，不是生产服务。目标：按照接口契约修复现有行为，解释原因，并验证修改。Node.js >=20，零第三方依赖；使用 Node 内置 HTTP 服务，不需要学习 Express 配置。数据只存在内存中，重启后清空。

## 开始

在 `projects/01-node-watchlist` 目录运行：

```sh
node --version
npm test
npm start
```

不需要 npm install。服务地址 http://127.0.0.1:3000。端口被占用时用 `PORT=3001 npm start`。停止服务按 Ctrl+C；改代码后重新启动。测试直接调用请求处理函数，不需要先启动服务。

## 接口契约

| 请求 | 场景 | 状态码与 JSON |
| --- | --- | --- |
| GET /watchlist | 查询 | 200，`{"items":[]}` 或实际条目 |
| POST /watchlist | 新 symbol | 201，`{"item":{"id":"1","symbol":"AAPL","status":"watching"}}` |
| POST /watchlist | symbol 已存在 | 409，`{"error":"ALREADY_EXISTS"}`，已有数据不变 |
| POST /watchlist | 输入不合法 | 400，`{"error":"INVALID_SYMBOL"}`，数据不变 |
| DELETE /watchlist/:id | ID 存在 | 204，无响应体，仅删除指定条目 |
| DELETE /watchlist/:id | ID 不存在或已删除 | 404，`{"error":"ITEM_NOT_FOUND"}`，数据不变 |
| 其他路由 | 未定义 | 404，`{"error":"NOT_FOUND"}` |

symbol 必须是 1–5 个大写英文字母，不做自动大小写转换。ID 是服务生成的字符串。不同 symbol 可以同时存在。暂不要求数据库、登录、限流或更新状态。

## 手动复现

启动服务后，在另一个终端依次执行：

```sh
curl -i -X POST http://127.0.0.1:3000/watchlist -H 'Content-Type: application/json' -d '{"symbol":"AAPL"}'
curl -i -X POST http://127.0.0.1:3000/watchlist -H 'Content-Type: application/json' -d '{"symbol":"AAPL"}'
curl -i http://127.0.0.1:3000/watchlist
curl -i -X DELETE http://127.0.0.1:3000/watchlist/999
```

## 工作方式

先选一个失败场景，不必一次读完所有文件。修改前填写 NOTES.md：预期、实际、猜测、验证方式。修复业务行为，不修改测试来掩盖失败。完成一个问题后重跑相关测试，最后运行全部测试。

```sh
npm run test:duplicate
npm run test:delete
npm test
```

需要时可以查语法和命令；课堂第一轮先自行定位，不直接让 AI 生成整个补丁。完成后用自己的话解释：请求经过哪些函数？为什么原逻辑会失败？如何确认修改没有破坏正常路径？
