# 04 · Python Parking：OOD 与状态约束

Python >=3.10，零第三方依赖。从本目录运行：

```sh
python3 -m unittest discover -s tests -v
```

这是一套类库，不提供 HTTP 服务。起始版 5 通过、3 失败。先修状态约束，再讨论职责划分，不需要先堆设计模式。

## 契约

ParkingLot(small=1, large=1) 创建两种车位，容量是非负整数（不接受 bool）。车型只能是 small 或 large，严格占用同类车位，不自动升级。

- park(plate, size) 返回不可变 Ticket(id, plate, size)，ID 为递增字符串。
- plate 是非空字符串，去首尾空格后比较，区分大小写。
- 校验顺序：INVALID_PLATE → INVALID_SIZE → ALREADY_PARKED → LOT_FULL。
- 同一车牌不允许同时停两次，包括跨车型；满位抛 ValueError("LOT_FULL")。
- 所有失败操作不改变已停车辆和可用容量，也不消耗 ticket ID。
- leave(ticket_id) 移除票并释放其所属类型车位；不存在或重复离场抛 ValueError("TICKET_NOT_FOUND")。
- 离场后同一车牌可以重新入场，新票 ID 不复用。
- available(size) 返回该类型剩余车位；未知类型抛 ValueError("INVALID_SIZE")。
- 不同 ParkingLot 对象互不影响。

课堂讨论：哪些状态必须由 ParkingLot 管理？Ticket 为什么不可变？什么规则应由对象自己保证？暂不要求计费、数据库或并发。
