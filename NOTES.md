# 调试记录

## 问题一
- 具体输入：连续两次 POST `AAPL`
- README 中的预期行为：第二次返回 409
- 实际行为／失败测试：返回 201，又加了一条 AAPL
- 相关文件和函数：`services/watchlist.js` 的 `add`，`routes/watchlist.js` 的 POST 分支
- 我的猜测及依据：添加时没有去重
- 如何验证猜测：代入第二次添加走一遍，确实直接 push 了
- 修改内容及原因：`add` 里先去重，重复就返回 `exists`，route 据此返回 409
- 回归检查结果：`npm test` 通过 7 个，剩下 2 个是问题二

## 问题二
- 具体输入：DELETE 不存在的 ID
- 预期与实际：预期 404，实际 204
- 猜测及验证：删除时没有判断 ID 是否存在，找不到也返回成功
- 修改与回归：找不到就返回 `not_found`，route 据此返回 404；`npm test` 9 个全部通过

## 今天遇到的疑问
1. **嵌套调用应该从里往外读，还是从外往里读？**
   看到 `createWatchlistRoutes(createWatchlistService(createStore()))`，我以为应该从最里面的 `createStore` 开始看。后来理解了：从里往外是**组装**的顺序（先建 store，再建 service，最后建 routes），只在 `createApp()` 时执行一次。测试里调用的 `app` 是最外层 `createWatchlistRoutes` 的返回值，也就是 `route` 函数，所以**请求是从外往里走的**：route → service → store。追踪请求时要从最外层开始。
2. **Cmd 点 `service.add` 跳不过去，不知道 `add` 在哪个文件。**
   `service` 是参数，没有类型，编辑器不知道它是什么。要倒推它是从哪里来的：在 `app.js` 里看到它由 `createWatchlistService` 创建，从而找到 `services/watchlist.js`。
3. **只看了 route 就想动手改。**
   后来意识到要先把整条路径走到最底层，能解释报错里的所有现象之后再改。
4. **以为 `missing DELETE` 测试写错了，觉得删除应该返回 204。**
   其实测试删除的 `'999'` 根本不存在，按契约应该返回 404。觉得测试有错的时候，应该先回到契约核对。

## 离堂复盘
- 遇到下一个失败接口，我先做哪三件事？
  1. 对照 README 契约，确认正确行为是什么。
  2. 只运行相关的失败测试，看 actual 和 expected。
  3. 从测试入口顺着调用链追到最底层，代入参数逐行走，能解释所有现象后再改。
- 今天哪些步骤需要老师提示？
  嵌套调用的阅读方向，以及编辑器跳转不过去时如何找到函数定义（见上面的疑问 1、2）。
