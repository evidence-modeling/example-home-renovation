# 客户端交互

[研发任务](tasks.md) · [客户端验收](../../acceptance/interaction-acceptance.json) · [客户端绑定模板](../../acceptance/client-binding.example.json)

<a id="cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd"></a>

## 读取资源集合

能力卡 [`cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd`](slices/cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd.json)

<a id="cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd--interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062"></a>

### list-from-thing.houseRfpDesignBrief

读取资源集合

- **交互** `interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062`
- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#open-brief` · `design-bidding#read-house`
- **关联任务** [`implementation-task-1a6365b292b6b8c48a451b28aa232ec73d6ff0aa2c4f7242cdb56be44b9779b8`](tasks.md#implementation-task-1a6365b292b6b8c48a451b28aa232ec73d6ff0aa2c4f7242cdb56be44b9779b8) · [`implementation-task-c289e652e650f8a8385fdf8b8325ce334825acdf7ae42a5e2d658cb9db415f13`](tasks.md#implementation-task-c289e652e650f8a8385fdf8b8325ce334825acdf7ae42a5e2d658cb9db415f13) · [`implementation-task-26d9eee14f7641f56371a4357f9a3716a242a3ed2a53bf8ed4eb2c650707ee37`](tasks.md#implementation-task-26d9eee14f7641f56371a4357f9a3716a242a3ed2a53bf8ed4eb2c650707ee37)
- **关联操作** `list-from-thing.houseRfpDesignBrief`
- **来源** `story` `read.context-design-bidding-6bfc27a58807` `#/steps/0` · `implementation` `route.list-from-e7f04c45-be4b-419a-b5a8-cbdae9807259.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/get`
- **任务缺口** `missing-source` No authored client observation for list-from-thing.houseRfpDesignBrief.（`cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd`、`interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-1"]`、`["interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-1"]`） · `missing-source` No authored client observation for list-from-thing.houseRfpDesignBrief.（`cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd`、`interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-2"]`、`["interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for list-from-thing.houseRfpDesignBrief.（`cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd`、`interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-1"]`、`["interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-1"]`） · `missing-source` No authored client observation for list-from-thing.houseRfpDesignBrief.（`cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd`、`interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-2"]`、`["interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-2"]`）
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements` · 来源 `service`

<a id="cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd--interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062--a40cc2eb3cd3d15bb24d8bb386c64cff91105a847b03e43f4f2de583f394e811"></a>

#### `read.context-design-bidding-6bfc27a58807` / `read.context-design-bidding-6bfc27a58807#get-1`

- **故事步骤** `read.context-design-bidding-6bfc27a58807` · `get-1`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `list-from-thing.houseRfpDesignBrief` · `GET /houses/{houseId}/design-briefs` · `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/get`
- **场景前置** `design-bidding#open-brief` · `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `design-bidding_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-1/link/self` · `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-1/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd--interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f"></a>

### list-from-thing.houseRfpDesignBrief

读取资源集合

- **交互** `interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f`
- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#open-brief` · `design-bidding#read-house`
- **关联任务** [`implementation-task-1a6365b292b6b8c48a451b28aa232ec73d6ff0aa2c4f7242cdb56be44b9779b8`](tasks.md#implementation-task-1a6365b292b6b8c48a451b28aa232ec73d6ff0aa2c4f7242cdb56be44b9779b8) · [`implementation-task-c289e652e650f8a8385fdf8b8325ce334825acdf7ae42a5e2d658cb9db415f13`](tasks.md#implementation-task-c289e652e650f8a8385fdf8b8325ce334825acdf7ae42a5e2d658cb9db415f13) · [`implementation-task-26d9eee14f7641f56371a4357f9a3716a242a3ed2a53bf8ed4eb2c650707ee37`](tasks.md#implementation-task-26d9eee14f7641f56371a4357f9a3716a242a3ed2a53bf8ed4eb2c650707ee37)
- **关联操作** `list-from-thing.houseRfpDesignBrief`
- **来源** `story` `read.context-design-bidding-6bfc27a58807` `#/steps/1` · `implementation` `route.list-from-e7f04c45-be4b-419a-b5a8-cbdae9807259.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/get`
- **任务缺口** `missing-source` No authored client observation for list-from-thing.houseRfpDesignBrief.（`cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd`、`interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-1"]`、`["interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-1"]`） · `missing-source` No authored client observation for list-from-thing.houseRfpDesignBrief.（`cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd`、`interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-2"]`、`["interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for list-from-thing.houseRfpDesignBrief.（`cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd`、`interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-1"]`、`["interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-1"]`） · `missing-source` No authored client observation for list-from-thing.houseRfpDesignBrief.（`cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd`、`interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-2"]`、`["interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-2"]`）
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements` · 来源 `service`

<a id="cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd--interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f--3b3863859e3c8851e41df2ca954e61642b142844ce7c041c835ab18685dae97a"></a>

#### `read.context-design-bidding-6bfc27a58807` / `read.context-design-bidding-6bfc27a58807#get-2`

- **故事步骤** `read.context-design-bidding-6bfc27a58807` · `get-2`
- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `list-from-thing.houseRfpDesignBrief` · `GET /houses/{houseId}/design-briefs` · `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/get`
- **场景前置** `design-bidding#open-brief` · `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `design-bidding_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-2/link/self` · `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-2/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7`](slices/cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7.json)

<a id="cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7--interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e"></a>

### readRfpDesignBrief

读取资源详情

- **交互** `interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e`
- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#open-brief`
- **关联任务** [`implementation-task-94288dc11fe8b4600a8ba3331b3bcb4784ecde44212b92ef7eaa414005f326bb`](tasks.md#implementation-task-94288dc11fe8b4600a8ba3331b3bcb4784ecde44212b92ef7eaa414005f326bb) · [`implementation-task-5f89438328ea35507373a30bee42f27ada60ec1776b699c38a08498f4fe76c36`](tasks.md#implementation-task-5f89438328ea35507373a30bee42f27ada60ec1776b699c38a08498f4fe76c36) · [`implementation-task-9ec168a8e5c26f435198ae2745254bd421bf032c85afe31b0e331381832b81d7`](tasks.md#implementation-task-9ec168a8e5c26f435198ae2745254bd421bf032c85afe31b0e331381832b81d7)
- **关联操作** `readRfpDesignBrief`
- **来源** `story` `read.context-design-bidding-6bfc27a58807` `#/steps/7` · `implementation` `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1design-briefs~1%7BbriefId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRfpDesignBrief.（`cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7`、`interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-8"]`、`["interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-8"]`） · `missing-source` No authored client observation for readRfpDesignBrief.（`cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7`、`interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-7"]`、`["interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-7"]`）
- **任务缺口** `missing-source` No authored client observation for readRfpDesignBrief.（`cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7`、`interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-8"]`、`["interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-8"]`） · `missing-source` No authored client observation for readRfpDesignBrief.（`cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7`、`interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-7"]`、`["interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-7"]`）
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements` · 来源 `service`

<a id="cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7--interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e--5e609d857b29535f61c46c8f2d9ae0ca50e7003168331c5bd0395466bf7649f5"></a>

#### `read.context-design-bidding-6bfc27a58807` / `read.context-design-bidding-6bfc27a58807#get-8`

- **故事步骤** `read.context-design-bidding-6bfc27a58807` · `get-8`
- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `readRfpDesignBrief` · `GET /design-briefs/{briefId}` · `#/paths/~1design-briefs~1%7BbriefId%7D/get`
- **场景前置** `design-bidding#open-brief`
- **资源绑定** `briefId` 来自 `design-bidding_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-8/link/self` · `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-8/schema` · `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-8/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7--interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13"></a>

### readRfpDesignBrief

读取资源详情

- **交互** `interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13`
- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#open-brief`
- **关联任务** [`implementation-task-94288dc11fe8b4600a8ba3331b3bcb4784ecde44212b92ef7eaa414005f326bb`](tasks.md#implementation-task-94288dc11fe8b4600a8ba3331b3bcb4784ecde44212b92ef7eaa414005f326bb) · [`implementation-task-5f89438328ea35507373a30bee42f27ada60ec1776b699c38a08498f4fe76c36`](tasks.md#implementation-task-5f89438328ea35507373a30bee42f27ada60ec1776b699c38a08498f4fe76c36) · [`implementation-task-9ec168a8e5c26f435198ae2745254bd421bf032c85afe31b0e331381832b81d7`](tasks.md#implementation-task-9ec168a8e5c26f435198ae2745254bd421bf032c85afe31b0e331381832b81d7)
- **关联操作** `readRfpDesignBrief`
- **来源** `story` `read.context-design-bidding-6bfc27a58807` `#/steps/6` · `implementation` `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1design-briefs~1%7BbriefId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRfpDesignBrief.（`cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7`、`interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-8"]`、`["interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-8"]`） · `missing-source` No authored client observation for readRfpDesignBrief.（`cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7`、`interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-7"]`、`["interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-7"]`）
- **任务缺口** `missing-source` No authored client observation for readRfpDesignBrief.（`cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7`、`interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-8"]`、`["interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-8"]`） · `missing-source` No authored client observation for readRfpDesignBrief.（`cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7`、`interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-7"]`、`["interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-7"]`）
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · 来源 `service`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements` · 来源 `service`

<a id="cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7--interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13--8e97e9bf18bfc01f85775e0875b186998738deddd84258b70960ee81275467b2"></a>

#### `read.context-design-bidding-6bfc27a58807` / `read.context-design-bidding-6bfc27a58807#get-7`

- **故事步骤** `read.context-design-bidding-6bfc27a58807` · `get-7`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `readRfpDesignBrief` · `GET /design-briefs/{briefId}` · `#/paths/~1design-briefs~1%7BbriefId%7D/get`
- **场景前置** `design-bidding#open-brief`
- **资源绑定** `briefId` 来自 `design-bidding_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-7/link/self` · `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-7/schema` · `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-7/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30`](slices/cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30.json)

<a id="cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30--interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547"></a>

### readProposalDesignPlan

读取资源详情

- **交互** `interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547`
- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#submit-plan`
- **关联任务** [`implementation-task-46d2ed16d70d949aaf409e6f4f87a4ba8e06ca2e25175f98dc5863c933101a3f`](tasks.md#implementation-task-46d2ed16d70d949aaf409e6f4f87a4ba8e06ca2e25175f98dc5863c933101a3f) · [`implementation-task-87e181ba4d167b6731a7dcd729be19e415a0494119fcc37e6826e14e2b3feeed`](tasks.md#implementation-task-87e181ba4d167b6731a7dcd729be19e415a0494119fcc37e6826e14e2b3feeed) · [`implementation-task-a79edeac15f2e03e96697be74dd6a8a97a46e87ee4c120dd6a19d4ac569c2ab9`](tasks.md#implementation-task-a79edeac15f2e03e96697be74dd6a8a97a46e87ee4c120dd6a19d4ac569c2ab9)
- **关联操作** `readProposalDesignPlan`
- **来源** `story` `read.context-design-bidding-6bfc27a58807` `#/steps/5` · `implementation` `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-plans~1%7BdesignPlanId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readProposalDesignPlan.（`cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30`、`interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-6"]`、`["interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-6"]`） · `missing-source` No authored client observation for readProposalDesignPlan.（`cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30`、`interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-5"]`、`["interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-5"]`）
- **任务缺口** `missing-source` No authored client observation for readProposalDesignPlan.（`cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30`、`interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-6"]`、`["interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-6"]`） · `missing-source` No authored client observation for readProposalDesignPlan.（`cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30`、`interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-5"]`、`["interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-5"]`）
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design` · 来源 `service`

<a id="cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30--interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547--144f0112c41b0462a430e95e2a13ce687d602fa7510dde54bbec307b5144d4e5"></a>

#### `read.context-design-bidding-6bfc27a58807` / `read.context-design-bidding-6bfc27a58807#get-6`

- **故事步骤** `read.context-design-bidding-6bfc27a58807` · `get-6`
- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `readProposalDesignPlan` · `GET /design-plans/{designPlanId}` · `#/paths/~1design-plans~1%7BdesignPlanId%7D/get`
- **场景前置** `design-bidding#submit-plan`
- **资源绑定** `designPlanId` 来自 `read_3_designPlanId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-6/link/self` · `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-6/schema` · `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-6/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30--interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134"></a>

### readProposalDesignPlan

读取资源详情

- **交互** `interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134`
- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#submit-plan`
- **关联任务** [`implementation-task-46d2ed16d70d949aaf409e6f4f87a4ba8e06ca2e25175f98dc5863c933101a3f`](tasks.md#implementation-task-46d2ed16d70d949aaf409e6f4f87a4ba8e06ca2e25175f98dc5863c933101a3f) · [`implementation-task-87e181ba4d167b6731a7dcd729be19e415a0494119fcc37e6826e14e2b3feeed`](tasks.md#implementation-task-87e181ba4d167b6731a7dcd729be19e415a0494119fcc37e6826e14e2b3feeed) · [`implementation-task-a79edeac15f2e03e96697be74dd6a8a97a46e87ee4c120dd6a19d4ac569c2ab9`](tasks.md#implementation-task-a79edeac15f2e03e96697be74dd6a8a97a46e87ee4c120dd6a19d4ac569c2ab9)
- **关联操作** `readProposalDesignPlan`
- **来源** `story` `read.context-design-bidding-6bfc27a58807` `#/steps/4` · `implementation` `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-plans~1%7BdesignPlanId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readProposalDesignPlan.（`cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30`、`interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-6"]`、`["interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-6"]`） · `missing-source` No authored client observation for readProposalDesignPlan.（`cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30`、`interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-5"]`、`["interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-5"]`）
- **任务缺口** `missing-source` No authored client observation for readProposalDesignPlan.（`cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30`、`interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-6"]`、`["interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-6"]`） · `missing-source` No authored client observation for readProposalDesignPlan.（`cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30`、`interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-5"]`、`["interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-5"]`）
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design` · 来源 `service`

<a id="cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30--interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134--eb46f18db3f908f70fd464493e9a40d1d6316f951f79538197501ccac013b1b6"></a>

#### `read.context-design-bidding-6bfc27a58807` / `read.context-design-bidding-6bfc27a58807#get-5`

- **故事步骤** `read.context-design-bidding-6bfc27a58807` · `get-5`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `readProposalDesignPlan` · `GET /design-plans/{designPlanId}` · `#/paths/~1design-plans~1%7BdesignPlanId%7D/get`
- **场景前置** `design-bidding#submit-plan`
- **资源绑定** `designPlanId` 来自 `read_3_designPlanId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-5/link/self` · `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-5/schema` · `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-5/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008`](slices/cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008.json)

<a id="cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008--interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555"></a>

### readRequestConstructionDelivery

读取资源详情

- **交互** `interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555`
- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#request-delivery`
- **关联任务** [`implementation-task-1f34f33a9ef0d0f805c5cead4817590aa37d84d0a4287b6bfb4d055babcb331f`](tasks.md#implementation-task-1f34f33a9ef0d0f805c5cead4817590aa37d84d0a4287b6bfb4d055babcb331f) · [`implementation-task-d354b7f8d82ea800a11298f2151ed7303b9d77d636b0fe3e9ec5f5fb52421b3b`](tasks.md#implementation-task-d354b7f8d82ea800a11298f2151ed7303b9d77d636b0fe3e9ec5f5fb52421b3b) · [`implementation-task-ade92589e0e5fcbfb4af01d23294410a44b9cb3d453556e40be010029058a824`](tasks.md#implementation-task-ade92589e0e5fcbfb4af01d23294410a44b9cb3d453556e40be010029058a824)
- **关联操作** `readRequestConstructionDelivery`
- **来源** `story` `read.context-renovation-7e3583888db4` `#/steps/9` · `implementation` `route.read.ab7512b0-c848-4692-a1e1-c080dde5daa8` `#/paths/~1construction-deliveries~1%7BconstructionDeliveryId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestConstructionDelivery.（`cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008`、`interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-10"]`、`["interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-10"]`） · `missing-source` No authored client observation for readRequestConstructionDelivery.（`cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008`、`interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-9"]`、`["interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-9"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestConstructionDelivery.（`cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008`、`interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-10"]`、`["interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-10"]`） · `missing-source` No authored client observation for readRequestConstructionDelivery.（`cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008`、`interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-9"]`、`["interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-9"]`）
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.id` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.started_at` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.expired_at` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.checklist` · 来源 `service`

<a id="cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008--interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555--947476dd55f221f8fc299bf7a90209345db0249309598a814c2fa81988c95990"></a>

#### `read.context-renovation-7e3583888db4` / `read.context-renovation-7e3583888db4#get-10`

- **故事步骤** `read.context-renovation-7e3583888db4` · `get-10`
- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `readRequestConstructionDelivery` · `GET /construction-deliveries/{constructionDeliveryId}` · `#/paths/~1construction-deliveries~1%7BconstructionDeliveryId%7D/get`
- **场景前置** `renovation-delivery#request-delivery`
- **资源绑定** `constructionDeliveryId` 来自 `house-renovation_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`
- **HTTP 义务** `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-10/link/self` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-10/schema` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-10/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008--interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371"></a>

### readRequestConstructionDelivery

读取资源详情

- **交互** `interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371`
- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#request-delivery`
- **关联任务** [`implementation-task-1f34f33a9ef0d0f805c5cead4817590aa37d84d0a4287b6bfb4d055babcb331f`](tasks.md#implementation-task-1f34f33a9ef0d0f805c5cead4817590aa37d84d0a4287b6bfb4d055babcb331f) · [`implementation-task-d354b7f8d82ea800a11298f2151ed7303b9d77d636b0fe3e9ec5f5fb52421b3b`](tasks.md#implementation-task-d354b7f8d82ea800a11298f2151ed7303b9d77d636b0fe3e9ec5f5fb52421b3b) · [`implementation-task-ade92589e0e5fcbfb4af01d23294410a44b9cb3d453556e40be010029058a824`](tasks.md#implementation-task-ade92589e0e5fcbfb4af01d23294410a44b9cb3d453556e40be010029058a824)
- **关联操作** `readRequestConstructionDelivery`
- **来源** `story` `read.context-renovation-7e3583888db4` `#/steps/8` · `implementation` `route.read.ab7512b0-c848-4692-a1e1-c080dde5daa8` `#/paths/~1construction-deliveries~1%7BconstructionDeliveryId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestConstructionDelivery.（`cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008`、`interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-10"]`、`["interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-10"]`） · `missing-source` No authored client observation for readRequestConstructionDelivery.（`cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008`、`interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-9"]`、`["interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-9"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestConstructionDelivery.（`cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008`、`interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-10"]`、`["interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-10"]`） · `missing-source` No authored client observation for readRequestConstructionDelivery.（`cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008`、`interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-9"]`、`["interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-9"]`）
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.id` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.started_at` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.expired_at` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.checklist` · 来源 `service`

<a id="cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008--interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371--78bf1b1e2b769cf6e15c75c311aa803ab11e10a5d721f70b455b7eb7baed7d7b"></a>

#### `read.context-renovation-7e3583888db4` / `read.context-renovation-7e3583888db4#get-9`

- **故事步骤** `read.context-renovation-7e3583888db4` · `get-9`
- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `readRequestConstructionDelivery` · `GET /construction-deliveries/{constructionDeliveryId}` · `#/paths/~1construction-deliveries~1%7BconstructionDeliveryId%7D/get`
- **场景前置** `renovation-delivery#request-delivery`
- **资源绑定** `constructionDeliveryId` 来自 `house-renovation_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`
- **HTTP 义务** `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-9/link/self` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-9/schema` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-9/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab`](slices/cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab.json)

<a id="cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab--interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c"></a>

### readConfirmationConstructionAcceptance

读取资源详情

- **交互** `interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c`
- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#accept-work`
- **关联任务** [`implementation-task-c7355f89c1131cdc1b4e1a46333ec7a7d9863219ff65673c25dd78b8e4489d30`](tasks.md#implementation-task-c7355f89c1131cdc1b4e1a46333ec7a7d9863219ff65673c25dd78b8e4489d30) · [`implementation-task-b986d2167cf7c7e6d0b93c830404d315260afcff4036bfdb34f9142b0ed47f29`](tasks.md#implementation-task-b986d2167cf7c7e6d0b93c830404d315260afcff4036bfdb34f9142b0ed47f29) · [`implementation-task-1219006de52ed69f29654fc114f9438a9ba0c38719def8f2051053fb4bfa77da`](tasks.md#implementation-task-1219006de52ed69f29654fc114f9438a9ba0c38719def8f2051053fb4bfa77da)
- **关联操作** `readConfirmationConstructionAcceptance`
- **来源** `story` `read.context-renovation-7e3583888db4` `#/steps/4` · `implementation` `route.read.b2429828-0481-4238-9a5d-c1cbee91d944` `#/paths/~1construction-acceptances~1%7BconstructionAcceptanceId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationConstructionAcceptance.（`cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab`、`interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-5"]`、`["interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-5"]`） · `missing-source` No authored client observation for readConfirmationConstructionAcceptance.（`cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab`、`interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-6"]`、`["interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-6"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationConstructionAcceptance.（`cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab`、`interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-5"]`、`["interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-5"]`） · `missing-source` No authored client observation for readConfirmationConstructionAcceptance.（`cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab`、`interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-6"]`、`["interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-6"]`）
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944` · 来源 `service`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.id` · 来源 `service`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.confirmed_at` · 来源 `service`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.inspection_ref` · 来源 `service`

<a id="cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab--interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c--f56c4c5edc1d440f2c778ed4763cd1dad11f2bacb0d4f30c06b13d3f9cc24746"></a>

#### `read.context-renovation-7e3583888db4` / `read.context-renovation-7e3583888db4#get-5`

- **故事步骤** `read.context-renovation-7e3583888db4` · `get-5`
- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `readConfirmationConstructionAcceptance` · `GET /construction-acceptances/{constructionAcceptanceId}` · `#/paths/~1construction-acceptances~1%7BconstructionAcceptanceId%7D/get`
- **场景前置** `renovation-delivery#accept-work`
- **资源绑定** `constructionAcceptanceId` 来自 `read_35_constructionAcceptanceId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-5/link/self` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-5/schema` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-5/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab--interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b"></a>

### readConfirmationConstructionAcceptance

读取资源详情

- **交互** `interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b`
- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#accept-work`
- **关联任务** [`implementation-task-c7355f89c1131cdc1b4e1a46333ec7a7d9863219ff65673c25dd78b8e4489d30`](tasks.md#implementation-task-c7355f89c1131cdc1b4e1a46333ec7a7d9863219ff65673c25dd78b8e4489d30) · [`implementation-task-b986d2167cf7c7e6d0b93c830404d315260afcff4036bfdb34f9142b0ed47f29`](tasks.md#implementation-task-b986d2167cf7c7e6d0b93c830404d315260afcff4036bfdb34f9142b0ed47f29) · [`implementation-task-1219006de52ed69f29654fc114f9438a9ba0c38719def8f2051053fb4bfa77da`](tasks.md#implementation-task-1219006de52ed69f29654fc114f9438a9ba0c38719def8f2051053fb4bfa77da)
- **关联操作** `readConfirmationConstructionAcceptance`
- **来源** `story` `read.context-renovation-7e3583888db4` `#/steps/5` · `implementation` `route.read.b2429828-0481-4238-9a5d-c1cbee91d944` `#/paths/~1construction-acceptances~1%7BconstructionAcceptanceId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationConstructionAcceptance.（`cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab`、`interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-5"]`、`["interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-5"]`） · `missing-source` No authored client observation for readConfirmationConstructionAcceptance.（`cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab`、`interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-6"]`、`["interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-6"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationConstructionAcceptance.（`cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab`、`interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-5"]`、`["interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-5"]`） · `missing-source` No authored client observation for readConfirmationConstructionAcceptance.（`cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab`、`interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-6"]`、`["interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-6"]`）
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944` · 来源 `service`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.id` · 来源 `service`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.confirmed_at` · 来源 `service`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.inspection_ref` · 来源 `service`

<a id="cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab--interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b--a23237eb2b91f40ddf78268b501c4c9946cf63053df9320a2a984023038dcf1e"></a>

#### `read.context-renovation-7e3583888db4` / `read.context-renovation-7e3583888db4#get-6`

- **故事步骤** `read.context-renovation-7e3583888db4` · `get-6`
- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `readConfirmationConstructionAcceptance` · `GET /construction-acceptances/{constructionAcceptanceId}` · `#/paths/~1construction-acceptances~1%7BconstructionAcceptanceId%7D/get`
- **场景前置** `renovation-delivery#accept-work`
- **资源绑定** `constructionAcceptanceId` 来自 `read_35_constructionAcceptanceId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-6/link/self` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-6/schema` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-6/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373`](slices/cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373.json)

<a id="cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373--interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a"></a>

### readContractRenovationContract

读取资源详情

- **交互** `interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a`
- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#sign`
- **关联任务** [`implementation-task-fffc7ed4cc014845d0a9e370e9c645a4e78f29c70402d81864f2da4b9081e25e`](tasks.md#implementation-task-fffc7ed4cc014845d0a9e370e9c645a4e78f29c70402d81864f2da4b9081e25e) · [`implementation-task-e121ec66cea2ef043cc85c6c9fdf5d883e4ff9563b627dffb9a58bd24d81fb9b`](tasks.md#implementation-task-e121ec66cea2ef043cc85c6c9fdf5d883e4ff9563b627dffb9a58bd24d81fb9b) · [`implementation-task-1dcbd70c4571e85a3b2394390f80591885525c03023c9058fde45630c4343461`](tasks.md#implementation-task-1dcbd70c4571e85a3b2394390f80591885525c03023c9058fde45630c4343461)
- **关联操作** `readContractRenovationContract`
- **来源** `story` `read.context-renovation-7e3583888db4` `#/steps/7` · `implementation` `route.read.f7f04439-9ec6-4a95-8120-56f15a759515` `#/paths/~1renovation-contracts~1%7BcontractId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readContractRenovationContract.（`cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373`、`interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-8"]`、`["interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-8"]`） · `missing-source` No authored client observation for readContractRenovationContract.（`cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373`、`interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-7"]`、`["interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-7"]`）
- **任务缺口** `missing-source` No authored client observation for readContractRenovationContract.（`cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373`、`interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-8"]`、`["interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-8"]`） · `missing-source` No authored client observation for readContractRenovationContract.（`cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373`、`interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-7"]`、`["interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-7"]`）
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.id` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.signed_at` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.house_id` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.scope` · 来源 `service`

<a id="cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373--interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a--de29dcbe19d69deb261957cfade9b5fa24ed0d8472656e750c7daf8eba52be50"></a>

#### `read.context-renovation-7e3583888db4` / `read.context-renovation-7e3583888db4#get-8`

- **故事步骤** `read.context-renovation-7e3583888db4` · `get-8`
- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `readContractRenovationContract` · `GET /renovation-contracts/{contractId}` · `#/paths/~1renovation-contracts~1%7BcontractId%7D/get`
- **场景前置** `renovation-delivery#sign`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-8/link/self` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-8/schema` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-8/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373--interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6"></a>

### readContractRenovationContract

读取资源详情

- **交互** `interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6`
- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#sign`
- **关联任务** [`implementation-task-fffc7ed4cc014845d0a9e370e9c645a4e78f29c70402d81864f2da4b9081e25e`](tasks.md#implementation-task-fffc7ed4cc014845d0a9e370e9c645a4e78f29c70402d81864f2da4b9081e25e) · [`implementation-task-e121ec66cea2ef043cc85c6c9fdf5d883e4ff9563b627dffb9a58bd24d81fb9b`](tasks.md#implementation-task-e121ec66cea2ef043cc85c6c9fdf5d883e4ff9563b627dffb9a58bd24d81fb9b) · [`implementation-task-1dcbd70c4571e85a3b2394390f80591885525c03023c9058fde45630c4343461`](tasks.md#implementation-task-1dcbd70c4571e85a3b2394390f80591885525c03023c9058fde45630c4343461)
- **关联操作** `readContractRenovationContract`
- **来源** `story` `read.context-renovation-7e3583888db4` `#/steps/6` · `implementation` `route.read.f7f04439-9ec6-4a95-8120-56f15a759515` `#/paths/~1renovation-contracts~1%7BcontractId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readContractRenovationContract.（`cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373`、`interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-8"]`、`["interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-8"]`） · `missing-source` No authored client observation for readContractRenovationContract.（`cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373`、`interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-7"]`、`["interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-7"]`）
- **任务缺口** `missing-source` No authored client observation for readContractRenovationContract.（`cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373`、`interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-8"]`、`["interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-8"]`） · `missing-source` No authored client observation for readContractRenovationContract.（`cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373`、`interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-7"]`、`["interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-7"]`）
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.id` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.signed_at` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.house_id` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.scope` · 来源 `service`

<a id="cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373--interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6--9258cb0932edef82e065f629ff3eab34d7d37a8e5d904a468ff8197069fe3bf2"></a>

#### `read.context-renovation-7e3583888db4` / `read.context-renovation-7e3583888db4#get-7`

- **故事步骤** `read.context-renovation-7e3583888db4` · `get-7`
- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `readContractRenovationContract` · `GET /renovation-contracts/{contractId}` · `#/paths/~1renovation-contracts~1%7BcontractId%7D/get`
- **场景前置** `renovation-delivery#sign`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-7/link/self` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-7/schema` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-7/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188`](slices/cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188.json)

<a id="cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188--interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2"></a>

### read-from-rfp.design-briefProposalDesignPlan

读取资源详情

- **交互** `interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2`
- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#submit-plan` · `design-bidding#open-brief`
- **关联任务** [`implementation-task-149f748889816bd3c83ee09df5dc5d6b7f94904a3968a11a841a3635c4addf44`](tasks.md#implementation-task-149f748889816bd3c83ee09df5dc5d6b7f94904a3968a11a841a3635c4addf44) · [`implementation-task-13ed088c877a03211c8a99f8ac00eaef805a2ee665ec377f7007444439894283`](tasks.md#implementation-task-13ed088c877a03211c8a99f8ac00eaef805a2ee665ec377f7007444439894283) · [`implementation-task-e7e63c641543a9f90b6b9132652a83d7e00879b6bd617639496424a1b13c34b9`](tasks.md#implementation-task-e7e63c641543a9f90b6b9132652a83d7e00879b6bd617639496424a1b13c34b9)
- **关联操作** `read-from-rfp.design-briefProposalDesignPlan`
- **来源** `story` `read.context-design-bidding-6bfc27a58807` `#/steps/2` · `implementation` `route.read-from-31794ba9-f806-4d62-a5c6-cb542fdccc3b.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/get`
- **任务缺口** `missing-source` No authored client observation for read-from-rfp.design-briefProposalDesignPlan.（`cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188`、`interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-3"]`、`["interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-3"]`） · `missing-source` No authored client observation for read-from-rfp.design-briefProposalDesignPlan.（`cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188`、`interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-4"]`、`["interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-4"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-rfp.design-briefProposalDesignPlan.（`cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188`、`interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-3"]`、`["interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-3"]`） · `missing-source` No authored client observation for read-from-rfp.design-briefProposalDesignPlan.（`cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188`、`interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-4"]`、`["interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-4"]`）
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design` · 来源 `service`

<a id="cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188--interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2--c0a1119b5866b21af56105e487106d6632e04b9f979a78d5d916132b1751d734"></a>

#### `read.context-design-bidding-6bfc27a58807` / `read.context-design-bidding-6bfc27a58807#get-3`

- **故事步骤** `read.context-design-bidding-6bfc27a58807` · `get-3`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `read-from-rfp.design-briefProposalDesignPlan` · `GET /design-briefs/{briefId}/design-plan` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/get`
- **场景前置** `design-bidding#submit-plan` · `design-bidding#open-brief`
- **资源绑定** `briefId` 来自 `design-bidding_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-3/link/self` · `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-3/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188--interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4"></a>

### read-from-rfp.design-briefProposalDesignPlan

读取资源详情

- **交互** `interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4`
- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#submit-plan` · `design-bidding#open-brief`
- **关联任务** [`implementation-task-149f748889816bd3c83ee09df5dc5d6b7f94904a3968a11a841a3635c4addf44`](tasks.md#implementation-task-149f748889816bd3c83ee09df5dc5d6b7f94904a3968a11a841a3635c4addf44) · [`implementation-task-13ed088c877a03211c8a99f8ac00eaef805a2ee665ec377f7007444439894283`](tasks.md#implementation-task-13ed088c877a03211c8a99f8ac00eaef805a2ee665ec377f7007444439894283) · [`implementation-task-e7e63c641543a9f90b6b9132652a83d7e00879b6bd617639496424a1b13c34b9`](tasks.md#implementation-task-e7e63c641543a9f90b6b9132652a83d7e00879b6bd617639496424a1b13c34b9)
- **关联操作** `read-from-rfp.design-briefProposalDesignPlan`
- **来源** `story` `read.context-design-bidding-6bfc27a58807` `#/steps/3` · `implementation` `route.read-from-31794ba9-f806-4d62-a5c6-cb542fdccc3b.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/get`
- **任务缺口** `missing-source` No authored client observation for read-from-rfp.design-briefProposalDesignPlan.（`cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188`、`interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-3"]`、`["interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-3"]`） · `missing-source` No authored client observation for read-from-rfp.design-briefProposalDesignPlan.（`cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188`、`interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-4"]`、`["interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-4"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-rfp.design-briefProposalDesignPlan.（`cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188`、`interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-3"]`、`["interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-3"]`） · `missing-source` No authored client observation for read-from-rfp.design-briefProposalDesignPlan.（`cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188`、`interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-4"]`、`["interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-4"]`）
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · 来源 `service`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design` · 来源 `service`

<a id="cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188--interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4--37739f2475d24a3085f479b462d88ef6b2ab05555f820d641043dea6a2c4bbd3"></a>

#### `read.context-design-bidding-6bfc27a58807` / `read.context-design-bidding-6bfc27a58807#get-4`

- **故事步骤** `read.context-design-bidding-6bfc27a58807` · `get-4`
- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `read-from-rfp.design-briefProposalDesignPlan` · `GET /design-briefs/{briefId}/design-plan` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/get`
- **场景前置** `design-bidding#submit-plan` · `design-bidding#open-brief`
- **资源绑定** `briefId` 来自 `design-bidding_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-4/link/self` · `read.context-design-bidding-6bfc27a58807/read.context-design-bidding-6bfc27a58807%23get-4/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22`](slices/cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22.json)

<a id="cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22--interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967"></a>

### read-from-proposal.design-planContractRenovationContract

读取资源详情

- **交互** `interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967`
- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#open-brief`
- **关联任务** [`implementation-task-d88ff939a7eb4940516e0a908175cb5b978033ba5edbcbc8b779edbe8cc7629b`](tasks.md#implementation-task-d88ff939a7eb4940516e0a908175cb5b978033ba5edbcbc8b779edbe8cc7629b) · [`implementation-task-a0fcce4055e46280854200c6302bae33ad418274ded06488349518128d3d922b`](tasks.md#implementation-task-a0fcce4055e46280854200c6302bae33ad418274ded06488349518128d3d922b) · [`implementation-task-d17938817a046fd2003b5b615c7bb17175cd825aaa49a5e08c0cfcd08a0e3095`](tasks.md#implementation-task-d17938817a046fd2003b5b615c7bb17175cd825aaa49a5e08c0cfcd08a0e3095)
- **关联操作** `read-from-proposal.design-planContractRenovationContract`
- **来源** `story` `read.context-design-bidding-7e3583888db4` `#/steps/0` · `implementation` `route.read-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/get`
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.design-planContractRenovationContract.（`cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22`、`interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967`、`["read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-1"]`、`["interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967","read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-1"]`） · `missing-source` No authored client observation for read-from-proposal.design-planContractRenovationContract.（`cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22`、`interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22`、`["read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-2"]`、`["interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22","read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.design-planContractRenovationContract.（`cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22`、`interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967`、`["read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-1"]`、`["interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967","read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-1"]`） · `missing-source` No authored client observation for read-from-proposal.design-planContractRenovationContract.（`cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22`、`interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22`、`["read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-2"]`、`["interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22","read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-2"]`）
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.id` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.signed_at` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.house_id` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.scope` · 来源 `service`

<a id="cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22--interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967--726e021b6d3a0b6dea0a4661f6221df70d266ec7eda2f336a3922b0e1f7e24af"></a>

#### `read.context-design-bidding-7e3583888db4` / `read.context-design-bidding-7e3583888db4#get-1`

- **故事步骤** `read.context-design-bidding-7e3583888db4` · `get-1`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `read-from-proposal.design-planContractRenovationContract` · `GET /design-briefs/{briefId}/design-plan/renovation-contracts` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/get`
- **场景前置** `design-bidding#open-brief`
- **资源绑定** `briefId` 来自 `house-renovation_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/read.context-design-bidding-7e3583888db4%23get-1/link/self` · `read.context-design-bidding-7e3583888db4/read.context-design-bidding-7e3583888db4%23get-1/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22--interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22"></a>

### read-from-proposal.design-planContractRenovationContract

读取资源详情

- **交互** `interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22`
- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#open-brief`
- **关联任务** [`implementation-task-d88ff939a7eb4940516e0a908175cb5b978033ba5edbcbc8b779edbe8cc7629b`](tasks.md#implementation-task-d88ff939a7eb4940516e0a908175cb5b978033ba5edbcbc8b779edbe8cc7629b) · [`implementation-task-a0fcce4055e46280854200c6302bae33ad418274ded06488349518128d3d922b`](tasks.md#implementation-task-a0fcce4055e46280854200c6302bae33ad418274ded06488349518128d3d922b) · [`implementation-task-d17938817a046fd2003b5b615c7bb17175cd825aaa49a5e08c0cfcd08a0e3095`](tasks.md#implementation-task-d17938817a046fd2003b5b615c7bb17175cd825aaa49a5e08c0cfcd08a0e3095)
- **关联操作** `read-from-proposal.design-planContractRenovationContract`
- **来源** `story` `read.context-design-bidding-7e3583888db4` `#/steps/1` · `implementation` `route.read-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/get`
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.design-planContractRenovationContract.（`cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22`、`interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967`、`["read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-1"]`、`["interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967","read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-1"]`） · `missing-source` No authored client observation for read-from-proposal.design-planContractRenovationContract.（`cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22`、`interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22`、`["read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-2"]`、`["interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22","read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.design-planContractRenovationContract.（`cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22`、`interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967`、`["read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-1"]`、`["interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967","read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-1"]`） · `missing-source` No authored client observation for read-from-proposal.design-planContractRenovationContract.（`cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22`、`interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22`、`["read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-2"]`、`["interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22","read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-2"]`）
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.id` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.signed_at` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.house_id` · 来源 `service`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.scope` · 来源 `service`

<a id="cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22--interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22--af5fd664c1457050eeab57fe3d637009836be8c4b75bb4c4fbab0221288b95e3"></a>

#### `read.context-design-bidding-7e3583888db4` / `read.context-design-bidding-7e3583888db4#get-2`

- **故事步骤** `read.context-design-bidding-7e3583888db4` · `get-2`
- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `read-from-proposal.design-planContractRenovationContract` · `GET /design-briefs/{briefId}/design-plan/renovation-contracts` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/get`
- **场景前置** `design-bidding#open-brief`
- **资源绑定** `briefId` 来自 `house-renovation_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/read.context-design-bidding-7e3583888db4%23get-2/link/self` · `read.context-design-bidding-7e3583888db4/read.context-design-bidding-7e3583888db4%23get-2/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547`](slices/cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547.json)

<a id="cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547--interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4"></a>

### read-from-request.construction-deliveryConfirmationConstructionAcceptance

读取资源详情

- **交互** `interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4`
- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#sign`
- **关联任务** [`implementation-task-355098b8fe11abc01eb8dadbef43e086c860eb1c88ca7320e31597bf47c760c6`](tasks.md#implementation-task-355098b8fe11abc01eb8dadbef43e086c860eb1c88ca7320e31597bf47c760c6) · [`implementation-task-585b5b73bff1c1dd92ba0f3caf7e41972dfe196f07417b71f0278ec4dd09d8ba`](tasks.md#implementation-task-585b5b73bff1c1dd92ba0f3caf7e41972dfe196f07417b71f0278ec4dd09d8ba) · [`implementation-task-3e0116a34f1783b0a7350fbb971bfc7b1079585df4bef4858bf2f01b914af2ac`](tasks.md#implementation-task-3e0116a34f1783b0a7350fbb971bfc7b1079585df4bef4858bf2f01b914af2ac)
- **关联操作** `read-from-request.construction-deliveryConfirmationConstructionAcceptance`
- **来源** `story` `read.context-renovation-7e3583888db4` `#/steps/3` · `implementation` `route.read-from-ab7512b0-c848-4692-a1e1-c080dde5daa8.b2429828-0481-4238-9a5d-c1cbee91d944` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.construction-deliveryConfirmationConstructionAcceptance.（`cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547`、`interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-4"]`、`["interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-4"]`） · `missing-source` No authored client observation for read-from-request.construction-deliveryConfirmationConstructionAcceptance.（`cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547`、`interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-3"]`、`["interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-3"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.construction-deliveryConfirmationConstructionAcceptance.（`cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547`、`interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-4"]`、`["interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-4"]`） · `missing-source` No authored client observation for read-from-request.construction-deliveryConfirmationConstructionAcceptance.（`cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547`、`interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-3"]`、`["interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-3"]`）
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944` · 来源 `service`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.id` · 来源 `service`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.confirmed_at` · 来源 `service`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.inspection_ref` · 来源 `service`

<a id="cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547--interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4--4fe503db699916b616fb7a93ec851c4615041428ef9524aaa9755606bf358e23"></a>

#### `read.context-renovation-7e3583888db4` / `read.context-renovation-7e3583888db4#get-4`

- **故事步骤** `read.context-renovation-7e3583888db4` · `get-4`
- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `read-from-request.construction-deliveryConfirmationConstructionAcceptance` · `GET /renovation-contracts/{contractId}/construction-delivery/confirmation` · `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/get`
- **场景前置** `renovation-delivery#sign`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-4/link/self` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-4/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547--interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387"></a>

### read-from-request.construction-deliveryConfirmationConstructionAcceptance

读取资源详情

- **交互** `interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387`
- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#sign`
- **关联任务** [`implementation-task-355098b8fe11abc01eb8dadbef43e086c860eb1c88ca7320e31597bf47c760c6`](tasks.md#implementation-task-355098b8fe11abc01eb8dadbef43e086c860eb1c88ca7320e31597bf47c760c6) · [`implementation-task-585b5b73bff1c1dd92ba0f3caf7e41972dfe196f07417b71f0278ec4dd09d8ba`](tasks.md#implementation-task-585b5b73bff1c1dd92ba0f3caf7e41972dfe196f07417b71f0278ec4dd09d8ba) · [`implementation-task-3e0116a34f1783b0a7350fbb971bfc7b1079585df4bef4858bf2f01b914af2ac`](tasks.md#implementation-task-3e0116a34f1783b0a7350fbb971bfc7b1079585df4bef4858bf2f01b914af2ac)
- **关联操作** `read-from-request.construction-deliveryConfirmationConstructionAcceptance`
- **来源** `story` `read.context-renovation-7e3583888db4` `#/steps/2` · `implementation` `route.read-from-ab7512b0-c848-4692-a1e1-c080dde5daa8.b2429828-0481-4238-9a5d-c1cbee91d944` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.construction-deliveryConfirmationConstructionAcceptance.（`cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547`、`interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-4"]`、`["interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-4"]`） · `missing-source` No authored client observation for read-from-request.construction-deliveryConfirmationConstructionAcceptance.（`cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547`、`interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-3"]`、`["interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-3"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.construction-deliveryConfirmationConstructionAcceptance.（`cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547`、`interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-4"]`、`["interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-4"]`） · `missing-source` No authored client observation for read-from-request.construction-deliveryConfirmationConstructionAcceptance.（`cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547`、`interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-3"]`、`["interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-3"]`）
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944` · 来源 `service`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.id` · 来源 `service`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.confirmed_at` · 来源 `service`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.inspection_ref` · 来源 `service`

<a id="cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547--interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387--ed8b007002a4a24b2c3cdc40b4a8a8f06593ba4a8cc2f9788219bb09f935d780"></a>

#### `read.context-renovation-7e3583888db4` / `read.context-renovation-7e3583888db4#get-3`

- **故事步骤** `read.context-renovation-7e3583888db4` · `get-3`
- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `read-from-request.construction-deliveryConfirmationConstructionAcceptance` · `GET /renovation-contracts/{contractId}/construction-delivery/confirmation` · `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/get`
- **场景前置** `renovation-delivery#sign`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-3/link/self` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-3/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115`](slices/cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115.json)

<a id="cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115--interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582"></a>

### read-from-contract.renovation-contractRequestConstructionDelivery

读取资源详情

- **交互** `interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582`
- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#sign`
- **关联任务** [`implementation-task-9134b5be1b039c13d843e12f4efbec8fab4b4639ab87c91e1686f0fe1054dbbc`](tasks.md#implementation-task-9134b5be1b039c13d843e12f4efbec8fab4b4639ab87c91e1686f0fe1054dbbc) · [`implementation-task-ab8aba8cda7aebe81844e35bc528079c747d942519f3d921724534cc8b7843a9`](tasks.md#implementation-task-ab8aba8cda7aebe81844e35bc528079c747d942519f3d921724534cc8b7843a9) · [`implementation-task-01f84ffe14e23b3f5927176677b46e3267c5893ca7da1fb4c6541ffc7371ca6b`](tasks.md#implementation-task-01f84ffe14e23b3f5927176677b46e3267c5893ca7da1fb4c6541ffc7371ca6b)
- **关联操作** `read-from-contract.renovation-contractRequestConstructionDelivery`
- **来源** `story` `read.context-renovation-7e3583888db4` `#/steps/0` · `implementation` `route.read-from-f7f04439-9ec6-4a95-8120-56f15a759515.ab7512b0-c848-4692-a1e1-c080dde5daa8` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.renovation-contractRequestConstructionDelivery.（`cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115`、`interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-1"]`、`["interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-1"]`） · `missing-source` No authored client observation for read-from-contract.renovation-contractRequestConstructionDelivery.（`cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115`、`interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-2"]`、`["interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.renovation-contractRequestConstructionDelivery.（`cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115`、`interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-1"]`、`["interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-1"]`） · `missing-source` No authored client observation for read-from-contract.renovation-contractRequestConstructionDelivery.（`cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115`、`interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-2"]`、`["interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-2"]`）
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.id` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.started_at` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.expired_at` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.checklist` · 来源 `service`

<a id="cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115--interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582--f60b1726aca8324dfe4bfb5bfc87fed847d53e1ad3963565a0e8cdb97885dd0d"></a>

#### `read.context-renovation-7e3583888db4` / `read.context-renovation-7e3583888db4#get-1`

- **故事步骤** `read.context-renovation-7e3583888db4` · `get-1`
- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `read-from-contract.renovation-contractRequestConstructionDelivery` · `GET /renovation-contracts/{contractId}/construction-delivery` · `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/get`
- **场景前置** `renovation-delivery#sign`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`
- **HTTP 义务** `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-1/link/self` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-1/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115--interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57"></a>

### read-from-contract.renovation-contractRequestConstructionDelivery

读取资源详情

- **交互** `interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57`
- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#sign`
- **关联任务** [`implementation-task-9134b5be1b039c13d843e12f4efbec8fab4b4639ab87c91e1686f0fe1054dbbc`](tasks.md#implementation-task-9134b5be1b039c13d843e12f4efbec8fab4b4639ab87c91e1686f0fe1054dbbc) · [`implementation-task-ab8aba8cda7aebe81844e35bc528079c747d942519f3d921724534cc8b7843a9`](tasks.md#implementation-task-ab8aba8cda7aebe81844e35bc528079c747d942519f3d921724534cc8b7843a9) · [`implementation-task-01f84ffe14e23b3f5927176677b46e3267c5893ca7da1fb4c6541ffc7371ca6b`](tasks.md#implementation-task-01f84ffe14e23b3f5927176677b46e3267c5893ca7da1fb4c6541ffc7371ca6b)
- **关联操作** `read-from-contract.renovation-contractRequestConstructionDelivery`
- **来源** `story` `read.context-renovation-7e3583888db4` `#/steps/1` · `implementation` `route.read-from-f7f04439-9ec6-4a95-8120-56f15a759515.ab7512b0-c848-4692-a1e1-c080dde5daa8` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.renovation-contractRequestConstructionDelivery.（`cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115`、`interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-1"]`、`["interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-1"]`） · `missing-source` No authored client observation for read-from-contract.renovation-contractRequestConstructionDelivery.（`cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115`、`interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-2"]`、`["interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.renovation-contractRequestConstructionDelivery.（`cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115`、`interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-1"]`、`["interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-1"]`） · `missing-source` No authored client observation for read-from-contract.renovation-contractRequestConstructionDelivery.（`cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115`、`interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-2"]`、`["interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-2"]`）
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.id` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.started_at` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.expired_at` · 来源 `service`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.checklist` · 来源 `service`

<a id="cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115--interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57--db301d4a0f7cc84ec47c39391637ef28b8fede5ece2c21fb3d40f1da8fa5c906"></a>

#### `read.context-renovation-7e3583888db4` / `read.context-renovation-7e3583888db4#get-2`

- **故事步骤** `read.context-renovation-7e3583888db4` · `get-2`
- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `read-from-contract.renovation-contractRequestConstructionDelivery` · `GET /renovation-contracts/{contractId}/construction-delivery` · `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/get`
- **场景前置** `renovation-delivery#sign`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`
- **HTTP 义务** `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-2/link/self` · `read.context-renovation-7e3583888db4/read.context-renovation-7e3583888db4%23get-2/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d"></a>

## 登记竣工验收确认

能力卡 [`cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d`](slices/cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d.json)

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d--interaction-d6197639bf502f98468de0501643deec43ac113467ecee19eee1063b4b49bbec"></a>

### confirmConfirmationConstructionAcceptance

委托方核对玄关和卧室改造，出具竣工验收确认。

- **交互** `interaction-d6197639bf502f98468de0501643deec43ac113467ecee19eee1063b4b49bbec`
- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#request-delivery` · `renovation-delivery#accept-work#discover`
- **关联任务** [`implementation-task-0cf6723ca8499c457e09e70270ef8a1649ab4dc0e4c3d28e9169751e924ac0c3`](tasks.md#implementation-task-0cf6723ca8499c457e09e70270ef8a1649ab4dc0e4c3d28e9169751e924ac0c3) · [`implementation-task-3eb24e4f6877f50eef8015daa011e21a74cd5c322d4f70adbd71b64510a291c8`](tasks.md#implementation-task-3eb24e4f6877f50eef8015daa011e21a74cd5c322d4f70adbd71b64510a291c8) · [`implementation-task-d96198d0b9b9941a2e5e35f5803a03b8ffbd5c044127742267743b489f7156ea`](tasks.md#implementation-task-d96198d0b9b9941a2e5e35f5803a03b8ffbd5c044127742267743b489f7156ea)
- **关联操作** `confirmConfirmationConstructionAcceptance`
- **来源** `story` `renovation-delivery` `#/steps/2` · `implementation` `route.confirm.b2429828-0481-4238-9a5d-c1cbee91d944` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/post` · `acceptance` `["renovation-delivery__http__accept-work__route.confirm.b2429828-0481-4238-9a5d-c1cbee91d944__auth-unauthenticated","renovation-delivery__http__accept-work__route.confirm.b2429828-0481-4238-9a5d-c1cbee91d944__auth-unauthenticated#check"]` · `acceptance` `["renovation-delivery__neg__accept-work__input-missing-required-inspection_ref","renovation-delivery__neg__accept-work__input-missing-required-inspection_ref#reject"]` · `acceptance` `["renovation-delivery__neg__accept-work__state-duplicate-singleton","renovation-delivery__neg__accept-work__state-duplicate-singleton#reject"]`
- **输入责任** `inspection_ref` · `user` · `id` · 可写 · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944` · 来源 `service` · 详情读取 `route.read.b2429828-0481-4238-9a5d-c1cbee91d944`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.id` · 来源 `service` · 详情读取 `route.read.b2429828-0481-4238-9a5d-c1cbee91d944`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.confirmed_at` · 来源 `service` · 详情读取 `route.read.b2429828-0481-4238-9a5d-c1cbee91d944`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.inspection_ref` · 来源 `service` · 详情读取 `route.read.b2429828-0481-4238-9a5d-c1cbee91d944`
- **失败与恢复** `authorization` · `["renovation-delivery__http__accept-work__route.confirm.b2429828-0481-4238-9a5d-c1cbee91d944__auth-unauthenticated","renovation-delivery__http__accept-work__route.confirm.b2429828-0481-4238-9a5d-c1cbee91d944__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["renovation-delivery__neg__accept-work__input-missing-required-inspection_ref","renovation-delivery__neg__accept-work__input-missing-required-inspection_ref#reject"]` · input.missing\_required · 字段 `/inspection_ref` · 停止当前操作
- **失败与恢复** `conflict` · `["renovation-delivery__neg__accept-work__state-duplicate-singleton","renovation-delivery__neg__accept-work__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d--interaction-d6197639bf502f98468de0501643deec43ac113467ecee19eee1063b4b49bbec--acaafec75997b99568220dc2e34a144488bd0b812542b643671139c35417a632"></a>

#### `renovation-delivery` / `renovation-delivery#accept-work`

- **故事步骤** `renovation-delivery` · `accept-work`
- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `confirmConfirmationConstructionAcceptance` · `POST /renovation-contracts/{contractId}/construction-delivery/confirmation` · `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/post`
- **入口资格** 从 `renovation-delivery#accept-work#discover` 提供的当前关系 `ev:confirm-construction-acceptance` 进入
- **场景前置** `renovation-delivery#request-delivery` · `renovation-delivery#accept-work#discover`
- **资源绑定** `contractId` 来自 `capture_6_0`
- **用例请求值** `inspection_ref` = `"inspection-wt18-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationConstructionAcceptance` · `GET /construction-acceptances/{constructionAcceptanceId}` · `#/paths/~1construction-acceptances~1%7BconstructionAcceptanceId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-24T15:00:00Z"` · `service-time` · `$["id"]` = `"home-renovation-accept-work"` · `service-id` · `$["inspection_ref"]` = `"inspection-wt18-01"` · `caller`
- **HTTP 义务** `renovation-delivery/renovation-delivery%23accept-work/identity` · `renovation-delivery/renovation-delivery%23accept-work/json-equal/%24%5B%22confirmed_at%22%5D` · `renovation-delivery/renovation-delivery%23accept-work/json-equal/%24%5B%22id%22%5D` · `renovation-delivery/renovation-delivery%23accept-work/json-equal/%24%5B%22inspection_ref%22%5D` · `renovation-delivery/renovation-delivery%23accept-work/link/curies` · `renovation-delivery/renovation-delivery%23accept-work/link/ev%3Acontract` · `renovation-delivery/renovation-delivery%23accept-work/link/ev%3Arequest` · `renovation-delivery/renovation-delivery%23accept-work/link/self` · `renovation-delivery/renovation-delivery%23accept-work/location` · `renovation-delivery/renovation-delivery%23accept-work/schema` · `renovation-delivery/renovation-delivery%23accept-work/status`
- **客户端验收场景** `["interaction-d6197639bf502f98468de0501643deec43ac113467ecee19eee1063b4b49bbec","renovation-delivery","renovation-delivery#accept-work"]` · `story` `renovation-delivery` `#/steps/2` · `implementation` `route.confirm.b2429828-0481-4238-9a5d-c1cbee91d944` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/post` · `acceptance` `["renovation-delivery__http__accept-work__route.confirm.b2429828-0481-4238-9a5d-c1cbee91d944__auth-unauthenticated","renovation-delivery__http__accept-work__route.confirm.b2429828-0481-4238-9a5d-c1cbee91d944__auth-unauthenticated#check"]` · `acceptance` `["renovation-delivery__neg__accept-work__input-missing-required-inspection_ref","renovation-delivery__neg__accept-work__input-missing-required-inspection_ref#reject"]` · `acceptance` `["renovation-delivery__neg__accept-work__state-duplicate-singleton","renovation-delivery__neg__accept-work__state-duplicate-singleton#reject"]` · `acceptance` `["renovation-delivery","renovation-delivery#accept-work"]`
- **验收步骤** 提供 `inspection_ref` → 执行 `confirmConfirmationConstructionAcceptance` → 观察 `client-obligation-ac8782debadb63f71023530f337659333c1f701e282f3ecf821256804667d5e9`
- **停止条件** `b2429828-0481-4238-9a5d-c1cbee91d944`
- **客户端义务** `client-obligation-ac8782debadb63f71023530f337659333c1f701e282f3ecf821256804667d5e9` · `4206f960-9f47-4a48-a8e2-03e81b12106b` · `after-action` · `request` · `confirmConfirmationConstructionAcceptance` · `real-client` · 预期 `{"fields":{"inspection_ref":"inspection-wt18-01"},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `renovation-delivery/renovation-delivery%23accept-work/status`
- **待确认** `confirmed_at`、`id`、`inspection_ref` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d--interaction-fcf4497ac0f6162e3c2985d3e381a6ccd2f7e8f42f588d961e09bc5634323b58"></a>

### confirmConfirmationConstructionAcceptance

委托方核对玄关和卧室改造，出具竣工验收确认。

- **交互** `interaction-fcf4497ac0f6162e3c2985d3e381a6ccd2f7e8f42f588d961e09bc5634323b58`
- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#request-delivery` · `renovation-delivery#accept-work#discover`
- **关联任务** [`implementation-task-0cf6723ca8499c457e09e70270ef8a1649ab4dc0e4c3d28e9169751e924ac0c3`](tasks.md#implementation-task-0cf6723ca8499c457e09e70270ef8a1649ab4dc0e4c3d28e9169751e924ac0c3) · [`implementation-task-3eb24e4f6877f50eef8015daa011e21a74cd5c322d4f70adbd71b64510a291c8`](tasks.md#implementation-task-3eb24e4f6877f50eef8015daa011e21a74cd5c322d4f70adbd71b64510a291c8) · [`implementation-task-d96198d0b9b9941a2e5e35f5803a03b8ffbd5c044127742267743b489f7156ea`](tasks.md#implementation-task-d96198d0b9b9941a2e5e35f5803a03b8ffbd5c044127742267743b489f7156ea)
- **关联操作** `confirmConfirmationConstructionAcceptance`
- **来源** `story` `renovation-delivery` `#/steps/2` · `implementation` `route.confirm.b2429828-0481-4238-9a5d-c1cbee91d944` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/post`
- **输入责任** `inspection_ref` · `user` · `id` · 可写 · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944` · 来源 `service` · 详情读取 `route.read.b2429828-0481-4238-9a5d-c1cbee91d944`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.id` · 来源 `service` · 详情读取 `route.read.b2429828-0481-4238-9a5d-c1cbee91d944`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.confirmed_at` · 来源 `service` · 详情读取 `route.read.b2429828-0481-4238-9a5d-c1cbee91d944`
- **结果** `accepted` · `b2429828-0481-4238-9a5d-c1cbee91d944.inspection_ref` · 来源 `service` · 详情读取 `route.read.b2429828-0481-4238-9a5d-c1cbee91d944`

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d--interaction-fcf4497ac0f6162e3c2985d3e381a6ccd2f7e8f42f588d961e09bc5634323b58--a60f6ce70e4fbb69fa25fcf25cf990311521801ff0e952a35beb9d55ea8b1e07"></a>

#### `house-renovation` / `renovation-delivery#accept-work`

- **故事步骤** `renovation-delivery` · `accept-work`
- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `confirmConfirmationConstructionAcceptance` · `POST /renovation-contracts/{contractId}/construction-delivery/confirmation` · `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/post`
- **入口资格** 从 `renovation-delivery#accept-work#discover` 提供的当前关系 `ev:confirm-construction-acceptance` 进入
- **场景前置** `renovation-delivery#request-delivery` · `renovation-delivery#accept-work#discover`
- **资源绑定** `contractId` 来自 `capture_6_0`
- **用例请求值** `inspection_ref` = `"inspection-wt18-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationConstructionAcceptance` · `GET /construction-acceptances/{constructionAcceptanceId}` · `#/paths/~1construction-acceptances~1%7BconstructionAcceptanceId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-24T15:00:00Z"` · `service-time` · `$["id"]` = `"home-renovation-accept-work"` · `service-id` · `$["inspection_ref"]` = `"inspection-wt18-01"` · `caller`
- **HTTP 义务** `house-renovation/renovation-delivery%23accept-work/identity` · `house-renovation/renovation-delivery%23accept-work/json-equal/%24%5B%22confirmed_at%22%5D` · `house-renovation/renovation-delivery%23accept-work/json-equal/%24%5B%22id%22%5D` · `house-renovation/renovation-delivery%23accept-work/json-equal/%24%5B%22inspection_ref%22%5D` · `house-renovation/renovation-delivery%23accept-work/link/curies` · `house-renovation/renovation-delivery%23accept-work/link/ev%3Acontract` · `house-renovation/renovation-delivery%23accept-work/link/ev%3Arequest` · `house-renovation/renovation-delivery%23accept-work/link/self` · `house-renovation/renovation-delivery%23accept-work/location` · `house-renovation/renovation-delivery%23accept-work/schema` · `house-renovation/renovation-delivery%23accept-work/status`
- **客户端验收场景** `["interaction-fcf4497ac0f6162e3c2985d3e381a6ccd2f7e8f42f588d961e09bc5634323b58","house-renovation","renovation-delivery#accept-work"]` · `story` `renovation-delivery` `#/steps/2` · `implementation` `route.confirm.b2429828-0481-4238-9a5d-c1cbee91d944` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/post` · `acceptance` `["house-renovation","renovation-delivery#accept-work"]`
- **验收步骤** 提供 `inspection_ref` → 执行 `confirmConfirmationConstructionAcceptance` → 观察 `client-obligation-f6350113b76e8117f67a4a549e7c3cbe0a4b903988bed4435121ff7c094293aa`
- **停止条件** `b2429828-0481-4238-9a5d-c1cbee91d944`
- **客户端义务** `client-obligation-f6350113b76e8117f67a4a549e7c3cbe0a4b903988bed4435121ff7c094293aa` · `4206f960-9f47-4a48-a8e2-03e81b12106b` · `after-action` · `request` · `confirmConfirmationConstructionAcceptance` · `real-client` · 预期 `{"fields":{"inspection_ref":"inspection-wt18-01"},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `house-renovation/renovation-delivery%23accept-work/status`
- **待确认** `confirmed_at`、`id`、`inspection_ref` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d--interaction-fcf4497ac0f6162e3c2985d3e381a6ccd2f7e8f42f588d961e09bc5634323b58--b6fe913eee6f761ae0ff20ba50fcd578509a06e6562c1e4cfdfca999a955cba7"></a>

#### `read.context-design-bidding-7e3583888db4` / `renovation-delivery#accept-work`

- **故事步骤** `renovation-delivery` · `accept-work`
- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `confirmConfirmationConstructionAcceptance` · `POST /renovation-contracts/{contractId}/construction-delivery/confirmation` · `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/post`
- **入口资格** 从 `renovation-delivery#accept-work#discover` 提供的当前关系 `ev:confirm-construction-acceptance` 进入
- **场景前置** `renovation-delivery#request-delivery` · `renovation-delivery#accept-work#discover`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **用例请求值** `inspection_ref` = `"inspection-wt18-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationConstructionAcceptance` · `GET /construction-acceptances/{constructionAcceptanceId}` · `#/paths/~1construction-acceptances~1%7BconstructionAcceptanceId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-24T15:00:00Z"` · `service-time` · `$["id"]` = `"home-renovation-accept-work"` · `service-id` · `$["inspection_ref"]` = `"inspection-wt18-01"` · `caller`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/renovation-delivery%23accept-work/identity` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23accept-work/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23accept-work/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23accept-work/json-equal/%24%5B%22inspection_ref%22%5D` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23accept-work/link/curies` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23accept-work/link/ev%3Acontract` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23accept-work/link/ev%3Arequest` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23accept-work/link/self` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23accept-work/location` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23accept-work/schema` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23accept-work/status`
- **客户端验收场景** `["interaction-fcf4497ac0f6162e3c2985d3e381a6ccd2f7e8f42f588d961e09bc5634323b58","read.context-design-bidding-7e3583888db4","renovation-delivery#accept-work"]` · `story` `renovation-delivery` `#/steps/2` · `implementation` `route.confirm.b2429828-0481-4238-9a5d-c1cbee91d944` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/post` · `acceptance` `["read.context-design-bidding-7e3583888db4","renovation-delivery#accept-work"]`
- **验收步骤** 提供 `inspection_ref` → 执行 `confirmConfirmationConstructionAcceptance` → 观察 `client-obligation-7c287cc170e12d7cb54b31470e30797997dd301e90274da64081c2531d58fbc9`
- **停止条件** `b2429828-0481-4238-9a5d-c1cbee91d944`
- **客户端义务** `client-obligation-7c287cc170e12d7cb54b31470e30797997dd301e90274da64081c2531d58fbc9` · `4206f960-9f47-4a48-a8e2-03e81b12106b` · `after-action` · `request` · `confirmConfirmationConstructionAcceptance` · `real-client` · 预期 `{"fields":{"inspection_ref":"inspection-wt18-01"},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/renovation-delivery%23accept-work/status`
- **待确认** `confirmed_at`、`id`、`inspection_ref` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d--interaction-fcf4497ac0f6162e3c2985d3e381a6ccd2f7e8f42f588d961e09bc5634323b58--35038b4b7dcdce30534f30304ce33686ba151ed70c27129ca5d6f622aab2bafe"></a>

#### `read.context-renovation-7e3583888db4` / `renovation-delivery#accept-work`

- **故事步骤** `renovation-delivery` · `accept-work`
- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `confirmConfirmationConstructionAcceptance` · `POST /renovation-contracts/{contractId}/construction-delivery/confirmation` · `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/post`
- **入口资格** 从 `renovation-delivery#accept-work#discover` 提供的当前关系 `ev:confirm-construction-acceptance` 进入
- **场景前置** `renovation-delivery#request-delivery` · `renovation-delivery#accept-work#discover`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **用例请求值** `inspection_ref` = `"inspection-wt18-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationConstructionAcceptance` · `GET /construction-acceptances/{constructionAcceptanceId}` · `#/paths/~1construction-acceptances~1%7BconstructionAcceptanceId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-24T15:00:00Z"` · `service-time` · `$["id"]` = `"home-renovation-accept-work"` · `service-id` · `$["inspection_ref"]` = `"inspection-wt18-01"` · `caller`
- **HTTP 义务** `read.context-renovation-7e3583888db4/renovation-delivery%23accept-work/identity` · `read.context-renovation-7e3583888db4/renovation-delivery%23accept-work/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-renovation-7e3583888db4/renovation-delivery%23accept-work/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/renovation-delivery%23accept-work/json-equal/%24%5B%22inspection_ref%22%5D` · `read.context-renovation-7e3583888db4/renovation-delivery%23accept-work/link/curies` · `read.context-renovation-7e3583888db4/renovation-delivery%23accept-work/link/ev%3Acontract` · `read.context-renovation-7e3583888db4/renovation-delivery%23accept-work/link/ev%3Arequest` · `read.context-renovation-7e3583888db4/renovation-delivery%23accept-work/link/self` · `read.context-renovation-7e3583888db4/renovation-delivery%23accept-work/location` · `read.context-renovation-7e3583888db4/renovation-delivery%23accept-work/schema` · `read.context-renovation-7e3583888db4/renovation-delivery%23accept-work/status`
- **客户端验收场景** `["interaction-fcf4497ac0f6162e3c2985d3e381a6ccd2f7e8f42f588d961e09bc5634323b58","read.context-renovation-7e3583888db4","renovation-delivery#accept-work"]` · `story` `renovation-delivery` `#/steps/2` · `implementation` `route.confirm.b2429828-0481-4238-9a5d-c1cbee91d944` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery~1confirmation/post` · `acceptance` `["read.context-renovation-7e3583888db4","renovation-delivery#accept-work"]`
- **验收步骤** 提供 `inspection_ref` → 执行 `confirmConfirmationConstructionAcceptance` → 观察 `client-obligation-1a3942d6190eb88f0641f1f8a0963fdc634a6671aab7c627911209861fb25720`
- **停止条件** `b2429828-0481-4238-9a5d-c1cbee91d944`
- **客户端义务** `client-obligation-1a3942d6190eb88f0641f1f8a0963fdc634a6671aab7c627911209861fb25720` · `4206f960-9f47-4a48-a8e2-03e81b12106b` · `after-action` · `request` · `confirmConfirmationConstructionAcceptance` · `real-client` · 预期 `{"fields":{"inspection_ref":"inspection-wt18-01"},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/renovation-delivery%23accept-work/status`
- **待确认** `confirmed_at`、`id`、`inspection_ref` 的界面展示要求尚未声明。

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0"></a>

## 创建户型图

能力卡 [`cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0`](slices/cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0.json)

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d"></a>

### createThingFloorPlan

创建户型图

- **交互** `interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d`
- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#register-house` · `house-lifecycle#delete-plan` · `house-lifecycle#restore-plan-discover`
- **关联任务** [`implementation-task-2b4254d7db23b936ab5c96f0338236c432f3af098eeaefb1167a8517def10b08`](tasks.md#implementation-task-2b4254d7db23b936ab5c96f0338236c432f3af098eeaefb1167a8517def10b08) · [`implementation-task-ef1c29702af350dc47db45e1bd8d6943a7f6d2964f128484692433dca1389496`](tasks.md#implementation-task-ef1c29702af350dc47db45e1bd8d6943a7f6d2964f128484692433dca1389496) · [`implementation-task-705d7c357cd127c2a0d33cc0e32ff616c0168169f0d86aa6f2a3d23ab682af68`](tasks.md#implementation-task-705d7c357cd127c2a0d33cc0e32ff616c0168169f0d86aa6f2a3d23ab682af68)
- **关联操作** `createThingFloorPlan`
- **来源** `story` `house-lifecycle` `#/steps/6` · `implementation` `route.create.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post`
- **输入责任** `drawing_code` · `user` · `string` · 可写 · 必填
- **输入责任** `layout` · `user` · `string` · 可写 · 必填
- **输入责任** `notes` · `user` · `string` · 可写 · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.id` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.drawing_code` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.layout` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.notes` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d--d7443cb53eb3bc6823610093eb58e6707a622f8a85e1460577a15f8b67b13b3b"></a>

#### `house-lifecycle` / `house-lifecycle#restore-plan`

- **故事步骤** `house-lifecycle` · `restore-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post`
- **入口资格** 从 `house-lifecycle#restore-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#delete-plan` · `house-lifecycle#restore-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#restore-plan-discover` 的当前版本
- **用例请求值** `drawing_code` = `"FP-WT18-R2"` · `layout` = `"两室一厅带玄关"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18-R2"` · `service-value` · `$["id"]` = `"thing.floor-plan-3"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller`
- **HTTP 义务** `house-lifecycle/house-lifecycle%23restore-plan/etag` · `house-lifecycle/house-lifecycle%23restore-plan/etag/house-lifecycle%23restore-plan-discover` · `house-lifecycle/house-lifecycle%23restore-plan/identity` · `house-lifecycle/house-lifecycle%23restore-plan/if-match/house-lifecycle%23restore-plan-discover` · `house-lifecycle/house-lifecycle%23restore-plan/json-equal/%24%5B%22drawing_code%22%5D` · `house-lifecycle/house-lifecycle%23restore-plan/json-equal/%24%5B%22id%22%5D` · `house-lifecycle/house-lifecycle%23restore-plan/json-equal/%24%5B%22layout%22%5D` · `house-lifecycle/house-lifecycle%23restore-plan/link/self` · `house-lifecycle/house-lifecycle%23restore-plan/location` · `house-lifecycle/house-lifecycle%23restore-plan/schema` · `house-lifecycle/house-lifecycle%23restore-plan/status`
- **客户端验收场景** `["interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d","house-lifecycle","house-lifecycle#restore-plan"]` · `story` `house-lifecycle` `#/steps/6` · `implementation` `route.create.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post` · `acceptance` `["house-lifecycle","house-lifecycle#restore-plan"]`
- **验收步骤** 提供 `drawing_code` → 提供 `layout` → 执行 `createThingFloorPlan` → 观察 `client-obligation-83ae22b81d4ad0b3f9a96694ab88e87661c6bfac4f3a0814fb670ff6f05fdb5e`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-83ae22b81d4ad0b3f9a96694ab88e87661c6bfac4f3a0814fb670ff6f05fdb5e` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingFloorPlan` · `real-client` · 预期 `{"fields":{"drawing_code":"FP-WT18-R2","layout":"两室一厅带玄关"},"forbidden":["id"]}` · 来源 HTTP 义务 `house-lifecycle/house-lifecycle%23restore-plan/status`
- **待确认** `drawing_code`、`id`、`layout` 的界面展示要求尚未声明。

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d--9f268e6c91dd67698bd7040a52bd741a7a94e0c56ab109dd0b52e5e527095b6b"></a>

#### `house-renovation` / `house-lifecycle#restore-plan`

- **故事步骤** `house-lifecycle` · `restore-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post`
- **入口资格** 从 `house-lifecycle#restore-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#delete-plan` · `house-lifecycle#restore-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#restore-plan-discover` 的当前版本
- **用例请求值** `drawing_code` = `"FP-WT18-R2"` · `layout` = `"两室一厅带玄关"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18-R2"` · `service-value` · `$["id"]` = `"thing.floor-plan-3"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller`
- **HTTP 义务** `house-renovation/house-lifecycle%23restore-plan/etag` · `house-renovation/house-lifecycle%23restore-plan/etag/house-lifecycle%23restore-plan-discover` · `house-renovation/house-lifecycle%23restore-plan/identity` · `house-renovation/house-lifecycle%23restore-plan/if-match/house-lifecycle%23restore-plan-discover` · `house-renovation/house-lifecycle%23restore-plan/json-equal/%24%5B%22drawing_code%22%5D` · `house-renovation/house-lifecycle%23restore-plan/json-equal/%24%5B%22id%22%5D` · `house-renovation/house-lifecycle%23restore-plan/json-equal/%24%5B%22layout%22%5D` · `house-renovation/house-lifecycle%23restore-plan/link/self` · `house-renovation/house-lifecycle%23restore-plan/location` · `house-renovation/house-lifecycle%23restore-plan/schema` · `house-renovation/house-lifecycle%23restore-plan/status`
- **客户端验收场景** `["interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d","house-renovation","house-lifecycle#restore-plan"]` · `story` `house-lifecycle` `#/steps/6` · `implementation` `route.create.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post` · `acceptance` `["house-renovation","house-lifecycle#restore-plan"]`
- **验收步骤** 提供 `drawing_code` → 提供 `layout` → 执行 `createThingFloorPlan` → 观察 `client-obligation-cb262a91c00255346ec8f4aaead1cede3d39a33b79b396865b35138cedcb4e72`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-cb262a91c00255346ec8f4aaead1cede3d39a33b79b396865b35138cedcb4e72` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingFloorPlan` · `real-client` · 预期 `{"fields":{"drawing_code":"FP-WT18-R2","layout":"两室一厅带玄关"},"forbidden":["id"]}` · 来源 HTTP 义务 `house-renovation/house-lifecycle%23restore-plan/status`
- **待确认** `drawing_code`、`id`、`layout` 的界面展示要求尚未声明。

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d--2245cb5b9959876d32ed1d281d4d788708d9bba1cf75d35a0bb5ee931268ec1f"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#restore-plan`

- **故事步骤** `house-lifecycle` · `restore-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post`
- **入口资格** 从 `house-lifecycle#restore-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#delete-plan` · `house-lifecycle#restore-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#restore-plan-discover` 的当前版本
- **用例请求值** `drawing_code` = `"FP-WT18-R2"` · `layout` = `"两室一厅带玄关"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18-R2"` · `service-value` · `$["id"]` = `"thing.floor-plan-3"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/house-lifecycle%23restore-plan/etag` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23restore-plan/etag/house-lifecycle%23restore-plan-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23restore-plan/identity` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23restore-plan/if-match/house-lifecycle%23restore-plan-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23restore-plan/json-equal/%24%5B%22drawing_code%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23restore-plan/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23restore-plan/json-equal/%24%5B%22layout%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23restore-plan/link/self` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23restore-plan/location` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23restore-plan/schema` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23restore-plan/status`
- **客户端验收场景** `["interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d","read.context-design-bidding-7e3583888db4","house-lifecycle#restore-plan"]` · `story` `house-lifecycle` `#/steps/6` · `implementation` `route.create.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post` · `acceptance` `["read.context-design-bidding-7e3583888db4","house-lifecycle#restore-plan"]`
- **验收步骤** 提供 `drawing_code` → 提供 `layout` → 执行 `createThingFloorPlan` → 观察 `client-obligation-351a0b21ae01d82683aa4f7870c87932cca6778c11063fa3b480fdb0ff73e52f`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-351a0b21ae01d82683aa4f7870c87932cca6778c11063fa3b480fdb0ff73e52f` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingFloorPlan` · `real-client` · 预期 `{"fields":{"drawing_code":"FP-WT18-R2","layout":"两室一厅带玄关"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/house-lifecycle%23restore-plan/status`
- **待确认** `drawing_code`、`id`、`layout` 的界面展示要求尚未声明。

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d--e65b2c69f63cf6f0f328ee69b45febb77ef42b873aad2a644517dde2dfc9e954"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#restore-plan`

- **故事步骤** `house-lifecycle` · `restore-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post`
- **入口资格** 从 `house-lifecycle#restore-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#delete-plan` · `house-lifecycle#restore-plan-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#restore-plan-discover` 的当前版本
- **用例请求值** `drawing_code` = `"FP-WT18-R2"` · `layout` = `"两室一厅带玄关"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18-R2"` · `service-value` · `$["id"]` = `"thing.floor-plan-3"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller`
- **HTTP 义务** `read.context-property-242ba6dcf275/house-lifecycle%23restore-plan/etag` · `read.context-property-242ba6dcf275/house-lifecycle%23restore-plan/etag/house-lifecycle%23restore-plan-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23restore-plan/identity` · `read.context-property-242ba6dcf275/house-lifecycle%23restore-plan/if-match/house-lifecycle%23restore-plan-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23restore-plan/json-equal/%24%5B%22drawing_code%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23restore-plan/json-equal/%24%5B%22id%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23restore-plan/json-equal/%24%5B%22layout%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23restore-plan/link/self` · `read.context-property-242ba6dcf275/house-lifecycle%23restore-plan/location` · `read.context-property-242ba6dcf275/house-lifecycle%23restore-plan/schema` · `read.context-property-242ba6dcf275/house-lifecycle%23restore-plan/status`
- **客户端验收场景** `["interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d","read.context-property-242ba6dcf275","house-lifecycle#restore-plan"]` · `story` `house-lifecycle` `#/steps/6` · `implementation` `route.create.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post` · `acceptance` `["read.context-property-242ba6dcf275","house-lifecycle#restore-plan"]`
- **验收步骤** 提供 `drawing_code` → 提供 `layout` → 执行 `createThingFloorPlan` → 观察 `client-obligation-6b4176bbbb58443d3d5e6917f1975115b73385542618cdaa830e742002294670`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-6b4176bbbb58443d3d5e6917f1975115b73385542618cdaa830e742002294670` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingFloorPlan` · `real-client` · 预期 `{"fields":{"drawing_code":"FP-WT18-R2","layout":"两室一厅带玄关"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-property-242ba6dcf275/house-lifecycle%23restore-plan/status`
- **待确认** `drawing_code`、`id`、`layout` 的界面展示要求尚未声明。

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d--aba667c8c9a4b9c69c4293073e62600473e83fe8c259b488df1e7cbf6e1d842c"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#restore-plan`

- **故事步骤** `house-lifecycle` · `restore-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post`
- **入口资格** 从 `house-lifecycle#restore-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#delete-plan` · `house-lifecycle#restore-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#restore-plan-discover` 的当前版本
- **用例请求值** `drawing_code` = `"FP-WT18-R2"` · `layout` = `"两室一厅带玄关"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18-R2"` · `service-value` · `$["id"]` = `"thing.floor-plan-3"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller`
- **HTTP 义务** `read.context-renovation-7e3583888db4/house-lifecycle%23restore-plan/etag` · `read.context-renovation-7e3583888db4/house-lifecycle%23restore-plan/etag/house-lifecycle%23restore-plan-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23restore-plan/identity` · `read.context-renovation-7e3583888db4/house-lifecycle%23restore-plan/if-match/house-lifecycle%23restore-plan-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23restore-plan/json-equal/%24%5B%22drawing_code%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23restore-plan/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23restore-plan/json-equal/%24%5B%22layout%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23restore-plan/link/self` · `read.context-renovation-7e3583888db4/house-lifecycle%23restore-plan/location` · `read.context-renovation-7e3583888db4/house-lifecycle%23restore-plan/schema` · `read.context-renovation-7e3583888db4/house-lifecycle%23restore-plan/status`
- **客户端验收场景** `["interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d","read.context-renovation-7e3583888db4","house-lifecycle#restore-plan"]` · `story` `house-lifecycle` `#/steps/6` · `implementation` `route.create.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post` · `acceptance` `["read.context-renovation-7e3583888db4","house-lifecycle#restore-plan"]`
- **验收步骤** 提供 `drawing_code` → 提供 `layout` → 执行 `createThingFloorPlan` → 观察 `client-obligation-962350f0ad80e143698561a89907cdaa8ec4c45240535bb062df7c438b80c2bb`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-962350f0ad80e143698561a89907cdaa8ec4c45240535bb062df7c438b80c2bb` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingFloorPlan` · `real-client` · 预期 `{"fields":{"drawing_code":"FP-WT18-R2","layout":"两室一厅带玄关"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/house-lifecycle%23restore-plan/status`
- **待确认** `drawing_code`、`id`、`layout` 的界面展示要求尚未声明。

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8"></a>

### createThingFloorPlan

创建户型图

- **交互** `interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8`
- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#register-house` · `house-lifecycle#create-plan-discover`
- **关联任务** [`implementation-task-2b4254d7db23b936ab5c96f0338236c432f3af098eeaefb1167a8517def10b08`](tasks.md#implementation-task-2b4254d7db23b936ab5c96f0338236c432f3af098eeaefb1167a8517def10b08) · [`implementation-task-ef1c29702af350dc47db45e1bd8d6943a7f6d2964f128484692433dca1389496`](tasks.md#implementation-task-ef1c29702af350dc47db45e1bd8d6943a7f6d2964f128484692433dca1389496) · [`implementation-task-705d7c357cd127c2a0d33cc0e32ff616c0168169f0d86aa6f2a3d23ab682af68`](tasks.md#implementation-task-705d7c357cd127c2a0d33cc0e32ff616c0168169f0d86aa6f2a3d23ab682af68)
- **关联操作** `createThingFloorPlan`
- **来源** `story` `house-lifecycle` `#/steps/1` · `implementation` `route.create.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post` · `acceptance` `["house-lifecycle__domain__create-plan__request-preconditionFailed","house-lifecycle__domain__create-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__create-plan__request-preconditionFailed-missing","house-lifecycle__domain__create-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__domain__create-plan__state-duplicate-singleton","house-lifecycle__domain__create-plan__state-duplicate-singleton#reject"]` · `acceptance` `["house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]`
- **输入责任** `drawing_code` · `user` · `string` · 可写 · 必填
- **输入责任** `layout` · `user` · `string` · 可写 · 必填
- **输入责任** `notes` · `user` · `string` · 可写 · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.id` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.drawing_code` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.layout` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.notes` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **失败与恢复** `conflict` · `["house-lifecycle__domain__create-plan__request-preconditionFailed","house-lifecycle__domain__create-plan__request-preconditionFailed#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `conflict` · `["house-lifecycle__domain__create-plan__request-preconditionFailed-missing","house-lifecycle__domain__create-plan__request-preconditionFailed-missing#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `conflict` · `["house-lifecycle__domain__create-plan__state-duplicate-singleton","house-lifecycle__domain__create-plan__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作
- **失败与恢复** `authorization` · `["house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8--93c924dcf5176aed281d43bbf9f142db394dd97907e08429aec1be07a32303b8"></a>

#### `house-lifecycle` / `house-lifecycle#create-plan`

- **故事步骤** `house-lifecycle` · `create-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post`
- **入口资格** 从 `house-lifecycle#create-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#create-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#create-plan-discover` 的当前版本
- **用例请求值** `drawing_code` = `"FP-WT18"` · `layout` = `"两室一厅"` · `notes` = `"玄关待复核"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅"` · `caller` · `$["notes"]` = `"玄关待复核"` · `caller`
- **HTTP 义务** `house-lifecycle/house-lifecycle%23create-plan/etag` · `house-lifecycle/house-lifecycle%23create-plan/etag/house-lifecycle%23create-plan-discover` · `house-lifecycle/house-lifecycle%23create-plan/identity` · `house-lifecycle/house-lifecycle%23create-plan/if-match/house-lifecycle%23create-plan-discover` · `house-lifecycle/house-lifecycle%23create-plan/json-equal/%24%5B%22drawing_code%22%5D` · `house-lifecycle/house-lifecycle%23create-plan/json-equal/%24%5B%22id%22%5D` · `house-lifecycle/house-lifecycle%23create-plan/json-equal/%24%5B%22layout%22%5D` · `house-lifecycle/house-lifecycle%23create-plan/json-equal/%24%5B%22notes%22%5D` · `house-lifecycle/house-lifecycle%23create-plan/link/self` · `house-lifecycle/house-lifecycle%23create-plan/location` · `house-lifecycle/house-lifecycle%23create-plan/schema` · `house-lifecycle/house-lifecycle%23create-plan/status`
- **客户端验收场景** `["interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8","house-lifecycle","house-lifecycle#create-plan"]` · `story` `house-lifecycle` `#/steps/1` · `implementation` `route.create.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post` · `acceptance` `["house-lifecycle__domain__create-plan__request-preconditionFailed","house-lifecycle__domain__create-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__create-plan__request-preconditionFailed-missing","house-lifecycle__domain__create-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__domain__create-plan__state-duplicate-singleton","house-lifecycle__domain__create-plan__state-duplicate-singleton#reject"]` · `acceptance` `["house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["house-lifecycle","house-lifecycle#create-plan"]`
- **验收步骤** 提供 `drawing_code` → 提供 `layout` → 提供 `notes` → 执行 `createThingFloorPlan` → 观察 `client-obligation-43381c7dc149fdc1d06c1881a195d546cc803c87668691bab42e55b6fbf352d6`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-43381c7dc149fdc1d06c1881a195d546cc803c87668691bab42e55b6fbf352d6` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingFloorPlan` · `real-client` · 预期 `{"fields":{"drawing_code":"FP-WT18","layout":"两室一厅","notes":"玄关待复核"},"forbidden":["id"]}` · 来源 HTTP 义务 `house-lifecycle/house-lifecycle%23create-plan/status`
- **待确认** `drawing_code`、`id`、`layout`、`notes` 的界面展示要求尚未声明。

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8--e496dc35390b9c38bcb40b0abbd089b9add05cd653b926bc3f65cd35376aff61"></a>

#### `house-renovation` / `house-lifecycle#create-plan`

- **故事步骤** `house-lifecycle` · `create-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post`
- **入口资格** 从 `house-lifecycle#create-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#create-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#create-plan-discover` 的当前版本
- **用例请求值** `drawing_code` = `"FP-WT18"` · `layout` = `"两室一厅"` · `notes` = `"玄关待复核"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅"` · `caller` · `$["notes"]` = `"玄关待复核"` · `caller`
- **HTTP 义务** `house-renovation/house-lifecycle%23create-plan/etag` · `house-renovation/house-lifecycle%23create-plan/etag/house-lifecycle%23create-plan-discover` · `house-renovation/house-lifecycle%23create-plan/identity` · `house-renovation/house-lifecycle%23create-plan/if-match/house-lifecycle%23create-plan-discover` · `house-renovation/house-lifecycle%23create-plan/json-equal/%24%5B%22drawing_code%22%5D` · `house-renovation/house-lifecycle%23create-plan/json-equal/%24%5B%22id%22%5D` · `house-renovation/house-lifecycle%23create-plan/json-equal/%24%5B%22layout%22%5D` · `house-renovation/house-lifecycle%23create-plan/json-equal/%24%5B%22notes%22%5D` · `house-renovation/house-lifecycle%23create-plan/link/self` · `house-renovation/house-lifecycle%23create-plan/location` · `house-renovation/house-lifecycle%23create-plan/schema` · `house-renovation/house-lifecycle%23create-plan/status`
- **客户端验收场景** `["interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8","house-renovation","house-lifecycle#create-plan"]` · `story` `house-lifecycle` `#/steps/1` · `implementation` `route.create.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post` · `acceptance` `["house-lifecycle__domain__create-plan__request-preconditionFailed","house-lifecycle__domain__create-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__create-plan__request-preconditionFailed-missing","house-lifecycle__domain__create-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__domain__create-plan__state-duplicate-singleton","house-lifecycle__domain__create-plan__state-duplicate-singleton#reject"]` · `acceptance` `["house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["house-renovation","house-lifecycle#create-plan"]`
- **验收步骤** 提供 `drawing_code` → 提供 `layout` → 提供 `notes` → 执行 `createThingFloorPlan` → 观察 `client-obligation-c55a6a687cf8207b300cad1123bfbff3cfc19f7de285522cc445356b2ee442db`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-c55a6a687cf8207b300cad1123bfbff3cfc19f7de285522cc445356b2ee442db` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingFloorPlan` · `real-client` · 预期 `{"fields":{"drawing_code":"FP-WT18","layout":"两室一厅","notes":"玄关待复核"},"forbidden":["id"]}` · 来源 HTTP 义务 `house-renovation/house-lifecycle%23create-plan/status`
- **待确认** `drawing_code`、`id`、`layout`、`notes` 的界面展示要求尚未声明。

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8--720728252c8cfe0eb1548f0b0cf29996f2e42099d8a81d08fe3996af96ce2448"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#create-plan`

- **故事步骤** `house-lifecycle` · `create-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post`
- **入口资格** 从 `house-lifecycle#create-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#create-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#create-plan-discover` 的当前版本
- **用例请求值** `drawing_code` = `"FP-WT18"` · `layout` = `"两室一厅"` · `notes` = `"玄关待复核"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅"` · `caller` · `$["notes"]` = `"玄关待复核"` · `caller`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/house-lifecycle%23create-plan/etag` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23create-plan/etag/house-lifecycle%23create-plan-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23create-plan/identity` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23create-plan/if-match/house-lifecycle%23create-plan-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23create-plan/json-equal/%24%5B%22drawing_code%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23create-plan/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23create-plan/json-equal/%24%5B%22layout%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23create-plan/json-equal/%24%5B%22notes%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23create-plan/link/self` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23create-plan/location` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23create-plan/schema` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23create-plan/status`
- **客户端验收场景** `["interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8","read.context-design-bidding-7e3583888db4","house-lifecycle#create-plan"]` · `story` `house-lifecycle` `#/steps/1` · `implementation` `route.create.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post` · `acceptance` `["house-lifecycle__domain__create-plan__request-preconditionFailed","house-lifecycle__domain__create-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__create-plan__request-preconditionFailed-missing","house-lifecycle__domain__create-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__domain__create-plan__state-duplicate-singleton","house-lifecycle__domain__create-plan__state-duplicate-singleton#reject"]` · `acceptance` `["house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["read.context-design-bidding-7e3583888db4","house-lifecycle#create-plan"]`
- **验收步骤** 提供 `drawing_code` → 提供 `layout` → 提供 `notes` → 执行 `createThingFloorPlan` → 观察 `client-obligation-cce56b3f10f32dcd4381b3a0fc70ae9c7ac8537eaf48a82334dff7510fea4e56`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-cce56b3f10f32dcd4381b3a0fc70ae9c7ac8537eaf48a82334dff7510fea4e56` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingFloorPlan` · `real-client` · 预期 `{"fields":{"drawing_code":"FP-WT18","layout":"两室一厅","notes":"玄关待复核"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/house-lifecycle%23create-plan/status`
- **待确认** `drawing_code`、`id`、`layout`、`notes` 的界面展示要求尚未声明。

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8--dcf19f82f07e7b88c606a8bccd8e3410d59505978ac6202f5e4833e9cde18c79"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#create-plan`

- **故事步骤** `house-lifecycle` · `create-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post`
- **入口资格** 从 `house-lifecycle#create-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#create-plan-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#create-plan-discover` 的当前版本
- **用例请求值** `drawing_code` = `"FP-WT18"` · `layout` = `"两室一厅"` · `notes` = `"玄关待复核"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅"` · `caller` · `$["notes"]` = `"玄关待复核"` · `caller`
- **HTTP 义务** `read.context-property-242ba6dcf275/house-lifecycle%23create-plan/etag` · `read.context-property-242ba6dcf275/house-lifecycle%23create-plan/etag/house-lifecycle%23create-plan-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23create-plan/identity` · `read.context-property-242ba6dcf275/house-lifecycle%23create-plan/if-match/house-lifecycle%23create-plan-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23create-plan/json-equal/%24%5B%22drawing_code%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23create-plan/json-equal/%24%5B%22id%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23create-plan/json-equal/%24%5B%22layout%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23create-plan/json-equal/%24%5B%22notes%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23create-plan/link/self` · `read.context-property-242ba6dcf275/house-lifecycle%23create-plan/location` · `read.context-property-242ba6dcf275/house-lifecycle%23create-plan/schema` · `read.context-property-242ba6dcf275/house-lifecycle%23create-plan/status`
- **客户端验收场景** `["interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8","read.context-property-242ba6dcf275","house-lifecycle#create-plan"]` · `story` `house-lifecycle` `#/steps/1` · `implementation` `route.create.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post` · `acceptance` `["house-lifecycle__domain__create-plan__request-preconditionFailed","house-lifecycle__domain__create-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__create-plan__request-preconditionFailed-missing","house-lifecycle__domain__create-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__domain__create-plan__state-duplicate-singleton","house-lifecycle__domain__create-plan__state-duplicate-singleton#reject"]` · `acceptance` `["house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["read.context-property-242ba6dcf275","house-lifecycle#create-plan"]`
- **验收步骤** 提供 `drawing_code` → 提供 `layout` → 提供 `notes` → 执行 `createThingFloorPlan` → 观察 `client-obligation-e65b5179f497d0aa4f59b3335023940133e6be9c1e5b6338a4662d5135471a78`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-e65b5179f497d0aa4f59b3335023940133e6be9c1e5b6338a4662d5135471a78` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingFloorPlan` · `real-client` · 预期 `{"fields":{"drawing_code":"FP-WT18","layout":"两室一厅","notes":"玄关待复核"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-property-242ba6dcf275/house-lifecycle%23create-plan/status`
- **待确认** `drawing_code`、`id`、`layout`、`notes` 的界面展示要求尚未声明。

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8--691cbf8704781e7e7e7fbaeb632c3c66b3cac0cdc6ab5b33f96994bd93add2fa"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#create-plan`

- **故事步骤** `house-lifecycle` · `create-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post`
- **入口资格** 从 `house-lifecycle#create-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#create-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#create-plan-discover` 的当前版本
- **用例请求值** `drawing_code` = `"FP-WT18"` · `layout` = `"两室一厅"` · `notes` = `"玄关待复核"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅"` · `caller` · `$["notes"]` = `"玄关待复核"` · `caller`
- **HTTP 义务** `read.context-renovation-7e3583888db4/house-lifecycle%23create-plan/etag` · `read.context-renovation-7e3583888db4/house-lifecycle%23create-plan/etag/house-lifecycle%23create-plan-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23create-plan/identity` · `read.context-renovation-7e3583888db4/house-lifecycle%23create-plan/if-match/house-lifecycle%23create-plan-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23create-plan/json-equal/%24%5B%22drawing_code%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23create-plan/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23create-plan/json-equal/%24%5B%22layout%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23create-plan/json-equal/%24%5B%22notes%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23create-plan/link/self` · `read.context-renovation-7e3583888db4/house-lifecycle%23create-plan/location` · `read.context-renovation-7e3583888db4/house-lifecycle%23create-plan/schema` · `read.context-renovation-7e3583888db4/house-lifecycle%23create-plan/status`
- **客户端验收场景** `["interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8","read.context-renovation-7e3583888db4","house-lifecycle#create-plan"]` · `story` `house-lifecycle` `#/steps/1` · `implementation` `route.create.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/post` · `acceptance` `["house-lifecycle__domain__create-plan__request-preconditionFailed","house-lifecycle__domain__create-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__create-plan__request-preconditionFailed-missing","house-lifecycle__domain__create-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__domain__create-plan__state-duplicate-singleton","house-lifecycle__domain__create-plan__state-duplicate-singleton#reject"]` · `acceptance` `["house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__create-plan__route.create.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["read.context-renovation-7e3583888db4","house-lifecycle#create-plan"]`
- **验收步骤** 提供 `drawing_code` → 提供 `layout` → 提供 `notes` → 执行 `createThingFloorPlan` → 观察 `client-obligation-97624da7cfab4a590f905c202a3271a94e4ddac04a56aa9230fc274a227e7692`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-97624da7cfab4a590f905c202a3271a94e4ddac04a56aa9230fc274a227e7692` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingFloorPlan` · `real-client` · 预期 `{"fields":{"drawing_code":"FP-WT18","layout":"两室一厅","notes":"玄关待复核"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/house-lifecycle%23create-plan/status`
- **待确认** `drawing_code`、`id`、`layout`、`notes` 的界面展示要求尚未声明。

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626"></a>

## 创建房间

能力卡 [`cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626`](slices/cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626.json)

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65"></a>

### createThingRoom

创建房间

- **交互** `interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65`
- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#register-house` · `house-lifecycle#restore-plan` · `house-lifecycle#add-room-discover`
- **关联任务** [`implementation-task-1079a9a6301fd0e1b6b44116c4d4eda64d2d353d643c15c6aa6e9d8d18f838bb`](tasks.md#implementation-task-1079a9a6301fd0e1b6b44116c4d4eda64d2d353d643c15c6aa6e9d8d18f838bb) · [`implementation-task-0f1be957f5c06630c814c966dab1c25fc616f04197ee72935431f44b3c06d402`](tasks.md#implementation-task-0f1be957f5c06630c814c966dab1c25fc616f04197ee72935431f44b3c06d402) · [`implementation-task-70efb734d2c99ef5853cd75d53cc534658f7d154791d2d4ffae70b16bcb5a613`](tasks.md#implementation-task-70efb734d2c99ef5853cd75d53cc534658f7d154791d2d4ffae70b16bcb5a613)
- **关联操作** `createThingRoom`
- **来源** `story` `house-lifecycle` `#/steps/7` · `implementation` `route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms/post` · `acceptance` `["rule__rule.room-fits-house__oversized-room","rule__rule.room-fits-house__oversized-room#reject"]` · `acceptance` `["house-lifecycle__domain__add-room__request-preconditionFailed","house-lifecycle__domain__add-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__add-room__request-preconditionFailed-missing","house-lifecycle__domain__add-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]`
- **输入责任** `name` · `user` · `string` · 可写 · 必填
- **输入责任** `area_sqm` · `user` · `int` · 可写 · 必填
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.id` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.name` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.area_sqm` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **失败与恢复** `conflict` · `["rule__rule.room-fits-house__oversized-room","rule__rule.room-fits-house__oversized-room#reject"]` · rule.room-fits-house · 停止当前操作
- **失败与恢复** `conflict` · `["house-lifecycle__domain__add-room__request-preconditionFailed","house-lifecycle__domain__add-room__request-preconditionFailed#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `conflict` · `["house-lifecycle__domain__add-room__request-preconditionFailed-missing","house-lifecycle__domain__add-room__request-preconditionFailed-missing#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `authorization` · `["house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65--0ad3efeb42639d3c485a62bafc45b1d8b06d64eddc7fccb8a13f0b608d90e6e9"></a>

#### `house-lifecycle` / `house-lifecycle#add-room`

- **故事步骤** `house-lifecycle` · `add-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms` · `#/paths/~1houses~1%7BhouseId%7D~1rooms/post`
- **入口资格** 从 `house-lifecycle#add-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#restore-plan` · `house-lifecycle#add-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `24` · `name` = `"客厅"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `24` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"客厅"` · `caller`
- **HTTP 义务** `house-lifecycle/house-lifecycle%23add-room/etag` · `house-lifecycle/house-lifecycle%23add-room/etag/house-lifecycle%23add-room-discover` · `house-lifecycle/house-lifecycle%23add-room/identity` · `house-lifecycle/house-lifecycle%23add-room/if-match/house-lifecycle%23add-room-discover` · `house-lifecycle/house-lifecycle%23add-room/json-equal/%24%5B%22area_sqm%22%5D` · `house-lifecycle/house-lifecycle%23add-room/json-equal/%24%5B%22id%22%5D` · `house-lifecycle/house-lifecycle%23add-room/json-equal/%24%5B%22name%22%5D` · `house-lifecycle/house-lifecycle%23add-room/link/self` · `house-lifecycle/house-lifecycle%23add-room/location` · `house-lifecycle/house-lifecycle%23add-room/schema` · `house-lifecycle/house-lifecycle%23add-room/status`
- **客户端验收场景** `["interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65","house-lifecycle","house-lifecycle#add-room"]` · `story` `house-lifecycle` `#/steps/7` · `implementation` `route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms/post` · `acceptance` `["rule__rule.room-fits-house__oversized-room","rule__rule.room-fits-house__oversized-room#reject"]` · `acceptance` `["house-lifecycle__domain__add-room__request-preconditionFailed","house-lifecycle__domain__add-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__add-room__request-preconditionFailed-missing","house-lifecycle__domain__add-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["house-lifecycle","house-lifecycle#add-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `createThingRoom` → 观察 `client-obligation-89447f8cb1caf64f5b64e5a5f654ebdb34313c7e5aac5abefd68f8fef25f6547`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-89447f8cb1caf64f5b64e5a5f654ebdb34313c7e5aac5abefd68f8fef25f6547` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":24,"name":"客厅"},"forbidden":["id"]}` · 来源 HTTP 义务 `house-lifecycle/house-lifecycle%23add-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65--98f24f6e6cb38b79b6730d7d5b5ce591428578089ffaaa486cb5e83356f71424"></a>

#### `house-renovation` / `house-lifecycle#add-room`

- **故事步骤** `house-lifecycle` · `add-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms` · `#/paths/~1houses~1%7BhouseId%7D~1rooms/post`
- **入口资格** 从 `house-lifecycle#add-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#restore-plan` · `house-lifecycle#add-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `24` · `name` = `"客厅"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `24` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"客厅"` · `caller`
- **HTTP 义务** `house-renovation/house-lifecycle%23add-room/etag` · `house-renovation/house-lifecycle%23add-room/etag/house-lifecycle%23add-room-discover` · `house-renovation/house-lifecycle%23add-room/identity` · `house-renovation/house-lifecycle%23add-room/if-match/house-lifecycle%23add-room-discover` · `house-renovation/house-lifecycle%23add-room/json-equal/%24%5B%22area_sqm%22%5D` · `house-renovation/house-lifecycle%23add-room/json-equal/%24%5B%22id%22%5D` · `house-renovation/house-lifecycle%23add-room/json-equal/%24%5B%22name%22%5D` · `house-renovation/house-lifecycle%23add-room/link/self` · `house-renovation/house-lifecycle%23add-room/location` · `house-renovation/house-lifecycle%23add-room/schema` · `house-renovation/house-lifecycle%23add-room/status`
- **客户端验收场景** `["interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65","house-renovation","house-lifecycle#add-room"]` · `story` `house-lifecycle` `#/steps/7` · `implementation` `route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms/post` · `acceptance` `["rule__rule.room-fits-house__oversized-room","rule__rule.room-fits-house__oversized-room#reject"]` · `acceptance` `["house-lifecycle__domain__add-room__request-preconditionFailed","house-lifecycle__domain__add-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__add-room__request-preconditionFailed-missing","house-lifecycle__domain__add-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["house-renovation","house-lifecycle#add-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `createThingRoom` → 观察 `client-obligation-7e8549a4cd73cd390ca885cd2323b289bd249fc9cf1529a727f90e57d145f831`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-7e8549a4cd73cd390ca885cd2323b289bd249fc9cf1529a727f90e57d145f831` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":24,"name":"客厅"},"forbidden":["id"]}` · 来源 HTTP 义务 `house-renovation/house-lifecycle%23add-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65--765f3187184d24fba96647e5f30b88142c2312892af8d9db49a0014c0573c34b"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#add-room`

- **故事步骤** `house-lifecycle` · `add-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms` · `#/paths/~1houses~1%7BhouseId%7D~1rooms/post`
- **入口资格** 从 `house-lifecycle#add-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#restore-plan` · `house-lifecycle#add-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `24` · `name` = `"客厅"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `24` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"客厅"` · `caller`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-room/etag` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-room/etag/house-lifecycle%23add-room-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-room/identity` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-room/if-match/house-lifecycle%23add-room-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-room/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-room/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-room/json-equal/%24%5B%22name%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-room/link/self` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-room/location` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-room/schema` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-room/status`
- **客户端验收场景** `["interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65","read.context-design-bidding-7e3583888db4","house-lifecycle#add-room"]` · `story` `house-lifecycle` `#/steps/7` · `implementation` `route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms/post` · `acceptance` `["rule__rule.room-fits-house__oversized-room","rule__rule.room-fits-house__oversized-room#reject"]` · `acceptance` `["house-lifecycle__domain__add-room__request-preconditionFailed","house-lifecycle__domain__add-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__add-room__request-preconditionFailed-missing","house-lifecycle__domain__add-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["read.context-design-bidding-7e3583888db4","house-lifecycle#add-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `createThingRoom` → 观察 `client-obligation-c73a9aa532339eb7f073c52f711674b2af5e9fcd12bffe4fee977e9f7a980f38`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-c73a9aa532339eb7f073c52f711674b2af5e9fcd12bffe4fee977e9f7a980f38` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":24,"name":"客厅"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65--be1768f05002cc978d83d3fc0066d2eda031297115e05d50b7ed3039aab8355f"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#add-room`

- **故事步骤** `house-lifecycle` · `add-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms` · `#/paths/~1houses~1%7BhouseId%7D~1rooms/post`
- **入口资格** 从 `house-lifecycle#add-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#restore-plan` · `house-lifecycle#add-room-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `24` · `name` = `"客厅"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `24` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"客厅"` · `caller`
- **HTTP 义务** `read.context-property-242ba6dcf275/house-lifecycle%23add-room/etag` · `read.context-property-242ba6dcf275/house-lifecycle%23add-room/etag/house-lifecycle%23add-room-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23add-room/identity` · `read.context-property-242ba6dcf275/house-lifecycle%23add-room/if-match/house-lifecycle%23add-room-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23add-room/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23add-room/json-equal/%24%5B%22id%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23add-room/json-equal/%24%5B%22name%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23add-room/link/self` · `read.context-property-242ba6dcf275/house-lifecycle%23add-room/location` · `read.context-property-242ba6dcf275/house-lifecycle%23add-room/schema` · `read.context-property-242ba6dcf275/house-lifecycle%23add-room/status`
- **客户端验收场景** `["interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65","read.context-property-242ba6dcf275","house-lifecycle#add-room"]` · `story` `house-lifecycle` `#/steps/7` · `implementation` `route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms/post` · `acceptance` `["rule__rule.room-fits-house__oversized-room","rule__rule.room-fits-house__oversized-room#reject"]` · `acceptance` `["house-lifecycle__domain__add-room__request-preconditionFailed","house-lifecycle__domain__add-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__add-room__request-preconditionFailed-missing","house-lifecycle__domain__add-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["read.context-property-242ba6dcf275","house-lifecycle#add-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `createThingRoom` → 观察 `client-obligation-f21677f4e385202692a60695d153452b750e8592618d0c6dbe16850f5cfc22cb`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-f21677f4e385202692a60695d153452b750e8592618d0c6dbe16850f5cfc22cb` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":24,"name":"客厅"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-property-242ba6dcf275/house-lifecycle%23add-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65--707e056bebffb5f518dc590a4d31c7dc4b4d8be49803ac8b4ba3b9bf775c27d9"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#add-room`

- **故事步骤** `house-lifecycle` · `add-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms` · `#/paths/~1houses~1%7BhouseId%7D~1rooms/post`
- **入口资格** 从 `house-lifecycle#add-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#restore-plan` · `house-lifecycle#add-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `24` · `name` = `"客厅"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `24` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"客厅"` · `caller`
- **HTTP 义务** `read.context-renovation-7e3583888db4/house-lifecycle%23add-room/etag` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-room/etag/house-lifecycle%23add-room-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-room/identity` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-room/if-match/house-lifecycle%23add-room-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-room/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-room/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-room/json-equal/%24%5B%22name%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-room/link/self` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-room/location` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-room/schema` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-room/status`
- **客户端验收场景** `["interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65","read.context-renovation-7e3583888db4","house-lifecycle#add-room"]` · `story` `house-lifecycle` `#/steps/7` · `implementation` `route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms/post` · `acceptance` `["rule__rule.room-fits-house__oversized-room","rule__rule.room-fits-house__oversized-room#reject"]` · `acceptance` `["house-lifecycle__domain__add-room__request-preconditionFailed","house-lifecycle__domain__add-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__add-room__request-preconditionFailed-missing","house-lifecycle__domain__add-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__add-room__route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["read.context-renovation-7e3583888db4","house-lifecycle#add-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `createThingRoom` → 观察 `client-obligation-5b9e6430447fd2f493e1827bfcf7ea53f060dd4d06f88c6571cac8bdcf483a93`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-5b9e6430447fd2f493e1827bfcf7ea53f060dd4d06f88c6571cac8bdcf483a93` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":24,"name":"客厅"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/house-lifecycle%23add-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c"></a>

### createThingRoom

创建房间

- **交互** `interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c`
- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#register-house` · `house-lifecycle#verify-room` · `house-lifecycle#add-temp-room-discover`
- **关联任务** [`implementation-task-1079a9a6301fd0e1b6b44116c4d4eda64d2d353d643c15c6aa6e9d8d18f838bb`](tasks.md#implementation-task-1079a9a6301fd0e1b6b44116c4d4eda64d2d353d643c15c6aa6e9d8d18f838bb) · [`implementation-task-0f1be957f5c06630c814c966dab1c25fc616f04197ee72935431f44b3c06d402`](tasks.md#implementation-task-0f1be957f5c06630c814c966dab1c25fc616f04197ee72935431f44b3c06d402) · [`implementation-task-70efb734d2c99ef5853cd75d53cc534658f7d154791d2d4ffae70b16bcb5a613`](tasks.md#implementation-task-70efb734d2c99ef5853cd75d53cc534658f7d154791d2d4ffae70b16bcb5a613)
- **关联操作** `createThingRoom`
- **来源** `story` `house-lifecycle` `#/steps/11` · `implementation` `route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms/post`
- **输入责任** `name` · `user` · `string` · 可写 · 必填
- **输入责任** `area_sqm` · `user` · `int` · 可写 · 必填
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.id` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.name` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.area_sqm` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c--a0e55c9965f5932c8196fca64ec223776cf730b51683cf95582e77dea833916c"></a>

#### `house-lifecycle` / `house-lifecycle#add-temp-room`

- **故事步骤** `house-lifecycle` · `add-temp-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms` · `#/paths/~1houses~1%7BhouseId%7D~1rooms/post`
- **入口资格** 从 `house-lifecycle#add-temp-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#verify-room` · `house-lifecycle#add-temp-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-temp-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `4` · `name` = `"临时隔间"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `4` · `caller` · `$["id"]` = `"thing.room-5"` · `service-id` · `$["name"]` = `"临时隔间"` · `caller`
- **HTTP 义务** `house-lifecycle/house-lifecycle%23add-temp-room/etag` · `house-lifecycle/house-lifecycle%23add-temp-room/etag/house-lifecycle%23add-temp-room-discover` · `house-lifecycle/house-lifecycle%23add-temp-room/identity` · `house-lifecycle/house-lifecycle%23add-temp-room/if-match/house-lifecycle%23add-temp-room-discover` · `house-lifecycle/house-lifecycle%23add-temp-room/json-equal/%24%5B%22area_sqm%22%5D` · `house-lifecycle/house-lifecycle%23add-temp-room/json-equal/%24%5B%22id%22%5D` · `house-lifecycle/house-lifecycle%23add-temp-room/json-equal/%24%5B%22name%22%5D` · `house-lifecycle/house-lifecycle%23add-temp-room/link/self` · `house-lifecycle/house-lifecycle%23add-temp-room/location` · `house-lifecycle/house-lifecycle%23add-temp-room/schema` · `house-lifecycle/house-lifecycle%23add-temp-room/status`
- **客户端验收场景** `["interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c","house-lifecycle","house-lifecycle#add-temp-room"]` · `story` `house-lifecycle` `#/steps/11` · `implementation` `route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms/post` · `acceptance` `["house-lifecycle","house-lifecycle#add-temp-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `createThingRoom` → 观察 `client-obligation-16d1a7dda14eb4b58364a0ffcee99a206dec8b9bfc2ac590bda435ee2102f6c8`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-16d1a7dda14eb4b58364a0ffcee99a206dec8b9bfc2ac590bda435ee2102f6c8` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":4,"name":"临时隔间"},"forbidden":["id"]}` · 来源 HTTP 义务 `house-lifecycle/house-lifecycle%23add-temp-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c--c2a894abacf450d7c0f6108505747667036cd5f92ce39badc97af32bede737a7"></a>

#### `house-renovation` / `house-lifecycle#add-temp-room`

- **故事步骤** `house-lifecycle` · `add-temp-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms` · `#/paths/~1houses~1%7BhouseId%7D~1rooms/post`
- **入口资格** 从 `house-lifecycle#add-temp-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#verify-room` · `house-lifecycle#add-temp-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-temp-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `4` · `name` = `"临时隔间"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `4` · `caller` · `$["id"]` = `"thing.room-5"` · `service-id` · `$["name"]` = `"临时隔间"` · `caller`
- **HTTP 义务** `house-renovation/house-lifecycle%23add-temp-room/etag` · `house-renovation/house-lifecycle%23add-temp-room/etag/house-lifecycle%23add-temp-room-discover` · `house-renovation/house-lifecycle%23add-temp-room/identity` · `house-renovation/house-lifecycle%23add-temp-room/if-match/house-lifecycle%23add-temp-room-discover` · `house-renovation/house-lifecycle%23add-temp-room/json-equal/%24%5B%22area_sqm%22%5D` · `house-renovation/house-lifecycle%23add-temp-room/json-equal/%24%5B%22id%22%5D` · `house-renovation/house-lifecycle%23add-temp-room/json-equal/%24%5B%22name%22%5D` · `house-renovation/house-lifecycle%23add-temp-room/link/self` · `house-renovation/house-lifecycle%23add-temp-room/location` · `house-renovation/house-lifecycle%23add-temp-room/schema` · `house-renovation/house-lifecycle%23add-temp-room/status`
- **客户端验收场景** `["interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c","house-renovation","house-lifecycle#add-temp-room"]` · `story` `house-lifecycle` `#/steps/11` · `implementation` `route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms/post` · `acceptance` `["house-renovation","house-lifecycle#add-temp-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `createThingRoom` → 观察 `client-obligation-783d89c12823e73e4605564ae0e067a9490a9d308625f4ce84d504d5315967c2`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-783d89c12823e73e4605564ae0e067a9490a9d308625f4ce84d504d5315967c2` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":4,"name":"临时隔间"},"forbidden":["id"]}` · 来源 HTTP 义务 `house-renovation/house-lifecycle%23add-temp-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c--574eddb68ed058f9f502b6027b6750264d0d97269a6116e03041ce8b37f2eb2d"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#add-temp-room`

- **故事步骤** `house-lifecycle` · `add-temp-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms` · `#/paths/~1houses~1%7BhouseId%7D~1rooms/post`
- **入口资格** 从 `house-lifecycle#add-temp-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#verify-room` · `house-lifecycle#add-temp-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-temp-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `4` · `name` = `"临时隔间"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `4` · `caller` · `$["id"]` = `"thing.room-5"` · `service-id` · `$["name"]` = `"临时隔间"` · `caller`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-temp-room/etag` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-temp-room/etag/house-lifecycle%23add-temp-room-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-temp-room/identity` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-temp-room/if-match/house-lifecycle%23add-temp-room-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-temp-room/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-temp-room/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-temp-room/json-equal/%24%5B%22name%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-temp-room/link/self` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-temp-room/location` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-temp-room/schema` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-temp-room/status`
- **客户端验收场景** `["interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c","read.context-design-bidding-7e3583888db4","house-lifecycle#add-temp-room"]` · `story` `house-lifecycle` `#/steps/11` · `implementation` `route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms/post` · `acceptance` `["read.context-design-bidding-7e3583888db4","house-lifecycle#add-temp-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `createThingRoom` → 观察 `client-obligation-39ab15620a133ecb593d76977ea90d77c3c8f407402e4e2f4c6c5e3ad0e871a3`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-39ab15620a133ecb593d76977ea90d77c3c8f407402e4e2f4c6c5e3ad0e871a3` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":4,"name":"临时隔间"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/house-lifecycle%23add-temp-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c--5c9737756518189ac3c614fdea1f15726d6681250974ea2b0a95e900a6b40423"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#add-temp-room`

- **故事步骤** `house-lifecycle` · `add-temp-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms` · `#/paths/~1houses~1%7BhouseId%7D~1rooms/post`
- **入口资格** 从 `house-lifecycle#add-temp-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#verify-room` · `house-lifecycle#add-temp-room-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-temp-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `4` · `name` = `"临时隔间"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `4` · `caller` · `$["id"]` = `"thing.room-5"` · `service-id` · `$["name"]` = `"临时隔间"` · `caller`
- **HTTP 义务** `read.context-property-242ba6dcf275/house-lifecycle%23add-temp-room/etag` · `read.context-property-242ba6dcf275/house-lifecycle%23add-temp-room/etag/house-lifecycle%23add-temp-room-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23add-temp-room/identity` · `read.context-property-242ba6dcf275/house-lifecycle%23add-temp-room/if-match/house-lifecycle%23add-temp-room-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23add-temp-room/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23add-temp-room/json-equal/%24%5B%22id%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23add-temp-room/json-equal/%24%5B%22name%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23add-temp-room/link/self` · `read.context-property-242ba6dcf275/house-lifecycle%23add-temp-room/location` · `read.context-property-242ba6dcf275/house-lifecycle%23add-temp-room/schema` · `read.context-property-242ba6dcf275/house-lifecycle%23add-temp-room/status`
- **客户端验收场景** `["interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c","read.context-property-242ba6dcf275","house-lifecycle#add-temp-room"]` · `story` `house-lifecycle` `#/steps/11` · `implementation` `route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms/post` · `acceptance` `["read.context-property-242ba6dcf275","house-lifecycle#add-temp-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `createThingRoom` → 观察 `client-obligation-86c0fc917394f025f1a6b95c1fef9e84567cf6ffd21b0fd5aab490534d393809`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-86c0fc917394f025f1a6b95c1fef9e84567cf6ffd21b0fd5aab490534d393809` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":4,"name":"临时隔间"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-property-242ba6dcf275/house-lifecycle%23add-temp-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c--7ca76db67bb4078ea51e1e9c7d3d956dbea8aafcfbe3304d4d5cd153994bd162"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#add-temp-room`

- **故事步骤** `house-lifecycle` · `add-temp-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms` · `#/paths/~1houses~1%7BhouseId%7D~1rooms/post`
- **入口资格** 从 `house-lifecycle#add-temp-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#verify-room` · `house-lifecycle#add-temp-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-temp-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `4` · `name` = `"临时隔间"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `4` · `caller` · `$["id"]` = `"thing.room-5"` · `service-id` · `$["name"]` = `"临时隔间"` · `caller`
- **HTTP 义务** `read.context-renovation-7e3583888db4/house-lifecycle%23add-temp-room/etag` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-temp-room/etag/house-lifecycle%23add-temp-room-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-temp-room/identity` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-temp-room/if-match/house-lifecycle%23add-temp-room-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-temp-room/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-temp-room/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-temp-room/json-equal/%24%5B%22name%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-temp-room/link/self` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-temp-room/location` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-temp-room/schema` · `read.context-renovation-7e3583888db4/house-lifecycle%23add-temp-room/status`
- **客户端验收场景** `["interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c","read.context-renovation-7e3583888db4","house-lifecycle#add-temp-room"]` · `story` `house-lifecycle` `#/steps/11` · `implementation` `route.create.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms/post` · `acceptance` `["read.context-renovation-7e3583888db4","house-lifecycle#add-temp-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `createThingRoom` → 观察 `client-obligation-1494f148fafccc6fc6fef1e57256ac99058c6ec12e64ea7277b32f336ca6bc86`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-1494f148fafccc6fc6fef1e57256ac99058c6ec12e64ea7277b32f336ca6bc86` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `createThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":4,"name":"临时隔间"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/house-lifecycle%23add-temp-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc"></a>

## 创建房产

能力卡 [`cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc`](slices/cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc.json)

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc--interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd"></a>

### createThingHouse

创建房产

- **交互** `interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd`
- **角色** `727af65b-6e5e-4168-9cd0-51f1785a112e`
- **业务前置** `house-lifecycle#register-house-discover`
- **关联任务** [`implementation-task-3833c5a3d079469ae3898c63a47d7fc91adbb8337900d84c32ddd24496082141`](tasks.md#implementation-task-3833c5a3d079469ae3898c63a47d7fc91adbb8337900d84c32ddd24496082141) · [`implementation-task-2971b9fef501f77ed7aa8ba94aab6b9e0e88863d91eee01ed19c42d9857fcb72`](tasks.md#implementation-task-2971b9fef501f77ed7aa8ba94aab6b9e0e88863d91eee01ed19c42d9857fcb72) · [`implementation-task-694e7869442895fce49144339b469ed3996dac8e2445803b803f5d7a70e429ee`](tasks.md#implementation-task-694e7869442895fce49144339b469ed3996dac8e2445803b803f5d7a70e429ee)
- **关联操作** `createThingHouse`
- **来源** `story` `house-lifecycle` `#/steps/0` · `implementation` `route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259` `#/paths/~1houses/post` · `acceptance` `["house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated","house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated#check"]`
- **输入责任** `address` · `user` · `string` · 可写 · 必填
- **输入责任** `area_sqm` · `user` · `int` · 可写 · 必填
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `e7f04c45-be4b-419a-b5a8-cbdae9807259` · 来源 `service` · 详情读取 `route.read.e7f04c45-be4b-419a-b5a8-cbdae9807259`
- **结果** `accepted` · `e7f04c45-be4b-419a-b5a8-cbdae9807259.id` · 来源 `service` · 详情读取 `route.read.e7f04c45-be4b-419a-b5a8-cbdae9807259`
- **结果** `accepted` · `e7f04c45-be4b-419a-b5a8-cbdae9807259.address` · 来源 `service` · 详情读取 `route.read.e7f04c45-be4b-419a-b5a8-cbdae9807259`
- **结果** `accepted` · `e7f04c45-be4b-419a-b5a8-cbdae9807259.area_sqm` · 来源 `service` · 详情读取 `route.read.e7f04c45-be4b-419a-b5a8-cbdae9807259`
- **失败与恢复** `authorization` · `["house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated","house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc--interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd--e0c2de7b17b38ce4f580838f5f1042bf7d6a5c3dd3964bdca86efa3ddbae1d08"></a>

#### `house-lifecycle` / `house-lifecycle#register-house`

- **故事步骤** `house-lifecycle` · `register-house`
- **执行角色** `727af65b-6e5e-4168-9cd0-51f1785a112e`
- **入口操作** `createThingHouse` · `POST /houses` · `#/paths/~1houses/post`
- **入口资格** 从 `house-lifecycle#register-house-discover` 提供的当前关系 `ev:create-house` 进入
- **场景前置** `house-lifecycle#register-house-discover`
- **用例请求值** `address` = `"梧桐路 18 号"` · `area_sqm` = `92`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingHouse` · `GET /houses/{houseId}` · `#/paths/~1houses~1%7BhouseId%7D/get`
- **可读取的响应事实** `$["address"]` = `"梧桐路 18 号"` · `caller` · `$["area_sqm"]` = `92` · `caller` · `$["id"]` = `"thing.house-1"` · `service-id`
- **HTTP 义务** `house-lifecycle/house-lifecycle%23register-house/etag` · `house-lifecycle/house-lifecycle%23register-house/identity` · `house-lifecycle/house-lifecycle%23register-house/json-equal/%24%5B%22address%22%5D` · `house-lifecycle/house-lifecycle%23register-house/json-equal/%24%5B%22area_sqm%22%5D` · `house-lifecycle/house-lifecycle%23register-house/json-equal/%24%5B%22id%22%5D` · `house-lifecycle/house-lifecycle%23register-house/link/self` · `house-lifecycle/house-lifecycle%23register-house/location` · `house-lifecycle/house-lifecycle%23register-house/schema` · `house-lifecycle/house-lifecycle%23register-house/status`
- **客户端验收场景** `["interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd","house-lifecycle","house-lifecycle#register-house"]` · `story` `house-lifecycle` `#/steps/0` · `implementation` `route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259` `#/paths/~1houses/post` · `acceptance` `["house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated","house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated#check"]` · `acceptance` `["house-lifecycle","house-lifecycle#register-house"]`
- **验收步骤** 提供 `address` → 提供 `area_sqm` → 执行 `createThingHouse` → 观察 `client-obligation-8f91109fcfb0d7a792b5e441ee72d2dce35ce537de65d0b52d6eba9a82b9ce84`
- **停止条件** `e7f04c45-be4b-419a-b5a8-cbdae9807259`
- **客户端义务** `client-obligation-8f91109fcfb0d7a792b5e441ee72d2dce35ce537de65d0b52d6eba9a82b9ce84` · `727af65b-6e5e-4168-9cd0-51f1785a112e` · `after-action` · `request` · `createThingHouse` · `real-client` · 预期 `{"fields":{"address":"梧桐路 18 号","area_sqm":92},"forbidden":["id"]}` · 来源 HTTP 义务 `house-lifecycle/house-lifecycle%23register-house/status`
- **待确认** `address`、`area_sqm`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc--interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd--5cc6c05edc746d3bcf95810458f8b5b348cdee0881a64ce00e56908f41d24f7e"></a>

#### `house-renovation` / `house-lifecycle#register-house`

- **故事步骤** `house-lifecycle` · `register-house`
- **执行角色** `727af65b-6e5e-4168-9cd0-51f1785a112e`
- **入口操作** `createThingHouse` · `POST /houses` · `#/paths/~1houses/post`
- **入口资格** 从 `house-lifecycle#register-house-discover` 提供的当前关系 `ev:create-house` 进入
- **场景前置** `house-lifecycle#register-house-discover`
- **用例请求值** `address` = `"梧桐路 18 号"` · `area_sqm` = `92`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingHouse` · `GET /houses/{houseId}` · `#/paths/~1houses~1%7BhouseId%7D/get`
- **可读取的响应事实** `$["address"]` = `"梧桐路 18 号"` · `caller` · `$["area_sqm"]` = `92` · `caller` · `$["id"]` = `"house-wutong-18"` · `service-id`
- **HTTP 义务** `house-renovation/house-lifecycle%23register-house/etag` · `house-renovation/house-lifecycle%23register-house/identity` · `house-renovation/house-lifecycle%23register-house/json-equal/%24%5B%22address%22%5D` · `house-renovation/house-lifecycle%23register-house/json-equal/%24%5B%22area_sqm%22%5D` · `house-renovation/house-lifecycle%23register-house/json-equal/%24%5B%22id%22%5D` · `house-renovation/house-lifecycle%23register-house/link/self` · `house-renovation/house-lifecycle%23register-house/location` · `house-renovation/house-lifecycle%23register-house/schema` · `house-renovation/house-lifecycle%23register-house/status`
- **客户端验收场景** `["interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd","house-renovation","house-lifecycle#register-house"]` · `story` `house-lifecycle` `#/steps/0` · `implementation` `route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259` `#/paths/~1houses/post` · `acceptance` `["house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated","house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated#check"]` · `acceptance` `["house-renovation","house-lifecycle#register-house"]`
- **验收步骤** 提供 `address` → 提供 `area_sqm` → 执行 `createThingHouse` → 观察 `client-obligation-0d09f6f4649283e4ed97164e63c52cefe287aa8f7feb9d737f798ee3c1945617`
- **停止条件** `e7f04c45-be4b-419a-b5a8-cbdae9807259`
- **客户端义务** `client-obligation-0d09f6f4649283e4ed97164e63c52cefe287aa8f7feb9d737f798ee3c1945617` · `727af65b-6e5e-4168-9cd0-51f1785a112e` · `after-action` · `request` · `createThingHouse` · `real-client` · 预期 `{"fields":{"address":"梧桐路 18 号","area_sqm":92},"forbidden":["id"]}` · 来源 HTTP 义务 `house-renovation/house-lifecycle%23register-house/status`
- **待确认** `address`、`area_sqm`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc--interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd--cb947acdf381a87e2aec2a019c96e314977dea338ce7d08a4e267102bbc51400"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#register-house`

- **故事步骤** `house-lifecycle` · `register-house`
- **执行角色** `727af65b-6e5e-4168-9cd0-51f1785a112e`
- **入口操作** `createThingHouse` · `POST /houses` · `#/paths/~1houses/post`
- **入口资格** 从 `house-lifecycle#register-house-discover` 提供的当前关系 `ev:create-house` 进入
- **场景前置** `house-lifecycle#register-house-discover`
- **用例请求值** `address` = `"梧桐路 18 号"` · `area_sqm` = `92`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingHouse` · `GET /houses/{houseId}` · `#/paths/~1houses~1%7BhouseId%7D/get`
- **可读取的响应事实** `$["address"]` = `"梧桐路 18 号"` · `caller` · `$["area_sqm"]` = `92` · `caller` · `$["id"]` = `"house-wutong-18"` · `service-id`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/house-lifecycle%23register-house/etag` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23register-house/identity` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23register-house/json-equal/%24%5B%22address%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23register-house/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23register-house/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23register-house/link/self` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23register-house/location` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23register-house/schema` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23register-house/status`
- **客户端验收场景** `["interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd","read.context-design-bidding-7e3583888db4","house-lifecycle#register-house"]` · `story` `house-lifecycle` `#/steps/0` · `implementation` `route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259` `#/paths/~1houses/post` · `acceptance` `["house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated","house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated#check"]` · `acceptance` `["read.context-design-bidding-7e3583888db4","house-lifecycle#register-house"]`
- **验收步骤** 提供 `address` → 提供 `area_sqm` → 执行 `createThingHouse` → 观察 `client-obligation-e8e23deedaa894f37d2c842206067222937e5394279e6ef86bf7efe0b2ed7313`
- **停止条件** `e7f04c45-be4b-419a-b5a8-cbdae9807259`
- **客户端义务** `client-obligation-e8e23deedaa894f37d2c842206067222937e5394279e6ef86bf7efe0b2ed7313` · `727af65b-6e5e-4168-9cd0-51f1785a112e` · `after-action` · `request` · `createThingHouse` · `real-client` · 预期 `{"fields":{"address":"梧桐路 18 号","area_sqm":92},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/house-lifecycle%23register-house/status`
- **待确认** `address`、`area_sqm`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc--interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd--3ab903c3f8fb0d54530469bf7746f7a8f0a470c958737caba5bb7f7e4ac26c6e"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#register-house`

- **故事步骤** `house-lifecycle` · `register-house`
- **执行角色** `727af65b-6e5e-4168-9cd0-51f1785a112e`
- **入口操作** `createThingHouse` · `POST /houses` · `#/paths/~1houses/post`
- **入口资格** 从 `house-lifecycle#register-house-discover` 提供的当前关系 `ev:create-house` 进入
- **场景前置** `house-lifecycle#register-house-discover`
- **用例请求值** `address` = `"梧桐路 18 号"` · `area_sqm` = `92`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingHouse` · `GET /houses/{houseId}` · `#/paths/~1houses~1%7BhouseId%7D/get`
- **可读取的响应事实** `$["address"]` = `"梧桐路 18 号"` · `caller` · `$["area_sqm"]` = `92` · `caller` · `$["id"]` = `"thing.house-1"` · `service-id`
- **HTTP 义务** `read.context-property-242ba6dcf275/house-lifecycle%23register-house/etag` · `read.context-property-242ba6dcf275/house-lifecycle%23register-house/identity` · `read.context-property-242ba6dcf275/house-lifecycle%23register-house/json-equal/%24%5B%22address%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23register-house/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23register-house/json-equal/%24%5B%22id%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23register-house/link/self` · `read.context-property-242ba6dcf275/house-lifecycle%23register-house/location` · `read.context-property-242ba6dcf275/house-lifecycle%23register-house/schema` · `read.context-property-242ba6dcf275/house-lifecycle%23register-house/status`
- **客户端验收场景** `["interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd","read.context-property-242ba6dcf275","house-lifecycle#register-house"]` · `story` `house-lifecycle` `#/steps/0` · `implementation` `route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259` `#/paths/~1houses/post` · `acceptance` `["house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated","house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated#check"]` · `acceptance` `["read.context-property-242ba6dcf275","house-lifecycle#register-house"]`
- **验收步骤** 提供 `address` → 提供 `area_sqm` → 执行 `createThingHouse` → 观察 `client-obligation-c70caa602eedcc84a6c7fb805074646270ffa00d4c2efa6faa0125c2f15a3a1a`
- **停止条件** `e7f04c45-be4b-419a-b5a8-cbdae9807259`
- **客户端义务** `client-obligation-c70caa602eedcc84a6c7fb805074646270ffa00d4c2efa6faa0125c2f15a3a1a` · `727af65b-6e5e-4168-9cd0-51f1785a112e` · `after-action` · `request` · `createThingHouse` · `real-client` · 预期 `{"fields":{"address":"梧桐路 18 号","area_sqm":92},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-property-242ba6dcf275/house-lifecycle%23register-house/status`
- **待确认** `address`、`area_sqm`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc--interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd--3c2ff88a04e86e1d8e28fe8976751c2fc02face0c7604dfef3d2ff28ef367a43"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#register-house`

- **故事步骤** `house-lifecycle` · `register-house`
- **执行角色** `727af65b-6e5e-4168-9cd0-51f1785a112e`
- **入口操作** `createThingHouse` · `POST /houses` · `#/paths/~1houses/post`
- **入口资格** 从 `house-lifecycle#register-house-discover` 提供的当前关系 `ev:create-house` 进入
- **场景前置** `house-lifecycle#register-house-discover`
- **用例请求值** `address` = `"梧桐路 18 号"` · `area_sqm` = `92`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `readThingHouse` · `GET /houses/{houseId}` · `#/paths/~1houses~1%7BhouseId%7D/get`
- **可读取的响应事实** `$["address"]` = `"梧桐路 18 号"` · `caller` · `$["area_sqm"]` = `92` · `caller` · `$["id"]` = `"house-wutong-18"` · `service-id`
- **HTTP 义务** `read.context-renovation-7e3583888db4/house-lifecycle%23register-house/etag` · `read.context-renovation-7e3583888db4/house-lifecycle%23register-house/identity` · `read.context-renovation-7e3583888db4/house-lifecycle%23register-house/json-equal/%24%5B%22address%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23register-house/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23register-house/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23register-house/link/self` · `read.context-renovation-7e3583888db4/house-lifecycle%23register-house/location` · `read.context-renovation-7e3583888db4/house-lifecycle%23register-house/schema` · `read.context-renovation-7e3583888db4/house-lifecycle%23register-house/status`
- **客户端验收场景** `["interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd","read.context-renovation-7e3583888db4","house-lifecycle#register-house"]` · `story` `house-lifecycle` `#/steps/0` · `implementation` `route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259` `#/paths/~1houses/post` · `acceptance` `["house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated","house-lifecycle__http__register-house__route.create.e7f04c45-be4b-419a-b5a8-cbdae9807259__auth-unauthenticated#check"]` · `acceptance` `["read.context-renovation-7e3583888db4","house-lifecycle#register-house"]`
- **验收步骤** 提供 `address` → 提供 `area_sqm` → 执行 `createThingHouse` → 观察 `client-obligation-24878c6a05eafcdefbe63f4d3467d5c28b73eddb44ea161eb1a5347c136c8596`
- **停止条件** `e7f04c45-be4b-419a-b5a8-cbdae9807259`
- **客户端义务** `client-obligation-24878c6a05eafcdefbe63f4d3467d5c28b73eddb44ea161eb1a5347c136c8596` · `727af65b-6e5e-4168-9cd0-51f1785a112e` · `after-action` · `request` · `createThingHouse` · `real-client` · 预期 `{"fields":{"address":"梧桐路 18 号","area_sqm":92},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/house-lifecycle%23register-house/status`
- **待确认** `address`、`area_sqm`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc"></a>

## 删除户型图

能力卡 [`cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc`](slices/cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc.json)

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc--interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e"></a>

### deleteThingFloorPlan

删除户型图

- **交互** `interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e`
- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#create-plan` · `house-lifecycle#replace-plan` · `house-lifecycle#delete-plan-discover`
- **关联任务** [`implementation-task-22cc41ffcc332d3a102dda3d4ad769c774277f42c9f9a87619db6cec74b00491`](tasks.md#implementation-task-22cc41ffcc332d3a102dda3d4ad769c774277f42c9f9a87619db6cec74b00491) · [`implementation-task-8cea308582bafba7e6c27222a371a222d90768495eeb90ef4e6a7a468bb3e288`](tasks.md#implementation-task-8cea308582bafba7e6c27222a371a222d90768495eeb90ef4e6a7a468bb3e288) · [`implementation-task-e6133054e97449e71756cbadfdf93ae82c12fb283c49f2e8fd452c76be9694cc`](tasks.md#implementation-task-e6133054e97449e71756cbadfdf93ae82c12fb283c49f2e8fd452c76be9694cc)
- **关联操作** `deleteThingFloorPlan`
- **来源** `story` `house-lifecycle` `#/steps/5` · `implementation` `route.delete.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/delete` · `acceptance` `["house-lifecycle__domain__delete-plan__request-preconditionFailed","house-lifecycle__domain__delete-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__delete-plan__request-preconditionFailed-missing","house-lifecycle__domain__delete-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]`
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `drawing_code` · `service` · `string` · 禁填 · 选填 · service-value
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.id` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.drawing_code` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.layout` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.notes` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **失败与恢复** `conflict` · `["house-lifecycle__domain__delete-plan__request-preconditionFailed","house-lifecycle__domain__delete-plan__request-preconditionFailed#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `conflict` · `["house-lifecycle__domain__delete-plan__request-preconditionFailed-missing","house-lifecycle__domain__delete-plan__request-preconditionFailed-missing#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `authorization` · `["house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc--interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e--70f0e6765efa1639fd35e1d905b2ba55e70305d36e25c8612034c1be0d7f5a50"></a>

#### `house-lifecycle` / `house-lifecycle#delete-plan`

- **故事步骤** `house-lifecycle` · `delete-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingFloorPlan` · `DELETE /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/delete`
- **入口资格** 从 `house-lifecycle#delete-plan-discover` 提供的当前关系 `ev:delete-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#replace-plan` · `house-lifecycle#delete-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#delete-plan-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **HTTP 义务** `house-lifecycle/house-lifecycle%23delete-plan/etag` · `house-lifecycle/house-lifecycle%23delete-plan/etag/house-lifecycle%23delete-plan-discover` · `house-lifecycle/house-lifecycle%23delete-plan/if-match/house-lifecycle%23delete-plan-discover` · `house-lifecycle/house-lifecycle%23delete-plan/status`
- **客户端验收场景** `["interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e","house-lifecycle","house-lifecycle#delete-plan"]` · `story` `house-lifecycle` `#/steps/5` · `implementation` `route.delete.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/delete` · `acceptance` `["house-lifecycle__domain__delete-plan__request-preconditionFailed","house-lifecycle__domain__delete-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__delete-plan__request-preconditionFailed-missing","house-lifecycle__domain__delete-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["house-lifecycle","house-lifecycle#delete-plan"]`
- **验收步骤** 执行 `deleteThingFloorPlan` → 观察 `client-obligation-21370d049337c524c9dbaac317c17556931c37a42dbc0f5de6881e6fb6b0d90e`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-21370d049337c524c9dbaac317c17556931c37a42dbc0f5de6881e6fb6b0d90e` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `deleteThingFloorPlan` · `real-client` · 预期 `{"fields":{},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `house-lifecycle/house-lifecycle%23delete-plan/status`
- **待确认** 本场景未声明结果展示要求。

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc--interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e--8b4b804d7db39d2b0d413b1d848e44424883aaeb3fa51f9ce92c25f13bc20712"></a>

#### `house-renovation` / `house-lifecycle#delete-plan`

- **故事步骤** `house-lifecycle` · `delete-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingFloorPlan` · `DELETE /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/delete`
- **入口资格** 从 `house-lifecycle#delete-plan-discover` 提供的当前关系 `ev:delete-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#replace-plan` · `house-lifecycle#delete-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#delete-plan-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **HTTP 义务** `house-renovation/house-lifecycle%23delete-plan/etag` · `house-renovation/house-lifecycle%23delete-plan/etag/house-lifecycle%23delete-plan-discover` · `house-renovation/house-lifecycle%23delete-plan/if-match/house-lifecycle%23delete-plan-discover` · `house-renovation/house-lifecycle%23delete-plan/status`
- **客户端验收场景** `["interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e","house-renovation","house-lifecycle#delete-plan"]` · `story` `house-lifecycle` `#/steps/5` · `implementation` `route.delete.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/delete` · `acceptance` `["house-lifecycle__domain__delete-plan__request-preconditionFailed","house-lifecycle__domain__delete-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__delete-plan__request-preconditionFailed-missing","house-lifecycle__domain__delete-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["house-renovation","house-lifecycle#delete-plan"]`
- **验收步骤** 执行 `deleteThingFloorPlan` → 观察 `client-obligation-ef00923caac25c66d26fc029c15cd207f2d53caa9e1cd9975db1752ece68864f`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-ef00923caac25c66d26fc029c15cd207f2d53caa9e1cd9975db1752ece68864f` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `deleteThingFloorPlan` · `real-client` · 预期 `{"fields":{},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `house-renovation/house-lifecycle%23delete-plan/status`
- **待确认** 本场景未声明结果展示要求。

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc--interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e--dd6dd3ee9ea671c87ec9bc46bdb6298642ed79c54a0ed9b26d8b86681ecf5900"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#delete-plan`

- **故事步骤** `house-lifecycle` · `delete-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingFloorPlan` · `DELETE /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/delete`
- **入口资格** 从 `house-lifecycle#delete-plan-discover` 提供的当前关系 `ev:delete-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#replace-plan` · `house-lifecycle#delete-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#delete-plan-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/house-lifecycle%23delete-plan/etag` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23delete-plan/etag/house-lifecycle%23delete-plan-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23delete-plan/if-match/house-lifecycle%23delete-plan-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23delete-plan/status`
- **客户端验收场景** `["interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e","read.context-design-bidding-7e3583888db4","house-lifecycle#delete-plan"]` · `story` `house-lifecycle` `#/steps/5` · `implementation` `route.delete.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/delete` · `acceptance` `["house-lifecycle__domain__delete-plan__request-preconditionFailed","house-lifecycle__domain__delete-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__delete-plan__request-preconditionFailed-missing","house-lifecycle__domain__delete-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["read.context-design-bidding-7e3583888db4","house-lifecycle#delete-plan"]`
- **验收步骤** 执行 `deleteThingFloorPlan` → 观察 `client-obligation-ad1d3131fe375f16f1531e29263e2336d99d2b1e54530838a83afe0e699db623`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-ad1d3131fe375f16f1531e29263e2336d99d2b1e54530838a83afe0e699db623` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `deleteThingFloorPlan` · `real-client` · 预期 `{"fields":{},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/house-lifecycle%23delete-plan/status`
- **待确认** 本场景未声明结果展示要求。

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc--interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e--04826f35690c3330ecf839d2f59a77cf3a606996c647bf8de9b979c74f61dc72"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#delete-plan`

- **故事步骤** `house-lifecycle` · `delete-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingFloorPlan` · `DELETE /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/delete`
- **入口资格** 从 `house-lifecycle#delete-plan-discover` 提供的当前关系 `ev:delete-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#replace-plan` · `house-lifecycle#delete-plan-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#delete-plan-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **HTTP 义务** `read.context-property-242ba6dcf275/house-lifecycle%23delete-plan/etag` · `read.context-property-242ba6dcf275/house-lifecycle%23delete-plan/etag/house-lifecycle%23delete-plan-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23delete-plan/if-match/house-lifecycle%23delete-plan-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23delete-plan/status`
- **客户端验收场景** `["interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e","read.context-property-242ba6dcf275","house-lifecycle#delete-plan"]` · `story` `house-lifecycle` `#/steps/5` · `implementation` `route.delete.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/delete` · `acceptance` `["house-lifecycle__domain__delete-plan__request-preconditionFailed","house-lifecycle__domain__delete-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__delete-plan__request-preconditionFailed-missing","house-lifecycle__domain__delete-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["read.context-property-242ba6dcf275","house-lifecycle#delete-plan"]`
- **验收步骤** 执行 `deleteThingFloorPlan` → 观察 `client-obligation-32219b2e6b3253b6086aeedb784c81cf69325f6f589640fa58ee17fe7cd0acc3`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-32219b2e6b3253b6086aeedb784c81cf69325f6f589640fa58ee17fe7cd0acc3` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `deleteThingFloorPlan` · `real-client` · 预期 `{"fields":{},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `read.context-property-242ba6dcf275/house-lifecycle%23delete-plan/status`
- **待确认** 本场景未声明结果展示要求。

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc--interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e--a23f27fa493b2c17f32e2e323a98f8a6c52d57c2a3d3516052fe9948b97e86fc"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#delete-plan`

- **故事步骤** `house-lifecycle` · `delete-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingFloorPlan` · `DELETE /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/delete`
- **入口资格** 从 `house-lifecycle#delete-plan-discover` 提供的当前关系 `ev:delete-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#replace-plan` · `house-lifecycle#delete-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#delete-plan-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **HTTP 义务** `read.context-renovation-7e3583888db4/house-lifecycle%23delete-plan/etag` · `read.context-renovation-7e3583888db4/house-lifecycle%23delete-plan/etag/house-lifecycle%23delete-plan-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23delete-plan/if-match/house-lifecycle%23delete-plan-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23delete-plan/status`
- **客户端验收场景** `["interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e","read.context-renovation-7e3583888db4","house-lifecycle#delete-plan"]` · `story` `house-lifecycle` `#/steps/5` · `implementation` `route.delete.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/delete` · `acceptance` `["house-lifecycle__domain__delete-plan__request-preconditionFailed","house-lifecycle__domain__delete-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__delete-plan__request-preconditionFailed-missing","house-lifecycle__domain__delete-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__delete-plan__route.delete.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["read.context-renovation-7e3583888db4","house-lifecycle#delete-plan"]`
- **验收步骤** 执行 `deleteThingFloorPlan` → 观察 `client-obligation-3788ceeb4668e926536e2654ff7639162962c4f5d8285024b945237c8838ff94`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-3788ceeb4668e926536e2654ff7639162962c4f5d8285024b945237c8838ff94` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `deleteThingFloorPlan` · `real-client` · 预期 `{"fields":{},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/house-lifecycle%23delete-plan/status`
- **待确认** 本场景未声明结果展示要求。

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716"></a>

## 删除房间

能力卡 [`cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716`](slices/cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716.json)

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716--interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5"></a>

### deleteThingRoom

删除房间

- **交互** `interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5`
- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#add-temp-room` · `house-lifecycle#delete-room-discover`
- **关联任务** [`implementation-task-0128250e104e7709de5852535474e18b21caae69221e4e635eddba206275611f`](tasks.md#implementation-task-0128250e104e7709de5852535474e18b21caae69221e4e635eddba206275611f) · [`implementation-task-b5ed645b9b13e0dca105e51018eb738ab0b95d37933504a099c67c1857680553`](tasks.md#implementation-task-b5ed645b9b13e0dca105e51018eb738ab0b95d37933504a099c67c1857680553) · [`implementation-task-bdd527fad8bbb9df936275d2a63551ad274480b7070af5f7e5bc58d6d7ca214b`](tasks.md#implementation-task-bdd527fad8bbb9df936275d2a63551ad274480b7070af5f7e5bc58d6d7ca214b)
- **关联操作** `deleteThingRoom`
- **来源** `story` `house-lifecycle` `#/steps/12` · `implementation` `route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/delete` · `acceptance` `["house-lifecycle__domain__delete-room__request-preconditionFailed","house-lifecycle__domain__delete-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__delete-room__request-preconditionFailed-missing","house-lifecycle__domain__delete-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]`
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.id` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.name` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.area_sqm` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **失败与恢复** `conflict` · `["house-lifecycle__domain__delete-room__request-preconditionFailed","house-lifecycle__domain__delete-room__request-preconditionFailed#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `conflict` · `["house-lifecycle__domain__delete-room__request-preconditionFailed-missing","house-lifecycle__domain__delete-room__request-preconditionFailed-missing#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `authorization` · `["house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716--interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5--83b43b538ea0e536784c66fb38effef8c15faf8ec8c5a25a6da3be9e4c977bab"></a>

#### `house-lifecycle` / `house-lifecycle#delete-room`

- **故事步骤** `house-lifecycle` · `delete-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingRoom` · `DELETE /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/delete`
- **入口资格** 从 `house-lifecycle#delete-room-discover` 提供的当前关系 `ev:delete-room` 进入
- **场景前置** `house-lifecycle#add-temp-room` · `house-lifecycle#delete-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house` · `roomId` 来自 `domain_house-lifecycle#add-temp-room`
- **实例版本** 使用 `house-lifecycle#delete-room-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **HTTP 义务** `house-lifecycle/house-lifecycle%23delete-room/etag` · `house-lifecycle/house-lifecycle%23delete-room/etag/house-lifecycle%23delete-room-discover` · `house-lifecycle/house-lifecycle%23delete-room/if-match/house-lifecycle%23delete-room-discover` · `house-lifecycle/house-lifecycle%23delete-room/status`
- **客户端验收场景** `["interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5","house-lifecycle","house-lifecycle#delete-room"]` · `story` `house-lifecycle` `#/steps/12` · `implementation` `route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/delete` · `acceptance` `["house-lifecycle__domain__delete-room__request-preconditionFailed","house-lifecycle__domain__delete-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__delete-room__request-preconditionFailed-missing","house-lifecycle__domain__delete-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["house-lifecycle","house-lifecycle#delete-room"]`
- **验收步骤** 执行 `deleteThingRoom` → 观察 `client-obligation-7dcb124eb85b4dff7203b492e631c0edb9e3d0bfbfc96c470ac5fe7586349802`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-7dcb124eb85b4dff7203b492e631c0edb9e3d0bfbfc96c470ac5fe7586349802` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `deleteThingRoom` · `real-client` · 预期 `{"fields":{},"forbidden":["id"]}` · 来源 HTTP 义务 `house-lifecycle/house-lifecycle%23delete-room/status`
- **待确认** 本场景未声明结果展示要求。

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716--interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5--ae11d9aa0103ec42687a42248ef67b413d60008d0772fad5ae532466a5aba807"></a>

#### `house-renovation` / `house-lifecycle#delete-room`

- **故事步骤** `house-lifecycle` · `delete-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingRoom` · `DELETE /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/delete`
- **入口资格** 从 `house-lifecycle#delete-room-discover` 提供的当前关系 `ev:delete-room` 进入
- **场景前置** `house-lifecycle#add-temp-room` · `house-lifecycle#delete-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house` · `roomId` 来自 `domain_house-lifecycle#add-temp-room`
- **实例版本** 使用 `house-lifecycle#delete-room-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **HTTP 义务** `house-renovation/house-lifecycle%23delete-room/etag` · `house-renovation/house-lifecycle%23delete-room/etag/house-lifecycle%23delete-room-discover` · `house-renovation/house-lifecycle%23delete-room/if-match/house-lifecycle%23delete-room-discover` · `house-renovation/house-lifecycle%23delete-room/status`
- **客户端验收场景** `["interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5","house-renovation","house-lifecycle#delete-room"]` · `story` `house-lifecycle` `#/steps/12` · `implementation` `route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/delete` · `acceptance` `["house-lifecycle__domain__delete-room__request-preconditionFailed","house-lifecycle__domain__delete-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__delete-room__request-preconditionFailed-missing","house-lifecycle__domain__delete-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["house-renovation","house-lifecycle#delete-room"]`
- **验收步骤** 执行 `deleteThingRoom` → 观察 `client-obligation-e98d3d112eec5d5f60015480ec0fca9f2a64ec7b6cd7f9ab60d2896bb6134203`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-e98d3d112eec5d5f60015480ec0fca9f2a64ec7b6cd7f9ab60d2896bb6134203` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `deleteThingRoom` · `real-client` · 预期 `{"fields":{},"forbidden":["id"]}` · 来源 HTTP 义务 `house-renovation/house-lifecycle%23delete-room/status`
- **待确认** 本场景未声明结果展示要求。

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716--interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5--fe2f9745b1f2ced2aca946e93046d8afb36882de41f2faf6e14ea791eebdf70d"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#delete-room`

- **故事步骤** `house-lifecycle` · `delete-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingRoom` · `DELETE /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/delete`
- **入口资格** 从 `house-lifecycle#delete-room-discover` 提供的当前关系 `ev:delete-room` 进入
- **场景前置** `house-lifecycle#add-temp-room` · `house-lifecycle#delete-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house` · `roomId` 来自 `house-renovation_domain_house-lifecycle#add-temp-room`
- **实例版本** 使用 `house-lifecycle#delete-room-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/house-lifecycle%23delete-room/etag` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23delete-room/etag/house-lifecycle%23delete-room-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23delete-room/if-match/house-lifecycle%23delete-room-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23delete-room/status`
- **客户端验收场景** `["interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5","read.context-design-bidding-7e3583888db4","house-lifecycle#delete-room"]` · `story` `house-lifecycle` `#/steps/12` · `implementation` `route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/delete` · `acceptance` `["house-lifecycle__domain__delete-room__request-preconditionFailed","house-lifecycle__domain__delete-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__delete-room__request-preconditionFailed-missing","house-lifecycle__domain__delete-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["read.context-design-bidding-7e3583888db4","house-lifecycle#delete-room"]`
- **验收步骤** 执行 `deleteThingRoom` → 观察 `client-obligation-bf39ca0f0063dcad925a989dc6e658e5f67047d462a6c3d7bc48362f068f0839`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-bf39ca0f0063dcad925a989dc6e658e5f67047d462a6c3d7bc48362f068f0839` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `deleteThingRoom` · `real-client` · 预期 `{"fields":{},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/house-lifecycle%23delete-room/status`
- **待确认** 本场景未声明结果展示要求。

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716--interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5--08210f1b2178f9c153134745c0f71f8d2a152fa9767599eeb7dd60b11aee863a"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#delete-room`

- **故事步骤** `house-lifecycle` · `delete-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingRoom` · `DELETE /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/delete`
- **入口资格** 从 `house-lifecycle#delete-room-discover` 提供的当前关系 `ev:delete-room` 进入
- **场景前置** `house-lifecycle#add-temp-room` · `house-lifecycle#delete-room-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house` · `roomId` 来自 `house-lifecycle_domain_house-lifecycle#add-temp-room`
- **实例版本** 使用 `house-lifecycle#delete-room-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **HTTP 义务** `read.context-property-242ba6dcf275/house-lifecycle%23delete-room/etag` · `read.context-property-242ba6dcf275/house-lifecycle%23delete-room/etag/house-lifecycle%23delete-room-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23delete-room/if-match/house-lifecycle%23delete-room-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23delete-room/status`
- **客户端验收场景** `["interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5","read.context-property-242ba6dcf275","house-lifecycle#delete-room"]` · `story` `house-lifecycle` `#/steps/12` · `implementation` `route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/delete` · `acceptance` `["house-lifecycle__domain__delete-room__request-preconditionFailed","house-lifecycle__domain__delete-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__delete-room__request-preconditionFailed-missing","house-lifecycle__domain__delete-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["read.context-property-242ba6dcf275","house-lifecycle#delete-room"]`
- **验收步骤** 执行 `deleteThingRoom` → 观察 `client-obligation-187513f60c837505da2490944ba36e08ea9252db8f9b2285c18628566dd9f671`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-187513f60c837505da2490944ba36e08ea9252db8f9b2285c18628566dd9f671` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `deleteThingRoom` · `real-client` · 预期 `{"fields":{},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-property-242ba6dcf275/house-lifecycle%23delete-room/status`
- **待确认** 本场景未声明结果展示要求。

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716--interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5--c21c4422b4b3e219f1ec7b5d918e1054f5b2497bd6b407cf37727c9a1601c5e9"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#delete-room`

- **故事步骤** `house-lifecycle` · `delete-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingRoom` · `DELETE /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/delete`
- **入口资格** 从 `house-lifecycle#delete-room-discover` 提供的当前关系 `ev:delete-room` 进入
- **场景前置** `house-lifecycle#add-temp-room` · `house-lifecycle#delete-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house` · `roomId` 来自 `house-renovation_domain_house-lifecycle#add-temp-room`
- **实例版本** 使用 `house-lifecycle#delete-room-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **HTTP 义务** `read.context-renovation-7e3583888db4/house-lifecycle%23delete-room/etag` · `read.context-renovation-7e3583888db4/house-lifecycle%23delete-room/etag/house-lifecycle%23delete-room-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23delete-room/if-match/house-lifecycle%23delete-room-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23delete-room/status`
- **客户端验收场景** `["interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5","read.context-renovation-7e3583888db4","house-lifecycle#delete-room"]` · `story` `house-lifecycle` `#/steps/12` · `implementation` `route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/delete` · `acceptance` `["house-lifecycle__domain__delete-room__request-preconditionFailed","house-lifecycle__domain__delete-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__delete-room__request-preconditionFailed-missing","house-lifecycle__domain__delete-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__delete-room__route.delete.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["read.context-renovation-7e3583888db4","house-lifecycle#delete-room"]`
- **验收步骤** 执行 `deleteThingRoom` → 观察 `client-obligation-81d9bba1a0acd4313051b6d3020f0dd3caa21661f62802b4a47780ff646e49e5`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-81d9bba1a0acd4313051b6d3020f0dd3caa21661f62802b4a47780ff646e49e5` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `deleteThingRoom` · `real-client` · 预期 `{"fields":{},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/house-lifecycle%23delete-room/status`
- **待确认** 本场景未声明结果展示要求。

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99"></a>

## 发起装修设计需求书

能力卡 [`cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99`](slices/cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99.json)

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-0fa2b0660ed56432854216888ebb481c02fb45ee0147e7b18b593fc89023d680"></a>

### openRfpDesignBrief

招标业主从已登记的房产发出装修设计需求，邀请设计师出具方案。

- **交互** `interaction-0fa2b0660ed56432854216888ebb481c02fb45ee0147e7b18b593fc89023d680`
- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#read-house`
- **关联任务** [`implementation-task-c70ca74cfcd68143cc20d1ec78bdff32be00cd71440861e1a48a122dea4c37f6`](tasks.md#implementation-task-c70ca74cfcd68143cc20d1ec78bdff32be00cd71440861e1a48a122dea4c37f6) · [`implementation-task-afa425addb3ca95be5adcee5aa26494151ee1db206a7128e696a487c315411b1`](tasks.md#implementation-task-afa425addb3ca95be5adcee5aa26494151ee1db206a7128e696a487c315411b1) · [`implementation-task-9027384393f590de610b82264c20293a71a097e48d3d6b244bccdc0419fe3969`](tasks.md#implementation-task-9027384393f590de610b82264c20293a71a097e48d3d6b244bccdc0419fe3969)
- **关联操作** `openRfpDesignBrief`
- **来源** `story` `design-bidding` `#/steps/0` · `implementation` `route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post`
- **输入责任** `requirements` · `user` · `string` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `house_id` · `service` · `id` · 禁填 · 选填 · service-value
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-0fa2b0660ed56432854216888ebb481c02fb45ee0147e7b18b593fc89023d680--3d712a8a77a24a8e4550d232f5e062bd76d560f62fb16fb72c1e2b53070e9fa5"></a>

#### `renovation-delivery` / `design-bidding#open-brief`

- **故事步骤** `design-bidding` · `open-brief`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs` · `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `capture_1_0`
- **用例请求值** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `readRfpDesignBrief` · `GET /design-briefs/{briefId}` · `#/paths/~1design-briefs~1%7BbriefId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `derived` · `$["house_id"]` = `"house-wutong-18"` · `service-value` · `$["id"]` = `"home-renovation-open-brief"` · `service-id` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `caller` · `$["started_at"]` = `"2026-08-10T10:00:00Z"` · `service-time`
- **HTTP 义务** `renovation-delivery/design-bidding%23open-brief/identity` · `renovation-delivery/design-bidding%23open-brief/json-equal/%24%5B%22expired_at%22%5D` · `renovation-delivery/design-bidding%23open-brief/json-equal/%24%5B%22house_id%22%5D` · `renovation-delivery/design-bidding%23open-brief/json-equal/%24%5B%22id%22%5D` · `renovation-delivery/design-bidding%23open-brief/json-equal/%24%5B%22requirements%22%5D` · `renovation-delivery/design-bidding%23open-brief/json-equal/%24%5B%22started_at%22%5D` · `renovation-delivery/design-bidding%23open-brief/link/curies` · `renovation-delivery/design-bidding%23open-brief/link/ev%3Apropose-design-plan` · `renovation-delivery/design-bidding%23open-brief/link/ev%3Asubject` · `renovation-delivery/design-bidding%23open-brief/link/self` · `renovation-delivery/design-bidding%23open-brief/location` · `renovation-delivery/design-bidding%23open-brief/schema` · `renovation-delivery/design-bidding%23open-brief/status`
- **客户端验收场景** `["interaction-0fa2b0660ed56432854216888ebb481c02fb45ee0147e7b18b593fc89023d680","renovation-delivery","design-bidding#open-brief"]` · `story` `design-bidding` `#/steps/0` · `implementation` `route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post` · `acceptance` `["renovation-delivery","design-bidding#open-brief"]`
- **验收步骤** 提供 `requirements` → 执行 `openRfpDesignBrief` → 观察 `client-obligation-3f5f663c160c4e3d73b5f6860b6d93f0396a7979d2d449f5fd00ea007c08fdff`
- **停止条件** `31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **客户端义务** `client-obligation-3f5f663c160c4e3d73b5f6860b6d93f0396a7979d2d449f5fd00ea007c08fdff` · `d212e3e5-c592-4240-a91d-c130f871fb8e` · `after-action` · `request` · `openRfpDesignBrief` · `real-client` · 预期 `{"fields":{"requirements":"改善玄关收纳并保留两间卧室"},"forbidden":["expired_at","house_id","id","started_at"]}` · 来源 HTTP 义务 `renovation-delivery/design-bidding%23open-brief/status`
- **待确认** `expired_at`、`house_id`、`id`、`requirements`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-62597aa6c549aa3518ce04c811bfb1928dfa3ce84d2630be9f9724ffcfa8f048"></a>

### openRfpDesignBrief

招标业主从已登记的房产发出装修设计需求，邀请设计师出具方案。

- **交互** `interaction-62597aa6c549aa3518ce04c811bfb1928dfa3ce84d2630be9f9724ffcfa8f048`
- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#read-house`
- **关联任务** [`implementation-task-c70ca74cfcd68143cc20d1ec78bdff32be00cd71440861e1a48a122dea4c37f6`](tasks.md#implementation-task-c70ca74cfcd68143cc20d1ec78bdff32be00cd71440861e1a48a122dea4c37f6) · [`implementation-task-afa425addb3ca95be5adcee5aa26494151ee1db206a7128e696a487c315411b1`](tasks.md#implementation-task-afa425addb3ca95be5adcee5aa26494151ee1db206a7128e696a487c315411b1) · [`implementation-task-9027384393f590de610b82264c20293a71a097e48d3d6b244bccdc0419fe3969`](tasks.md#implementation-task-9027384393f590de610b82264c20293a71a097e48d3d6b244bccdc0419fe3969)
- **关联操作** `openRfpDesignBrief`
- **来源** `story` `design-bidding` `#/steps/0` · `implementation` `route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post` · `acceptance` `["design-bidding__http__open-brief__route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b__auth-unauthenticated","design-bidding__http__open-brief__route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b__auth-unauthenticated#check"]` · `acceptance` `["design-bidding__neg__open-brief__input-missing-required-requirements","design-bidding__neg__open-brief__input-missing-required-requirements#reject"]`
- **输入责任** `requirements` · `user` · `string` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `house_id` · `service` · `id` · 禁填 · 选填 · service-value
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **失败与恢复** `authorization` · `["design-bidding__http__open-brief__route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b__auth-unauthenticated","design-bidding__http__open-brief__route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["design-bidding__neg__open-brief__input-missing-required-requirements","design-bidding__neg__open-brief__input-missing-required-requirements#reject"]` · input.missing\_required · 字段 `/requirements` · 停止当前操作

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-62597aa6c549aa3518ce04c811bfb1928dfa3ce84d2630be9f9724ffcfa8f048--7397a57b5ff738acafc03d9c6e14d59bc9b97be49a97b9b11a31e3708b1b051e"></a>

#### `design-bidding` / `design-bidding#open-brief`

- **故事步骤** `design-bidding` · `open-brief`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs` · `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `capture_1_0`
- **用例请求值** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `readRfpDesignBrief` · `GET /design-briefs/{briefId}` · `#/paths/~1design-briefs~1%7BbriefId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `derived` · `$["house_id"]` = `"house-wutong-18"` · `service-value` · `$["id"]` = `"home-renovation-open-brief"` · `service-id` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `caller` · `$["started_at"]` = `"2026-08-10T10:00:00Z"` · `service-time`
- **HTTP 义务** `design-bidding/design-bidding%23open-brief/identity` · `design-bidding/design-bidding%23open-brief/json-equal/%24%5B%22expired_at%22%5D` · `design-bidding/design-bidding%23open-brief/json-equal/%24%5B%22house_id%22%5D` · `design-bidding/design-bidding%23open-brief/json-equal/%24%5B%22id%22%5D` · `design-bidding/design-bidding%23open-brief/json-equal/%24%5B%22requirements%22%5D` · `design-bidding/design-bidding%23open-brief/json-equal/%24%5B%22started_at%22%5D` · `design-bidding/design-bidding%23open-brief/link/curies` · `design-bidding/design-bidding%23open-brief/link/ev%3Apropose-design-plan` · `design-bidding/design-bidding%23open-brief/link/ev%3Asubject` · `design-bidding/design-bidding%23open-brief/link/self` · `design-bidding/design-bidding%23open-brief/location` · `design-bidding/design-bidding%23open-brief/schema` · `design-bidding/design-bidding%23open-brief/status`
- **客户端验收场景** `["interaction-62597aa6c549aa3518ce04c811bfb1928dfa3ce84d2630be9f9724ffcfa8f048","design-bidding","design-bidding#open-brief"]` · `story` `design-bidding` `#/steps/0` · `implementation` `route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post` · `acceptance` `["design-bidding__http__open-brief__route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b__auth-unauthenticated","design-bidding__http__open-brief__route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b__auth-unauthenticated#check"]` · `acceptance` `["design-bidding__neg__open-brief__input-missing-required-requirements","design-bidding__neg__open-brief__input-missing-required-requirements#reject"]` · `acceptance` `["design-bidding","design-bidding#open-brief"]`
- **验收步骤** 提供 `requirements` → 执行 `openRfpDesignBrief` → 观察 `client-obligation-bf36322c2cb85c8f748ff3371aefddc8a880b2cf1147e8aef4eebf0891745ad6`
- **停止条件** `31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **客户端义务** `client-obligation-bf36322c2cb85c8f748ff3371aefddc8a880b2cf1147e8aef4eebf0891745ad6` · `d212e3e5-c592-4240-a91d-c130f871fb8e` · `after-action` · `request` · `openRfpDesignBrief` · `real-client` · 预期 `{"fields":{"requirements":"改善玄关收纳并保留两间卧室"},"forbidden":["expired_at","house_id","id","started_at"]}` · 来源 HTTP 义务 `design-bidding/design-bidding%23open-brief/status`
- **待确认** `expired_at`、`house_id`、`id`、`requirements`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-62597aa6c549aa3518ce04c811bfb1928dfa3ce84d2630be9f9724ffcfa8f048--32d1b787861a4ab6be9a4479a148189fed9851aa037c0bd3be80509a49337000"></a>

#### `read.context-design-bidding-6bfc27a58807` / `design-bidding#open-brief`

- **故事步骤** `design-bidding` · `open-brief`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs` · `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `design-bidding_capture_1_0`
- **用例请求值** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `readRfpDesignBrief` · `GET /design-briefs/{briefId}` · `#/paths/~1design-briefs~1%7BbriefId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `derived` · `$["house_id"]` = `"house-wutong-18"` · `service-value` · `$["id"]` = `"home-renovation-open-brief"` · `service-id` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `caller` · `$["started_at"]` = `"2026-08-10T10:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/identity` · `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/json-equal/%24%5B%22expired_at%22%5D` · `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/json-equal/%24%5B%22house_id%22%5D` · `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/json-equal/%24%5B%22requirements%22%5D` · `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/json-equal/%24%5B%22started_at%22%5D` · `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/link/curies` · `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/link/ev%3Apropose-design-plan` · `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/link/ev%3Asubject` · `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/link/self` · `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/location` · `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/schema` · `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/status`
- **客户端验收场景** `["interaction-62597aa6c549aa3518ce04c811bfb1928dfa3ce84d2630be9f9724ffcfa8f048","read.context-design-bidding-6bfc27a58807","design-bidding#open-brief"]` · `story` `design-bidding` `#/steps/0` · `implementation` `route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post` · `acceptance` `["design-bidding__http__open-brief__route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b__auth-unauthenticated","design-bidding__http__open-brief__route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b__auth-unauthenticated#check"]` · `acceptance` `["design-bidding__neg__open-brief__input-missing-required-requirements","design-bidding__neg__open-brief__input-missing-required-requirements#reject"]` · `acceptance` `["read.context-design-bidding-6bfc27a58807","design-bidding#open-brief"]`
- **验收步骤** 提供 `requirements` → 执行 `openRfpDesignBrief` → 观察 `client-obligation-5b1663bcfc1437f6d05cc18c26fe63779160cb204dc66eb9bca35f4d8e8e8a4e`
- **停止条件** `31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **客户端义务** `client-obligation-5b1663bcfc1437f6d05cc18c26fe63779160cb204dc66eb9bca35f4d8e8e8a4e` · `d212e3e5-c592-4240-a91d-c130f871fb8e` · `after-action` · `request` · `openRfpDesignBrief` · `real-client` · 预期 `{"fields":{"requirements":"改善玄关收纳并保留两间卧室"},"forbidden":["expired_at","house_id","id","started_at"]}` · 来源 HTTP 义务 `read.context-design-bidding-6bfc27a58807/design-bidding%23open-brief/status`
- **待确认** `expired_at`、`house_id`、`id`、`requirements`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-62597aa6c549aa3518ce04c811bfb1928dfa3ce84d2630be9f9724ffcfa8f048--a83cd0dcd24212dc074f61838ad70192f4c8ab90bf84b95e9457f11a3c6d8a6b"></a>

#### `read.context-property-6bfc27a58807` / `design-bidding#open-brief`

- **故事步骤** `design-bidding` · `open-brief`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs` · `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `design-bidding_capture_1_0`
- **用例请求值** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `readRfpDesignBrief` · `GET /design-briefs/{briefId}` · `#/paths/~1design-briefs~1%7BbriefId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `derived` · `$["house_id"]` = `"house-wutong-18"` · `service-value` · `$["id"]` = `"home-renovation-open-brief"` · `service-id` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `caller` · `$["started_at"]` = `"2026-08-10T10:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-property-6bfc27a58807/design-bidding%23open-brief/identity` · `read.context-property-6bfc27a58807/design-bidding%23open-brief/json-equal/%24%5B%22expired_at%22%5D` · `read.context-property-6bfc27a58807/design-bidding%23open-brief/json-equal/%24%5B%22house_id%22%5D` · `read.context-property-6bfc27a58807/design-bidding%23open-brief/json-equal/%24%5B%22id%22%5D` · `read.context-property-6bfc27a58807/design-bidding%23open-brief/json-equal/%24%5B%22requirements%22%5D` · `read.context-property-6bfc27a58807/design-bidding%23open-brief/json-equal/%24%5B%22started_at%22%5D` · `read.context-property-6bfc27a58807/design-bidding%23open-brief/link/curies` · `read.context-property-6bfc27a58807/design-bidding%23open-brief/link/ev%3Apropose-design-plan` · `read.context-property-6bfc27a58807/design-bidding%23open-brief/link/ev%3Asubject` · `read.context-property-6bfc27a58807/design-bidding%23open-brief/link/self` · `read.context-property-6bfc27a58807/design-bidding%23open-brief/location` · `read.context-property-6bfc27a58807/design-bidding%23open-brief/schema` · `read.context-property-6bfc27a58807/design-bidding%23open-brief/status`
- **客户端验收场景** `["interaction-62597aa6c549aa3518ce04c811bfb1928dfa3ce84d2630be9f9724ffcfa8f048","read.context-property-6bfc27a58807","design-bidding#open-brief"]` · `story` `design-bidding` `#/steps/0` · `implementation` `route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post` · `acceptance` `["design-bidding__http__open-brief__route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b__auth-unauthenticated","design-bidding__http__open-brief__route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b__auth-unauthenticated#check"]` · `acceptance` `["design-bidding__neg__open-brief__input-missing-required-requirements","design-bidding__neg__open-brief__input-missing-required-requirements#reject"]` · `acceptance` `["read.context-property-6bfc27a58807","design-bidding#open-brief"]`
- **验收步骤** 提供 `requirements` → 执行 `openRfpDesignBrief` → 观察 `client-obligation-54964d398c6b054673153b1a60a87a8ad4fe9b5d98aee87e13be1a7fb615e128`
- **停止条件** `31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **客户端义务** `client-obligation-54964d398c6b054673153b1a60a87a8ad4fe9b5d98aee87e13be1a7fb615e128` · `d212e3e5-c592-4240-a91d-c130f871fb8e` · `after-action` · `request` · `openRfpDesignBrief` · `real-client` · 预期 `{"fields":{"requirements":"改善玄关收纳并保留两间卧室"},"forbidden":["expired_at","house_id","id","started_at"]}` · 来源 HTTP 义务 `read.context-property-6bfc27a58807/design-bidding%23open-brief/status`
- **待确认** `expired_at`、`house_id`、`id`、`requirements`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-72a0fcf4a52f6ca7767870c085d381f4c8bb522da0ff48217253904638dbea3f"></a>

### openRfpDesignBrief

招标业主从已登记的房产发出装修设计需求，邀请设计师出具方案。

- **交互** `interaction-72a0fcf4a52f6ca7767870c085d381f4c8bb522da0ff48217253904638dbea3f`
- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#read-house`
- **关联任务** [`implementation-task-c70ca74cfcd68143cc20d1ec78bdff32be00cd71440861e1a48a122dea4c37f6`](tasks.md#implementation-task-c70ca74cfcd68143cc20d1ec78bdff32be00cd71440861e1a48a122dea4c37f6) · [`implementation-task-afa425addb3ca95be5adcee5aa26494151ee1db206a7128e696a487c315411b1`](tasks.md#implementation-task-afa425addb3ca95be5adcee5aa26494151ee1db206a7128e696a487c315411b1) · [`implementation-task-9027384393f590de610b82264c20293a71a097e48d3d6b244bccdc0419fe3969`](tasks.md#implementation-task-9027384393f590de610b82264c20293a71a097e48d3d6b244bccdc0419fe3969)
- **关联操作** `openRfpDesignBrief`
- **来源** `story` `design-bidding` `#/steps/0` · `implementation` `route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post`
- **输入责任** `requirements` · `user` · `string` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `house_id` · `service` · `id` · 禁填 · 选填 · service-value
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **结果** `accepted` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements` · 来源 `service` · 详情读取 `route.read.31794ba9-f806-4d62-a5c6-cb542fdccc3b`

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-72a0fcf4a52f6ca7767870c085d381f4c8bb522da0ff48217253904638dbea3f--e34eb5979fedf32ba07badafde5899d5d0217486a3bbe771a2e993d311117c6d"></a>

#### `house-renovation` / `design-bidding#open-brief`

- **故事步骤** `design-bidding` · `open-brief`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs` · `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `capture_1_0`
- **用例请求值** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `readRfpDesignBrief` · `GET /design-briefs/{briefId}` · `#/paths/~1design-briefs~1%7BbriefId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `derived` · `$["house_id"]` = `"house-wutong-18"` · `service-value` · `$["id"]` = `"home-renovation-open-brief"` · `service-id` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `caller` · `$["started_at"]` = `"2026-08-10T10:00:00Z"` · `service-time`
- **HTTP 义务** `house-renovation/design-bidding%23open-brief/identity` · `house-renovation/design-bidding%23open-brief/json-equal/%24%5B%22expired_at%22%5D` · `house-renovation/design-bidding%23open-brief/json-equal/%24%5B%22house_id%22%5D` · `house-renovation/design-bidding%23open-brief/json-equal/%24%5B%22id%22%5D` · `house-renovation/design-bidding%23open-brief/json-equal/%24%5B%22requirements%22%5D` · `house-renovation/design-bidding%23open-brief/json-equal/%24%5B%22started_at%22%5D` · `house-renovation/design-bidding%23open-brief/link/curies` · `house-renovation/design-bidding%23open-brief/link/ev%3Apropose-design-plan` · `house-renovation/design-bidding%23open-brief/link/ev%3Asubject` · `house-renovation/design-bidding%23open-brief/link/self` · `house-renovation/design-bidding%23open-brief/location` · `house-renovation/design-bidding%23open-brief/schema` · `house-renovation/design-bidding%23open-brief/status`
- **客户端验收场景** `["interaction-72a0fcf4a52f6ca7767870c085d381f4c8bb522da0ff48217253904638dbea3f","house-renovation","design-bidding#open-brief"]` · `story` `design-bidding` `#/steps/0` · `implementation` `route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post` · `acceptance` `["house-renovation","design-bidding#open-brief"]`
- **验收步骤** 提供 `requirements` → 执行 `openRfpDesignBrief` → 观察 `client-obligation-6aa5640380a3316e91f85fa104c6a1d0d17d48710cf379409853d3dde07521d4`
- **停止条件** `31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **客户端义务** `client-obligation-6aa5640380a3316e91f85fa104c6a1d0d17d48710cf379409853d3dde07521d4` · `d212e3e5-c592-4240-a91d-c130f871fb8e` · `after-action` · `request` · `openRfpDesignBrief` · `real-client` · 预期 `{"fields":{"requirements":"改善玄关收纳并保留两间卧室"},"forbidden":["expired_at","house_id","id","started_at"]}` · 来源 HTTP 义务 `house-renovation/design-bidding%23open-brief/status`
- **待确认** `expired_at`、`house_id`、`id`、`requirements`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-72a0fcf4a52f6ca7767870c085d381f4c8bb522da0ff48217253904638dbea3f--82d969f95933a355f5b52a9daa7517526057131a3e2ff7a0036ea5a5fe57eeda"></a>

#### `read.context-design-bidding-7e3583888db4` / `design-bidding#open-brief`

- **故事步骤** `design-bidding` · `open-brief`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs` · `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `house-renovation_capture_1_0`
- **用例请求值** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `readRfpDesignBrief` · `GET /design-briefs/{briefId}` · `#/paths/~1design-briefs~1%7BbriefId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `derived` · `$["house_id"]` = `"house-wutong-18"` · `service-value` · `$["id"]` = `"home-renovation-open-brief"` · `service-id` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `caller` · `$["started_at"]` = `"2026-08-10T10:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/identity` · `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/json-equal/%24%5B%22expired_at%22%5D` · `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/json-equal/%24%5B%22house_id%22%5D` · `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/json-equal/%24%5B%22requirements%22%5D` · `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/json-equal/%24%5B%22started_at%22%5D` · `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/link/curies` · `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/link/ev%3Apropose-design-plan` · `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/link/ev%3Asubject` · `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/link/self` · `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/location` · `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/schema` · `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/status`
- **客户端验收场景** `["interaction-72a0fcf4a52f6ca7767870c085d381f4c8bb522da0ff48217253904638dbea3f","read.context-design-bidding-7e3583888db4","design-bidding#open-brief"]` · `story` `design-bidding` `#/steps/0` · `implementation` `route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post` · `acceptance` `["read.context-design-bidding-7e3583888db4","design-bidding#open-brief"]`
- **验收步骤** 提供 `requirements` → 执行 `openRfpDesignBrief` → 观察 `client-obligation-07474a00f5b12f4d1b223cbd984bb4f23b63dc32ae0edae127f65570aa60e9e2`
- **停止条件** `31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **客户端义务** `client-obligation-07474a00f5b12f4d1b223cbd984bb4f23b63dc32ae0edae127f65570aa60e9e2` · `d212e3e5-c592-4240-a91d-c130f871fb8e` · `after-action` · `request` · `openRfpDesignBrief` · `real-client` · 预期 `{"fields":{"requirements":"改善玄关收纳并保留两间卧室"},"forbidden":["expired_at","house_id","id","started_at"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/design-bidding%23open-brief/status`
- **待确认** `expired_at`、`house_id`、`id`、`requirements`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-72a0fcf4a52f6ca7767870c085d381f4c8bb522da0ff48217253904638dbea3f--68832f7e2d30a9c53eea41ca4a437952094e652287fc51700d4d1b61c63cba92"></a>

#### `read.context-renovation-7e3583888db4` / `design-bidding#open-brief`

- **故事步骤** `design-bidding` · `open-brief`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs` · `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `house-renovation_capture_1_0`
- **用例请求值** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `readRfpDesignBrief` · `GET /design-briefs/{briefId}` · `#/paths/~1design-briefs~1%7BbriefId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `derived` · `$["house_id"]` = `"house-wutong-18"` · `service-value` · `$["id"]` = `"home-renovation-open-brief"` · `service-id` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `caller` · `$["started_at"]` = `"2026-08-10T10:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-renovation-7e3583888db4/design-bidding%23open-brief/identity` · `read.context-renovation-7e3583888db4/design-bidding%23open-brief/json-equal/%24%5B%22expired_at%22%5D` · `read.context-renovation-7e3583888db4/design-bidding%23open-brief/json-equal/%24%5B%22house_id%22%5D` · `read.context-renovation-7e3583888db4/design-bidding%23open-brief/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/design-bidding%23open-brief/json-equal/%24%5B%22requirements%22%5D` · `read.context-renovation-7e3583888db4/design-bidding%23open-brief/json-equal/%24%5B%22started_at%22%5D` · `read.context-renovation-7e3583888db4/design-bidding%23open-brief/link/curies` · `read.context-renovation-7e3583888db4/design-bidding%23open-brief/link/ev%3Apropose-design-plan` · `read.context-renovation-7e3583888db4/design-bidding%23open-brief/link/ev%3Asubject` · `read.context-renovation-7e3583888db4/design-bidding%23open-brief/link/self` · `read.context-renovation-7e3583888db4/design-bidding%23open-brief/location` · `read.context-renovation-7e3583888db4/design-bidding%23open-brief/schema` · `read.context-renovation-7e3583888db4/design-bidding%23open-brief/status`
- **客户端验收场景** `["interaction-72a0fcf4a52f6ca7767870c085d381f4c8bb522da0ff48217253904638dbea3f","read.context-renovation-7e3583888db4","design-bidding#open-brief"]` · `story` `design-bidding` `#/steps/0` · `implementation` `route.open.31794ba9-f806-4d62-a5c6-cb542fdccc3b` `#/paths/~1houses~1%7BhouseId%7D~1design-briefs/post` · `acceptance` `["read.context-renovation-7e3583888db4","design-bidding#open-brief"]`
- **验收步骤** 提供 `requirements` → 执行 `openRfpDesignBrief` → 观察 `client-obligation-d693f4a559fee586fe8c3348cca6e709f465e03db5ce2ad3e7e7f466b7065d10`
- **停止条件** `31794ba9-f806-4d62-a5c6-cb542fdccc3b`
- **客户端义务** `client-obligation-d693f4a559fee586fe8c3348cca6e709f465e03db5ce2ad3e7e7f466b7065d10` · `d212e3e5-c592-4240-a91d-c130f871fb8e` · `after-action` · `request` · `openRfpDesignBrief` · `real-client` · 预期 `{"fields":{"requirements":"改善玄关收纳并保留两间卧室"},"forbidden":["expired_at","house_id","id","started_at"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/design-bidding%23open-brief/status`
- **待确认** `expired_at`、`house_id`、`id`、`requirements`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01"></a>

## 提交装修设计方案，回应装修设计需求书

能力卡 [`cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01`](slices/cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01.json)

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-04d79f2e854f947fb2b68e28413b54b57c690ca9e33bc8b15f187a482312090d"></a>

### proposeProposalDesignPlan

设计师提交玄关收纳设计并保留两间卧室。

- **交互** `interaction-04d79f2e854f947fb2b68e28413b54b57c690ca9e33bc8b15f187a482312090d`
- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **关联任务** [`implementation-task-9ed3e99322df729d8a2c72665dcd98140d9668afe15318af7ed98e1aa3e85806`](tasks.md#implementation-task-9ed3e99322df729d8a2c72665dcd98140d9668afe15318af7ed98e1aa3e85806) · [`implementation-task-30d164e84c4cd91d30da55704035109d3683a26340464297af1177356e831aa4`](tasks.md#implementation-task-30d164e84c4cd91d30da55704035109d3683a26340464297af1177356e831aa4) · [`implementation-task-5e714c4279b2ca7fc44e90a8349f468f284495e39f6932621c38382ffbe9e5ee`](tasks.md#implementation-task-5e714c4279b2ca7fc44e90a8349f468f284495e39f6932621c38382ffbe9e5ee)
- **关联操作** `proposeProposalDesignPlan`
- **来源** `story` `design-bidding` `#/steps/1` · `implementation` `route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post` · `acceptance` `["design-bidding__http__submit-plan__route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc__auth-unauthenticated","design-bidding__http__submit-plan__route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc__auth-unauthenticated#check"]` · `acceptance` `["design-bidding__neg__submit-plan__input-missing-required-design","design-bidding__neg__submit-plan__input-missing-required-design#reject"]`
- **输入责任** `design` · `user` · `string` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **失败与恢复** `authorization` · `["design-bidding__http__submit-plan__route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc__auth-unauthenticated","design-bidding__http__submit-plan__route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["design-bidding__neg__submit-plan__input-missing-required-design","design-bidding__neg__submit-plan__input-missing-required-design#reject"]` · input.missing\_required · 字段 `/design` · 停止当前操作

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-04d79f2e854f947fb2b68e28413b54b57c690ca9e33bc8b15f187a482312090d--ff5bfa810f80de7bca20c5872120a7c443e27f287f25ac4363973bd93ab3707d"></a>

#### `design-bidding` / `design-bidding#submit-plan`

- **故事步骤** `design-bidding` · `submit-plan`
- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `capture_2_0`
- **用例请求值** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `readProposalDesignPlan` · `GET /design-plans/{designPlanId}` · `#/paths/~1design-plans~1%7BdesignPlanId%7D/get`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `caller` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `derived` · `$["id"]` = `"home-renovation-submit-plan"` · `service-id` · `$["started_at"]` = `"2026-08-10T11:00:00Z"` · `service-time`
- **HTTP 义务** `design-bidding/design-bidding%23submit-plan/identity` · `design-bidding/design-bidding%23submit-plan/json-equal/%24%5B%22design%22%5D` · `design-bidding/design-bidding%23submit-plan/json-equal/%24%5B%22expired_at%22%5D` · `design-bidding/design-bidding%23submit-plan/json-equal/%24%5B%22id%22%5D` · `design-bidding/design-bidding%23submit-plan/json-equal/%24%5B%22started_at%22%5D` · `design-bidding/design-bidding%23submit-plan/link/curies` · `design-bidding/design-bidding%23submit-plan/link/ev%3Arfp` · `design-bidding/design-bidding%23submit-plan/link/ev%3Asign-renovation-contract` · `design-bidding/design-bidding%23submit-plan/link/self` · `design-bidding/design-bidding%23submit-plan/location` · `design-bidding/design-bidding%23submit-plan/schema` · `design-bidding/design-bidding%23submit-plan/status`
- **客户端验收场景** `["interaction-04d79f2e854f947fb2b68e28413b54b57c690ca9e33bc8b15f187a482312090d","design-bidding","design-bidding#submit-plan"]` · `story` `design-bidding` `#/steps/1` · `implementation` `route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post` · `acceptance` `["design-bidding__http__submit-plan__route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc__auth-unauthenticated","design-bidding__http__submit-plan__route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc__auth-unauthenticated#check"]` · `acceptance` `["design-bidding__neg__submit-plan__input-missing-required-design","design-bidding__neg__submit-plan__input-missing-required-design#reject"]` · `acceptance` `["design-bidding","design-bidding#submit-plan"]`
- **验收步骤** 提供 `design` → 执行 `proposeProposalDesignPlan` → 观察 `client-obligation-768713714370536f95118b43cdca9f618cedcb79b0c128608e38197b7bdebe5d`
- **停止条件** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **客户端义务** `client-obligation-768713714370536f95118b43cdca9f618cedcb79b0c128608e38197b7bdebe5d` · `b67a3d59-be60-4ad2-9d4f-91697845bb3a` · `after-action` · `request` · `proposeProposalDesignPlan` · `real-client` · 预期 `{"fields":{"design":"保留两间卧室，沿玄关布置通顶收纳柜"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `design-bidding/design-bidding%23submit-plan/status`
- **待确认** `design`、`expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-04d79f2e854f947fb2b68e28413b54b57c690ca9e33bc8b15f187a482312090d--a25a0c11e51d2f0add360a75ff4ccbd356c8d906da289b6677fd5fdfaa0cca97"></a>

#### `read.context-design-bidding-6bfc27a58807` / `design-bidding#submit-plan`

- **故事步骤** `design-bidding` · `submit-plan`
- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `design-bidding_capture_2_0`
- **用例请求值** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `readProposalDesignPlan` · `GET /design-plans/{designPlanId}` · `#/paths/~1design-plans~1%7BdesignPlanId%7D/get`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `caller` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `derived` · `$["id"]` = `"home-renovation-submit-plan"` · `service-id` · `$["started_at"]` = `"2026-08-10T11:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-design-bidding-6bfc27a58807/design-bidding%23submit-plan/identity` · `read.context-design-bidding-6bfc27a58807/design-bidding%23submit-plan/json-equal/%24%5B%22design%22%5D` · `read.context-design-bidding-6bfc27a58807/design-bidding%23submit-plan/json-equal/%24%5B%22expired_at%22%5D` · `read.context-design-bidding-6bfc27a58807/design-bidding%23submit-plan/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-6bfc27a58807/design-bidding%23submit-plan/json-equal/%24%5B%22started_at%22%5D` · `read.context-design-bidding-6bfc27a58807/design-bidding%23submit-plan/link/curies` · `read.context-design-bidding-6bfc27a58807/design-bidding%23submit-plan/link/ev%3Arfp` · `read.context-design-bidding-6bfc27a58807/design-bidding%23submit-plan/link/ev%3Asign-renovation-contract` · `read.context-design-bidding-6bfc27a58807/design-bidding%23submit-plan/link/self` · `read.context-design-bidding-6bfc27a58807/design-bidding%23submit-plan/location` · `read.context-design-bidding-6bfc27a58807/design-bidding%23submit-plan/schema` · `read.context-design-bidding-6bfc27a58807/design-bidding%23submit-plan/status`
- **客户端验收场景** `["interaction-04d79f2e854f947fb2b68e28413b54b57c690ca9e33bc8b15f187a482312090d","read.context-design-bidding-6bfc27a58807","design-bidding#submit-plan"]` · `story` `design-bidding` `#/steps/1` · `implementation` `route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post` · `acceptance` `["design-bidding__http__submit-plan__route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc__auth-unauthenticated","design-bidding__http__submit-plan__route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc__auth-unauthenticated#check"]` · `acceptance` `["design-bidding__neg__submit-plan__input-missing-required-design","design-bidding__neg__submit-plan__input-missing-required-design#reject"]` · `acceptance` `["read.context-design-bidding-6bfc27a58807","design-bidding#submit-plan"]`
- **验收步骤** 提供 `design` → 执行 `proposeProposalDesignPlan` → 观察 `client-obligation-c07068fb6b80b337b40a9ec8dfdbee5f2ea8dabbdf8b6312749b00a1e33d47ed`
- **停止条件** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **客户端义务** `client-obligation-c07068fb6b80b337b40a9ec8dfdbee5f2ea8dabbdf8b6312749b00a1e33d47ed` · `b67a3d59-be60-4ad2-9d4f-91697845bb3a` · `after-action` · `request` · `proposeProposalDesignPlan` · `real-client` · 预期 `{"fields":{"design":"保留两间卧室，沿玄关布置通顶收纳柜"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-design-bidding-6bfc27a58807/design-bidding%23submit-plan/status`
- **待确认** `design`、`expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-04d79f2e854f947fb2b68e28413b54b57c690ca9e33bc8b15f187a482312090d--05917863255c392ac9de548e407b5adf2d1684b10828d231554b4544fbdc0998"></a>

#### `read.context-property-6bfc27a58807` / `design-bidding#submit-plan`

- **故事步骤** `design-bidding` · `submit-plan`
- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `design-bidding_capture_2_0`
- **用例请求值** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `readProposalDesignPlan` · `GET /design-plans/{designPlanId}` · `#/paths/~1design-plans~1%7BdesignPlanId%7D/get`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `caller` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `derived` · `$["id"]` = `"home-renovation-submit-plan"` · `service-id` · `$["started_at"]` = `"2026-08-10T11:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-property-6bfc27a58807/design-bidding%23submit-plan/identity` · `read.context-property-6bfc27a58807/design-bidding%23submit-plan/json-equal/%24%5B%22design%22%5D` · `read.context-property-6bfc27a58807/design-bidding%23submit-plan/json-equal/%24%5B%22expired_at%22%5D` · `read.context-property-6bfc27a58807/design-bidding%23submit-plan/json-equal/%24%5B%22id%22%5D` · `read.context-property-6bfc27a58807/design-bidding%23submit-plan/json-equal/%24%5B%22started_at%22%5D` · `read.context-property-6bfc27a58807/design-bidding%23submit-plan/link/curies` · `read.context-property-6bfc27a58807/design-bidding%23submit-plan/link/ev%3Arfp` · `read.context-property-6bfc27a58807/design-bidding%23submit-plan/link/ev%3Asign-renovation-contract` · `read.context-property-6bfc27a58807/design-bidding%23submit-plan/link/self` · `read.context-property-6bfc27a58807/design-bidding%23submit-plan/location` · `read.context-property-6bfc27a58807/design-bidding%23submit-plan/schema` · `read.context-property-6bfc27a58807/design-bidding%23submit-plan/status`
- **客户端验收场景** `["interaction-04d79f2e854f947fb2b68e28413b54b57c690ca9e33bc8b15f187a482312090d","read.context-property-6bfc27a58807","design-bidding#submit-plan"]` · `story` `design-bidding` `#/steps/1` · `implementation` `route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post` · `acceptance` `["design-bidding__http__submit-plan__route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc__auth-unauthenticated","design-bidding__http__submit-plan__route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc__auth-unauthenticated#check"]` · `acceptance` `["design-bidding__neg__submit-plan__input-missing-required-design","design-bidding__neg__submit-plan__input-missing-required-design#reject"]` · `acceptance` `["read.context-property-6bfc27a58807","design-bidding#submit-plan"]`
- **验收步骤** 提供 `design` → 执行 `proposeProposalDesignPlan` → 观察 `client-obligation-4047cfd95327817e12a902e76109fef354f6b99df25aa630b783db2aa9bc45c8`
- **停止条件** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **客户端义务** `client-obligation-4047cfd95327817e12a902e76109fef354f6b99df25aa630b783db2aa9bc45c8` · `b67a3d59-be60-4ad2-9d4f-91697845bb3a` · `after-action` · `request` · `proposeProposalDesignPlan` · `real-client` · 预期 `{"fields":{"design":"保留两间卧室，沿玄关布置通顶收纳柜"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-property-6bfc27a58807/design-bidding%23submit-plan/status`
- **待确认** `design`、`expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-480a6650edeabbb27bdc52580b0c4c95d672caba06f8f6e78bffbbb66759ed77"></a>

### proposeProposalDesignPlan

设计师提交玄关收纳设计并保留两间卧室。

- **交互** `interaction-480a6650edeabbb27bdc52580b0c4c95d672caba06f8f6e78bffbbb66759ed77`
- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **关联任务** [`implementation-task-9ed3e99322df729d8a2c72665dcd98140d9668afe15318af7ed98e1aa3e85806`](tasks.md#implementation-task-9ed3e99322df729d8a2c72665dcd98140d9668afe15318af7ed98e1aa3e85806) · [`implementation-task-30d164e84c4cd91d30da55704035109d3683a26340464297af1177356e831aa4`](tasks.md#implementation-task-30d164e84c4cd91d30da55704035109d3683a26340464297af1177356e831aa4) · [`implementation-task-5e714c4279b2ca7fc44e90a8349f468f284495e39f6932621c38382ffbe9e5ee`](tasks.md#implementation-task-5e714c4279b2ca7fc44e90a8349f468f284495e39f6932621c38382ffbe9e5ee)
- **关联操作** `proposeProposalDesignPlan`
- **来源** `story` `design-bidding` `#/steps/1` · `implementation` `route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post`
- **输入责任** `design` · `user` · `string` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-480a6650edeabbb27bdc52580b0c4c95d672caba06f8f6e78bffbbb66759ed77--105b76e30a69a0d5502b1a702a9f28fcae691a6d3930af29e15e0f70b7c85898"></a>

#### `renovation-delivery` / `design-bidding#submit-plan`

- **故事步骤** `design-bidding` · `submit-plan`
- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `capture_2_0`
- **用例请求值** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `readProposalDesignPlan` · `GET /design-plans/{designPlanId}` · `#/paths/~1design-plans~1%7BdesignPlanId%7D/get`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `caller` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `derived` · `$["id"]` = `"home-renovation-submit-plan"` · `service-id` · `$["started_at"]` = `"2026-08-10T11:00:00Z"` · `service-time`
- **HTTP 义务** `renovation-delivery/design-bidding%23submit-plan/identity` · `renovation-delivery/design-bidding%23submit-plan/json-equal/%24%5B%22design%22%5D` · `renovation-delivery/design-bidding%23submit-plan/json-equal/%24%5B%22expired_at%22%5D` · `renovation-delivery/design-bidding%23submit-plan/json-equal/%24%5B%22id%22%5D` · `renovation-delivery/design-bidding%23submit-plan/json-equal/%24%5B%22started_at%22%5D` · `renovation-delivery/design-bidding%23submit-plan/link/curies` · `renovation-delivery/design-bidding%23submit-plan/link/ev%3Arfp` · `renovation-delivery/design-bidding%23submit-plan/link/ev%3Asign-renovation-contract` · `renovation-delivery/design-bidding%23submit-plan/link/self` · `renovation-delivery/design-bidding%23submit-plan/location` · `renovation-delivery/design-bidding%23submit-plan/schema` · `renovation-delivery/design-bidding%23submit-plan/status`
- **客户端验收场景** `["interaction-480a6650edeabbb27bdc52580b0c4c95d672caba06f8f6e78bffbbb66759ed77","renovation-delivery","design-bidding#submit-plan"]` · `story` `design-bidding` `#/steps/1` · `implementation` `route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post` · `acceptance` `["renovation-delivery","design-bidding#submit-plan"]`
- **验收步骤** 提供 `design` → 执行 `proposeProposalDesignPlan` → 观察 `client-obligation-53dc9b82c063f4844fe8433d0159aecd211664d51db67c97156328993f948d2f`
- **停止条件** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **客户端义务** `client-obligation-53dc9b82c063f4844fe8433d0159aecd211664d51db67c97156328993f948d2f` · `b67a3d59-be60-4ad2-9d4f-91697845bb3a` · `after-action` · `request` · `proposeProposalDesignPlan` · `real-client` · 预期 `{"fields":{"design":"保留两间卧室，沿玄关布置通顶收纳柜"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `renovation-delivery/design-bidding%23submit-plan/status`
- **待确认** `design`、`expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-c2966c008aadcbcc1cf26b5291b3b7294f4916abc2685058bc6ed32dd4896d9b"></a>

### proposeProposalDesignPlan

设计师提交玄关收纳设计并保留两间卧室。

- **交互** `interaction-c2966c008aadcbcc1cf26b5291b3b7294f4916abc2685058bc6ed32dd4896d9b`
- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **关联任务** [`implementation-task-9ed3e99322df729d8a2c72665dcd98140d9668afe15318af7ed98e1aa3e85806`](tasks.md#implementation-task-9ed3e99322df729d8a2c72665dcd98140d9668afe15318af7ed98e1aa3e85806) · [`implementation-task-30d164e84c4cd91d30da55704035109d3683a26340464297af1177356e831aa4`](tasks.md#implementation-task-30d164e84c4cd91d30da55704035109d3683a26340464297af1177356e831aa4) · [`implementation-task-5e714c4279b2ca7fc44e90a8349f468f284495e39f6932621c38382ffbe9e5ee`](tasks.md#implementation-task-5e714c4279b2ca7fc44e90a8349f468f284495e39f6932621c38382ffbe9e5ee)
- **关联操作** `proposeProposalDesignPlan`
- **来源** `story` `design-bidding` `#/steps/1` · `implementation` `route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post`
- **输入责任** `design` · `user` · `string` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **结果** `accepted` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design` · 来源 `service` · 详情读取 `route.read.57a1d9bf-668b-42c6-8b6f-38fc54a739dc`

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-c2966c008aadcbcc1cf26b5291b3b7294f4916abc2685058bc6ed32dd4896d9b--a534de49936a9b1b3495bb322648ac8a4c2aec950f7427634f63eecbf2379bb3"></a>

#### `house-renovation` / `design-bidding#submit-plan`

- **故事步骤** `design-bidding` · `submit-plan`
- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `capture_2_0`
- **用例请求值** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `readProposalDesignPlan` · `GET /design-plans/{designPlanId}` · `#/paths/~1design-plans~1%7BdesignPlanId%7D/get`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `caller` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `derived` · `$["id"]` = `"home-renovation-submit-plan"` · `service-id` · `$["started_at"]` = `"2026-08-10T11:00:00Z"` · `service-time`
- **HTTP 义务** `house-renovation/design-bidding%23submit-plan/identity` · `house-renovation/design-bidding%23submit-plan/json-equal/%24%5B%22design%22%5D` · `house-renovation/design-bidding%23submit-plan/json-equal/%24%5B%22expired_at%22%5D` · `house-renovation/design-bidding%23submit-plan/json-equal/%24%5B%22id%22%5D` · `house-renovation/design-bidding%23submit-plan/json-equal/%24%5B%22started_at%22%5D` · `house-renovation/design-bidding%23submit-plan/link/curies` · `house-renovation/design-bidding%23submit-plan/link/ev%3Arfp` · `house-renovation/design-bidding%23submit-plan/link/ev%3Asign-renovation-contract` · `house-renovation/design-bidding%23submit-plan/link/self` · `house-renovation/design-bidding%23submit-plan/location` · `house-renovation/design-bidding%23submit-plan/schema` · `house-renovation/design-bidding%23submit-plan/status`
- **客户端验收场景** `["interaction-c2966c008aadcbcc1cf26b5291b3b7294f4916abc2685058bc6ed32dd4896d9b","house-renovation","design-bidding#submit-plan"]` · `story` `design-bidding` `#/steps/1` · `implementation` `route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post` · `acceptance` `["house-renovation","design-bidding#submit-plan"]`
- **验收步骤** 提供 `design` → 执行 `proposeProposalDesignPlan` → 观察 `client-obligation-44ac8545a4599d468663e883c5580be8750e7d2d4a2eec9000a9fcdc00ebd38a`
- **停止条件** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **客户端义务** `client-obligation-44ac8545a4599d468663e883c5580be8750e7d2d4a2eec9000a9fcdc00ebd38a` · `b67a3d59-be60-4ad2-9d4f-91697845bb3a` · `after-action` · `request` · `proposeProposalDesignPlan` · `real-client` · 预期 `{"fields":{"design":"保留两间卧室，沿玄关布置通顶收纳柜"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `house-renovation/design-bidding%23submit-plan/status`
- **待确认** `design`、`expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-c2966c008aadcbcc1cf26b5291b3b7294f4916abc2685058bc6ed32dd4896d9b--55c3b83efe6b513e9708a478b6f7d25a74ef109faea2e85968a1aa585655a99f"></a>

#### `read.context-design-bidding-7e3583888db4` / `design-bidding#submit-plan`

- **故事步骤** `design-bidding` · `submit-plan`
- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `house-renovation_capture_2_0`
- **用例请求值** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `readProposalDesignPlan` · `GET /design-plans/{designPlanId}` · `#/paths/~1design-plans~1%7BdesignPlanId%7D/get`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `caller` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `derived` · `$["id"]` = `"home-renovation-submit-plan"` · `service-id` · `$["started_at"]` = `"2026-08-10T11:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/design-bidding%23submit-plan/identity` · `read.context-design-bidding-7e3583888db4/design-bidding%23submit-plan/json-equal/%24%5B%22design%22%5D` · `read.context-design-bidding-7e3583888db4/design-bidding%23submit-plan/json-equal/%24%5B%22expired_at%22%5D` · `read.context-design-bidding-7e3583888db4/design-bidding%23submit-plan/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/design-bidding%23submit-plan/json-equal/%24%5B%22started_at%22%5D` · `read.context-design-bidding-7e3583888db4/design-bidding%23submit-plan/link/curies` · `read.context-design-bidding-7e3583888db4/design-bidding%23submit-plan/link/ev%3Arfp` · `read.context-design-bidding-7e3583888db4/design-bidding%23submit-plan/link/ev%3Asign-renovation-contract` · `read.context-design-bidding-7e3583888db4/design-bidding%23submit-plan/link/self` · `read.context-design-bidding-7e3583888db4/design-bidding%23submit-plan/location` · `read.context-design-bidding-7e3583888db4/design-bidding%23submit-plan/schema` · `read.context-design-bidding-7e3583888db4/design-bidding%23submit-plan/status`
- **客户端验收场景** `["interaction-c2966c008aadcbcc1cf26b5291b3b7294f4916abc2685058bc6ed32dd4896d9b","read.context-design-bidding-7e3583888db4","design-bidding#submit-plan"]` · `story` `design-bidding` `#/steps/1` · `implementation` `route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post` · `acceptance` `["read.context-design-bidding-7e3583888db4","design-bidding#submit-plan"]`
- **验收步骤** 提供 `design` → 执行 `proposeProposalDesignPlan` → 观察 `client-obligation-52b8d848cbd4e6f3092cb042fc3c0ef9bd1f81811789125402354b595e4eb1d3`
- **停止条件** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **客户端义务** `client-obligation-52b8d848cbd4e6f3092cb042fc3c0ef9bd1f81811789125402354b595e4eb1d3` · `b67a3d59-be60-4ad2-9d4f-91697845bb3a` · `after-action` · `request` · `proposeProposalDesignPlan` · `real-client` · 预期 `{"fields":{"design":"保留两间卧室，沿玄关布置通顶收纳柜"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/design-bidding%23submit-plan/status`
- **待确认** `design`、`expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-c2966c008aadcbcc1cf26b5291b3b7294f4916abc2685058bc6ed32dd4896d9b--f4bc91e4b73e6117c2e4ac654f39c1fc5b88027d7730483f6ea903d52e3adc01"></a>

#### `read.context-renovation-7e3583888db4` / `design-bidding#submit-plan`

- **故事步骤** `design-bidding` · `submit-plan`
- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `house-renovation_capture_2_0`
- **用例请求值** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `readProposalDesignPlan` · `GET /design-plans/{designPlanId}` · `#/paths/~1design-plans~1%7BdesignPlanId%7D/get`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `caller` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `derived` · `$["id"]` = `"home-renovation-submit-plan"` · `service-id` · `$["started_at"]` = `"2026-08-10T11:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-renovation-7e3583888db4/design-bidding%23submit-plan/identity` · `read.context-renovation-7e3583888db4/design-bidding%23submit-plan/json-equal/%24%5B%22design%22%5D` · `read.context-renovation-7e3583888db4/design-bidding%23submit-plan/json-equal/%24%5B%22expired_at%22%5D` · `read.context-renovation-7e3583888db4/design-bidding%23submit-plan/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/design-bidding%23submit-plan/json-equal/%24%5B%22started_at%22%5D` · `read.context-renovation-7e3583888db4/design-bidding%23submit-plan/link/curies` · `read.context-renovation-7e3583888db4/design-bidding%23submit-plan/link/ev%3Arfp` · `read.context-renovation-7e3583888db4/design-bidding%23submit-plan/link/ev%3Asign-renovation-contract` · `read.context-renovation-7e3583888db4/design-bidding%23submit-plan/link/self` · `read.context-renovation-7e3583888db4/design-bidding%23submit-plan/location` · `read.context-renovation-7e3583888db4/design-bidding%23submit-plan/schema` · `read.context-renovation-7e3583888db4/design-bidding%23submit-plan/status`
- **客户端验收场景** `["interaction-c2966c008aadcbcc1cf26b5291b3b7294f4916abc2685058bc6ed32dd4896d9b","read.context-renovation-7e3583888db4","design-bidding#submit-plan"]` · `story` `design-bidding` `#/steps/1` · `implementation` `route.propose.57a1d9bf-668b-42c6-8b6f-38fc54a739dc` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan/post` · `acceptance` `["read.context-renovation-7e3583888db4","design-bidding#submit-plan"]`
- **验收步骤** 提供 `design` → 执行 `proposeProposalDesignPlan` → 观察 `client-obligation-aa9a2213bc5cafe2c8f25b2f8f543187ae054924528335a1b2bd0b6a8ccde2c0`
- **停止条件** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc`
- **客户端义务** `client-obligation-aa9a2213bc5cafe2c8f25b2f8f543187ae054924528335a1b2bd0b6a8ccde2c0` · `b67a3d59-be60-4ad2-9d4f-91697845bb3a` · `after-action` · `request` · `proposeProposalDesignPlan` · `real-client` · 预期 `{"fields":{"design":"保留两间卧室，沿玄关布置通顶收纳柜"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/design-bidding%23submit-plan/status`
- **待确认** `design`、`expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f"></a>

## 替换户型图

能力卡 [`cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f`](slices/cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f.json)

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f--interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa"></a>

### replaceThingFloorPlan

替换户型图

- **交互** `interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa`
- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#create-plan` · `house-lifecycle#update-plan` · `house-lifecycle#replace-plan-discover`
- **关联任务** [`implementation-task-0b9bbb9a7ea48dadf9d4f89bb487a533e6c3f6c1805af0365969a0d865809b2c`](tasks.md#implementation-task-0b9bbb9a7ea48dadf9d4f89bb487a533e6c3f6c1805af0365969a0d865809b2c) · [`implementation-task-15662e86ca54a7066264599680984d6ae2abfd7b25dca3df4038f597df990db7`](tasks.md#implementation-task-15662e86ca54a7066264599680984d6ae2abfd7b25dca3df4038f597df990db7) · [`implementation-task-e480d4615eeae045b0ef9a94af8b4c12796f87d62cf43d64da8ba0cbd2cb4a77`](tasks.md#implementation-task-e480d4615eeae045b0ef9a94af8b4c12796f87d62cf43d64da8ba0cbd2cb4a77)
- **关联操作** `replaceThingFloorPlan`
- **来源** `story` `house-lifecycle` `#/steps/4` · `implementation` `route.replace.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/put` · `acceptance` `["house-lifecycle__domain__replace-plan__request-preconditionFailed","house-lifecycle__domain__replace-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__replace-plan__request-preconditionFailed-missing","house-lifecycle__domain__replace-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]`
- **输入责任** `layout` · `user` · `string` · 可写 · 必填
- **输入责任** `notes` · `user` · `string` · 可写 · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `drawing_code` · `service` · `string` · 禁填 · 选填 · service-value
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.id` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.drawing_code` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.layout` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.notes` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **失败与恢复** `conflict` · `["house-lifecycle__domain__replace-plan__request-preconditionFailed","house-lifecycle__domain__replace-plan__request-preconditionFailed#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `conflict` · `["house-lifecycle__domain__replace-plan__request-preconditionFailed-missing","house-lifecycle__domain__replace-plan__request-preconditionFailed-missing#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `authorization` · `["house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f--interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa--c7a1c796e60112ec7d1f9d10dc399ea42bff8e86860cd6ae8c2a9d437c94cd03"></a>

#### `house-lifecycle` / `house-lifecycle#replace-plan`

- **故事步骤** `house-lifecycle` · `replace-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingFloorPlan` · `PUT /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/put`
- **入口资格** 从 `house-lifecycle#replace-plan-discover` 提供的当前关系 `ev:replace-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#update-plan` · `house-lifecycle#replace-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#replace-plan-discover` 的当前版本
- **用例请求值** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller`
- **HTTP 义务** `house-lifecycle/house-lifecycle%23replace-plan/etag` · `house-lifecycle/house-lifecycle%23replace-plan/etag/house-lifecycle%23replace-plan-discover` · `house-lifecycle/house-lifecycle%23replace-plan/if-match/house-lifecycle%23replace-plan-discover` · `house-lifecycle/house-lifecycle%23replace-plan/json-equal/%24%5B%22drawing_code%22%5D` · `house-lifecycle/house-lifecycle%23replace-plan/json-equal/%24%5B%22id%22%5D` · `house-lifecycle/house-lifecycle%23replace-plan/json-equal/%24%5B%22layout%22%5D` · `house-lifecycle/house-lifecycle%23replace-plan/link/self` · `house-lifecycle/house-lifecycle%23replace-plan/schema` · `house-lifecycle/house-lifecycle%23replace-plan/status`
- **客户端验收场景** `["interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa","house-lifecycle","house-lifecycle#replace-plan"]` · `story` `house-lifecycle` `#/steps/4` · `implementation` `route.replace.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/put` · `acceptance` `["house-lifecycle__domain__replace-plan__request-preconditionFailed","house-lifecycle__domain__replace-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__replace-plan__request-preconditionFailed-missing","house-lifecycle__domain__replace-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["house-lifecycle","house-lifecycle#replace-plan"]`
- **验收步骤** 提供 `layout` → 执行 `replaceThingFloorPlan` → 观察 `client-obligation-5c730f27d8ca2b6b8d94aa1fd62b6a07c4ee49bb5a743393848f007f876fea04`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-5c730f27d8ca2b6b8d94aa1fd62b6a07c4ee49bb5a743393848f007f876fea04` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `replaceThingFloorPlan` · `real-client` · 预期 `{"fields":{"layout":"两室一厅带玄关"},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `house-lifecycle/house-lifecycle%23replace-plan/status`
- **待确认** `drawing_code`、`id`、`layout` 的界面展示要求尚未声明。

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f--interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa--54e3d74dff85dbe4d45a4d9dc94671693cb42afcbea861a83eb6a69a2ae29911"></a>

#### `house-renovation` / `house-lifecycle#replace-plan`

- **故事步骤** `house-lifecycle` · `replace-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingFloorPlan` · `PUT /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/put`
- **入口资格** 从 `house-lifecycle#replace-plan-discover` 提供的当前关系 `ev:replace-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#update-plan` · `house-lifecycle#replace-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#replace-plan-discover` 的当前版本
- **用例请求值** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller`
- **HTTP 义务** `house-renovation/house-lifecycle%23replace-plan/etag` · `house-renovation/house-lifecycle%23replace-plan/etag/house-lifecycle%23replace-plan-discover` · `house-renovation/house-lifecycle%23replace-plan/if-match/house-lifecycle%23replace-plan-discover` · `house-renovation/house-lifecycle%23replace-plan/json-equal/%24%5B%22drawing_code%22%5D` · `house-renovation/house-lifecycle%23replace-plan/json-equal/%24%5B%22id%22%5D` · `house-renovation/house-lifecycle%23replace-plan/json-equal/%24%5B%22layout%22%5D` · `house-renovation/house-lifecycle%23replace-plan/link/self` · `house-renovation/house-lifecycle%23replace-plan/schema` · `house-renovation/house-lifecycle%23replace-plan/status`
- **客户端验收场景** `["interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa","house-renovation","house-lifecycle#replace-plan"]` · `story` `house-lifecycle` `#/steps/4` · `implementation` `route.replace.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/put` · `acceptance` `["house-lifecycle__domain__replace-plan__request-preconditionFailed","house-lifecycle__domain__replace-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__replace-plan__request-preconditionFailed-missing","house-lifecycle__domain__replace-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["house-renovation","house-lifecycle#replace-plan"]`
- **验收步骤** 提供 `layout` → 执行 `replaceThingFloorPlan` → 观察 `client-obligation-30f7ee559e847b53ce8fe4ad9a9f273681cc028c4296fcb6d33390ffd7cca613`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-30f7ee559e847b53ce8fe4ad9a9f273681cc028c4296fcb6d33390ffd7cca613` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `replaceThingFloorPlan` · `real-client` · 预期 `{"fields":{"layout":"两室一厅带玄关"},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `house-renovation/house-lifecycle%23replace-plan/status`
- **待确认** `drawing_code`、`id`、`layout` 的界面展示要求尚未声明。

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f--interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa--c29ada5740f55cd0cb143e64b57b2c55b2d8c3fa6e1132c61efdb1482d2064c3"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#replace-plan`

- **故事步骤** `house-lifecycle` · `replace-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingFloorPlan` · `PUT /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/put`
- **入口资格** 从 `house-lifecycle#replace-plan-discover` 提供的当前关系 `ev:replace-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#update-plan` · `house-lifecycle#replace-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#replace-plan-discover` 的当前版本
- **用例请求值** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-plan/etag` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-plan/etag/house-lifecycle%23replace-plan-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-plan/if-match/house-lifecycle%23replace-plan-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-plan/json-equal/%24%5B%22drawing_code%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-plan/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-plan/json-equal/%24%5B%22layout%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-plan/link/self` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-plan/schema` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-plan/status`
- **客户端验收场景** `["interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa","read.context-design-bidding-7e3583888db4","house-lifecycle#replace-plan"]` · `story` `house-lifecycle` `#/steps/4` · `implementation` `route.replace.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/put` · `acceptance` `["house-lifecycle__domain__replace-plan__request-preconditionFailed","house-lifecycle__domain__replace-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__replace-plan__request-preconditionFailed-missing","house-lifecycle__domain__replace-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["read.context-design-bidding-7e3583888db4","house-lifecycle#replace-plan"]`
- **验收步骤** 提供 `layout` → 执行 `replaceThingFloorPlan` → 观察 `client-obligation-ddabe1486730091328489a54a7635c75e38096ef62ec36d858a2db5c234e667c`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-ddabe1486730091328489a54a7635c75e38096ef62ec36d858a2db5c234e667c` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `replaceThingFloorPlan` · `real-client` · 预期 `{"fields":{"layout":"两室一厅带玄关"},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-plan/status`
- **待确认** `drawing_code`、`id`、`layout` 的界面展示要求尚未声明。

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f--interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa--1067d83b672f999a66561218318db6f1fe441e000b127ed9820e72de20dd7f8c"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#replace-plan`

- **故事步骤** `house-lifecycle` · `replace-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingFloorPlan` · `PUT /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/put`
- **入口资格** 从 `house-lifecycle#replace-plan-discover` 提供的当前关系 `ev:replace-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#update-plan` · `house-lifecycle#replace-plan-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#replace-plan-discover` 的当前版本
- **用例请求值** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller`
- **HTTP 义务** `read.context-property-242ba6dcf275/house-lifecycle%23replace-plan/etag` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-plan/etag/house-lifecycle%23replace-plan-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-plan/if-match/house-lifecycle%23replace-plan-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-plan/json-equal/%24%5B%22drawing_code%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-plan/json-equal/%24%5B%22id%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-plan/json-equal/%24%5B%22layout%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-plan/link/self` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-plan/schema` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-plan/status`
- **客户端验收场景** `["interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa","read.context-property-242ba6dcf275","house-lifecycle#replace-plan"]` · `story` `house-lifecycle` `#/steps/4` · `implementation` `route.replace.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/put` · `acceptance` `["house-lifecycle__domain__replace-plan__request-preconditionFailed","house-lifecycle__domain__replace-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__replace-plan__request-preconditionFailed-missing","house-lifecycle__domain__replace-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["read.context-property-242ba6dcf275","house-lifecycle#replace-plan"]`
- **验收步骤** 提供 `layout` → 执行 `replaceThingFloorPlan` → 观察 `client-obligation-68b3f8cf2f6e83586670eb0d781fa73fbe1cb35bbfd41cc84f5d2207e2b503a1`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-68b3f8cf2f6e83586670eb0d781fa73fbe1cb35bbfd41cc84f5d2207e2b503a1` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `replaceThingFloorPlan` · `real-client` · 预期 `{"fields":{"layout":"两室一厅带玄关"},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `read.context-property-242ba6dcf275/house-lifecycle%23replace-plan/status`
- **待确认** `drawing_code`、`id`、`layout` 的界面展示要求尚未声明。

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f--interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa--a7ab0fa283c6a9762bbd2ad1f56b2946fab5534c3b0ca551e896993ea5429753"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#replace-plan`

- **故事步骤** `house-lifecycle` · `replace-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingFloorPlan` · `PUT /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/put`
- **入口资格** 从 `house-lifecycle#replace-plan-discover` 提供的当前关系 `ev:replace-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#update-plan` · `house-lifecycle#replace-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#replace-plan-discover` 的当前版本
- **用例请求值** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller`
- **HTTP 义务** `read.context-renovation-7e3583888db4/house-lifecycle%23replace-plan/etag` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-plan/etag/house-lifecycle%23replace-plan-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-plan/if-match/house-lifecycle%23replace-plan-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-plan/json-equal/%24%5B%22drawing_code%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-plan/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-plan/json-equal/%24%5B%22layout%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-plan/link/self` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-plan/schema` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-plan/status`
- **客户端验收场景** `["interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa","read.context-renovation-7e3583888db4","house-lifecycle#replace-plan"]` · `story` `house-lifecycle` `#/steps/4` · `implementation` `route.replace.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/put` · `acceptance` `["house-lifecycle__domain__replace-plan__request-preconditionFailed","house-lifecycle__domain__replace-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__replace-plan__request-preconditionFailed-missing","house-lifecycle__domain__replace-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__replace-plan__route.replace.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["read.context-renovation-7e3583888db4","house-lifecycle#replace-plan"]`
- **验收步骤** 提供 `layout` → 执行 `replaceThingFloorPlan` → 观察 `client-obligation-6908464d234be5632956c8b74b2e5c19adbec0f5d1d71504fa103d77bd8ef4e0`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-6908464d234be5632956c8b74b2e5c19adbec0f5d1d71504fa103d77bd8ef4e0` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `replaceThingFloorPlan` · `real-client` · 预期 `{"fields":{"layout":"两室一厅带玄关"},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/house-lifecycle%23replace-plan/status`
- **待确认** `drawing_code`、`id`、`layout` 的界面展示要求尚未声明。

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371"></a>

## 替换房间

能力卡 [`cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371`](slices/cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371.json)

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371--interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492"></a>

### replaceThingRoom

替换房间

- **交互** `interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492`
- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#add-room` · `house-lifecycle#update-room` · `house-lifecycle#replace-room-discover`
- **关联任务** [`implementation-task-d4733830c633c92cd5cb64da195eeace592c1b46617d9869d3af4652f23cea1b`](tasks.md#implementation-task-d4733830c633c92cd5cb64da195eeace592c1b46617d9869d3af4652f23cea1b) · [`implementation-task-cdf495292d71ccf75eeba89846f1dfea64df32f772cab15dea08fedf5075b154`](tasks.md#implementation-task-cdf495292d71ccf75eeba89846f1dfea64df32f772cab15dea08fedf5075b154) · [`implementation-task-99a014d5bd45c41f441fdfc61a90608e58cae57858e977c25593bb17ca74d2e4`](tasks.md#implementation-task-99a014d5bd45c41f441fdfc61a90608e58cae57858e977c25593bb17ca74d2e4)
- **关联操作** `replaceThingRoom`
- **来源** `story` `house-lifecycle` `#/steps/9` · `implementation` `route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/put` · `acceptance` `["house-lifecycle__domain__replace-room__request-preconditionFailed","house-lifecycle__domain__replace-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__replace-room__request-preconditionFailed-missing","house-lifecycle__domain__replace-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]`
- **输入责任** `name` · `user` · `string` · 可写 · 必填
- **输入责任** `area_sqm` · `user` · `int` · 可写 · 必填
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.id` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.name` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.area_sqm` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **失败与恢复** `conflict` · `["house-lifecycle__domain__replace-room__request-preconditionFailed","house-lifecycle__domain__replace-room__request-preconditionFailed#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `conflict` · `["house-lifecycle__domain__replace-room__request-preconditionFailed-missing","house-lifecycle__domain__replace-room__request-preconditionFailed-missing#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `authorization` · `["house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371--interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492--7bbdf7059815656f147734fdcc84e216cb0b22c23049e80a1e103006069a0a9b"></a>

#### `house-lifecycle` / `house-lifecycle#replace-room`

- **故事步骤** `house-lifecycle` · `replace-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingRoom` · `PUT /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/put`
- **入口资格** 从 `house-lifecycle#replace-room-discover` 提供的当前关系 `ev:replace-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room` · `house-lifecycle#replace-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house` · `roomId` 来自 `domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#replace-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `25` · `name` = `"起居室"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"起居室"` · `caller`
- **HTTP 义务** `house-lifecycle/house-lifecycle%23replace-room/etag` · `house-lifecycle/house-lifecycle%23replace-room/etag/house-lifecycle%23replace-room-discover` · `house-lifecycle/house-lifecycle%23replace-room/if-match/house-lifecycle%23replace-room-discover` · `house-lifecycle/house-lifecycle%23replace-room/json-equal/%24%5B%22area_sqm%22%5D` · `house-lifecycle/house-lifecycle%23replace-room/json-equal/%24%5B%22id%22%5D` · `house-lifecycle/house-lifecycle%23replace-room/json-equal/%24%5B%22name%22%5D` · `house-lifecycle/house-lifecycle%23replace-room/link/self` · `house-lifecycle/house-lifecycle%23replace-room/schema` · `house-lifecycle/house-lifecycle%23replace-room/status`
- **客户端验收场景** `["interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492","house-lifecycle","house-lifecycle#replace-room"]` · `story` `house-lifecycle` `#/steps/9` · `implementation` `route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/put` · `acceptance` `["house-lifecycle__domain__replace-room__request-preconditionFailed","house-lifecycle__domain__replace-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__replace-room__request-preconditionFailed-missing","house-lifecycle__domain__replace-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["house-lifecycle","house-lifecycle#replace-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `replaceThingRoom` → 观察 `client-obligation-428fe184488d310489f5097606687b45e98c78097b276bf7e8fbad8c1ed5349a`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-428fe184488d310489f5097606687b45e98c78097b276bf7e8fbad8c1ed5349a` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `replaceThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":25,"name":"起居室"},"forbidden":["id"]}` · 来源 HTTP 义务 `house-lifecycle/house-lifecycle%23replace-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371--interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492--eee7ed500b719e89d0f4f700ed8e48c64dae696b76bd9ea00b1fd438b956d3dd"></a>

#### `house-renovation` / `house-lifecycle#replace-room`

- **故事步骤** `house-lifecycle` · `replace-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingRoom` · `PUT /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/put`
- **入口资格** 从 `house-lifecycle#replace-room-discover` 提供的当前关系 `ev:replace-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room` · `house-lifecycle#replace-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house` · `roomId` 来自 `domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#replace-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `25` · `name` = `"起居室"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"起居室"` · `caller`
- **HTTP 义务** `house-renovation/house-lifecycle%23replace-room/etag` · `house-renovation/house-lifecycle%23replace-room/etag/house-lifecycle%23replace-room-discover` · `house-renovation/house-lifecycle%23replace-room/if-match/house-lifecycle%23replace-room-discover` · `house-renovation/house-lifecycle%23replace-room/json-equal/%24%5B%22area_sqm%22%5D` · `house-renovation/house-lifecycle%23replace-room/json-equal/%24%5B%22id%22%5D` · `house-renovation/house-lifecycle%23replace-room/json-equal/%24%5B%22name%22%5D` · `house-renovation/house-lifecycle%23replace-room/link/self` · `house-renovation/house-lifecycle%23replace-room/schema` · `house-renovation/house-lifecycle%23replace-room/status`
- **客户端验收场景** `["interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492","house-renovation","house-lifecycle#replace-room"]` · `story` `house-lifecycle` `#/steps/9` · `implementation` `route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/put` · `acceptance` `["house-lifecycle__domain__replace-room__request-preconditionFailed","house-lifecycle__domain__replace-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__replace-room__request-preconditionFailed-missing","house-lifecycle__domain__replace-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["house-renovation","house-lifecycle#replace-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `replaceThingRoom` → 观察 `client-obligation-5c9b899d7b6f000e2004681d031708344145a2a446283bfe7ec39c9b15af5440`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-5c9b899d7b6f000e2004681d031708344145a2a446283bfe7ec39c9b15af5440` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `replaceThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":25,"name":"起居室"},"forbidden":["id"]}` · 来源 HTTP 义务 `house-renovation/house-lifecycle%23replace-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371--interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492--d56629c6fd1fa75dc96ddfd913396695c993034c29f2bb07b2f8a542fd7c65f9"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#replace-room`

- **故事步骤** `house-lifecycle` · `replace-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingRoom` · `PUT /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/put`
- **入口资格** 从 `house-lifecycle#replace-room-discover` 提供的当前关系 `ev:replace-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room` · `house-lifecycle#replace-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house` · `roomId` 来自 `house-renovation_domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#replace-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `25` · `name` = `"起居室"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"起居室"` · `caller`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-room/etag` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-room/etag/house-lifecycle%23replace-room-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-room/if-match/house-lifecycle%23replace-room-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-room/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-room/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-room/json-equal/%24%5B%22name%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-room/link/self` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-room/schema` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-room/status`
- **客户端验收场景** `["interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492","read.context-design-bidding-7e3583888db4","house-lifecycle#replace-room"]` · `story` `house-lifecycle` `#/steps/9` · `implementation` `route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/put` · `acceptance` `["house-lifecycle__domain__replace-room__request-preconditionFailed","house-lifecycle__domain__replace-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__replace-room__request-preconditionFailed-missing","house-lifecycle__domain__replace-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["read.context-design-bidding-7e3583888db4","house-lifecycle#replace-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `replaceThingRoom` → 观察 `client-obligation-2f3c3b456a17add0514b4eb9754b2f2556bf83f766a22df73bc9e56511d3ca24`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-2f3c3b456a17add0514b4eb9754b2f2556bf83f766a22df73bc9e56511d3ca24` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `replaceThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":25,"name":"起居室"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/house-lifecycle%23replace-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371--interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492--c2dbada8b3d948f53035298cd0afd39ae7678ae73de2d518bd33a141cf93bee9"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#replace-room`

- **故事步骤** `house-lifecycle` · `replace-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingRoom` · `PUT /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/put`
- **入口资格** 从 `house-lifecycle#replace-room-discover` 提供的当前关系 `ev:replace-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room` · `house-lifecycle#replace-room-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house` · `roomId` 来自 `house-lifecycle_domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#replace-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `25` · `name` = `"起居室"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"起居室"` · `caller`
- **HTTP 义务** `read.context-property-242ba6dcf275/house-lifecycle%23replace-room/etag` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-room/etag/house-lifecycle%23replace-room-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-room/if-match/house-lifecycle%23replace-room-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-room/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-room/json-equal/%24%5B%22id%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-room/json-equal/%24%5B%22name%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-room/link/self` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-room/schema` · `read.context-property-242ba6dcf275/house-lifecycle%23replace-room/status`
- **客户端验收场景** `["interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492","read.context-property-242ba6dcf275","house-lifecycle#replace-room"]` · `story` `house-lifecycle` `#/steps/9` · `implementation` `route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/put` · `acceptance` `["house-lifecycle__domain__replace-room__request-preconditionFailed","house-lifecycle__domain__replace-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__replace-room__request-preconditionFailed-missing","house-lifecycle__domain__replace-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["read.context-property-242ba6dcf275","house-lifecycle#replace-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `replaceThingRoom` → 观察 `client-obligation-22b1110a67c72a553cf2079ccaacc8f1d2f00f51a4ed541ff020b72a93eb4d63`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-22b1110a67c72a553cf2079ccaacc8f1d2f00f51a4ed541ff020b72a93eb4d63` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `replaceThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":25,"name":"起居室"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-property-242ba6dcf275/house-lifecycle%23replace-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371--interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492--6e5aa7569a1af64e6388facdb0bf38c36f74204383e6e207aaf209f73292f6ee"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#replace-room`

- **故事步骤** `house-lifecycle` · `replace-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingRoom` · `PUT /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/put`
- **入口资格** 从 `house-lifecycle#replace-room-discover` 提供的当前关系 `ev:replace-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room` · `house-lifecycle#replace-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house` · `roomId` 来自 `house-renovation_domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#replace-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `25` · `name` = `"起居室"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"起居室"` · `caller`
- **HTTP 义务** `read.context-renovation-7e3583888db4/house-lifecycle%23replace-room/etag` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-room/etag/house-lifecycle%23replace-room-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-room/if-match/house-lifecycle%23replace-room-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-room/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-room/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-room/json-equal/%24%5B%22name%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-room/link/self` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-room/schema` · `read.context-renovation-7e3583888db4/house-lifecycle%23replace-room/status`
- **客户端验收场景** `["interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492","read.context-renovation-7e3583888db4","house-lifecycle#replace-room"]` · `story` `house-lifecycle` `#/steps/9` · `implementation` `route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/put` · `acceptance` `["house-lifecycle__domain__replace-room__request-preconditionFailed","house-lifecycle__domain__replace-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__replace-room__request-preconditionFailed-missing","house-lifecycle__domain__replace-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__replace-room__route.replace.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["read.context-renovation-7e3583888db4","house-lifecycle#replace-room"]`
- **验收步骤** 提供 `area_sqm` → 提供 `name` → 执行 `replaceThingRoom` → 观察 `client-obligation-8b2d8856b57cde924f54649e2d2d5a00525508322e33335d9521332767404adf`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-8b2d8856b57cde924f54649e2d2d5a00525508322e33335d9521332767404adf` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `replaceThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":25,"name":"起居室"},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/house-lifecycle%23replace-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e"></a>

## 发起施工交付申请，开启一个有截止时间的履约窗口

能力卡 [`cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e`](slices/cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e.json)

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e--interaction-524edf2685399bc7e527eddef1ff9173cec5388ecfb58e6b2b6b1d91d4e40605"></a>

### requestRequestConstructionDelivery

施工方完成装修后提交交付申请，请委托方现场验收。

- **交互** `interaction-524edf2685399bc7e527eddef1ff9173cec5388ecfb58e6b2b6b1d91d4e40605`
- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#sign` · `renovation-delivery#request-delivery#discover`
- **关联任务** [`implementation-task-93641da7b08f65475b9577f8f12a47b01686ad543e3cb899a189c77d03c1022d`](tasks.md#implementation-task-93641da7b08f65475b9577f8f12a47b01686ad543e3cb899a189c77d03c1022d) · [`implementation-task-e93afe36c151dd16dc6b5a512b1140c61999f9cec9a9a32850484fa3a1a5e112`](tasks.md#implementation-task-e93afe36c151dd16dc6b5a512b1140c61999f9cec9a9a32850484fa3a1a5e112) · [`implementation-task-aac6b7d4c61f77ff09af9e2eb4c430ba2e2f9378bdf2e50e893237e55aff5ca8`](tasks.md#implementation-task-aac6b7d4c61f77ff09af9e2eb4c430ba2e2f9378bdf2e50e893237e55aff5ca8)
- **关联操作** `requestRequestConstructionDelivery`
- **来源** `story` `renovation-delivery` `#/steps/1` · `implementation` `route.request.ab7512b0-c848-4692-a1e1-c080dde5daa8` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/post`
- **输入责任** `checklist` · `user` · `string` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8` · 来源 `service` · 详情读取 `route.read.ab7512b0-c848-4692-a1e1-c080dde5daa8`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.id` · 来源 `service` · 详情读取 `route.read.ab7512b0-c848-4692-a1e1-c080dde5daa8`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.started_at` · 来源 `service` · 详情读取 `route.read.ab7512b0-c848-4692-a1e1-c080dde5daa8`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.expired_at` · 来源 `service` · 详情读取 `route.read.ab7512b0-c848-4692-a1e1-c080dde5daa8`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.checklist` · 来源 `service` · 详情读取 `route.read.ab7512b0-c848-4692-a1e1-c080dde5daa8`

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e--interaction-524edf2685399bc7e527eddef1ff9173cec5388ecfb58e6b2b6b1d91d4e40605--3a2ac7d4df4c7a06abb1cd94ba8a84b158a8d318b59c2298c15e0276385e0a99"></a>

#### `house-renovation` / `renovation-delivery#request-delivery`

- **故事步骤** `renovation-delivery` · `request-delivery`
- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `requestRequestConstructionDelivery` · `POST /renovation-contracts/{contractId}/construction-delivery` · `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/post`
- **入口资格** 从 `renovation-delivery#request-delivery#discover` 提供的当前关系 `ev:request-construction-delivery` 进入
- **场景前置** `renovation-delivery#sign` · `renovation-delivery#request-delivery#discover`
- **资源绑定** `contractId` 来自 `capture_6_0`
- **用例请求值** `checklist` = `"核对玄关柜尺寸与卧室通行宽度"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-construction-acceptance`
- **详情读取** `readRequestConstructionDelivery` · `GET /construction-deliveries/{constructionDeliveryId}` · `#/paths/~1construction-deliveries~1%7BconstructionDeliveryId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`
- **可读取的响应事实** `$["checklist"]` = `"核对玄关柜尺寸与卧室通行宽度"` · `caller` · `$["expired_at"]` = `"2026-08-26T10:00:00Z"` · `derived` · `$["id"]` = `"home-renovation-request-delivery"` · `service-id` · `$["started_at"]` = `"2026-08-24T10:00:00Z"` · `service-time`
- **HTTP 义务** `house-renovation/renovation-delivery%23request-delivery/identity` · `house-renovation/renovation-delivery%23request-delivery/json-equal/%24%5B%22checklist%22%5D` · `house-renovation/renovation-delivery%23request-delivery/json-equal/%24%5B%22expired_at%22%5D` · `house-renovation/renovation-delivery%23request-delivery/json-equal/%24%5B%22id%22%5D` · `house-renovation/renovation-delivery%23request-delivery/json-equal/%24%5B%22started_at%22%5D` · `house-renovation/renovation-delivery%23request-delivery/link/curies` · `house-renovation/renovation-delivery%23request-delivery/link/ev%3Aconfirm-construction-acceptance` · `house-renovation/renovation-delivery%23request-delivery/link/ev%3Acontract` · `house-renovation/renovation-delivery%23request-delivery/link/self` · `house-renovation/renovation-delivery%23request-delivery/location` · `house-renovation/renovation-delivery%23request-delivery/schema` · `house-renovation/renovation-delivery%23request-delivery/status`
- **客户端验收场景** `["interaction-524edf2685399bc7e527eddef1ff9173cec5388ecfb58e6b2b6b1d91d4e40605","house-renovation","renovation-delivery#request-delivery"]` · `story` `renovation-delivery` `#/steps/1` · `implementation` `route.request.ab7512b0-c848-4692-a1e1-c080dde5daa8` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/post` · `acceptance` `["house-renovation","renovation-delivery#request-delivery"]`
- **验收步骤** 提供 `checklist` → 执行 `requestRequestConstructionDelivery` → 观察 `client-obligation-b155ec995c6c9210c2d8f9004b212912d98959c367f2aa5a2b962fa5bddfe9e0`
- **停止条件** `ab7512b0-c848-4692-a1e1-c080dde5daa8`
- **客户端义务** `client-obligation-b155ec995c6c9210c2d8f9004b212912d98959c367f2aa5a2b962fa5bddfe9e0` · `106e200e-a81d-435f-a11a-3de9aed81901` · `after-action` · `request` · `requestRequestConstructionDelivery` · `real-client` · 预期 `{"fields":{"checklist":"核对玄关柜尺寸与卧室通行宽度"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `house-renovation/renovation-delivery%23request-delivery/status`
- **待确认** `checklist`、`expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e--interaction-524edf2685399bc7e527eddef1ff9173cec5388ecfb58e6b2b6b1d91d4e40605--94415dbab9a00b60783150ef714b7c36349d68069c097c305d1f4bdb49346121"></a>

#### `read.context-design-bidding-7e3583888db4` / `renovation-delivery#request-delivery`

- **故事步骤** `renovation-delivery` · `request-delivery`
- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `requestRequestConstructionDelivery` · `POST /renovation-contracts/{contractId}/construction-delivery` · `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/post`
- **入口资格** 从 `renovation-delivery#request-delivery#discover` 提供的当前关系 `ev:request-construction-delivery` 进入
- **场景前置** `renovation-delivery#sign` · `renovation-delivery#request-delivery#discover`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **用例请求值** `checklist` = `"核对玄关柜尺寸与卧室通行宽度"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-construction-acceptance`
- **详情读取** `readRequestConstructionDelivery` · `GET /construction-deliveries/{constructionDeliveryId}` · `#/paths/~1construction-deliveries~1%7BconstructionDeliveryId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`
- **可读取的响应事实** `$["checklist"]` = `"核对玄关柜尺寸与卧室通行宽度"` · `caller` · `$["expired_at"]` = `"2026-08-26T10:00:00Z"` · `derived` · `$["id"]` = `"home-renovation-request-delivery"` · `service-id` · `$["started_at"]` = `"2026-08-24T10:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/renovation-delivery%23request-delivery/identity` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23request-delivery/json-equal/%24%5B%22checklist%22%5D` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23request-delivery/json-equal/%24%5B%22expired_at%22%5D` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23request-delivery/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23request-delivery/json-equal/%24%5B%22started_at%22%5D` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23request-delivery/link/curies` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23request-delivery/link/ev%3Aconfirm-construction-acceptance` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23request-delivery/link/ev%3Acontract` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23request-delivery/link/self` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23request-delivery/location` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23request-delivery/schema` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23request-delivery/status`
- **客户端验收场景** `["interaction-524edf2685399bc7e527eddef1ff9173cec5388ecfb58e6b2b6b1d91d4e40605","read.context-design-bidding-7e3583888db4","renovation-delivery#request-delivery"]` · `story` `renovation-delivery` `#/steps/1` · `implementation` `route.request.ab7512b0-c848-4692-a1e1-c080dde5daa8` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/post` · `acceptance` `["read.context-design-bidding-7e3583888db4","renovation-delivery#request-delivery"]`
- **验收步骤** 提供 `checklist` → 执行 `requestRequestConstructionDelivery` → 观察 `client-obligation-7a03dd7945996709685b79c89e401ac652402f5df870bbcff40d1295035b642b`
- **停止条件** `ab7512b0-c848-4692-a1e1-c080dde5daa8`
- **客户端义务** `client-obligation-7a03dd7945996709685b79c89e401ac652402f5df870bbcff40d1295035b642b` · `106e200e-a81d-435f-a11a-3de9aed81901` · `after-action` · `request` · `requestRequestConstructionDelivery` · `real-client` · 预期 `{"fields":{"checklist":"核对玄关柜尺寸与卧室通行宽度"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/renovation-delivery%23request-delivery/status`
- **待确认** `checklist`、`expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e--interaction-524edf2685399bc7e527eddef1ff9173cec5388ecfb58e6b2b6b1d91d4e40605--c3d8fa5b53c39b02c2880ad97520e736b295d4ad867b30aeabbb6b441d650544"></a>

#### `read.context-renovation-7e3583888db4` / `renovation-delivery#request-delivery`

- **故事步骤** `renovation-delivery` · `request-delivery`
- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `requestRequestConstructionDelivery` · `POST /renovation-contracts/{contractId}/construction-delivery` · `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/post`
- **入口资格** 从 `renovation-delivery#request-delivery#discover` 提供的当前关系 `ev:request-construction-delivery` 进入
- **场景前置** `renovation-delivery#sign` · `renovation-delivery#request-delivery#discover`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **用例请求值** `checklist` = `"核对玄关柜尺寸与卧室通行宽度"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-construction-acceptance`
- **详情读取** `readRequestConstructionDelivery` · `GET /construction-deliveries/{constructionDeliveryId}` · `#/paths/~1construction-deliveries~1%7BconstructionDeliveryId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`
- **可读取的响应事实** `$["checklist"]` = `"核对玄关柜尺寸与卧室通行宽度"` · `caller` · `$["expired_at"]` = `"2026-08-26T10:00:00Z"` · `derived` · `$["id"]` = `"home-renovation-request-delivery"` · `service-id` · `$["started_at"]` = `"2026-08-24T10:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-renovation-7e3583888db4/renovation-delivery%23request-delivery/identity` · `read.context-renovation-7e3583888db4/renovation-delivery%23request-delivery/json-equal/%24%5B%22checklist%22%5D` · `read.context-renovation-7e3583888db4/renovation-delivery%23request-delivery/json-equal/%24%5B%22expired_at%22%5D` · `read.context-renovation-7e3583888db4/renovation-delivery%23request-delivery/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/renovation-delivery%23request-delivery/json-equal/%24%5B%22started_at%22%5D` · `read.context-renovation-7e3583888db4/renovation-delivery%23request-delivery/link/curies` · `read.context-renovation-7e3583888db4/renovation-delivery%23request-delivery/link/ev%3Aconfirm-construction-acceptance` · `read.context-renovation-7e3583888db4/renovation-delivery%23request-delivery/link/ev%3Acontract` · `read.context-renovation-7e3583888db4/renovation-delivery%23request-delivery/link/self` · `read.context-renovation-7e3583888db4/renovation-delivery%23request-delivery/location` · `read.context-renovation-7e3583888db4/renovation-delivery%23request-delivery/schema` · `read.context-renovation-7e3583888db4/renovation-delivery%23request-delivery/status`
- **客户端验收场景** `["interaction-524edf2685399bc7e527eddef1ff9173cec5388ecfb58e6b2b6b1d91d4e40605","read.context-renovation-7e3583888db4","renovation-delivery#request-delivery"]` · `story` `renovation-delivery` `#/steps/1` · `implementation` `route.request.ab7512b0-c848-4692-a1e1-c080dde5daa8` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/post` · `acceptance` `["read.context-renovation-7e3583888db4","renovation-delivery#request-delivery"]`
- **验收步骤** 提供 `checklist` → 执行 `requestRequestConstructionDelivery` → 观察 `client-obligation-8f30950b638de9b38beb5a531565b9329f4112133a9d407216f0d3aa15a69f3d`
- **停止条件** `ab7512b0-c848-4692-a1e1-c080dde5daa8`
- **客户端义务** `client-obligation-8f30950b638de9b38beb5a531565b9329f4112133a9d407216f0d3aa15a69f3d` · `106e200e-a81d-435f-a11a-3de9aed81901` · `after-action` · `request` · `requestRequestConstructionDelivery` · `real-client` · 预期 `{"fields":{"checklist":"核对玄关柜尺寸与卧室通行宽度"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/renovation-delivery%23request-delivery/status`
- **待确认** `checklist`、`expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e--interaction-6ddf6dd6510739ea6e3d292ef60cd45be9bb04c400a97365c5ac3b0d50e48b95"></a>

### requestRequestConstructionDelivery

施工方完成装修后提交交付申请，请委托方现场验收。

- **交互** `interaction-6ddf6dd6510739ea6e3d292ef60cd45be9bb04c400a97365c5ac3b0d50e48b95`
- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#sign` · `renovation-delivery#request-delivery#discover`
- **关联任务** [`implementation-task-93641da7b08f65475b9577f8f12a47b01686ad543e3cb899a189c77d03c1022d`](tasks.md#implementation-task-93641da7b08f65475b9577f8f12a47b01686ad543e3cb899a189c77d03c1022d) · [`implementation-task-e93afe36c151dd16dc6b5a512b1140c61999f9cec9a9a32850484fa3a1a5e112`](tasks.md#implementation-task-e93afe36c151dd16dc6b5a512b1140c61999f9cec9a9a32850484fa3a1a5e112) · [`implementation-task-aac6b7d4c61f77ff09af9e2eb4c430ba2e2f9378bdf2e50e893237e55aff5ca8`](tasks.md#implementation-task-aac6b7d4c61f77ff09af9e2eb4c430ba2e2f9378bdf2e50e893237e55aff5ca8)
- **关联操作** `requestRequestConstructionDelivery`
- **来源** `story` `renovation-delivery` `#/steps/1` · `implementation` `route.request.ab7512b0-c848-4692-a1e1-c080dde5daa8` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/post` · `acceptance` `["renovation-delivery__http__request-delivery__route.request.ab7512b0-c848-4692-a1e1-c080dde5daa8__auth-unauthenticated","renovation-delivery__http__request-delivery__route.request.ab7512b0-c848-4692-a1e1-c080dde5daa8__auth-unauthenticated#check"]` · `acceptance` `["renovation-delivery__neg__request-delivery__input-missing-required-checklist","renovation-delivery__neg__request-delivery__input-missing-required-checklist#reject"]` · `acceptance` `["renovation-delivery__neg__request-delivery__state-duplicate-singleton","renovation-delivery__neg__request-delivery__state-duplicate-singleton#reject"]`
- **输入责任** `checklist` · `user` · `string` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8` · 来源 `service` · 详情读取 `route.read.ab7512b0-c848-4692-a1e1-c080dde5daa8`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.id` · 来源 `service` · 详情读取 `route.read.ab7512b0-c848-4692-a1e1-c080dde5daa8`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.started_at` · 来源 `service` · 详情读取 `route.read.ab7512b0-c848-4692-a1e1-c080dde5daa8`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.expired_at` · 来源 `service` · 详情读取 `route.read.ab7512b0-c848-4692-a1e1-c080dde5daa8`
- **结果** `accepted` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.checklist` · 来源 `service` · 详情读取 `route.read.ab7512b0-c848-4692-a1e1-c080dde5daa8`
- **失败与恢复** `authorization` · `["renovation-delivery__http__request-delivery__route.request.ab7512b0-c848-4692-a1e1-c080dde5daa8__auth-unauthenticated","renovation-delivery__http__request-delivery__route.request.ab7512b0-c848-4692-a1e1-c080dde5daa8__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["renovation-delivery__neg__request-delivery__input-missing-required-checklist","renovation-delivery__neg__request-delivery__input-missing-required-checklist#reject"]` · input.missing\_required · 字段 `/checklist` · 停止当前操作
- **失败与恢复** `conflict` · `["renovation-delivery__neg__request-delivery__state-duplicate-singleton","renovation-delivery__neg__request-delivery__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e--interaction-6ddf6dd6510739ea6e3d292ef60cd45be9bb04c400a97365c5ac3b0d50e48b95--28faf241f44f599ca30b4f84526c1a9c58e88074a1a3247260976a62035c79cc"></a>

#### `renovation-delivery` / `renovation-delivery#request-delivery`

- **故事步骤** `renovation-delivery` · `request-delivery`
- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `requestRequestConstructionDelivery` · `POST /renovation-contracts/{contractId}/construction-delivery` · `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/post`
- **入口资格** 从 `renovation-delivery#request-delivery#discover` 提供的当前关系 `ev:request-construction-delivery` 进入
- **场景前置** `renovation-delivery#sign` · `renovation-delivery#request-delivery#discover`
- **资源绑定** `contractId` 来自 `capture_6_0`
- **用例请求值** `checklist` = `"核对玄关柜尺寸与卧室通行宽度"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-construction-acceptance`
- **详情读取** `readRequestConstructionDelivery` · `GET /construction-deliveries/{constructionDeliveryId}` · `#/paths/~1construction-deliveries~1%7BconstructionDeliveryId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`
- **可读取的响应事实** `$["checklist"]` = `"核对玄关柜尺寸与卧室通行宽度"` · `caller` · `$["expired_at"]` = `"2026-08-26T10:00:00Z"` · `derived` · `$["id"]` = `"home-renovation-request-delivery"` · `service-id` · `$["started_at"]` = `"2026-08-24T10:00:00Z"` · `service-time`
- **HTTP 义务** `renovation-delivery/renovation-delivery%23request-delivery/identity` · `renovation-delivery/renovation-delivery%23request-delivery/json-equal/%24%5B%22checklist%22%5D` · `renovation-delivery/renovation-delivery%23request-delivery/json-equal/%24%5B%22expired_at%22%5D` · `renovation-delivery/renovation-delivery%23request-delivery/json-equal/%24%5B%22id%22%5D` · `renovation-delivery/renovation-delivery%23request-delivery/json-equal/%24%5B%22started_at%22%5D` · `renovation-delivery/renovation-delivery%23request-delivery/link/curies` · `renovation-delivery/renovation-delivery%23request-delivery/link/ev%3Aconfirm-construction-acceptance` · `renovation-delivery/renovation-delivery%23request-delivery/link/ev%3Acontract` · `renovation-delivery/renovation-delivery%23request-delivery/link/self` · `renovation-delivery/renovation-delivery%23request-delivery/location` · `renovation-delivery/renovation-delivery%23request-delivery/schema` · `renovation-delivery/renovation-delivery%23request-delivery/status`
- **客户端验收场景** `["interaction-6ddf6dd6510739ea6e3d292ef60cd45be9bb04c400a97365c5ac3b0d50e48b95","renovation-delivery","renovation-delivery#request-delivery"]` · `story` `renovation-delivery` `#/steps/1` · `implementation` `route.request.ab7512b0-c848-4692-a1e1-c080dde5daa8` `#/paths/~1renovation-contracts~1%7BcontractId%7D~1construction-delivery/post` · `acceptance` `["renovation-delivery__http__request-delivery__route.request.ab7512b0-c848-4692-a1e1-c080dde5daa8__auth-unauthenticated","renovation-delivery__http__request-delivery__route.request.ab7512b0-c848-4692-a1e1-c080dde5daa8__auth-unauthenticated#check"]` · `acceptance` `["renovation-delivery__neg__request-delivery__input-missing-required-checklist","renovation-delivery__neg__request-delivery__input-missing-required-checklist#reject"]` · `acceptance` `["renovation-delivery__neg__request-delivery__state-duplicate-singleton","renovation-delivery__neg__request-delivery__state-duplicate-singleton#reject"]` · `acceptance` `["renovation-delivery","renovation-delivery#request-delivery"]`
- **验收步骤** 提供 `checklist` → 执行 `requestRequestConstructionDelivery` → 观察 `client-obligation-1d9fc62737c84bfb48580dfadd1f1c3b3c61ec41c3ddf44cf1fb3e532ab38062`
- **停止条件** `ab7512b0-c848-4692-a1e1-c080dde5daa8`
- **客户端义务** `client-obligation-1d9fc62737c84bfb48580dfadd1f1c3b3c61ec41c3ddf44cf1fb3e532ab38062` · `106e200e-a81d-435f-a11a-3de9aed81901` · `after-action` · `request` · `requestRequestConstructionDelivery` · `real-client` · 预期 `{"fields":{"checklist":"核对玄关柜尺寸与卧室通行宽度"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `renovation-delivery/renovation-delivery%23request-delivery/status`
- **待确认** `checklist`、`expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961"></a>

## 更新户型图

能力卡 [`cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961`](slices/cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961.json)

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961--interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571"></a>

### updateThingFloorPlan

更新户型图

- **交互** `interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571`
- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#create-plan` · `house-lifecycle#read-plan` · `house-lifecycle#update-plan-discover`
- **关联任务** [`implementation-task-37b42d771a61c8bf16a22b8128c1ad0c808bf6b8302c07f4c7dc19adb29c7582`](tasks.md#implementation-task-37b42d771a61c8bf16a22b8128c1ad0c808bf6b8302c07f4c7dc19adb29c7582) · [`implementation-task-f420779c4861b7740277712f4bb4fc5225a827725bde4e9b922081f238cd5c96`](tasks.md#implementation-task-f420779c4861b7740277712f4bb4fc5225a827725bde4e9b922081f238cd5c96) · [`implementation-task-8e14ce803865dca64745d8b292f836273e236c86485131a377eed76d422c06a9`](tasks.md#implementation-task-8e14ce803865dca64745d8b292f836273e236c86485131a377eed76d422c06a9)
- **关联操作** `updateThingFloorPlan`
- **来源** `story` `house-lifecycle` `#/steps/3` · `implementation` `route.update.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/patch` · `acceptance` `["rule__rule.floor-plan-layout-present__empty-layout","rule__rule.floor-plan-layout-present__empty-layout#reject"]` · `acceptance` `["house-lifecycle__domain__update-plan__request-preconditionFailed","house-lifecycle__domain__update-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__update-plan__request-preconditionFailed-missing","house-lifecycle__domain__update-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]`
- **输入责任** `layout` · `user` · `string` · 可写 · 选填
- **输入责任** `notes` · `user` · `string` · 可写 · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `drawing_code` · `service` · `string` · 禁填 · 选填 · service-value
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.id` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.drawing_code` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.layout` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **结果** `accepted` · `82c207a6-49af-4574-9152-2f6a66ecd723.notes` · 来源 `service` · 详情读取 `route.read.82c207a6-49af-4574-9152-2f6a66ecd723`
- **失败与恢复** `conflict` · `["rule__rule.floor-plan-layout-present__empty-layout","rule__rule.floor-plan-layout-present__empty-layout#reject"]` · rule.floor-plan-layout-present · 停止当前操作
- **失败与恢复** `conflict` · `["house-lifecycle__domain__update-plan__request-preconditionFailed","house-lifecycle__domain__update-plan__request-preconditionFailed#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `conflict` · `["house-lifecycle__domain__update-plan__request-preconditionFailed-missing","house-lifecycle__domain__update-plan__request-preconditionFailed-missing#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `authorization` · `["house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961--interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571--9060af27a6533fcef6aa1e6ac7a858e09e9b7c9b32d576657ec6ecc8e67934cc"></a>

#### `house-lifecycle` / `house-lifecycle#update-plan`

- **故事步骤** `house-lifecycle` · `update-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingFloorPlan` · `PATCH /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/patch`
- **入口资格** 从 `house-lifecycle#update-plan-discover` 提供的当前关系 `ev:update-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#read-plan` · `house-lifecycle#update-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#update-plan-discover` 的当前版本
- **用例请求值** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller` · `$["notes"]` = `"玄关待复核"` · `caller`
- **HTTP 义务** `house-lifecycle/house-lifecycle%23update-plan/etag` · `house-lifecycle/house-lifecycle%23update-plan/etag/house-lifecycle%23update-plan-discover` · `house-lifecycle/house-lifecycle%23update-plan/if-match/house-lifecycle%23update-plan-discover` · `house-lifecycle/house-lifecycle%23update-plan/json-equal/%24%5B%22drawing_code%22%5D` · `house-lifecycle/house-lifecycle%23update-plan/json-equal/%24%5B%22id%22%5D` · `house-lifecycle/house-lifecycle%23update-plan/json-equal/%24%5B%22layout%22%5D` · `house-lifecycle/house-lifecycle%23update-plan/json-equal/%24%5B%22notes%22%5D` · `house-lifecycle/house-lifecycle%23update-plan/link/self` · `house-lifecycle/house-lifecycle%23update-plan/schema` · `house-lifecycle/house-lifecycle%23update-plan/status`
- **客户端验收场景** `["interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571","house-lifecycle","house-lifecycle#update-plan"]` · `story` `house-lifecycle` `#/steps/3` · `implementation` `route.update.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/patch` · `acceptance` `["rule__rule.floor-plan-layout-present__empty-layout","rule__rule.floor-plan-layout-present__empty-layout#reject"]` · `acceptance` `["house-lifecycle__domain__update-plan__request-preconditionFailed","house-lifecycle__domain__update-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__update-plan__request-preconditionFailed-missing","house-lifecycle__domain__update-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["house-lifecycle","house-lifecycle#update-plan"]`
- **验收步骤** 提供 `layout` → 执行 `updateThingFloorPlan` → 观察 `client-obligation-c3a96a16c19c3e82cdb71a25ef8bae907a37cb160c29cb6b538210da3fa2e8b8`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-c3a96a16c19c3e82cdb71a25ef8bae907a37cb160c29cb6b538210da3fa2e8b8` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `updateThingFloorPlan` · `real-client` · 预期 `{"fields":{"layout":"两室一厅带玄关"},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `house-lifecycle/house-lifecycle%23update-plan/status`
- **待确认** `drawing_code`、`id`、`layout`、`notes` 的界面展示要求尚未声明。

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961--interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571--1dd6245e506b4a7bdc49c416501263d5e5eedcc262bd9b61e902f6fabcc94db7"></a>

#### `house-renovation` / `house-lifecycle#update-plan`

- **故事步骤** `house-lifecycle` · `update-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingFloorPlan` · `PATCH /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/patch`
- **入口资格** 从 `house-lifecycle#update-plan-discover` 提供的当前关系 `ev:update-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#read-plan` · `house-lifecycle#update-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#update-plan-discover` 的当前版本
- **用例请求值** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller` · `$["notes"]` = `"玄关待复核"` · `caller`
- **HTTP 义务** `house-renovation/house-lifecycle%23update-plan/etag` · `house-renovation/house-lifecycle%23update-plan/etag/house-lifecycle%23update-plan-discover` · `house-renovation/house-lifecycle%23update-plan/if-match/house-lifecycle%23update-plan-discover` · `house-renovation/house-lifecycle%23update-plan/json-equal/%24%5B%22drawing_code%22%5D` · `house-renovation/house-lifecycle%23update-plan/json-equal/%24%5B%22id%22%5D` · `house-renovation/house-lifecycle%23update-plan/json-equal/%24%5B%22layout%22%5D` · `house-renovation/house-lifecycle%23update-plan/json-equal/%24%5B%22notes%22%5D` · `house-renovation/house-lifecycle%23update-plan/link/self` · `house-renovation/house-lifecycle%23update-plan/schema` · `house-renovation/house-lifecycle%23update-plan/status`
- **客户端验收场景** `["interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571","house-renovation","house-lifecycle#update-plan"]` · `story` `house-lifecycle` `#/steps/3` · `implementation` `route.update.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/patch` · `acceptance` `["rule__rule.floor-plan-layout-present__empty-layout","rule__rule.floor-plan-layout-present__empty-layout#reject"]` · `acceptance` `["house-lifecycle__domain__update-plan__request-preconditionFailed","house-lifecycle__domain__update-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__update-plan__request-preconditionFailed-missing","house-lifecycle__domain__update-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["house-renovation","house-lifecycle#update-plan"]`
- **验收步骤** 提供 `layout` → 执行 `updateThingFloorPlan` → 观察 `client-obligation-20fc430a54bc9d905504c93679b21e38442c17478f6b43049791e551a8fc89c1`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-20fc430a54bc9d905504c93679b21e38442c17478f6b43049791e551a8fc89c1` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `updateThingFloorPlan` · `real-client` · 预期 `{"fields":{"layout":"两室一厅带玄关"},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `house-renovation/house-lifecycle%23update-plan/status`
- **待确认** `drawing_code`、`id`、`layout`、`notes` 的界面展示要求尚未声明。

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961--interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571--fa35e26cb2426baaea9b820b726e26d42683f2c9ea527ee50ab2ff24686f5bdf"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#update-plan`

- **故事步骤** `house-lifecycle` · `update-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingFloorPlan` · `PATCH /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/patch`
- **入口资格** 从 `house-lifecycle#update-plan-discover` 提供的当前关系 `ev:update-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#read-plan` · `house-lifecycle#update-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#update-plan-discover` 的当前版本
- **用例请求值** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller` · `$["notes"]` = `"玄关待复核"` · `caller`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-plan/etag` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-plan/etag/house-lifecycle%23update-plan-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-plan/if-match/house-lifecycle%23update-plan-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-plan/json-equal/%24%5B%22drawing_code%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-plan/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-plan/json-equal/%24%5B%22layout%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-plan/json-equal/%24%5B%22notes%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-plan/link/self` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-plan/schema` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-plan/status`
- **客户端验收场景** `["interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571","read.context-design-bidding-7e3583888db4","house-lifecycle#update-plan"]` · `story` `house-lifecycle` `#/steps/3` · `implementation` `route.update.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/patch` · `acceptance` `["rule__rule.floor-plan-layout-present__empty-layout","rule__rule.floor-plan-layout-present__empty-layout#reject"]` · `acceptance` `["house-lifecycle__domain__update-plan__request-preconditionFailed","house-lifecycle__domain__update-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__update-plan__request-preconditionFailed-missing","house-lifecycle__domain__update-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["read.context-design-bidding-7e3583888db4","house-lifecycle#update-plan"]`
- **验收步骤** 提供 `layout` → 执行 `updateThingFloorPlan` → 观察 `client-obligation-372aaaf5da583028fd63ceb7d07e2c3670fd92b2600621a66364892d2b936eb1`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-372aaaf5da583028fd63ceb7d07e2c3670fd92b2600621a66364892d2b936eb1` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `updateThingFloorPlan` · `real-client` · 预期 `{"fields":{"layout":"两室一厅带玄关"},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-plan/status`
- **待确认** `drawing_code`、`id`、`layout`、`notes` 的界面展示要求尚未声明。

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961--interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571--79503d411fc234ec36be93b8bec2c3e152eb8a9508c6b48b8b77cbbc740c169e"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#update-plan`

- **故事步骤** `house-lifecycle` · `update-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingFloorPlan` · `PATCH /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/patch`
- **入口资格** 从 `house-lifecycle#update-plan-discover` 提供的当前关系 `ev:update-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#read-plan` · `house-lifecycle#update-plan-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#update-plan-discover` 的当前版本
- **用例请求值** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller` · `$["notes"]` = `"玄关待复核"` · `caller`
- **HTTP 义务** `read.context-property-242ba6dcf275/house-lifecycle%23update-plan/etag` · `read.context-property-242ba6dcf275/house-lifecycle%23update-plan/etag/house-lifecycle%23update-plan-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23update-plan/if-match/house-lifecycle%23update-plan-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23update-plan/json-equal/%24%5B%22drawing_code%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23update-plan/json-equal/%24%5B%22id%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23update-plan/json-equal/%24%5B%22layout%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23update-plan/json-equal/%24%5B%22notes%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23update-plan/link/self` · `read.context-property-242ba6dcf275/house-lifecycle%23update-plan/schema` · `read.context-property-242ba6dcf275/house-lifecycle%23update-plan/status`
- **客户端验收场景** `["interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571","read.context-property-242ba6dcf275","house-lifecycle#update-plan"]` · `story` `house-lifecycle` `#/steps/3` · `implementation` `route.update.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/patch` · `acceptance` `["rule__rule.floor-plan-layout-present__empty-layout","rule__rule.floor-plan-layout-present__empty-layout#reject"]` · `acceptance` `["house-lifecycle__domain__update-plan__request-preconditionFailed","house-lifecycle__domain__update-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__update-plan__request-preconditionFailed-missing","house-lifecycle__domain__update-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["read.context-property-242ba6dcf275","house-lifecycle#update-plan"]`
- **验收步骤** 提供 `layout` → 执行 `updateThingFloorPlan` → 观察 `client-obligation-4b9b62211782e9bfd6e65b7c3e97877dfb59f356e588ceb0b55a4504df2336f2`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-4b9b62211782e9bfd6e65b7c3e97877dfb59f356e588ceb0b55a4504df2336f2` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `updateThingFloorPlan` · `real-client` · 预期 `{"fields":{"layout":"两室一厅带玄关"},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `read.context-property-242ba6dcf275/house-lifecycle%23update-plan/status`
- **待确认** `drawing_code`、`id`、`layout`、`notes` 的界面展示要求尚未声明。

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961--interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571--4173c58a524565707cd99b5e15a86c0121c8ad0f8b2a337f6c72369c055693ba"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#update-plan`

- **故事步骤** `house-lifecycle` · `update-plan`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingFloorPlan` · `PATCH /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/patch`
- **入口资格** 从 `house-lifecycle#update-plan-discover` 提供的当前关系 `ev:update-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#read-plan` · `house-lifecycle#update-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#update-plan-discover` 的当前版本
- **用例请求值** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingFloorPlan` · `GET /houses/{houseId}/floor-plan` · `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/get`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `service-value` · `$["id"]` = `"thing.floor-plan-2"` · `service-id` · `$["layout"]` = `"两室一厅带玄关"` · `caller` · `$["notes"]` = `"玄关待复核"` · `caller`
- **HTTP 义务** `read.context-renovation-7e3583888db4/house-lifecycle%23update-plan/etag` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-plan/etag/house-lifecycle%23update-plan-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-plan/if-match/house-lifecycle%23update-plan-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-plan/json-equal/%24%5B%22drawing_code%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-plan/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-plan/json-equal/%24%5B%22layout%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-plan/json-equal/%24%5B%22notes%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-plan/link/self` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-plan/schema` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-plan/status`
- **客户端验收场景** `["interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571","read.context-renovation-7e3583888db4","house-lifecycle#update-plan"]` · `story` `house-lifecycle` `#/steps/3` · `implementation` `route.update.82c207a6-49af-4574-9152-2f6a66ecd723` `#/paths/~1houses~1%7BhouseId%7D~1floor-plan/patch` · `acceptance` `["rule__rule.floor-plan-layout-present__empty-layout","rule__rule.floor-plan-layout-present__empty-layout#reject"]` · `acceptance` `["house-lifecycle__domain__update-plan__request-preconditionFailed","house-lifecycle__domain__update-plan__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__update-plan__request-preconditionFailed-missing","house-lifecycle__domain__update-plan__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated","house-lifecycle__http__update-plan__route.update.82c207a6-49af-4574-9152-2f6a66ecd723__auth-unauthenticated#check"]` · `acceptance` `["read.context-renovation-7e3583888db4","house-lifecycle#update-plan"]`
- **验收步骤** 提供 `layout` → 执行 `updateThingFloorPlan` → 观察 `client-obligation-deaab34302c4914770b79f3da9f85dad7b14218e95e3546f6441b086baece46b`
- **停止条件** `82c207a6-49af-4574-9152-2f6a66ecd723`
- **客户端义务** `client-obligation-deaab34302c4914770b79f3da9f85dad7b14218e95e3546f6441b086baece46b` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `updateThingFloorPlan` · `real-client` · 预期 `{"fields":{"layout":"两室一厅带玄关"},"forbidden":["drawing_code","id"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/house-lifecycle%23update-plan/status`
- **待确认** `drawing_code`、`id`、`layout`、`notes` 的界面展示要求尚未声明。

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75"></a>

## 更新房间

能力卡 [`cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75`](slices/cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75.json)

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75--interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731"></a>

### updateThingRoom

更新房间

- **交互** `interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731`
- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#add-room` · `house-lifecycle#update-room-discover`
- **关联任务** [`implementation-task-9e9069331569f9b572cf096c95359893c7d442ae9194be5ed2e63763104ba31c`](tasks.md#implementation-task-9e9069331569f9b572cf096c95359893c7d442ae9194be5ed2e63763104ba31c) · [`implementation-task-e39cf13616e95aad32a37659181475361bafc100f391ddca9c3af0ecbecbb6af`](tasks.md#implementation-task-e39cf13616e95aad32a37659181475361bafc100f391ddca9c3af0ecbecbb6af) · [`implementation-task-ca1db4cad3ddf0f087ebcdc010fe23db61d326d2c4375ba926ba49d83250c527`](tasks.md#implementation-task-ca1db4cad3ddf0f087ebcdc010fe23db61d326d2c4375ba926ba49d83250c527)
- **关联操作** `updateThingRoom`
- **来源** `story` `house-lifecycle` `#/steps/8` · `implementation` `route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/patch` · `acceptance` `["house-lifecycle__domain__update-room__request-preconditionFailed","house-lifecycle__domain__update-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__update-room__request-preconditionFailed-missing","house-lifecycle__domain__update-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]`
- **输入责任** `name` · `user` · `string` · 可写 · 选填
- **输入责任** `area_sqm` · `user` · `int` · 可写 · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.id` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.name` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **结果** `accepted` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.area_sqm` · 来源 `service` · 详情读取 `route.read.bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **失败与恢复** `conflict` · `["house-lifecycle__domain__update-room__request-preconditionFailed","house-lifecycle__domain__update-room__request-preconditionFailed#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `conflict` · `["house-lifecycle__domain__update-room__request-preconditionFailed-missing","house-lifecycle__domain__update-room__request-preconditionFailed-missing#reject"]` · request.preconditionFailed · 停止当前操作
- **失败与恢复** `authorization` · `["house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75--interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731--c42a7a9f4cc06c1a9a0221e67b96e5838ac23451c5dca8f90348db8277829891"></a>

#### `house-lifecycle` / `house-lifecycle#update-room`

- **故事步骤** `house-lifecycle` · `update-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingRoom` · `PATCH /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/patch`
- **入口资格** 从 `house-lifecycle#update-room-discover` 提供的当前关系 `ev:update-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house` · `roomId` 来自 `domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#update-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `25`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"客厅"` · `caller`
- **HTTP 义务** `house-lifecycle/house-lifecycle%23update-room/etag` · `house-lifecycle/house-lifecycle%23update-room/etag/house-lifecycle%23update-room-discover` · `house-lifecycle/house-lifecycle%23update-room/if-match/house-lifecycle%23update-room-discover` · `house-lifecycle/house-lifecycle%23update-room/json-equal/%24%5B%22area_sqm%22%5D` · `house-lifecycle/house-lifecycle%23update-room/json-equal/%24%5B%22id%22%5D` · `house-lifecycle/house-lifecycle%23update-room/json-equal/%24%5B%22name%22%5D` · `house-lifecycle/house-lifecycle%23update-room/link/self` · `house-lifecycle/house-lifecycle%23update-room/schema` · `house-lifecycle/house-lifecycle%23update-room/status`
- **客户端验收场景** `["interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731","house-lifecycle","house-lifecycle#update-room"]` · `story` `house-lifecycle` `#/steps/8` · `implementation` `route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/patch` · `acceptance` `["house-lifecycle__domain__update-room__request-preconditionFailed","house-lifecycle__domain__update-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__update-room__request-preconditionFailed-missing","house-lifecycle__domain__update-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["house-lifecycle","house-lifecycle#update-room"]`
- **验收步骤** 提供 `area_sqm` → 执行 `updateThingRoom` → 观察 `client-obligation-e281a7632643115a14d834d55e98342df7f79a4bb45583e49e0a075e7c175354`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-e281a7632643115a14d834d55e98342df7f79a4bb45583e49e0a075e7c175354` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `updateThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":25},"forbidden":["id"]}` · 来源 HTTP 义务 `house-lifecycle/house-lifecycle%23update-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75--interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731--65655894599a5fac9c1e4dee6c5a4b2550341462be55df02ac79cf57e105b348"></a>

#### `house-renovation` / `house-lifecycle#update-room`

- **故事步骤** `house-lifecycle` · `update-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingRoom` · `PATCH /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/patch`
- **入口资格** 从 `house-lifecycle#update-room-discover` 提供的当前关系 `ev:update-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house` · `roomId` 来自 `domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#update-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `25`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"客厅"` · `caller`
- **HTTP 义务** `house-renovation/house-lifecycle%23update-room/etag` · `house-renovation/house-lifecycle%23update-room/etag/house-lifecycle%23update-room-discover` · `house-renovation/house-lifecycle%23update-room/if-match/house-lifecycle%23update-room-discover` · `house-renovation/house-lifecycle%23update-room/json-equal/%24%5B%22area_sqm%22%5D` · `house-renovation/house-lifecycle%23update-room/json-equal/%24%5B%22id%22%5D` · `house-renovation/house-lifecycle%23update-room/json-equal/%24%5B%22name%22%5D` · `house-renovation/house-lifecycle%23update-room/link/self` · `house-renovation/house-lifecycle%23update-room/schema` · `house-renovation/house-lifecycle%23update-room/status`
- **客户端验收场景** `["interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731","house-renovation","house-lifecycle#update-room"]` · `story` `house-lifecycle` `#/steps/8` · `implementation` `route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/patch` · `acceptance` `["house-lifecycle__domain__update-room__request-preconditionFailed","house-lifecycle__domain__update-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__update-room__request-preconditionFailed-missing","house-lifecycle__domain__update-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["house-renovation","house-lifecycle#update-room"]`
- **验收步骤** 提供 `area_sqm` → 执行 `updateThingRoom` → 观察 `client-obligation-0d2074f310d8dcaf1a942147b555e21e6e4cf4d312d67eae3dca734bd86d789c`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-0d2074f310d8dcaf1a942147b555e21e6e4cf4d312d67eae3dca734bd86d789c` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `updateThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":25},"forbidden":["id"]}` · 来源 HTTP 义务 `house-renovation/house-lifecycle%23update-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75--interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731--04f5ad8f2f691a2893956b2766ece6610dafba7675dadde0543bf7f52766d246"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#update-room`

- **故事步骤** `house-lifecycle` · `update-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingRoom` · `PATCH /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/patch`
- **入口资格** 从 `house-lifecycle#update-room-discover` 提供的当前关系 `ev:update-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house` · `roomId` 来自 `house-renovation_domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#update-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `25`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"客厅"` · `caller`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-room/etag` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-room/etag/house-lifecycle%23update-room-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-room/if-match/house-lifecycle%23update-room-discover` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-room/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-room/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-room/json-equal/%24%5B%22name%22%5D` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-room/link/self` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-room/schema` · `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-room/status`
- **客户端验收场景** `["interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731","read.context-design-bidding-7e3583888db4","house-lifecycle#update-room"]` · `story` `house-lifecycle` `#/steps/8` · `implementation` `route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/patch` · `acceptance` `["house-lifecycle__domain__update-room__request-preconditionFailed","house-lifecycle__domain__update-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__update-room__request-preconditionFailed-missing","house-lifecycle__domain__update-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["read.context-design-bidding-7e3583888db4","house-lifecycle#update-room"]`
- **验收步骤** 提供 `area_sqm` → 执行 `updateThingRoom` → 观察 `client-obligation-27e00c02a759e28e7623ba3ed020550900681e5124712b730f522ef55ca98690`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-27e00c02a759e28e7623ba3ed020550900681e5124712b730f522ef55ca98690` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `updateThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":25},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/house-lifecycle%23update-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75--interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731--b86db37780ba40e34e2cc1612a636b65d2ea9737ff61a80d6014eb36ffba5bd7"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#update-room`

- **故事步骤** `house-lifecycle` · `update-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingRoom` · `PATCH /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/patch`
- **入口资格** 从 `house-lifecycle#update-room-discover` 提供的当前关系 `ev:update-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house` · `roomId` 来自 `house-lifecycle_domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#update-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `25`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"客厅"` · `caller`
- **HTTP 义务** `read.context-property-242ba6dcf275/house-lifecycle%23update-room/etag` · `read.context-property-242ba6dcf275/house-lifecycle%23update-room/etag/house-lifecycle%23update-room-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23update-room/if-match/house-lifecycle%23update-room-discover` · `read.context-property-242ba6dcf275/house-lifecycle%23update-room/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23update-room/json-equal/%24%5B%22id%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23update-room/json-equal/%24%5B%22name%22%5D` · `read.context-property-242ba6dcf275/house-lifecycle%23update-room/link/self` · `read.context-property-242ba6dcf275/house-lifecycle%23update-room/schema` · `read.context-property-242ba6dcf275/house-lifecycle%23update-room/status`
- **客户端验收场景** `["interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731","read.context-property-242ba6dcf275","house-lifecycle#update-room"]` · `story` `house-lifecycle` `#/steps/8` · `implementation` `route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/patch` · `acceptance` `["house-lifecycle__domain__update-room__request-preconditionFailed","house-lifecycle__domain__update-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__update-room__request-preconditionFailed-missing","house-lifecycle__domain__update-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["read.context-property-242ba6dcf275","house-lifecycle#update-room"]`
- **验收步骤** 提供 `area_sqm` → 执行 `updateThingRoom` → 观察 `client-obligation-a89bf86159e0c1be2d8294b892703b4ff0c24adc7b56cf79ca86e27b7d47193a`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-a89bf86159e0c1be2d8294b892703b4ff0c24adc7b56cf79ca86e27b7d47193a` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `updateThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":25},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-property-242ba6dcf275/house-lifecycle%23update-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75--interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731--921af1b95760fc7e83e3a5eba2bc3f33df8d89ede429f8b01fa157fe262ba4a2"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#update-room`

- **故事步骤** `house-lifecycle` · `update-room`
- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingRoom` · `PATCH /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/patch`
- **入口资格** 从 `house-lifecycle#update-room-discover` 提供的当前关系 `ev:update-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house` · `roomId` 来自 `house-renovation_domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#update-room-discover` 的当前版本
- **用例请求值** `area_sqm` = `25`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `readThingRoom` · `GET /houses/{houseId}/rooms/{roomId}` · `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/get`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `caller` · `$["id"]` = `"thing.room-4"` · `service-id` · `$["name"]` = `"客厅"` · `caller`
- **HTTP 义务** `read.context-renovation-7e3583888db4/house-lifecycle%23update-room/etag` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-room/etag/house-lifecycle%23update-room-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-room/if-match/house-lifecycle%23update-room-discover` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-room/json-equal/%24%5B%22area_sqm%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-room/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-room/json-equal/%24%5B%22name%22%5D` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-room/link/self` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-room/schema` · `read.context-renovation-7e3583888db4/house-lifecycle%23update-room/status`
- **客户端验收场景** `["interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731","read.context-renovation-7e3583888db4","house-lifecycle#update-room"]` · `story` `house-lifecycle` `#/steps/8` · `implementation` `route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c` `#/paths/~1houses~1%7BhouseId%7D~1rooms~1%7BroomId%7D/patch` · `acceptance` `["house-lifecycle__domain__update-room__request-preconditionFailed","house-lifecycle__domain__update-room__request-preconditionFailed#reject"]` · `acceptance` `["house-lifecycle__domain__update-room__request-preconditionFailed-missing","house-lifecycle__domain__update-room__request-preconditionFailed-missing#reject"]` · `acceptance` `["house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated","house-lifecycle__http__update-room__route.update.bd73fed9-5d11-485a-a0e8-675b4a1ef00c__auth-unauthenticated#check"]` · `acceptance` `["read.context-renovation-7e3583888db4","house-lifecycle#update-room"]`
- **验收步骤** 提供 `area_sqm` → 执行 `updateThingRoom` → 观察 `client-obligation-d6970fcb2230ec7f1a7c2efc4a81adc4ce90e6d5def8d3651c96df9bf6e468ce`
- **停止条件** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c`
- **客户端义务** `client-obligation-d6970fcb2230ec7f1a7c2efc4a81adc4ce90e6d5def8d3651c96df9bf6e468ce` · `66a59747-0508-452c-b3e9-97a2b1ec4e4c` · `after-action` · `request` · `updateThingRoom` · `real-client` · 预期 `{"fields":{"area_sqm":25},"forbidden":["id"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/house-lifecycle%23update-room/status`
- **待确认** `area_sqm`、`id`、`name` 的界面展示要求尚未声明。

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5"></a>

## 接受装修设计方案并签署装修施工合同

能力卡 [`cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5`](slices/cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5.json)

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5--interaction-9b76ec21721b65968541e1235122afb5a530cec421e586b4a52e23a0ac997737"></a>

### sign-from-proposal.design-planContractRenovationContract

招标业主接受中选设计方案，签署指定房产的施工合同。

- **交互** `interaction-9b76ec21721b65968541e1235122afb5a530cec421e586b4a52e23a0ac997737`
- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#submit-plan` · `renovation-delivery#sign#discover`
- **关联任务** [`implementation-task-5ddeb07f10970e3460727c8a317ecb8100a92a5d8689f84ba119e2bc06357563`](tasks.md#implementation-task-5ddeb07f10970e3460727c8a317ecb8100a92a5d8689f84ba119e2bc06357563) · [`implementation-task-89d5a7134c2ae6e3ace5f1faead8d1f61383e244fdf3b93d6088876098bdccb1`](tasks.md#implementation-task-89d5a7134c2ae6e3ace5f1faead8d1f61383e244fdf3b93d6088876098bdccb1) · [`implementation-task-9c7109caa87b124526a46c3820eb6bf39fa1ae1cd61b2e68841f01e60b231b10`](tasks.md#implementation-task-9c7109caa87b124526a46c3820eb6bf39fa1ae1cd61b2e68841f01e60b231b10)
- **关联操作** `sign-from-proposal.design-planContractRenovationContract`
- **来源** `story` `renovation-delivery` `#/steps/0` · `implementation` `route.sign-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/post` · `acceptance` `["renovation-delivery__http__sign__route.sign-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515__auth-unauthenticated","renovation-delivery__http__sign__route.sign-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515__auth-unauthenticated#check"]` · `acceptance` `["renovation-delivery__neg__sign__input-missing-required-scope","renovation-delivery__neg__sign__input-missing-required-scope#reject"]`
- **输入责任** `scope` · `user` · `string` · 可写 · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `house_id` · `service` · `id` · 禁填 · 选填 · service-value
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515` · 来源 `service` · 详情读取 `route.read.f7f04439-9ec6-4a95-8120-56f15a759515`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.id` · 来源 `service` · 详情读取 `route.read.f7f04439-9ec6-4a95-8120-56f15a759515`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.signed_at` · 来源 `service` · 详情读取 `route.read.f7f04439-9ec6-4a95-8120-56f15a759515`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.house_id` · 来源 `service` · 详情读取 `route.read.f7f04439-9ec6-4a95-8120-56f15a759515`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.scope` · 来源 `service` · 详情读取 `route.read.f7f04439-9ec6-4a95-8120-56f15a759515`
- **失败与恢复** `authorization` · `["renovation-delivery__http__sign__route.sign-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515__auth-unauthenticated","renovation-delivery__http__sign__route.sign-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["renovation-delivery__neg__sign__input-missing-required-scope","renovation-delivery__neg__sign__input-missing-required-scope#reject"]` · input.missing\_required · 字段 `/scope` · 停止当前操作

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5--interaction-9b76ec21721b65968541e1235122afb5a530cec421e586b4a52e23a0ac997737--a6b28fb30489007d6bffbfbb68c2364fe921f295bf06743e6a7508471f9b698d"></a>

#### `renovation-delivery` / `renovation-delivery#sign`

- **故事步骤** `renovation-delivery` · `sign`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `sign-from-proposal.design-planContractRenovationContract` · `POST /design-briefs/{briefId}/design-plan/renovation-contracts` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/post`
- **入口资格** 从 `renovation-delivery#sign#discover` 提供的当前关系 `ev:sign-renovation-contract` 进入
- **场景前置** `design-bidding#submit-plan` · `renovation-delivery#sign#discover`
- **资源绑定** `briefId` 来自 `capture_2_0`
- **用例请求值** `scope` = `"按中选方案改造玄关并保留卧室布局"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-construction-delivery`
- **详情读取** `readContractRenovationContract` · `GET /renovation-contracts/{contractId}` · `#/paths/~1renovation-contracts~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["house_id"]` = `"house-wutong-18"` · `service-value` · `$["id"]` = `"home-renovation-sign"` · `service-id` · `$["scope"]` = `"按中选方案改造玄关并保留卧室布局"` · `caller` · `$["signed_at"]` = `"2026-08-10T12:00:00Z"` · `service-time`
- **HTTP 义务** `renovation-delivery/renovation-delivery%23sign/identity` · `renovation-delivery/renovation-delivery%23sign/json-equal/%24%5B%22house_id%22%5D` · `renovation-delivery/renovation-delivery%23sign/json-equal/%24%5B%22id%22%5D` · `renovation-delivery/renovation-delivery%23sign/json-equal/%24%5B%22scope%22%5D` · `renovation-delivery/renovation-delivery%23sign/json-equal/%24%5B%22signed_at%22%5D` · `renovation-delivery/renovation-delivery%23sign/link/curies` · `renovation-delivery/renovation-delivery%23sign/link/ev%3Aproposal` · `renovation-delivery/renovation-delivery%23sign/link/ev%3Arequest-construction-delivery` · `renovation-delivery/renovation-delivery%23sign/link/ev%3Asubject` · `renovation-delivery/renovation-delivery%23sign/link/self` · `renovation-delivery/renovation-delivery%23sign/location` · `renovation-delivery/renovation-delivery%23sign/schema` · `renovation-delivery/renovation-delivery%23sign/status`
- **客户端验收场景** `["interaction-9b76ec21721b65968541e1235122afb5a530cec421e586b4a52e23a0ac997737","renovation-delivery","renovation-delivery#sign"]` · `story` `renovation-delivery` `#/steps/0` · `implementation` `route.sign-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/post` · `acceptance` `["renovation-delivery__http__sign__route.sign-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515__auth-unauthenticated","renovation-delivery__http__sign__route.sign-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515__auth-unauthenticated#check"]` · `acceptance` `["renovation-delivery__neg__sign__input-missing-required-scope","renovation-delivery__neg__sign__input-missing-required-scope#reject"]` · `acceptance` `["renovation-delivery","renovation-delivery#sign"]`
- **验收步骤** 提供 `scope` → 执行 `sign-from-proposal.design-planContractRenovationContract` → 观察 `client-obligation-1d0b91bc7eeaa9793b32c6faca0655db079e069e9b0e5f1ba5c01694505af2b2`
- **停止条件** `f7f04439-9ec6-4a95-8120-56f15a759515`
- **客户端义务** `client-obligation-1d0b91bc7eeaa9793b32c6faca0655db079e069e9b0e5f1ba5c01694505af2b2` · `d212e3e5-c592-4240-a91d-c130f871fb8e` · `after-action` · `request` · `sign-from-proposal.design-planContractRenovationContract` · `real-client` · 预期 `{"fields":{"scope":"按中选方案改造玄关并保留卧室布局"},"forbidden":["house_id","id","signed_at"]}` · 来源 HTTP 义务 `renovation-delivery/renovation-delivery%23sign/status`
- **待确认** `house_id`、`id`、`scope`、`signed_at` 的界面展示要求尚未声明。

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5--interaction-efb1fa70bfc145dc254982135db6cb18b16f6bc65d74cc2fddf39e5ebb7abe7b"></a>

### sign-from-proposal.design-planContractRenovationContract

招标业主接受中选设计方案，签署指定房产的施工合同。

- **交互** `interaction-efb1fa70bfc145dc254982135db6cb18b16f6bc65d74cc2fddf39e5ebb7abe7b`
- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#submit-plan` · `renovation-delivery#sign#discover`
- **关联任务** [`implementation-task-5ddeb07f10970e3460727c8a317ecb8100a92a5d8689f84ba119e2bc06357563`](tasks.md#implementation-task-5ddeb07f10970e3460727c8a317ecb8100a92a5d8689f84ba119e2bc06357563) · [`implementation-task-89d5a7134c2ae6e3ace5f1faead8d1f61383e244fdf3b93d6088876098bdccb1`](tasks.md#implementation-task-89d5a7134c2ae6e3ace5f1faead8d1f61383e244fdf3b93d6088876098bdccb1) · [`implementation-task-9c7109caa87b124526a46c3820eb6bf39fa1ae1cd61b2e68841f01e60b231b10`](tasks.md#implementation-task-9c7109caa87b124526a46c3820eb6bf39fa1ae1cd61b2e68841f01e60b231b10)
- **关联操作** `sign-from-proposal.design-planContractRenovationContract`
- **来源** `story` `renovation-delivery` `#/steps/0` · `implementation` `route.sign-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/post`
- **输入责任** `scope` · `user` · `string` · 可写 · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `house_id` · `service` · `id` · 禁填 · 选填 · service-value
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515` · 来源 `service` · 详情读取 `route.read.f7f04439-9ec6-4a95-8120-56f15a759515`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.id` · 来源 `service` · 详情读取 `route.read.f7f04439-9ec6-4a95-8120-56f15a759515`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.signed_at` · 来源 `service` · 详情读取 `route.read.f7f04439-9ec6-4a95-8120-56f15a759515`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.house_id` · 来源 `service` · 详情读取 `route.read.f7f04439-9ec6-4a95-8120-56f15a759515`
- **结果** `accepted` · `f7f04439-9ec6-4a95-8120-56f15a759515.scope` · 来源 `service` · 详情读取 `route.read.f7f04439-9ec6-4a95-8120-56f15a759515`

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5--interaction-efb1fa70bfc145dc254982135db6cb18b16f6bc65d74cc2fddf39e5ebb7abe7b--f48f2242789209e02891e78cdc0c2db257ccc174dcc2bd32dc66c2f0601d9efe"></a>

#### `house-renovation` / `renovation-delivery#sign`

- **故事步骤** `renovation-delivery` · `sign`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `sign-from-proposal.design-planContractRenovationContract` · `POST /design-briefs/{briefId}/design-plan/renovation-contracts` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/post`
- **入口资格** 从 `renovation-delivery#sign#discover` 提供的当前关系 `ev:sign-renovation-contract` 进入
- **场景前置** `design-bidding#submit-plan` · `renovation-delivery#sign#discover`
- **资源绑定** `briefId` 来自 `capture_2_0`
- **用例请求值** `scope` = `"按中选方案改造玄关并保留卧室布局"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-construction-delivery`
- **详情读取** `readContractRenovationContract` · `GET /renovation-contracts/{contractId}` · `#/paths/~1renovation-contracts~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["house_id"]` = `"house-wutong-18"` · `service-value` · `$["id"]` = `"home-renovation-sign"` · `service-id` · `$["scope"]` = `"按中选方案改造玄关并保留卧室布局"` · `caller` · `$["signed_at"]` = `"2026-08-10T12:00:00Z"` · `service-time`
- **HTTP 义务** `house-renovation/renovation-delivery%23sign/identity` · `house-renovation/renovation-delivery%23sign/json-equal/%24%5B%22house_id%22%5D` · `house-renovation/renovation-delivery%23sign/json-equal/%24%5B%22id%22%5D` · `house-renovation/renovation-delivery%23sign/json-equal/%24%5B%22scope%22%5D` · `house-renovation/renovation-delivery%23sign/json-equal/%24%5B%22signed_at%22%5D` · `house-renovation/renovation-delivery%23sign/link/curies` · `house-renovation/renovation-delivery%23sign/link/ev%3Aproposal` · `house-renovation/renovation-delivery%23sign/link/ev%3Arequest-construction-delivery` · `house-renovation/renovation-delivery%23sign/link/ev%3Asubject` · `house-renovation/renovation-delivery%23sign/link/self` · `house-renovation/renovation-delivery%23sign/location` · `house-renovation/renovation-delivery%23sign/schema` · `house-renovation/renovation-delivery%23sign/status`
- **客户端验收场景** `["interaction-efb1fa70bfc145dc254982135db6cb18b16f6bc65d74cc2fddf39e5ebb7abe7b","house-renovation","renovation-delivery#sign"]` · `story` `renovation-delivery` `#/steps/0` · `implementation` `route.sign-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/post` · `acceptance` `["house-renovation","renovation-delivery#sign"]`
- **验收步骤** 提供 `scope` → 执行 `sign-from-proposal.design-planContractRenovationContract` → 观察 `client-obligation-35efb3f7641070d7f8eca3fcc2cae70baf971469549e7c038b047cdbf7f58d86`
- **停止条件** `f7f04439-9ec6-4a95-8120-56f15a759515`
- **客户端义务** `client-obligation-35efb3f7641070d7f8eca3fcc2cae70baf971469549e7c038b047cdbf7f58d86` · `d212e3e5-c592-4240-a91d-c130f871fb8e` · `after-action` · `request` · `sign-from-proposal.design-planContractRenovationContract` · `real-client` · 预期 `{"fields":{"scope":"按中选方案改造玄关并保留卧室布局"},"forbidden":["house_id","id","signed_at"]}` · 来源 HTTP 义务 `house-renovation/renovation-delivery%23sign/status`
- **待确认** `house_id`、`id`、`scope`、`signed_at` 的界面展示要求尚未声明。

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5--interaction-efb1fa70bfc145dc254982135db6cb18b16f6bc65d74cc2fddf39e5ebb7abe7b--7cd544e90d1c5e30411ab708374e6c7e16e3e27f9b50b36698f516b15606b848"></a>

#### `read.context-design-bidding-7e3583888db4` / `renovation-delivery#sign`

- **故事步骤** `renovation-delivery` · `sign`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `sign-from-proposal.design-planContractRenovationContract` · `POST /design-briefs/{briefId}/design-plan/renovation-contracts` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/post`
- **入口资格** 从 `renovation-delivery#sign#discover` 提供的当前关系 `ev:sign-renovation-contract` 进入
- **场景前置** `design-bidding#submit-plan` · `renovation-delivery#sign#discover`
- **资源绑定** `briefId` 来自 `house-renovation_capture_2_0`
- **用例请求值** `scope` = `"按中选方案改造玄关并保留卧室布局"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-construction-delivery`
- **详情读取** `readContractRenovationContract` · `GET /renovation-contracts/{contractId}` · `#/paths/~1renovation-contracts~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["house_id"]` = `"house-wutong-18"` · `service-value` · `$["id"]` = `"home-renovation-sign"` · `service-id` · `$["scope"]` = `"按中选方案改造玄关并保留卧室布局"` · `caller` · `$["signed_at"]` = `"2026-08-10T12:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/identity` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/json-equal/%24%5B%22house_id%22%5D` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/json-equal/%24%5B%22id%22%5D` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/json-equal/%24%5B%22scope%22%5D` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/json-equal/%24%5B%22signed_at%22%5D` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/link/curies` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/link/ev%3Aproposal` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/link/ev%3Arequest-construction-delivery` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/link/ev%3Asubject` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/link/self` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/location` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/schema` · `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/status`
- **客户端验收场景** `["interaction-efb1fa70bfc145dc254982135db6cb18b16f6bc65d74cc2fddf39e5ebb7abe7b","read.context-design-bidding-7e3583888db4","renovation-delivery#sign"]` · `story` `renovation-delivery` `#/steps/0` · `implementation` `route.sign-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/post` · `acceptance` `["read.context-design-bidding-7e3583888db4","renovation-delivery#sign"]`
- **验收步骤** 提供 `scope` → 执行 `sign-from-proposal.design-planContractRenovationContract` → 观察 `client-obligation-50d09ceb62736b8a42e612a687fa2273f1495d7ef88f9a85cfbdd0f442614ded`
- **停止条件** `f7f04439-9ec6-4a95-8120-56f15a759515`
- **客户端义务** `client-obligation-50d09ceb62736b8a42e612a687fa2273f1495d7ef88f9a85cfbdd0f442614ded` · `d212e3e5-c592-4240-a91d-c130f871fb8e` · `after-action` · `request` · `sign-from-proposal.design-planContractRenovationContract` · `real-client` · 预期 `{"fields":{"scope":"按中选方案改造玄关并保留卧室布局"},"forbidden":["house_id","id","signed_at"]}` · 来源 HTTP 义务 `read.context-design-bidding-7e3583888db4/renovation-delivery%23sign/status`
- **待确认** `house_id`、`id`、`scope`、`signed_at` 的界面展示要求尚未声明。

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5--interaction-efb1fa70bfc145dc254982135db6cb18b16f6bc65d74cc2fddf39e5ebb7abe7b--1ef9457fa297e7f65c0ef96de3438290becb191a1d921a1f2b834d8679ee2342"></a>

#### `read.context-renovation-7e3583888db4` / `renovation-delivery#sign`

- **故事步骤** `renovation-delivery` · `sign`
- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `sign-from-proposal.design-planContractRenovationContract` · `POST /design-briefs/{briefId}/design-plan/renovation-contracts` · `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/post`
- **入口资格** 从 `renovation-delivery#sign#discover` 提供的当前关系 `ev:sign-renovation-contract` 进入
- **场景前置** `design-bidding#submit-plan` · `renovation-delivery#sign#discover`
- **资源绑定** `briefId` 来自 `house-renovation_capture_2_0`
- **用例请求值** `scope` = `"按中选方案改造玄关并保留卧室布局"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-construction-delivery`
- **详情读取** `readContractRenovationContract` · `GET /renovation-contracts/{contractId}` · `#/paths/~1renovation-contracts~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["house_id"]` = `"house-wutong-18"` · `service-value` · `$["id"]` = `"home-renovation-sign"` · `service-id` · `$["scope"]` = `"按中选方案改造玄关并保留卧室布局"` · `caller` · `$["signed_at"]` = `"2026-08-10T12:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-renovation-7e3583888db4/renovation-delivery%23sign/identity` · `read.context-renovation-7e3583888db4/renovation-delivery%23sign/json-equal/%24%5B%22house_id%22%5D` · `read.context-renovation-7e3583888db4/renovation-delivery%23sign/json-equal/%24%5B%22id%22%5D` · `read.context-renovation-7e3583888db4/renovation-delivery%23sign/json-equal/%24%5B%22scope%22%5D` · `read.context-renovation-7e3583888db4/renovation-delivery%23sign/json-equal/%24%5B%22signed_at%22%5D` · `read.context-renovation-7e3583888db4/renovation-delivery%23sign/link/curies` · `read.context-renovation-7e3583888db4/renovation-delivery%23sign/link/ev%3Aproposal` · `read.context-renovation-7e3583888db4/renovation-delivery%23sign/link/ev%3Arequest-construction-delivery` · `read.context-renovation-7e3583888db4/renovation-delivery%23sign/link/ev%3Asubject` · `read.context-renovation-7e3583888db4/renovation-delivery%23sign/link/self` · `read.context-renovation-7e3583888db4/renovation-delivery%23sign/location` · `read.context-renovation-7e3583888db4/renovation-delivery%23sign/schema` · `read.context-renovation-7e3583888db4/renovation-delivery%23sign/status`
- **客户端验收场景** `["interaction-efb1fa70bfc145dc254982135db6cb18b16f6bc65d74cc2fddf39e5ebb7abe7b","read.context-renovation-7e3583888db4","renovation-delivery#sign"]` · `story` `renovation-delivery` `#/steps/0` · `implementation` `route.sign-from-57a1d9bf-668b-42c6-8b6f-38fc54a739dc.f7f04439-9ec6-4a95-8120-56f15a759515` `#/paths/~1design-briefs~1%7BbriefId%7D~1design-plan~1renovation-contracts/post` · `acceptance` `["read.context-renovation-7e3583888db4","renovation-delivery#sign"]`
- **验收步骤** 提供 `scope` → 执行 `sign-from-proposal.design-planContractRenovationContract` → 观察 `client-obligation-808ad916125147e750ee6d19ff077d5490cf2a5aa52f3ce66251bec274656ee6`
- **停止条件** `f7f04439-9ec6-4a95-8120-56f15a759515`
- **客户端义务** `client-obligation-808ad916125147e750ee6d19ff077d5490cf2a5aa52f3ce66251bec274656ee6` · `d212e3e5-c592-4240-a91d-c130f871fb8e` · `after-action` · `request` · `sign-from-proposal.design-planContractRenovationContract` · `real-client` · 预期 `{"fields":{"scope":"按中选方案改造玄关并保留卧室布局"},"forbidden":["house_id","id","signed_at"]}` · 来源 HTTP 义务 `read.context-renovation-7e3583888db4/renovation-delivery%23sign/status`
- **待确认** `house_id`、`id`、`scope`、`signed_at` 的界面展示要求尚未声明。

## 待确认与未编译

- `unsupported` Service discovery has no separate domain implementation.（`api.root`、`getApiRoot`）
- `missing-observation` No authored client observation for list-from-thing.houseRfpDesignBrief.（`cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd`、`interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-1"]`、`["interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-1"]`）
- `missing-observation` No authored client observation for list-from-thing.houseRfpDesignBrief.（`cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd`、`interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-2"]`、`["interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-2"]`）
- `missing-observation` No authored client observation for readRfpDesignBrief.（`cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7`、`interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-8"]`、`["interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-8"]`）
- `missing-observation` No authored client observation for readRfpDesignBrief.（`cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7`、`interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-7"]`、`["interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-7"]`）
- `missing-observation` No authored client observation for readProposalDesignPlan.（`cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30`、`interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-6"]`、`["interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-6"]`）
- `missing-observation` No authored client observation for readProposalDesignPlan.（`cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30`、`interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-5"]`、`["interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-5"]`）
- `missing-observation` No authored client observation for readRequestConstructionDelivery.（`cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008`、`interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-10"]`、`["interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-10"]`）
- `missing-observation` No authored client observation for readRequestConstructionDelivery.（`cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008`、`interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-9"]`、`["interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-9"]`）
- `missing-observation` No authored client observation for readConfirmationConstructionAcceptance.（`cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab`、`interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-5"]`、`["interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-5"]`）
- `missing-observation` No authored client observation for readConfirmationConstructionAcceptance.（`cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab`、`interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-6"]`、`["interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-6"]`）
- `missing-observation` No authored client observation for readContractRenovationContract.（`cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373`、`interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-8"]`、`["interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-8"]`）
- `missing-observation` No authored client observation for readContractRenovationContract.（`cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373`、`interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-7"]`、`["interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-7"]`）
- `missing-observation` No authored client observation for read-from-rfp.design-briefProposalDesignPlan.（`cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188`、`interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-3"]`、`["interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-3"]`）
- `missing-observation` No authored client observation for read-from-rfp.design-briefProposalDesignPlan.（`cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188`、`interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4`、`["read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-4"]`、`["interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4","read.context-design-bidding-6bfc27a58807","read.context-design-bidding-6bfc27a58807#get-4"]`）
- `missing-observation` No authored client observation for read-from-proposal.design-planContractRenovationContract.（`cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22`、`interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967`、`["read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-1"]`、`["interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967","read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-1"]`）
- `missing-observation` No authored client observation for read-from-proposal.design-planContractRenovationContract.（`cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22`、`interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22`、`["read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-2"]`、`["interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22","read.context-design-bidding-7e3583888db4","read.context-design-bidding-7e3583888db4#get-2"]`）
- `missing-observation` No authored client observation for read-from-request.construction-deliveryConfirmationConstructionAcceptance.（`cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547`、`interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-4"]`、`["interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-4"]`）
- `missing-observation` No authored client observation for read-from-request.construction-deliveryConfirmationConstructionAcceptance.（`cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547`、`interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-3"]`、`["interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-3"]`）
- `missing-observation` No authored client observation for read-from-contract.renovation-contractRequestConstructionDelivery.（`cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115`、`interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-1"]`、`["interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-1"]`）
- `missing-observation` No authored client observation for read-from-contract.renovation-contractRequestConstructionDelivery.（`cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115`、`interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57`、`["read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-2"]`、`["interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57","read.context-renovation-7e3583888db4","read.context-renovation-7e3583888db4#get-2"]`）
