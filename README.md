# 房屋装修招标与施工履约

在 Evidence 桌面端打开本仓库根目录。已安装 Evidence CLI 时，可以在这里运行 `evidence inspect --workspace .`。

下文的 `pnpm` 命令和参考服务使用 [Evidence 主仓库](https://github.com/evidence-modeling/Evidence) 的工具链。在主仓库根目录运行以下命令，后续命令也从该目录执行。

```sh
pnpm install
pnpm examples:fetch home-renovation
pnpm nx build cli
```

房产登记员建立房产档案，业主维护单例户型图和房间集合。招标业主在 `POST /houses/{houseId}/design-briefs` 发出设计需求，选定设计方案后签订装修合同，并在施工交付后出具验收确认。

| 上下文                   | 职责                                                                       |
| ------------------------ | -------------------------------------------------------------------------- |
| `context.property`       | 匿名读取房产、户型图和房间。登记员建档，业主维护自己房产中的户型图与房间。 |
| `context.design-bidding` | 读取房产，在房产 URI 下发出设计需求并接收设计方案。                        |
| `context.renovation`     | 按中选方案签约，施工方提交交付申请，委托方确认竣工。                       |

[房产生命周期](.evidence/model/domain-stories/domain-story--house-lifecycle.json) 覆盖户型图同址创建、读取、更新、替换、删除与重建。替换保留登记时写入的 `drawing_code` 并移除省略的备注。成功写入推进整棵房产聚合的强 `ETag`。并发前置条件、重复创建、归属越权和整树面积约束由生成的 HTTP 负例验证。

[装修旅程](.evidence/model/journeys/journey--house-renovation.json) 先执行房产生命周期，再将新房产 ID 注入招标入口和施工合同。房产表述通过 `ev:child-design-briefs` 链接到设计需求集合，招标和施工角色只能读取房产档案。

## 验证

在仓库根目录运行以下命令。CLI 由 `pnpm nx build cli` 构建。

```sh
pnpm evidence check --workspace examples/home-renovation --scope 8e1bcf9a-9615-4d8a-9249-19c9a0f59777 --scope af191b1d-6371-4e74-b6fd-0649dca435c8 --scope 4bcbf233-68a2-4c77-be14-558ea3cc48eb
pnpm evidence story --workspace examples/home-renovation --flow house-renovation
pnpm evidence export --workspace examples/home-renovation --verify
```

```sh
node tools/verify-fulfillment-examples.mjs --example home-renovation
```

参考服务真实运行房产上下文，设计招标与施工履约使用契约 Stub。验收连续执行两次完整旅程，分别验证新房产 ID、锚定路径、合同引用、匿名条件读和业务身份写入拒绝。

[故事报告](.evidence/stories/story.md) · [OpenAPI](.evidence/delivery/release/openapi.json) · [交付入口](.evidence/INDEX.md)
