# Dingrun · Backend Debug & OOD Labs

多个独立项目组成的学生练习 monorepo，用于 60 分钟课堂与短作业。已有代码故意带缺陷；先读契约、复现和定位，再修改并验证。仅包含学生资料。

## 项目入口

| 项目 | 技术栈 | 任务 | 起始测试结果 |
| --- | --- | --- | --- |
| [01 Watchlist](projects/01-node-watchlist/README.md) | JavaScript / Node 内置 HTTP | 重复添加、删除分支 | 5 通过 / 4 失败 |
| [02 Notes](projects/02-express-notes/README.md) | JavaScript / Express 5 | 接入按用户限流 | 3 通过 / 3 失败 |
| [03 Inventory](projects/03-spring-inventory/README.md) | Java 17+ / Spring Boot / Maven | 库存边界、错误映射 | 5 通过 / 3 失败 |
| [04 Parking](projects/04-python-parking/README.md) | Python / OOD / unittest | 对象状态约束 | 5 通过 / 3 失败 |

每个项目都有 README（行为契约）、HOMEWORK（A/B/C 档任务）、NOTES（调试记录）与自动测试。项目互相独立，无数据库，不需要同时安装所有技术栈。只运行老师当次指定项目。

## 从第一课开始

原项目已移动到 projects/01-node-watchlist，原有代码和测试保留。根目录兼容这些命令，无需安装依赖：

```sh
npm test
npm start
npm run test:duplicate
npm run test:delete
```

后续项目：

```sh
# Express：先单独安装依赖
cd projects/02-express-notes
npm ci
npm test
npm start
```

从仓库根目录也可用 `npm run test:02`、`npm run test:03`、`npm run test:04`。Java 需要先安装 JDK >=17 和 Maven >=3.6.3；Python >=3.10。端口分别是 3000、3001、3002，Python 项目是类库。首次 npm ci / Maven 运行需要联网下载依赖。

不要对整个仓库执行 node --test；它会混合不同项目。根目录 npm test 仅运行第一课。起始测试的失败是题目的一部分，完成后当前项目全部通过；C 档要求自行添加测试。

## 课程与提交

- [学习路线](docs/LEARNING_PATH.md)
- [作业提交方式](docs/SUBMISSION.md)
- [作业进度表](docs/PROGRESS.md)
- 每次作业建议选一个 B 档，15–25 分钟；C 档是选做。

练习规则：不删除或弱化测试；修改前记录猜测，修改后记录验证。不要把密钥或个人数据提交到公开仓库。

框架环境参考：[Express 5](https://expressjs.com/guide/migrating-5/) · [Spring Boot 3.5](https://docs.spring.io/spring-boot/3.5/system-requirements.html)。
