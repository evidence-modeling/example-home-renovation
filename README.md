# 家庭装修服务

## 业务背景

业主和装修工作室签订同一种装修服务合同。定制设计、标准套餐各有一个签约前渠道，已有约定的双方也可以直接签署。三条故事均从空业务账本开始，签约后由业主申请开工，工作室登记进场班组，完工后由工作室申请交付、业主验收。

## 核心建模模式

| 故事               | 签署依据                                       | 验收事实                                                     |
| ------------------ | ---------------------------------------------- | ------------------------------------------------------------ |
| `custom-design`    | 同一份装修方案征询收到两轮设计，业主选中第二轮 | 合同保留原始征询与选中提案的编号，竣工验收覆盖厨房与卫生间。 |
| `standard-package` | 工作室直接提供整屋基础装修套餐                 | 合同从选定套餐签署，并记录套餐的凭证编号。                   |
| `direct-signing`   | 双方直接约定翻新客厅墙面                       | 直接签署的合同可独立完成开工和交付。                         |

`custom-design` 用 `fixtures` 声明已有房屋 `house-18`，第一步从 `/houses/{houseId}/design-briefs` 发起定制征询。签约时使用第二轮设计的响应编号填写 `designId`。三种签署入口都返回指向 `/renovations/{renovationId}` 的 `201 Location`，后续开工和验收都在这份合同下办理。

## 产物流转与探索入口

- [完整故事报告](.evidence/stories/story.md) · [OpenAPI 3.1 契约](.evidence/delivery/release/openapi.json) · [HTTP 验收套件](.evidence/acceptance/evidence-acceptance.json)

## 运行案例

先在仓库根目录完成 `pnpm install` 和 `pnpm nx build cli`，然后执行以下三条命令。

```sh
pnpm evidence check --workspace examples/home-renovation --scope fc2f0a19-d344-5226-a893-fb0f0bf1bb36
pnpm evidence story --workspace examples/home-renovation --flow custom-design
pnpm evidence export --workspace examples/home-renovation --verify
```

## 在桌面端体验

打开 `examples/home-renovation`，按 `Cmd/Ctrl+3` 进入业务流。播放 `custom-design`，定位第二轮设计的确认。切换 `standard-package` 与 `direct-signing` 对照签约入口，再选交付申请讨论未通过验收的分支。卡片按当前模型的规则显示，也可以用「和 AI 一起续写异常分支」讨论尚未建模的情况。
