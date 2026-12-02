# 作业提交约定

有仓库写权限：从最新 main 新建 `homework/01-你的名字` 分支，完成后提交 PR；无写权限：先 Fork，克隆自己的 Fork，再提交 PR。每次只改对应项目，不在 main 直接覆盖练习起点。

```sh
git switch main
git pull --ff-only
git switch -c homework/01-your-name
# 修改、测试、填写 NOTES.md 后：
git add projects/01-node-watchlist
git commit -m "Complete watchlist debugging exercise"
git push -u origin homework/01-your-name
```

不要提交 node_modules、target、虚拟环境、密钥或 .env。可以查询语法、文档、报错含义；先自己提出定位假设，再使用 AI 提示。记录接受了什么帮助、怎样核实。需要能口述最终修改。

PR 模板供每次作业填写；未完成也可提交 draft 并写清卡点。
