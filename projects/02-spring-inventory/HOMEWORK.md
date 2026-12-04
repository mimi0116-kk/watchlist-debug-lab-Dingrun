# 第二课作业 · Spring Boot Inventory

本次先做 A 档，预计 20–30 分钟。B 档作为后续短作业，C 档暂不要求。

从一次预订请求入手：写下预期与实际，找到 controller 和 service，提出原因猜测后再改代码。不要求学习整个框架。

## A · 本次必做（20–30 分钟）
修复库存不足行为及错误响应，全部测试通过。

## B · 默认课后作业（15–25 分钟）
补测试：库存归零后再预订；未知 SKU 不改变 BOOK。

## C · 可选加练（30–45 分钟）
增加 POST /inventory/{sku}/restock，{quantity:正整数}，成功 200 {sku,quantity:补货后库存}；未知 SKU 优先 404 SKU_NOT_FOUND；非法数量 400 INVALID_QUANTITY；总库存超出 Java int 最大值返回 409 STOCK_OVERFLOW，保持不变，补测试。

## 提交

在自己的分支提交代码、新测试和 NOTES.md。PR 说明写清：输入、预期、根因、修改、验证命令与结果。若未完成，写清最后验证的假设和下一步，不需要为了交作业让 AI 直接生成全部实现。作业只改当前项目，不能弱化已有测试。
