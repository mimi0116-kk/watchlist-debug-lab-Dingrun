# 03 · Spring Boot Inventory：库存边界与错误映射

Java >=17、Maven >=3.6.3。使用 Spring Boot 3.5.16。无需数据库；每次启动 BOOK=5、PEN=10。默认端口 3002。

```sh
mvn test
mvn spring-boot:run
```

测试使用 MockMvc，不启动端口；每个测试有独立库存。起始版预期 5 通过、3 失败。

## 契约

- GET /inventory/{sku}：200，`{"sku":"BOOK","quantity":5}`；未知 SKU 返回 404 `{"error":"SKU_NOT_FOUND"}`。
- POST /inventory/{sku}/reservations，JSON `{"quantity":2}`：成功扣减，201，返回 SKU 和剩余 quantity。
- 未知 SKU 优先返回 404 SKU_NOT_FOUND。
- 对已知 SKU，quantity 缺失、null、零或负数返回 400 INVALID_QUANTITY。
- quantity 大于剩余库存返回 409 INSUFFICIENT_STOCK，不改变任何库存。
- quantity 等于剩余库存允许成功，库存变成零；后续预订使用剩余量判断。
- 仅接受整数；非整数、非法 JSON 或缺少请求体由框架返回 400，这几类错误不要求自定义 JSON。
- 不同 SKU 互不影响；本节不要求数据库、分布式锁或登录。

定位一条请求的 controller → service 路径，解释库存规则应在哪里判断，HTTP 响应在哪里决定。不要修改已有测试来让结果变绿。

```sh
curl -i -X POST http://127.0.0.1:3002/inventory/BOOK/reservations -H 'Content-Type: application/json' -d '{"quantity":6}'
```

官方环境参考：https://docs.spring.io/spring-boot/3.5/system-requirements.html
