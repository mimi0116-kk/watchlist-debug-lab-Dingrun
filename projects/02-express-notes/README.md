# 02 · Express Notes：接入限流

目标：读懂 Express 中间件与处理函数，把已提供的工具接入实际请求。数据在内存中。Node >=20。

```sh
npm ci
npm test
npm start
```

默认端口 3001。测试用 supertest 发送 HTTP 请求和注入时钟，不必启动服务或等待两分钟。起始版 3 通过、3 失败。

## 契约

身份通过 `x-user-id` 指定，仅用于练习，不代表真实认证。缺失或全空格返回 401 USER_REQUIRED，不计数。不同用户数据和额度互相独立，用户标识区分大小写。

- GET /notes：200，`{"items": [...]}`，只返回本用户的条目，不计数。
- POST /notes：JSON `{"text":" hello "}`；非空字符串去首尾空格后保存，返回 201 和 `{"item":{"id":"1","userId":"alice","text":"hello"}}`。
- 非字符串或全空格 text 返回 400 INVALID_TEXT，不写入。
- 对通过身份检查、JSON 可解析的 POST 请求尝试计数，包括 text 校验失败。滚动 120000ms 内每个用户最多允许 10 次，第 11 次返回 429 `{"error":"RATE_LIMITED"}`，不写入数据。
- 恰好 120000ms 前的记录不计入窗口；被限流的请求不延长窗口。
- 非法 JSON 返回 400 INVALID_JSON，不计数；未知路径返回 404 NOT_FOUND，不计数。错误码以上述 `{error: ...}` 形式返回。

已有 rate-limiter.js 是可用工具，优先练习调用和放置位置，不要求重写算法。

手动请求：
```sh
curl -i -X POST http://127.0.0.1:3001/notes -H 'x-user-id: alice' -H 'Content-Type: application/json' -d '{"text":"hello"}'
```

完成后解释：为什么把限流检查放在这个位置？哪些失败请求会消耗额度？不要删除或弱化已有测试。
