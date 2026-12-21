# 业务故事

> 业务示例 · 非真实凭证

## 故事列表与分支

- **装修设计招标**
  - 从房产发起招标并取得设计方案 \(design\-bidding\)
- **房屋装修施工**
  - 签订装修合同并验收施工 \(renovation\-delivery\)

## 装修设计招标

<a id="story-design-bidding"></a>

### 从房产发起招标并取得设计方案

**端到端旅程** [从房产建档到装修验收](journeys.md#journey-house-renovation-step-1)

**业务目标**：逐步核对从房产发起招标并取得设计方案中的单据流转、经办责任与履约依据。

#### 1. 招标业主发布《装修设计需求书》

2026年8月10日 10:00 UTC · 招标业主（业主） → 装修设计师（装潢工作室）

[`openRfpDesignBrief`](../delivery/release/openapi.json#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post) · `ev:open-design-brief`

招标业主从已登记的房产发出装修设计需求，邀请设计师出具方案。

##### 装修设计需求书

- 装修房产编号：house\-wutong\-18
- 开始时间：2026年8月10日 10:00 UTC
- 设计要求：改善玄关收纳并保留两间卧室
- 截止时间：2026年8月13日 10:00 UTC（按「计算有效期限」自动核算）

> **协同待办**：待装修设计师于2026年8月13日 10:00 UTC前接续装修设计方案。

#### 2. 装修设计师提交《装修设计方案》

2026年8月10日 11:00 UTC · 装修设计师（装潢工作室） → 招标业主（业主）

[`proposeProposalDesignPlan`](../delivery/release/openapi.json#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post) · `ev:propose-design-plan`

- **承接第 1 步**：招标业主发布《装修设计需求书》

设计师提交玄关收纳设计并保留两间卧室。

##### 装修设计方案

- 开始时间：2026年8月10日 11:00 UTC
- 设计说明：保留两间卧室，沿玄关布置通顶收纳柜
- 截止时间：2026年8月12日 11:00 UTC（按「计算有效期限」自动核算）

## 房屋装修施工

<a id="story-renovation-delivery"></a>

### 签订装修合同并验收施工

**端到端旅程** [从房产建档到装修验收](journeys.md#journey-house-renovation-step-3)

**业务目标**：逐步核对签订装修合同并验收施工中的单据流转、经办责任与履约依据。

#### 1. 招标业主签署《装修施工合同》

2026年8月10日 12:00 UTC · 招标业主（业主） → 装修设计师（装潢工作室）

[`sign-from-proposal.design-planContractRenovationContract`](../delivery/release/openapi.json#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/post) · `ev:sign-renovation-contract`


招标业主接受中选设计方案，签署指定房产的施工合同。

##### 装修施工合同

- 装修房产编号：house\-wutong\-18
- 签约时间：2026年8月10日 12:00 UTC
- 施工范围：按中选方案改造玄关并保留卧室布局

> **协同待办**：待装修施工方接续施工交付申请。

#### 2. 装修施工方提交《施工交付申请》

2026年8月24日 10:00 UTC · 装修施工方（装潢工作室） → 装修委托方（业主）

[`requestRequestConstructionDelivery`](../delivery/release/openapi.json#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/post) · `ev:request-construction-delivery`

- **承接第 1 步**：招标业主签署《装修施工合同》

施工方完成装修后提交交付申请，请委托方现场验收。

##### 施工交付申请

- 开始时间：2026年8月24日 10:00 UTC
- 交付核对清单：核对玄关柜尺寸与卧室通行宽度
- 截止时间：2026年8月26日 10:00 UTC（按「计算有效期限」自动核算）

> **协同待办**：待装修委托方于2026年8月26日 10:00 UTC前接续竣工验收确认。

#### 3. 装修委托方验收《竣工验收确认》

2026年8月24日 15:00 UTC · 装修委托方（业主） → 装修施工方（装潢工作室）

[`confirmConfirmationConstructionAcceptance`](../delivery/release/openapi.json#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/post) · `ev:confirm-construction-acceptance`

- **承接第 2 步**：装修施工方提交《施工交付申请》

委托方核对玄关和卧室改造，出具竣工验收确认。

##### 竣工验收确认

- 现场验收记录编号：inspection\-wt18\-01
- 验收时间：2026年8月24日 15:00 UTC
