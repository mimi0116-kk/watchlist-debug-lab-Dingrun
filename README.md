# Backend Debug Labs · Dingrun


本仓库用于后端调试练习。第一课 Node.js Watchlist 的修复已合并；第二课是带预设缺陷的 Spring Boot Inventory。各项目按自己的 README 验收。

## 课程入口

| 课程 | 位置 | 状态 |
| --- | --- | --- |
| 01 · Node.js Watchlist | 根目录 src/、tests/ | 学生修复已合并，9 个测试通过 |
| 02 · Spring Boot Inventory | [项目说明](projects/02-spring-inventory/README.md) | 待完成，起始 5 通过 / 3 失败 |

第一课目录不搬动，原命令继续使用。下一次先做 [Spring Boot 作业 A](projects/02-spring-inventory/HOMEWORK.md)，再由老师指定后续任务。

## 第一课：Node.js Watchlist

目标：按照接口契约修复行为，解释原因，并验证修改。Node.js >=20，零第三方依赖；使用 Node 内置 HTTP 服务，不需要学习 Express 配置。数据只存在内存中，重启后清空。

## 开始

在本目录运行：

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

## 第一课手动请求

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

## 第二课快速开始

安装 JDK 17 或以上、Maven 3.6.3 或以上。第一次运行需要联网下载依赖；不需要数据库。

```sh
cd projects/02-spring-inventory
mvn test
mvn spring-boot:run
```

服务默认端口 3002。测试使用 MockMvc，无需先启动服务。起始版有 3 个预设失败，修复后应 8 个全部通过。

也可以在仓库根目录运行 `npm run test:spring`、`npm run start:spring`，这两个命令同样需要 Java 和 Maven。

## 提交下一次作业

先把自己本地已有修改提交到原分支，再切 main 拉取更新；若 git status 显示尚有未提交内容，先保存，不要强制覆盖。

```sh
git switch main
git pull --ff-only
git switch -c homework/spring-inventory
```

修改第二课项目，填写其中的 NOTES.md，运行 mvn test 后提交并 push，再向 main 提 PR。没有上游写权限时继续通过自己的 Fork 提交。
