# 家庭装修服务

业主和装修工作室签订同一种装修服务合同。定制设计、标准套餐各有一个签约前渠道，已有约定的双方也可以直接签署。三条故事均从空账本开始，签约后由业主申请开工，工作室登记进场班组，完工后由工作室申请交付、业主验收。

| 故事 | 签署依据 | 验收事实 |
| --- | --- | --- |
| `custom-design` | 同一份装修方案征询收到两轮设计，业主选中第二轮 | 合同保留原始征询与选中提案的编号，竣工验收覆盖厨房与卫生间。 |
| `standard-package` | 工作室直接提供整屋基础装修套餐 | 合同从选定套餐签署，并记录套餐的凭证编号。 |
| `direct-signing` | 双方直接约定翻新客厅墙面 | 直接签署的合同可独立完成开工和交付。 |

定制、套餐和直接签署都生成可在 `/renovations/{contractId}` 读取的合同。`custom-design` 明确用第二份提案的响应编号填写签约路径中的 `designId`。

```sh
pnpm nx build cli
pnpm evidence check --workspace examples/home-renovation --scope context.renovation-service
pnpm evidence story --workspace examples/home-renovation --flow custom-design --no-ai
pnpm evidence export --workspace examples/home-renovation --verify
```
