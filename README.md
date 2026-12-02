# 家庭装修服务

业主和装修工作室签订同一种装修服务合同。定制设计、标准套餐各有一个签约前渠道，已有约定的双方也可以直接签署。三条故事均从空账本开始，签约后由业主申请开工，工作室登记进场班组，完工后由工作室申请交付、业主验收。

| 故事               | 签署依据                                       | 验收事实                                                     |
| ------------------ | ---------------------------------------------- | ------------------------------------------------------------ |
| `custom-design`    | 同一份装修方案征询收到两轮设计，业主选中第二轮 | 合同保留原始征询与选中提案的编号，竣工验收覆盖厨房与卫生间。 |
| `standard-package` | 工作室直接提供整屋基础装修套餐                 | 合同从选定套餐签署，并记录套餐的凭证编号。                   |
| `direct-signing`   | 双方直接约定翻新客厅墙面                       | 直接签署的合同可独立完成开工和交付。                         |

`custom-design` 先登记房屋，从 `/houses/{houseId}/design-briefs` 发起定制征询，再使用第二轮设计的响应编号填写签约路径中的 `designId`。三种签署入口都返回指向 `/renovations/{renovationId}` 的 `201 Location`，后续开工和验收都在这份合同下办理。

```sh
pnpm nx build cli
pnpm evidence check --workspace examples/home-renovation --scope fc2f0a19-d344-5226-a893-fb0f0bf1bb36
pnpm evidence story --workspace examples/home-renovation --flow custom-design --no-ai
pnpm evidence export --workspace examples/home-renovation --verify
```
