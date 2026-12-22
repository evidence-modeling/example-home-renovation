# 业务调用说明

[研发任务](tasks.md) · [实现计划](plan.json) · [HTTP 验收计划](../../acceptance/evidence-acceptance.json)

<a id="cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd"></a>

## [读取资源集合](slices/cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd.json)

<a id="cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd--interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062"></a>

### 读取资源集合

- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#open-brief` · `design-bidding#read-house`
- **关联任务** [服务端](tasks.md#implementation-task-1a6365b292b6b8c48a451b28aa232ec73d6ff0aa2c4f7242cdb56be44b9779b8) · [前端对接](tasks.md#implementation-task-c289e652e650f8a8385fdf8b8325ce334825acdf7ae42a5e2d658cb9db415f13) · [HTTP 验收](tasks.md#implementation-task-26d9eee14f7641f56371a4357f9a3716a242a3ed2a53bf8ed4eb2c650707ee37)
- **成功结果** `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements`

<a id="cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd--interaction-50c01310e05afec589a60c20c6fca12f4914a249bace59ca9b6e2d13a352d062--a40cc2eb3cd3d15bb24d8bb386c64cff91105a847b03e43f4f2de583f394e811"></a>

#### `read.context-design-bidding-6bfc27a58807#get-1`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `list-from-thing.houseRfpDesignBrief` · `GET /houses/{houseId}/design-briefs`
- **场景前置** `design-bidding#open-brief` · `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `design-bidding_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd--interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f"></a>

### 读取资源集合

- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#open-brief` · `design-bidding#read-house`
- **关联任务** [服务端](tasks.md#implementation-task-1a6365b292b6b8c48a451b28aa232ec73d6ff0aa2c4f7242cdb56be44b9779b8) · [前端对接](tasks.md#implementation-task-c289e652e650f8a8385fdf8b8325ce334825acdf7ae42a5e2d658cb9db415f13) · [HTTP 验收](tasks.md#implementation-task-26d9eee14f7641f56371a4357f9a3716a242a3ed2a53bf8ed4eb2c650707ee37)
- **成功结果** `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements`

<a id="cap-read-route-list-from-e7f04c45-be4b-419a--37979756a7c4733cb8fccb764455038320aed19e8d9c3704711eb95e7c6c2dcd--interaction-5bcdb7dff419f6da557f5137096d23fcd8bae801bc59a13b2ec89c062bb3566f--3b3863859e3c8851e41df2ca954e61642b142844ce7c041c835ab18685dae97a"></a>

#### `read.context-design-bidding-6bfc27a58807#get-2`

- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `list-from-thing.houseRfpDesignBrief` · `GET /houses/{houseId}/design-briefs`
- **场景前置** `design-bidding#open-brief` · `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `design-bidding_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7"></a>

## [读取资源详情](slices/cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7.json)

<a id="cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7--interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e"></a>

### 读取资源详情

- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#open-brief`
- **关联任务** [服务端](tasks.md#implementation-task-94288dc11fe8b4600a8ba3331b3bcb4784ecde44212b92ef7eaa414005f326bb) · [前端对接](tasks.md#implementation-task-5f89438328ea35507373a30bee42f27ada60ec1776b699c38a08498f4fe76c36) · [HTTP 验收](tasks.md#implementation-task-9ec168a8e5c26f435198ae2745254bd421bf032c85afe31b0e331381832b81d7)
- **成功结果** `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements`

<a id="cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7--interaction-29cb711acbdf8b63f70064bea727a1a4a6d4261530b26585493b5544005bd13e--5e609d857b29535f61c46c8f2d9ae0ca50e7003168331c5bd0395466bf7649f5"></a>

#### `read.context-design-bidding-6bfc27a58807#get-8`

- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `readRfpDesignBrief` · `GET /design-briefs/{briefId}`
- **场景前置** `design-bidding#open-brief`
- **资源绑定** `briefId` 来自 `design-bidding_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7--interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13"></a>

### 读取资源详情

- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#open-brief`
- **关联任务** [服务端](tasks.md#implementation-task-94288dc11fe8b4600a8ba3331b3bcb4784ecde44212b92ef7eaa414005f326bb) · [前端对接](tasks.md#implementation-task-5f89438328ea35507373a30bee42f27ada60ec1776b699c38a08498f4fe76c36) · [HTTP 验收](tasks.md#implementation-task-9ec168a8e5c26f435198ae2745254bd421bf032c85afe31b0e331381832b81d7)
- **成功结果** `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements`

<a id="cap-read-route-read-31794ba9-f806-4d62-a5c6--d65a75d4eba9d19cef919d6679710aed95765fcef22d6256f71211f73fd602b7--interaction-b5e8ff6883acd78265aa8f5c4aaadd0eb5e8c2e0fab15461bd43079aacc23e13--8e97e9bf18bfc01f85775e0875b186998738deddd84258b70960ee81275467b2"></a>

#### `read.context-design-bidding-6bfc27a58807#get-7`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `readRfpDesignBrief` · `GET /design-briefs/{briefId}`
- **场景前置** `design-bidding#open-brief`
- **资源绑定** `briefId` 来自 `design-bidding_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30"></a>

## [读取资源详情](slices/cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30.json)

<a id="cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30--interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547"></a>

### 读取资源详情

- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#submit-plan`
- **关联任务** [服务端](tasks.md#implementation-task-46d2ed16d70d949aaf409e6f4f87a4ba8e06ca2e25175f98dc5863c933101a3f) · [前端对接](tasks.md#implementation-task-87e181ba4d167b6731a7dcd729be19e415a0494119fcc37e6826e14e2b3feeed) · [HTTP 验收](tasks.md#implementation-task-a79edeac15f2e03e96697be74dd6a8a97a46e87ee4c120dd6a19d4ac569c2ab9)
- **成功结果** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design`

<a id="cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30--interaction-4e132c7466f90642b56e505ea52f3de07c08c3f8e9e17c60461ae263484b1547--144f0112c41b0462a430e95e2a13ce687d602fa7510dde54bbec307b5144d4e5"></a>

#### `read.context-design-bidding-6bfc27a58807#get-6`

- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `readProposalDesignPlan` · `GET /design-plans/{designPlanId}`
- **场景前置** `design-bidding#submit-plan`
- **资源绑定** `designPlanId` 来自 `read_3_designPlanId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30--interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134"></a>

### 读取资源详情

- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#submit-plan`
- **关联任务** [服务端](tasks.md#implementation-task-46d2ed16d70d949aaf409e6f4f87a4ba8e06ca2e25175f98dc5863c933101a3f) · [前端对接](tasks.md#implementation-task-87e181ba4d167b6731a7dcd729be19e415a0494119fcc37e6826e14e2b3feeed) · [HTTP 验收](tasks.md#implementation-task-a79edeac15f2e03e96697be74dd6a8a97a46e87ee4c120dd6a19d4ac569c2ab9)
- **成功结果** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design`

<a id="cap-read-route-read-57a1d9bf-668b-42c6-8b6f--f82a2d29be7dbf62d234823e68156f8f2abebea7fb8551c82e9ec575f061cb30--interaction-a3d62b9468e49868378c5e9ec9a6db51a0427fd02b52fcdd78ad63cea6b14134--eb46f18db3f908f70fd464493e9a40d1d6316f951f79538197501ccac013b1b6"></a>

#### `read.context-design-bidding-6bfc27a58807#get-5`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `readProposalDesignPlan` · `GET /design-plans/{designPlanId}`
- **场景前置** `design-bidding#submit-plan`
- **资源绑定** `designPlanId` 来自 `read_3_designPlanId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008"></a>

## [读取资源详情](slices/cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008.json)

<a id="cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008--interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555"></a>

### 读取资源详情

- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#request-delivery`
- **关联任务** [服务端](tasks.md#implementation-task-1f34f33a9ef0d0f805c5cead4817590aa37d84d0a4287b6bfb4d055babcb331f) · [前端对接](tasks.md#implementation-task-d354b7f8d82ea800a11298f2151ed7303b9d77d636b0fe3e9ec5f5fb52421b3b) · [HTTP 验收](tasks.md#implementation-task-ade92589e0e5fcbfb4af01d23294410a44b9cb3d453556e40be010029058a824)
- **成功结果** `ab7512b0-c848-4692-a1e1-c080dde5daa8` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.id` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.started_at` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.expired_at` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.checklist`

<a id="cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008--interaction-3816d9986bdd5f0b4f8c2dbc60f3212d5a057109781561e7f81dc52bd6ccb555--947476dd55f221f8fc299bf7a90209345db0249309598a814c2fa81988c95990"></a>

#### `read.context-renovation-7e3583888db4#get-10`

- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `readRequestConstructionDelivery` · `GET /construction-deliveries/{constructionDeliveryId}`
- **场景前置** `renovation-delivery#request-delivery`
- **资源绑定** `constructionDeliveryId` 来自 `house-renovation_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`

<a id="cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008--interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371"></a>

### 读取资源详情

- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#request-delivery`
- **关联任务** [服务端](tasks.md#implementation-task-1f34f33a9ef0d0f805c5cead4817590aa37d84d0a4287b6bfb4d055babcb331f) · [前端对接](tasks.md#implementation-task-d354b7f8d82ea800a11298f2151ed7303b9d77d636b0fe3e9ec5f5fb52421b3b) · [HTTP 验收](tasks.md#implementation-task-ade92589e0e5fcbfb4af01d23294410a44b9cb3d453556e40be010029058a824)
- **成功结果** `ab7512b0-c848-4692-a1e1-c080dde5daa8` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.id` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.started_at` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.expired_at` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.checklist`

<a id="cap-read-route-read-ab7512b0-c848-4692-a1e1--b1e121a75e68b242dbc06884303bc491ec8ffd017065439c5c3a3a69ae6d8008--interaction-f600be41917693a6d81db7b7307b85a49342bc750d3662fbafa86ff28172a371--78bf1b1e2b769cf6e15c75c311aa803ab11e10a5d721f70b455b7eb7baed7d7b"></a>

#### `read.context-renovation-7e3583888db4#get-9`

- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `readRequestConstructionDelivery` · `GET /construction-deliveries/{constructionDeliveryId}`
- **场景前置** `renovation-delivery#request-delivery`
- **资源绑定** `constructionDeliveryId` 来自 `house-renovation_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`

<a id="cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab"></a>

## [读取资源详情](slices/cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab.json)

<a id="cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab--interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c"></a>

### 读取资源详情

- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#accept-work`
- **关联任务** [服务端](tasks.md#implementation-task-c7355f89c1131cdc1b4e1a46333ec7a7d9863219ff65673c25dd78b8e4489d30) · [前端对接](tasks.md#implementation-task-b986d2167cf7c7e6d0b93c830404d315260afcff4036bfdb34f9142b0ed47f29) · [HTTP 验收](tasks.md#implementation-task-1219006de52ed69f29654fc114f9438a9ba0c38719def8f2051053fb4bfa77da)
- **成功结果** `b2429828-0481-4238-9a5d-c1cbee91d944` · `b2429828-0481-4238-9a5d-c1cbee91d944.id` · `b2429828-0481-4238-9a5d-c1cbee91d944.confirmed_at` · `b2429828-0481-4238-9a5d-c1cbee91d944.inspection_ref`

<a id="cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab--interaction-379567e6aa7512a95b5c6e66681139034b8d4cc11e45fe1883cf8fd5f5a3454c--f56c4c5edc1d440f2c778ed4763cd1dad11f2bacb0d4f30c06b13d3f9cc24746"></a>

#### `read.context-renovation-7e3583888db4#get-5`

- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `readConfirmationConstructionAcceptance` · `GET /construction-acceptances/{constructionAcceptanceId}`
- **场景前置** `renovation-delivery#accept-work`
- **资源绑定** `constructionAcceptanceId` 来自 `read_35_constructionAcceptanceId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab--interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b"></a>

### 读取资源详情

- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#accept-work`
- **关联任务** [服务端](tasks.md#implementation-task-c7355f89c1131cdc1b4e1a46333ec7a7d9863219ff65673c25dd78b8e4489d30) · [前端对接](tasks.md#implementation-task-b986d2167cf7c7e6d0b93c830404d315260afcff4036bfdb34f9142b0ed47f29) · [HTTP 验收](tasks.md#implementation-task-1219006de52ed69f29654fc114f9438a9ba0c38719def8f2051053fb4bfa77da)
- **成功结果** `b2429828-0481-4238-9a5d-c1cbee91d944` · `b2429828-0481-4238-9a5d-c1cbee91d944.id` · `b2429828-0481-4238-9a5d-c1cbee91d944.confirmed_at` · `b2429828-0481-4238-9a5d-c1cbee91d944.inspection_ref`

<a id="cap-read-route-read-b2429828-0481-4238-9a5d--e7cf6648e0e9702d0964e613b8ced7248272e50f8df57fa4de0791cf26f3d6ab--interaction-5df5237e6a742d97320ea992647a870e5dc0db9dc106bc28172bc5ad3d0fef8b--a23237eb2b91f40ddf78268b501c4c9946cf63053df9320a2a984023038dcf1e"></a>

#### `read.context-renovation-7e3583888db4#get-6`

- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `readConfirmationConstructionAcceptance` · `GET /construction-acceptances/{constructionAcceptanceId}`
- **场景前置** `renovation-delivery#accept-work`
- **资源绑定** `constructionAcceptanceId` 来自 `read_35_constructionAcceptanceId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373"></a>

## [读取资源详情](slices/cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373.json)

<a id="cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373--interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a"></a>

### 读取资源详情

- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#sign`
- **关联任务** [服务端](tasks.md#implementation-task-fffc7ed4cc014845d0a9e370e9c645a4e78f29c70402d81864f2da4b9081e25e) · [前端对接](tasks.md#implementation-task-e121ec66cea2ef043cc85c6c9fdf5d883e4ff9563b627dffb9a58bd24d81fb9b) · [HTTP 验收](tasks.md#implementation-task-1dcbd70c4571e85a3b2394390f80591885525c03023c9058fde45630c4343461)
- **成功结果** `f7f04439-9ec6-4a95-8120-56f15a759515` · `f7f04439-9ec6-4a95-8120-56f15a759515.id` · `f7f04439-9ec6-4a95-8120-56f15a759515.signed_at` · `f7f04439-9ec6-4a95-8120-56f15a759515.house_id` · `f7f04439-9ec6-4a95-8120-56f15a759515.scope`

<a id="cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373--interaction-1999760b61b6ab0edc39039c925f65b54886169b414213f308cf30b7a240384a--de29dcbe19d69deb261957cfade9b5fa24ed0d8472656e750c7daf8eba52be50"></a>

#### `read.context-renovation-7e3583888db4#get-8`

- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `readContractRenovationContract` · `GET /renovation-contracts/{contractId}`
- **场景前置** `renovation-delivery#sign`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373--interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6"></a>

### 读取资源详情

- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#sign`
- **关联任务** [服务端](tasks.md#implementation-task-fffc7ed4cc014845d0a9e370e9c645a4e78f29c70402d81864f2da4b9081e25e) · [前端对接](tasks.md#implementation-task-e121ec66cea2ef043cc85c6c9fdf5d883e4ff9563b627dffb9a58bd24d81fb9b) · [HTTP 验收](tasks.md#implementation-task-1dcbd70c4571e85a3b2394390f80591885525c03023c9058fde45630c4343461)
- **成功结果** `f7f04439-9ec6-4a95-8120-56f15a759515` · `f7f04439-9ec6-4a95-8120-56f15a759515.id` · `f7f04439-9ec6-4a95-8120-56f15a759515.signed_at` · `f7f04439-9ec6-4a95-8120-56f15a759515.house_id` · `f7f04439-9ec6-4a95-8120-56f15a759515.scope`

<a id="cap-read-route-read-f7f04439-9ec6-4a95-8120--b7662610673b6184f2728edc3f992394a1719f2af50fc47b7cfdaab3663a9373--interaction-c0002145b567447c0238386b853906b7ea77ffc744d419393c802ce720ee97f6--9258cb0932edef82e065f629ff3eab34d7d37a8e5d904a468ff8197069fe3bf2"></a>

#### `read.context-renovation-7e3583888db4#get-7`

- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `readContractRenovationContract` · `GET /renovation-contracts/{contractId}`
- **场景前置** `renovation-delivery#sign`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188"></a>

## [读取资源详情](slices/cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188.json)

<a id="cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188--interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2"></a>

### 读取资源详情

- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#submit-plan` · `design-bidding#open-brief`
- **关联任务** [服务端](tasks.md#implementation-task-149f748889816bd3c83ee09df5dc5d6b7f94904a3968a11a841a3635c4addf44) · [前端对接](tasks.md#implementation-task-13ed088c877a03211c8a99f8ac00eaef805a2ee665ec377f7007444439894283) · [HTTP 验收](tasks.md#implementation-task-e7e63c641543a9f90b6b9132652a83d7e00879b6bd617639496424a1b13c34b9)
- **成功结果** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design`

<a id="cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188--interaction-238380bd7311fa9e4611b67d68db234abb4afd9c3737b17e473aa7bfc5fedca2--c0a1119b5866b21af56105e487106d6632e04b9f979a78d5d916132b1751d734"></a>

#### `read.context-design-bidding-6bfc27a58807#get-3`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `read-from-rfp.design-briefProposalDesignPlan` · `GET /design-briefs/{briefId}/design-plan`
- **场景前置** `design-bidding#submit-plan` · `design-bidding#open-brief`
- **资源绑定** `briefId` 来自 `design-bidding_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188--interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4"></a>

### 读取资源详情

- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#submit-plan` · `design-bidding#open-brief`
- **关联任务** [服务端](tasks.md#implementation-task-149f748889816bd3c83ee09df5dc5d6b7f94904a3968a11a841a3635c4addf44) · [前端对接](tasks.md#implementation-task-13ed088c877a03211c8a99f8ac00eaef805a2ee665ec377f7007444439894283) · [HTTP 验收](tasks.md#implementation-task-e7e63c641543a9f90b6b9132652a83d7e00879b6bd617639496424a1b13c34b9)
- **成功结果** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design`

<a id="cap-read-route-read-from-31794ba9-f806-4d62--615016202401fda227b155555ff3bf62253242ae18917b2e7e457c4308ba2188--interaction-2b540f5a1e653c5f5de1dd79fbfc686a6eaf0d0928f5145ca46d63f79b5caec4--37739f2475d24a3085f479b462d88ef6b2ab05555f820d641043dea6a2c4bbd3"></a>

#### `read.context-design-bidding-6bfc27a58807#get-4`

- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `read-from-rfp.design-briefProposalDesignPlan` · `GET /design-briefs/{briefId}/design-plan`
- **场景前置** `design-bidding#submit-plan` · `design-bidding#open-brief`
- **资源绑定** `briefId` 来自 `design-bidding_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22"></a>

## [读取资源详情](slices/cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22.json)

<a id="cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22--interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967"></a>

### 读取资源详情

- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#open-brief`
- **关联任务** [服务端](tasks.md#implementation-task-d88ff939a7eb4940516e0a908175cb5b978033ba5edbcbc8b779edbe8cc7629b) · [前端对接](tasks.md#implementation-task-a0fcce4055e46280854200c6302bae33ad418274ded06488349518128d3d922b) · [HTTP 验收](tasks.md#implementation-task-d17938817a046fd2003b5b615c7bb17175cd825aaa49a5e08c0cfcd08a0e3095)
- **成功结果** `f7f04439-9ec6-4a95-8120-56f15a759515` · `f7f04439-9ec6-4a95-8120-56f15a759515.id` · `f7f04439-9ec6-4a95-8120-56f15a759515.signed_at` · `f7f04439-9ec6-4a95-8120-56f15a759515.house_id` · `f7f04439-9ec6-4a95-8120-56f15a759515.scope`

<a id="cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22--interaction-ad29e4cf87fcc3ab03651935d49b0e176628134b8e77846290a2c10b995aa967--726e021b6d3a0b6dea0a4661f6221df70d266ec7eda2f336a3922b0e1f7e24af"></a>

#### `read.context-design-bidding-7e3583888db4#get-1`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `read-from-proposal.design-planContractRenovationContract` · `GET /design-briefs/{briefId}/design-plan/renovation-contracts`
- **场景前置** `design-bidding#open-brief`
- **资源绑定** `briefId` 来自 `house-renovation_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22--interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22"></a>

### 读取资源详情

- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#open-brief`
- **关联任务** [服务端](tasks.md#implementation-task-d88ff939a7eb4940516e0a908175cb5b978033ba5edbcbc8b779edbe8cc7629b) · [前端对接](tasks.md#implementation-task-a0fcce4055e46280854200c6302bae33ad418274ded06488349518128d3d922b) · [HTTP 验收](tasks.md#implementation-task-d17938817a046fd2003b5b615c7bb17175cd825aaa49a5e08c0cfcd08a0e3095)
- **成功结果** `f7f04439-9ec6-4a95-8120-56f15a759515` · `f7f04439-9ec6-4a95-8120-56f15a759515.id` · `f7f04439-9ec6-4a95-8120-56f15a759515.signed_at` · `f7f04439-9ec6-4a95-8120-56f15a759515.house_id` · `f7f04439-9ec6-4a95-8120-56f15a759515.scope`

<a id="cap-read-route-read-from-57a1d9bf-668b-42c6--fddbe5f0b2d0203d6737276ae090e86fbb7cc33cc536205d1015328a304b2b22--interaction-d7c650a19b392ad6aaa09c27c75a7b0108e0e0142de13be8790bb454ee73fe22--af5fd664c1457050eeab57fe3d637009836be8c4b75bb4c4fbab0221288b95e3"></a>

#### `read.context-design-bidding-7e3583888db4#get-2`

- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `read-from-proposal.design-planContractRenovationContract` · `GET /design-briefs/{briefId}/design-plan/renovation-contracts`
- **场景前置** `design-bidding#open-brief`
- **资源绑定** `briefId` 来自 `house-renovation_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547"></a>

## [读取资源详情](slices/cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547.json)

<a id="cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547--interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4"></a>

### 读取资源详情

- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#sign`
- **关联任务** [服务端](tasks.md#implementation-task-355098b8fe11abc01eb8dadbef43e086c860eb1c88ca7320e31597bf47c760c6) · [前端对接](tasks.md#implementation-task-585b5b73bff1c1dd92ba0f3caf7e41972dfe196f07417b71f0278ec4dd09d8ba) · [HTTP 验收](tasks.md#implementation-task-3e0116a34f1783b0a7350fbb971bfc7b1079585df4bef4858bf2f01b914af2ac)
- **成功结果** `b2429828-0481-4238-9a5d-c1cbee91d944` · `b2429828-0481-4238-9a5d-c1cbee91d944.id` · `b2429828-0481-4238-9a5d-c1cbee91d944.confirmed_at` · `b2429828-0481-4238-9a5d-c1cbee91d944.inspection_ref`

<a id="cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547--interaction-6eae9e873abe84f7f1094df47199c7ba085b32c6695d666b9e3f3f77bf51a6c4--4fe503db699916b616fb7a93ec851c4615041428ef9524aaa9755606bf358e23"></a>

#### `read.context-renovation-7e3583888db4#get-4`

- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `read-from-request.construction-deliveryConfirmationConstructionAcceptance` · `GET /renovation-contracts/{contractId}/construction-delivery/confirmation`
- **场景前置** `renovation-delivery#sign`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547--interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387"></a>

### 读取资源详情

- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#sign`
- **关联任务** [服务端](tasks.md#implementation-task-355098b8fe11abc01eb8dadbef43e086c860eb1c88ca7320e31597bf47c760c6) · [前端对接](tasks.md#implementation-task-585b5b73bff1c1dd92ba0f3caf7e41972dfe196f07417b71f0278ec4dd09d8ba) · [HTTP 验收](tasks.md#implementation-task-3e0116a34f1783b0a7350fbb971bfc7b1079585df4bef4858bf2f01b914af2ac)
- **成功结果** `b2429828-0481-4238-9a5d-c1cbee91d944` · `b2429828-0481-4238-9a5d-c1cbee91d944.id` · `b2429828-0481-4238-9a5d-c1cbee91d944.confirmed_at` · `b2429828-0481-4238-9a5d-c1cbee91d944.inspection_ref`

<a id="cap-read-route-read-from-ab7512b0-c848-4692--8fb23b729a0a1ac0bfd42b008130ef391b46b4332eee0bca0bb35dd01fe2a547--interaction-c9be635b2057570fb765165008b70790132129c8563ea2f9bfaa2a8f9abcd387--ed8b007002a4a24b2c3cdc40b4a8a8f06593ba4a8cc2f9788219bb09f935d780"></a>

#### `read.context-renovation-7e3583888db4#get-3`

- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `read-from-request.construction-deliveryConfirmationConstructionAcceptance` · `GET /renovation-contracts/{contractId}/construction-delivery/confirmation`
- **场景前置** `renovation-delivery#sign`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115"></a>

## [读取资源详情](slices/cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115.json)

<a id="cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115--interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582"></a>

### 读取资源详情

- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#sign`
- **关联任务** [服务端](tasks.md#implementation-task-9134b5be1b039c13d843e12f4efbec8fab4b4639ab87c91e1686f0fe1054dbbc) · [前端对接](tasks.md#implementation-task-ab8aba8cda7aebe81844e35bc528079c747d942519f3d921724534cc8b7843a9) · [HTTP 验收](tasks.md#implementation-task-01f84ffe14e23b3f5927176677b46e3267c5893ca7da1fb4c6541ffc7371ca6b)
- **成功结果** `ab7512b0-c848-4692-a1e1-c080dde5daa8` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.id` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.started_at` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.expired_at` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.checklist`

<a id="cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115--interaction-355dd90f27d88ef99b1e1456efa03ab7ca9a7f9859d25a6433d50982c0ad7582--f60b1726aca8324dfe4bfb5bfc87fed847d53e1ad3963565a0e8cdb97885dd0d"></a>

#### `read.context-renovation-7e3583888db4#get-1`

- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `read-from-contract.renovation-contractRequestConstructionDelivery` · `GET /renovation-contracts/{contractId}/construction-delivery`
- **场景前置** `renovation-delivery#sign`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`

<a id="cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115--interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57"></a>

### 读取资源详情

- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#sign`
- **关联任务** [服务端](tasks.md#implementation-task-9134b5be1b039c13d843e12f4efbec8fab4b4639ab87c91e1686f0fe1054dbbc) · [前端对接](tasks.md#implementation-task-ab8aba8cda7aebe81844e35bc528079c747d942519f3d921724534cc8b7843a9) · [HTTP 验收](tasks.md#implementation-task-01f84ffe14e23b3f5927176677b46e3267c5893ca7da1fb4c6541ffc7371ca6b)
- **成功结果** `ab7512b0-c848-4692-a1e1-c080dde5daa8` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.id` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.started_at` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.expired_at` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.checklist`

<a id="cap-read-route-read-from-f7f04439-9ec6-4a95--7c076d89ebd3bce6c4ffae251eec5d8e71d65305a09ca491847d25e2f9d52115--interaction-f8dfb676e5111c5e6fdccdec628f2b022f9f96df29bc5a2e98642ad307ce4e57--db301d4a0f7cc84ec47c39391637ef28b8fede5ece2c21fb3d40f1da8fa5c906"></a>

#### `read.context-renovation-7e3583888db4#get-2`

- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `read-from-contract.renovation-contractRequestConstructionDelivery` · `GET /renovation-contracts/{contractId}/construction-delivery`
- **场景前置** `renovation-delivery#sign`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d"></a>

## [登记竣工验收确认](slices/cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d.json)

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d--interaction-d6197639bf502f98468de0501643deec43ac113467ecee19eee1063b4b49bbec"></a>

### 委托方核对玄关和卧室改造，出具竣工验收确认。

- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#request-delivery` · `renovation-delivery#accept-work#discover`
- **关联任务** [服务端](tasks.md#implementation-task-0cf6723ca8499c457e09e70270ef8a1649ab4dc0e4c3d28e9169751e924ac0c3) · [前端对接](tasks.md#implementation-task-3eb24e4f6877f50eef8015daa011e21a74cd5c322d4f70adbd71b64510a291c8) · [HTTP 验收](tasks.md#implementation-task-d96198d0b9b9941a2e5e35f5803a03b8ffbd5c044127742267743b489f7156ea)
- **输入责任** `inspection_ref` · `user` · `id` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `b2429828-0481-4238-9a5d-c1cbee91d944` · `b2429828-0481-4238-9a5d-c1cbee91d944.id` · `b2429828-0481-4238-9a5d-c1cbee91d944.confirmed_at` · `b2429828-0481-4238-9a5d-c1cbee91d944.inspection_ref`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/inspection_ref` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d--interaction-d6197639bf502f98468de0501643deec43ac113467ecee19eee1063b4b49bbec--acaafec75997b99568220dc2e34a144488bd0b812542b643671139c35417a632"></a>

#### `renovation-delivery#accept-work`

- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `confirmConfirmationConstructionAcceptance` · `POST /renovation-contracts/{contractId}/construction-delivery/confirmation`
- **入口资格** 从 `renovation-delivery#accept-work#discover` 提供的当前关系 `ev:confirm-construction-acceptance` 进入
- **场景前置** `renovation-delivery#request-delivery` · `renovation-delivery#accept-work#discover`
- **资源绑定** `contractId` 来自 `capture_6_0`
- **请求示例** `inspection_ref` = `"inspection-wt18-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /construction-acceptances/{constructionAcceptanceId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-24T15:00:00Z"` · `$["id"]` = `"home-renovation-accept-work"` · `$["inspection_ref"]` = `"inspection-wt18-01"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 422` `input.invalid` `/inspection_ref` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d--interaction-fcf4497ac0f6162e3c2985d3e381a6ccd2f7e8f42f588d961e09bc5634323b58"></a>

### 委托方核对玄关和卧室改造，出具竣工验收确认。

- **角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **业务前置** `renovation-delivery#request-delivery` · `renovation-delivery#accept-work#discover`
- **关联任务** [服务端](tasks.md#implementation-task-0cf6723ca8499c457e09e70270ef8a1649ab4dc0e4c3d28e9169751e924ac0c3) · [前端对接](tasks.md#implementation-task-3eb24e4f6877f50eef8015daa011e21a74cd5c322d4f70adbd71b64510a291c8) · [HTTP 验收](tasks.md#implementation-task-d96198d0b9b9941a2e5e35f5803a03b8ffbd5c044127742267743b489f7156ea)
- **输入责任** `inspection_ref` · `user` · `id` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `b2429828-0481-4238-9a5d-c1cbee91d944` · `b2429828-0481-4238-9a5d-c1cbee91d944.id` · `b2429828-0481-4238-9a5d-c1cbee91d944.confirmed_at` · `b2429828-0481-4238-9a5d-c1cbee91d944.inspection_ref`

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d--interaction-fcf4497ac0f6162e3c2985d3e381a6ccd2f7e8f42f588d961e09bc5634323b58--a60f6ce70e4fbb69fa25fcf25cf990311521801ff0e952a35beb9d55ea8b1e07"></a>

#### `house-renovation` / `renovation-delivery#accept-work`

- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `confirmConfirmationConstructionAcceptance` · `POST /renovation-contracts/{contractId}/construction-delivery/confirmation`
- **入口资格** 从 `renovation-delivery#accept-work#discover` 提供的当前关系 `ev:confirm-construction-acceptance` 进入
- **场景前置** `renovation-delivery#request-delivery` · `renovation-delivery#accept-work#discover`
- **资源绑定** `contractId` 来自 `capture_6_0`
- **请求示例** `inspection_ref` = `"inspection-wt18-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /construction-acceptances/{constructionAcceptanceId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-24T15:00:00Z"` · `$["id"]` = `"home-renovation-accept-work"` · `$["inspection_ref"]` = `"inspection-wt18-01"`

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d--interaction-fcf4497ac0f6162e3c2985d3e381a6ccd2f7e8f42f588d961e09bc5634323b58--b6fe913eee6f761ae0ff20ba50fcd578509a06e6562c1e4cfdfca999a955cba7"></a>

#### `read.context-design-bidding-7e3583888db4` / `renovation-delivery#accept-work`

- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `confirmConfirmationConstructionAcceptance` · `POST /renovation-contracts/{contractId}/construction-delivery/confirmation`
- **入口资格** 从 `renovation-delivery#accept-work#discover` 提供的当前关系 `ev:confirm-construction-acceptance` 进入
- **场景前置** `renovation-delivery#request-delivery` · `renovation-delivery#accept-work#discover`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **请求示例** `inspection_ref` = `"inspection-wt18-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /construction-acceptances/{constructionAcceptanceId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-24T15:00:00Z"` · `$["id"]` = `"home-renovation-accept-work"` · `$["inspection_ref"]` = `"inspection-wt18-01"`

<a id="cap-write-route-confirm-b2429828-0481-4238-9-a7ac9b64f310240662ee629d549d958f0daab889b38ca7ce654193b046a5592d--interaction-fcf4497ac0f6162e3c2985d3e381a6ccd2f7e8f42f588d961e09bc5634323b58--35038b4b7dcdce30534f30304ce33686ba151ed70c27129ca5d6f622aab2bafe"></a>

#### `read.context-renovation-7e3583888db4` / `renovation-delivery#accept-work`

- **执行角色** `4206f960-9f47-4a48-a8e2-03e81b12106b`
- **入口操作** `confirmConfirmationConstructionAcceptance` · `POST /renovation-contracts/{contractId}/construction-delivery/confirmation`
- **入口资格** 从 `renovation-delivery#accept-work#discover` 提供的当前关系 `ev:confirm-construction-acceptance` 进入
- **场景前置** `renovation-delivery#request-delivery` · `renovation-delivery#accept-work#discover`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **请求示例** `inspection_ref` = `"inspection-wt18-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /construction-acceptances/{constructionAcceptanceId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-24T15:00:00Z"` · `$["id"]` = `"home-renovation-accept-work"` · `$["inspection_ref"]` = `"inspection-wt18-01"`

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0"></a>

## [创建户型图](slices/cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0.json)

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d"></a>

### 创建户型图

- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#register-house` · `house-lifecycle#delete-plan` · `house-lifecycle#restore-plan-discover`
- **关联任务** [服务端](tasks.md#implementation-task-2b4254d7db23b936ab5c96f0338236c432f3af098eeaefb1167a8517def10b08) · [前端对接](tasks.md#implementation-task-ef1c29702af350dc47db45e1bd8d6943a7f6d2964f128484692433dca1389496) · [HTTP 验收](tasks.md#implementation-task-705d7c357cd127c2a0d33cc0e32ff616c0168169f0d86aa6f2a3d23ab682af68)
- **输入责任** `drawing_code` · `user` · `string` · 必填
- **输入责任** `layout` · `user` · `string` · 必填
- **输入责任** `notes` · `user` · `string` · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `82c207a6-49af-4574-9152-2f6a66ecd723` · `82c207a6-49af-4574-9152-2f6a66ecd723.id` · `82c207a6-49af-4574-9152-2f6a66ecd723.drawing_code` · `82c207a6-49af-4574-9152-2f6a66ecd723.layout` · `82c207a6-49af-4574-9152-2f6a66ecd723.notes`

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d--d7443cb53eb3bc6823610093eb58e6707a622f8a85e1460577a15f8b67b13b3b"></a>

#### `house-lifecycle#restore-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#restore-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#delete-plan` · `house-lifecycle#restore-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#restore-plan-discover` 的当前版本
- **请求示例** `drawing_code` = `"FP-WT18-R2"` · `layout` = `"两室一厅带玄关"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18-R2"` · `$["id"]` = `"thing.floor-plan-3"` · `$["layout"]` = `"两室一厅带玄关"`

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d--9f268e6c91dd67698bd7040a52bd741a7a94e0c56ab109dd0b52e5e527095b6b"></a>

#### `house-renovation` / `house-lifecycle#restore-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#restore-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#delete-plan` · `house-lifecycle#restore-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#restore-plan-discover` 的当前版本
- **请求示例** `drawing_code` = `"FP-WT18-R2"` · `layout` = `"两室一厅带玄关"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18-R2"` · `$["id"]` = `"thing.floor-plan-3"` · `$["layout"]` = `"两室一厅带玄关"`

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d--2245cb5b9959876d32ed1d281d4d788708d9bba1cf75d35a0bb5ee931268ec1f"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#restore-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#restore-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#delete-plan` · `house-lifecycle#restore-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#restore-plan-discover` 的当前版本
- **请求示例** `drawing_code` = `"FP-WT18-R2"` · `layout` = `"两室一厅带玄关"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18-R2"` · `$["id"]` = `"thing.floor-plan-3"` · `$["layout"]` = `"两室一厅带玄关"`

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d--e65b2c69f63cf6f0f328ee69b45febb77ef42b873aad2a644517dde2dfc9e954"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#restore-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#restore-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#delete-plan` · `house-lifecycle#restore-plan-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#restore-plan-discover` 的当前版本
- **请求示例** `drawing_code` = `"FP-WT18-R2"` · `layout` = `"两室一厅带玄关"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18-R2"` · `$["id"]` = `"thing.floor-plan-3"` · `$["layout"]` = `"两室一厅带玄关"`

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-507ae5cb15ac2b20f150690bb7885dcc19dd9bdaee270e571c5ce758662e728d--aba667c8c9a4b9c69c4293073e62600473e83fe8c259b488df1e7cbf6e1d842c"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#restore-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#restore-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#delete-plan` · `house-lifecycle#restore-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#restore-plan-discover` 的当前版本
- **请求示例** `drawing_code` = `"FP-WT18-R2"` · `layout` = `"两室一厅带玄关"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18-R2"` · `$["id"]` = `"thing.floor-plan-3"` · `$["layout"]` = `"两室一厅带玄关"`

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8"></a>

### 创建户型图

- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#register-house` · `house-lifecycle#create-plan-discover`
- **关联任务** [服务端](tasks.md#implementation-task-2b4254d7db23b936ab5c96f0338236c432f3af098eeaefb1167a8517def10b08) · [前端对接](tasks.md#implementation-task-ef1c29702af350dc47db45e1bd8d6943a7f6d2964f128484692433dca1389496) · [HTTP 验收](tasks.md#implementation-task-705d7c357cd127c2a0d33cc0e32ff616c0168169f0d86aa6f2a3d23ab682af68)
- **输入责任** `drawing_code` · `user` · `string` · 必填
- **输入责任** `layout` · `user` · `string` · 必填
- **输入责任** `notes` · `user` · `string` · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `82c207a6-49af-4574-9152-2f6a66ecd723` · `82c207a6-49af-4574-9152-2f6a66ecd723.id` · `82c207a6-49af-4574-9152-2f6a66ecd723.drawing_code` · `82c207a6-49af-4574-9152-2f6a66ecd723.layout` · `82c207a6-49af-4574-9152-2f6a66ecd723.notes`
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8--93c924dcf5176aed281d43bbf9f142db394dd97907e08429aec1be07a32303b8"></a>

#### `house-lifecycle#create-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#create-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#create-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#create-plan-discover` 的当前版本
- **请求示例** `drawing_code` = `"FP-WT18"` · `layout` = `"两室一厅"` · `notes` = `"玄关待复核"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅"` · `$["notes"]` = `"玄关待复核"`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 422` `input.forbiddenField` · `HTTP 412` `request.preconditionFailed` · `HTTP 409` `state.conflict` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8--e496dc35390b9c38bcb40b0abbd089b9add05cd653b926bc3f65cd35376aff61"></a>

#### `house-renovation` / `house-lifecycle#create-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#create-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#create-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#create-plan-discover` 的当前版本
- **请求示例** `drawing_code` = `"FP-WT18"` · `layout` = `"两室一厅"` · `notes` = `"玄关待复核"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅"` · `$["notes"]` = `"玄关待复核"`

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8--720728252c8cfe0eb1548f0b0cf29996f2e42099d8a81d08fe3996af96ce2448"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#create-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#create-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#create-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#create-plan-discover` 的当前版本
- **请求示例** `drawing_code` = `"FP-WT18"` · `layout` = `"两室一厅"` · `notes` = `"玄关待复核"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅"` · `$["notes"]` = `"玄关待复核"`

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8--dcf19f82f07e7b88c606a8bccd8e3410d59505978ac6202f5e4833e9cde18c79"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#create-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#create-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#create-plan-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#create-plan-discover` 的当前版本
- **请求示例** `drawing_code` = `"FP-WT18"` · `layout` = `"两室一厅"` · `notes` = `"玄关待复核"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅"` · `$["notes"]` = `"玄关待复核"`

<a id="cap-write-route-create-82c207a6-49af-4574-91-61e27e5a7015ae88d795ed2f8bf29c3d7bacdd7e0d80a0dfbc08d216021281a0--interaction-dd01d8bd9443830693723907211a2f2cfafcd482fa3e20a20627bb15aa7cacc8--691cbf8704781e7e7e7fbaeb632c3c66b3cac0cdc6ab5b33f96994bd93add2fa"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#create-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingFloorPlan` · `POST /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#create-plan-discover` 提供的当前关系 `ev:create-floor-plan` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#create-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#create-plan-discover` 的当前版本
- **请求示例** `drawing_code` = `"FP-WT18"` · `layout` = `"两室一厅"` · `notes` = `"玄关待复核"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅"` · `$["notes"]` = `"玄关待复核"`

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626"></a>

## [创建房间](slices/cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626.json)

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65"></a>

### 创建房间

- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#register-house` · `house-lifecycle#restore-plan` · `house-lifecycle#add-room-discover`
- **关联任务** [服务端](tasks.md#implementation-task-1079a9a6301fd0e1b6b44116c4d4eda64d2d353d643c15c6aa6e9d8d18f838bb) · [前端对接](tasks.md#implementation-task-0f1be957f5c06630c814c966dab1c25fc616f04197ee72935431f44b3c06d402) · [HTTP 验收](tasks.md#implementation-task-70efb734d2c99ef5853cd75d53cc534658f7d154791d2d4ffae70b16bcb5a613)
- **输入责任** `name` · `user` · `string` · 必填
- **输入责任** `area_sqm` · `user` · `int` · 必填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.id` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.name` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.area_sqm`
- **失败与恢复** rule.room-fits-house · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65--0ad3efeb42639d3c485a62bafc45b1d8b06d64eddc7fccb8a13f0b608d90e6e9"></a>

#### `house-lifecycle#add-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms`
- **入口资格** 从 `house-lifecycle#add-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#restore-plan` · `house-lifecycle#add-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-room-discover` 的当前版本
- **请求示例** `area_sqm` = `24` · `name` = `"客厅"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `24` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"客厅"`
- **拒绝条件** `HTTP 409` `invariant.violated` · `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 422` `input.forbiddenField` · `HTTP 412` `request.preconditionFailed` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65--98f24f6e6cb38b79b6730d7d5b5ce591428578089ffaaa486cb5e83356f71424"></a>

#### `house-renovation` / `house-lifecycle#add-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms`
- **入口资格** 从 `house-lifecycle#add-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#restore-plan` · `house-lifecycle#add-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-room-discover` 的当前版本
- **请求示例** `area_sqm` = `24` · `name` = `"客厅"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `24` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"客厅"`

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65--765f3187184d24fba96647e5f30b88142c2312892af8d9db49a0014c0573c34b"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#add-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms`
- **入口资格** 从 `house-lifecycle#add-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#restore-plan` · `house-lifecycle#add-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-room-discover` 的当前版本
- **请求示例** `area_sqm` = `24` · `name` = `"客厅"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `24` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"客厅"`

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65--be1768f05002cc978d83d3fc0066d2eda031297115e05d50b7ed3039aab8355f"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#add-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms`
- **入口资格** 从 `house-lifecycle#add-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#restore-plan` · `house-lifecycle#add-room-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-room-discover` 的当前版本
- **请求示例** `area_sqm` = `24` · `name` = `"客厅"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `24` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"客厅"`

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-2f1508f5d351cae96c0491682a56f9bdc5ef07b8e3d26b246a54036242a3be65--707e056bebffb5f518dc590a4d31c7dc4b4d8be49803ac8b4ba3b9bf775c27d9"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#add-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms`
- **入口资格** 从 `house-lifecycle#add-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#restore-plan` · `house-lifecycle#add-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-room-discover` 的当前版本
- **请求示例** `area_sqm` = `24` · `name` = `"客厅"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `24` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"客厅"`

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c"></a>

### 创建房间

- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#register-house` · `house-lifecycle#verify-room` · `house-lifecycle#add-temp-room-discover`
- **关联任务** [服务端](tasks.md#implementation-task-1079a9a6301fd0e1b6b44116c4d4eda64d2d353d643c15c6aa6e9d8d18f838bb) · [前端对接](tasks.md#implementation-task-0f1be957f5c06630c814c966dab1c25fc616f04197ee72935431f44b3c06d402) · [HTTP 验收](tasks.md#implementation-task-70efb734d2c99ef5853cd75d53cc534658f7d154791d2d4ffae70b16bcb5a613)
- **输入责任** `name` · `user` · `string` · 必填
- **输入责任** `area_sqm` · `user` · `int` · 必填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.id` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.name` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.area_sqm`

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c--a0e55c9965f5932c8196fca64ec223776cf730b51683cf95582e77dea833916c"></a>

#### `house-lifecycle#add-temp-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms`
- **入口资格** 从 `house-lifecycle#add-temp-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#verify-room` · `house-lifecycle#add-temp-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-temp-room-discover` 的当前版本
- **请求示例** `area_sqm` = `4` · `name` = `"临时隔间"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `4` · `$["id"]` = `"thing.room-5"` · `$["name"]` = `"临时隔间"`

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c--c2a894abacf450d7c0f6108505747667036cd5f92ce39badc97af32bede737a7"></a>

#### `house-renovation` / `house-lifecycle#add-temp-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms`
- **入口资格** 从 `house-lifecycle#add-temp-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#verify-room` · `house-lifecycle#add-temp-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-temp-room-discover` 的当前版本
- **请求示例** `area_sqm` = `4` · `name` = `"临时隔间"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `4` · `$["id"]` = `"thing.room-5"` · `$["name"]` = `"临时隔间"`

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c--574eddb68ed058f9f502b6027b6750264d0d97269a6116e03041ce8b37f2eb2d"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#add-temp-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms`
- **入口资格** 从 `house-lifecycle#add-temp-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#verify-room` · `house-lifecycle#add-temp-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-temp-room-discover` 的当前版本
- **请求示例** `area_sqm` = `4` · `name` = `"临时隔间"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `4` · `$["id"]` = `"thing.room-5"` · `$["name"]` = `"临时隔间"`

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c--5c9737756518189ac3c614fdea1f15726d6681250974ea2b0a95e900a6b40423"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#add-temp-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms`
- **入口资格** 从 `house-lifecycle#add-temp-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#verify-room` · `house-lifecycle#add-temp-room-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-temp-room-discover` 的当前版本
- **请求示例** `area_sqm` = `4` · `name` = `"临时隔间"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `4` · `$["id"]` = `"thing.room-5"` · `$["name"]` = `"临时隔间"`

<a id="cap-write-route-create-bd73fed9-5d11-485a-a0-58f8a6d67ce8f1d112418f19302bbd6d4ce31392292c382435267865b2d17626--interaction-4ad3440740727fa7ae6cffe2dc60773a513536563e0166c982946887f2e4518c--7ca76db67bb4078ea51e1e9c7d3d956dbea8aafcfbe3304d4d5cd153994bd162"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#add-temp-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `createThingRoom` · `POST /houses/{houseId}/rooms`
- **入口资格** 从 `house-lifecycle#add-temp-room-discover` 提供的当前关系 `ev:create-room` 进入
- **场景前置** `house-lifecycle#register-house` · `house-lifecycle#verify-room` · `house-lifecycle#add-temp-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#add-temp-room-discover` 的当前版本
- **请求示例** `area_sqm` = `4` · `name` = `"临时隔间"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `4` · `$["id"]` = `"thing.room-5"` · `$["name"]` = `"临时隔间"`

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc"></a>

## [创建房产](slices/cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc.json)

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc--interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd"></a>

### 创建房产

- **角色** `727af65b-6e5e-4168-9cd0-51f1785a112e`
- **业务前置** `house-lifecycle#register-house-discover`
- **关联任务** [服务端](tasks.md#implementation-task-3833c5a3d079469ae3898c63a47d7fc91adbb8337900d84c32ddd24496082141) · [前端对接](tasks.md#implementation-task-2971b9fef501f77ed7aa8ba94aab6b9e0e88863d91eee01ed19c42d9857fcb72) · [HTTP 验收](tasks.md#implementation-task-694e7869442895fce49144339b469ed3996dac8e2445803b803f5d7a70e429ee)
- **输入责任** `address` · `user` · `string` · 必填
- **输入责任** `area_sqm` · `user` · `int` · 必填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `e7f04c45-be4b-419a-b5a8-cbdae9807259` · `e7f04c45-be4b-419a-b5a8-cbdae9807259.id` · `e7f04c45-be4b-419a-b5a8-cbdae9807259.address` · `e7f04c45-be4b-419a-b5a8-cbdae9807259.area_sqm`
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc--interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd--e0c2de7b17b38ce4f580838f5f1042bf7d6a5c3dd3964bdca86efa3ddbae1d08"></a>

#### `house-lifecycle#register-house`

- **执行角色** `727af65b-6e5e-4168-9cd0-51f1785a112e`
- **入口操作** `createThingHouse` · `POST /houses`
- **入口资格** 从 `house-lifecycle#register-house-discover` 提供的当前关系 `ev:create-house` 进入
- **场景前置** `house-lifecycle#register-house-discover`
- **请求示例** `address` = `"梧桐路 18 号"` · `area_sqm` = `92`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}`
- **可读取的响应事实** `$["address"]` = `"梧桐路 18 号"` · `$["area_sqm"]` = `92` · `$["id"]` = `"thing.house-1"`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc--interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd--5cc6c05edc746d3bcf95810458f8b5b348cdee0881a64ce00e56908f41d24f7e"></a>

#### `house-renovation` / `house-lifecycle#register-house`

- **执行角色** `727af65b-6e5e-4168-9cd0-51f1785a112e`
- **入口操作** `createThingHouse` · `POST /houses`
- **入口资格** 从 `house-lifecycle#register-house-discover` 提供的当前关系 `ev:create-house` 进入
- **场景前置** `house-lifecycle#register-house-discover`
- **请求示例** `address` = `"梧桐路 18 号"` · `area_sqm` = `92`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}`
- **可读取的响应事实** `$["address"]` = `"梧桐路 18 号"` · `$["area_sqm"]` = `92` · `$["id"]` = `"house-wutong-18"`

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc--interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd--cb947acdf381a87e2aec2a019c96e314977dea338ce7d08a4e267102bbc51400"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#register-house`

- **执行角色** `727af65b-6e5e-4168-9cd0-51f1785a112e`
- **入口操作** `createThingHouse` · `POST /houses`
- **入口资格** 从 `house-lifecycle#register-house-discover` 提供的当前关系 `ev:create-house` 进入
- **场景前置** `house-lifecycle#register-house-discover`
- **请求示例** `address` = `"梧桐路 18 号"` · `area_sqm` = `92`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}`
- **可读取的响应事实** `$["address"]` = `"梧桐路 18 号"` · `$["area_sqm"]` = `92` · `$["id"]` = `"house-wutong-18"`

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc--interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd--3ab903c3f8fb0d54530469bf7746f7a8f0a470c958737caba5bb7f7e4ac26c6e"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#register-house`

- **执行角色** `727af65b-6e5e-4168-9cd0-51f1785a112e`
- **入口操作** `createThingHouse` · `POST /houses`
- **入口资格** 从 `house-lifecycle#register-house-discover` 提供的当前关系 `ev:create-house` 进入
- **场景前置** `house-lifecycle#register-house-discover`
- **请求示例** `address` = `"梧桐路 18 号"` · `area_sqm` = `92`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}`
- **可读取的响应事实** `$["address"]` = `"梧桐路 18 号"` · `$["area_sqm"]` = `92` · `$["id"]` = `"thing.house-1"`

<a id="cap-write-route-create-e7f04c45-be4b-419a-b5-f146030639632115b432c3b5a649bb8a0b004bfb7d336ef5bfe2fe00e7fc73bc--interaction-0a2ad4313f497667cdc1648d46d64a74d0dcdde0713d05d9b316e3316f0f53cd--3c2ff88a04e86e1d8e28fe8976751c2fc02face0c7604dfef3d2ff28ef367a43"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#register-house`

- **执行角色** `727af65b-6e5e-4168-9cd0-51f1785a112e`
- **入口操作** `createThingHouse` · `POST /houses`
- **入口资格** 从 `house-lifecycle#register-house-discover` 提供的当前关系 `ev:create-house` 进入
- **场景前置** `house-lifecycle#register-house-discover`
- **请求示例** `address` = `"梧桐路 18 号"` · `area_sqm` = `92`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}`
- **可读取的响应事实** `$["address"]` = `"梧桐路 18 号"` · `$["area_sqm"]` = `92` · `$["id"]` = `"house-wutong-18"`

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc"></a>

## [删除户型图](slices/cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc.json)

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc--interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e"></a>

### 删除户型图

- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#create-plan` · `house-lifecycle#replace-plan` · `house-lifecycle#delete-plan-discover`
- **关联任务** [服务端](tasks.md#implementation-task-22cc41ffcc332d3a102dda3d4ad769c774277f42c9f9a87619db6cec74b00491) · [前端对接](tasks.md#implementation-task-8cea308582bafba7e6c27222a371a222d90768495eeb90ef4e6a7a468bb3e288) · [HTTP 验收](tasks.md#implementation-task-e6133054e97449e71756cbadfdf93ae82c12fb283c49f2e8fd452c76be9694cc)
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `drawing_code` · `service` · `string` · 禁填 · service-value
- **成功结果** `82c207a6-49af-4574-9152-2f6a66ecd723` · `82c207a6-49af-4574-9152-2f6a66ecd723.id` · `82c207a6-49af-4574-9152-2f6a66ecd723.drawing_code` · `82c207a6-49af-4574-9152-2f6a66ecd723.layout` · `82c207a6-49af-4574-9152-2f6a66ecd723.notes`
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc--interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e--70f0e6765efa1639fd35e1d905b2ba55e70305d36e25c8612034c1be0d7f5a50"></a>

#### `house-lifecycle#delete-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingFloorPlan` · `DELETE /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#delete-plan-discover` 提供的当前关系 `ev:delete-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#replace-plan` · `house-lifecycle#delete-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#delete-plan-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 412` `request.preconditionFailed` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc--interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e--8b4b804d7db39d2b0d413b1d848e44424883aaeb3fa51f9ce92c25f13bc20712"></a>

#### `house-renovation` / `house-lifecycle#delete-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingFloorPlan` · `DELETE /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#delete-plan-discover` 提供的当前关系 `ev:delete-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#replace-plan` · `house-lifecycle#delete-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#delete-plan-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `GET /houses/{houseId}/floor-plan`

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc--interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e--dd6dd3ee9ea671c87ec9bc46bdb6298642ed79c54a0ed9b26d8b86681ecf5900"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#delete-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingFloorPlan` · `DELETE /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#delete-plan-discover` 提供的当前关系 `ev:delete-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#replace-plan` · `house-lifecycle#delete-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#delete-plan-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `GET /houses/{houseId}/floor-plan`

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc--interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e--04826f35690c3330ecf839d2f59a77cf3a606996c647bf8de9b979c74f61dc72"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#delete-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingFloorPlan` · `DELETE /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#delete-plan-discover` 提供的当前关系 `ev:delete-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#replace-plan` · `house-lifecycle#delete-plan-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#delete-plan-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `GET /houses/{houseId}/floor-plan`

<a id="cap-write-route-delete-82c207a6-49af-4574-91-7080f29563f36b801471d0dad781ba6b24266f386a2329382cb95c6e382f70bc--interaction-643894c01189a1ea9196af54fa5be515544ee7c8a17de9c5216f5e142bafac5e--a23f27fa493b2c17f32e2e323a98f8a6c52d57c2a3d3516052fe9948b97e86fc"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#delete-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingFloorPlan` · `DELETE /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#delete-plan-discover` 提供的当前关系 `ev:delete-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#replace-plan` · `house-lifecycle#delete-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#delete-plan-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `GET /houses/{houseId}/floor-plan`

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716"></a>

## [删除房间](slices/cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716.json)

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716--interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5"></a>

### 删除房间

- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#add-temp-room` · `house-lifecycle#delete-room-discover`
- **关联任务** [服务端](tasks.md#implementation-task-0128250e104e7709de5852535474e18b21caae69221e4e635eddba206275611f) · [前端对接](tasks.md#implementation-task-b5ed645b9b13e0dca105e51018eb738ab0b95d37933504a099c67c1857680553) · [HTTP 验收](tasks.md#implementation-task-bdd527fad8bbb9df936275d2a63551ad274480b7070af5f7e5bc58d6d7ca214b)
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.id` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.name` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.area_sqm`
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716--interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5--83b43b538ea0e536784c66fb38effef8c15faf8ec8c5a25a6da3be9e4c977bab"></a>

#### `house-lifecycle#delete-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingRoom` · `DELETE /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#delete-room-discover` 提供的当前关系 `ev:delete-room` 进入
- **场景前置** `house-lifecycle#add-temp-room` · `house-lifecycle#delete-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house` · `roomId` 来自 `domain_house-lifecycle#add-temp-room`
- **实例版本** 使用 `house-lifecycle#delete-room-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 412` `request.preconditionFailed` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716--interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5--ae11d9aa0103ec42687a42248ef67b413d60008d0772fad5ae532466a5aba807"></a>

#### `house-renovation` / `house-lifecycle#delete-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingRoom` · `DELETE /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#delete-room-discover` 提供的当前关系 `ev:delete-room` 进入
- **场景前置** `house-lifecycle#add-temp-room` · `house-lifecycle#delete-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house` · `roomId` 来自 `domain_house-lifecycle#add-temp-room`
- **实例版本** 使用 `house-lifecycle#delete-room-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716--interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5--fe2f9745b1f2ced2aca946e93046d8afb36882de41f2faf6e14ea791eebdf70d"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#delete-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingRoom` · `DELETE /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#delete-room-discover` 提供的当前关系 `ev:delete-room` 进入
- **场景前置** `house-lifecycle#add-temp-room` · `house-lifecycle#delete-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house` · `roomId` 来自 `house-renovation_domain_house-lifecycle#add-temp-room`
- **实例版本** 使用 `house-lifecycle#delete-room-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716--interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5--08210f1b2178f9c153134745c0f71f8d2a152fa9767599eeb7dd60b11aee863a"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#delete-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingRoom` · `DELETE /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#delete-room-discover` 提供的当前关系 `ev:delete-room` 进入
- **场景前置** `house-lifecycle#add-temp-room` · `house-lifecycle#delete-room-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house` · `roomId` 来自 `house-lifecycle_domain_house-lifecycle#add-temp-room`
- **实例版本** 使用 `house-lifecycle#delete-room-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`

<a id="cap-write-route-delete-bd73fed9-5d11-485a-a0-4994d37d3937d9a1bc7b39c5aca575236f4fecc1f5ce3e81712a118454e55716--interaction-8c5acf46972adbba45d232b82820e9ac72c41f91872a33595c3b3784872063d5--c21c4422b4b3e219f1ec7b5d918e1054f5b2497bd6b407cf37727c9a1601c5e9"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#delete-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `deleteThingRoom` · `DELETE /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#delete-room-discover` 提供的当前关系 `ev:delete-room` 进入
- **场景前置** `house-lifecycle#add-temp-room` · `house-lifecycle#delete-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house` · `roomId` 来自 `house-renovation_domain_house-lifecycle#add-temp-room`
- **实例版本** 使用 `house-lifecycle#delete-room-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99"></a>

## [发起装修设计需求书](slices/cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99.json)

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-0fa2b0660ed56432854216888ebb481c02fb45ee0147e7b18b593fc89023d680"></a>

### 招标业主从已登记的房产发出装修设计需求，邀请设计师出具方案。

- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#read-house`
- **关联任务** [服务端](tasks.md#implementation-task-c70ca74cfcd68143cc20d1ec78bdff32be00cd71440861e1a48a122dea4c37f6) · [前端对接](tasks.md#implementation-task-afa425addb3ca95be5adcee5aa26494151ee1db206a7128e696a487c315411b1) · [HTTP 验收](tasks.md#implementation-task-9027384393f590de610b82264c20293a71a097e48d3d6b244bccdc0419fe3969)
- **输入责任** `requirements` · `user` · `string` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `house_id` · `service` · `id` · 禁填 · service-value
- **成功结果** `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements`

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-0fa2b0660ed56432854216888ebb481c02fb45ee0147e7b18b593fc89023d680--3d712a8a77a24a8e4550d232f5e062bd76d560f62fb16fb72c1e2b53070e9fa5"></a>

#### `renovation-delivery` / `design-bidding#open-brief`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `capture_1_0`
- **请求示例** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `GET /design-briefs/{briefId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `$["house_id"]` = `"house-wutong-18"` · `$["id"]` = `"home-renovation-open-brief"` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `$["started_at"]` = `"2026-08-10T10:00:00Z"`

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-62597aa6c549aa3518ce04c811bfb1928dfa3ce84d2630be9f9724ffcfa8f048"></a>

### 招标业主从已登记的房产发出装修设计需求，邀请设计师出具方案。

- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#read-house`
- **关联任务** [服务端](tasks.md#implementation-task-c70ca74cfcd68143cc20d1ec78bdff32be00cd71440861e1a48a122dea4c37f6) · [前端对接](tasks.md#implementation-task-afa425addb3ca95be5adcee5aa26494151ee1db206a7128e696a487c315411b1) · [HTTP 验收](tasks.md#implementation-task-9027384393f590de610b82264c20293a71a097e48d3d6b244bccdc0419fe3969)
- **输入责任** `requirements` · `user` · `string` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `house_id` · `service` · `id` · 禁填 · service-value
- **成功结果** `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/requirements` · 停止当前操作

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-62597aa6c549aa3518ce04c811bfb1928dfa3ce84d2630be9f9724ffcfa8f048--7397a57b5ff738acafc03d9c6e14d59bc9b97be49a97b9b11a31e3708b1b051e"></a>

#### `design-bidding#open-brief`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `capture_1_0`
- **请求示例** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `GET /design-briefs/{briefId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `$["house_id"]` = `"house-wutong-18"` · `$["id"]` = `"home-renovation-open-brief"` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `$["started_at"]` = `"2026-08-10T10:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/requirements`

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-62597aa6c549aa3518ce04c811bfb1928dfa3ce84d2630be9f9724ffcfa8f048--32d1b787861a4ab6be9a4479a148189fed9851aa037c0bd3be80509a49337000"></a>

#### `read.context-design-bidding-6bfc27a58807` / `design-bidding#open-brief`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `design-bidding_capture_1_0`
- **请求示例** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `GET /design-briefs/{briefId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `$["house_id"]` = `"house-wutong-18"` · `$["id"]` = `"home-renovation-open-brief"` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `$["started_at"]` = `"2026-08-10T10:00:00Z"`

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-62597aa6c549aa3518ce04c811bfb1928dfa3ce84d2630be9f9724ffcfa8f048--a83cd0dcd24212dc074f61838ad70192f4c8ab90bf84b95e9457f11a3c6d8a6b"></a>

#### `read.context-property-6bfc27a58807` / `design-bidding#open-brief`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `design-bidding_capture_1_0`
- **请求示例** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `GET /design-briefs/{briefId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `$["house_id"]` = `"house-wutong-18"` · `$["id"]` = `"home-renovation-open-brief"` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `$["started_at"]` = `"2026-08-10T10:00:00Z"`

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-72a0fcf4a52f6ca7767870c085d381f4c8bb522da0ff48217253904638dbea3f"></a>

### 招标业主从已登记的房产发出装修设计需求，邀请设计师出具方案。

- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#read-house`
- **关联任务** [服务端](tasks.md#implementation-task-c70ca74cfcd68143cc20d1ec78bdff32be00cd71440861e1a48a122dea4c37f6) · [前端对接](tasks.md#implementation-task-afa425addb3ca95be5adcee5aa26494151ee1db206a7128e696a487c315411b1) · [HTTP 验收](tasks.md#implementation-task-9027384393f590de610b82264c20293a71a097e48d3d6b244bccdc0419fe3969)
- **输入责任** `requirements` · `user` · `string` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `house_id` · `service` · `id` · 禁填 · service-value
- **成功结果** `31794ba9-f806-4d62-a5c6-cb542fdccc3b` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.started_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.expired_at` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.house_id` · `31794ba9-f806-4d62-a5c6-cb542fdccc3b.requirements`

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-72a0fcf4a52f6ca7767870c085d381f4c8bb522da0ff48217253904638dbea3f--e34eb5979fedf32ba07badafde5899d5d0217486a3bbe771a2e993d311117c6d"></a>

#### `house-renovation` / `design-bidding#open-brief`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `capture_1_0`
- **请求示例** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `GET /design-briefs/{briefId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `$["house_id"]` = `"house-wutong-18"` · `$["id"]` = `"home-renovation-open-brief"` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `$["started_at"]` = `"2026-08-10T10:00:00Z"`

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-72a0fcf4a52f6ca7767870c085d381f4c8bb522da0ff48217253904638dbea3f--82d969f95933a355f5b52a9daa7517526057131a3e2ff7a0036ea5a5fe57eeda"></a>

#### `read.context-design-bidding-7e3583888db4` / `design-bidding#open-brief`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `house-renovation_capture_1_0`
- **请求示例** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `GET /design-briefs/{briefId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `$["house_id"]` = `"house-wutong-18"` · `$["id"]` = `"home-renovation-open-brief"` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `$["started_at"]` = `"2026-08-10T10:00:00Z"`

<a id="cap-write-route-open-31794ba9-f806-4d62-a5c6-c18ab1dc9cd399737a068eabfeca3ab42d3c0c2b8c774b3300ceb8895f653d99--interaction-72a0fcf4a52f6ca7767870c085d381f4c8bb522da0ff48217253904638dbea3f--68832f7e2d30a9c53eea41ca4a437952094e652287fc51700d4d1b61c63cba92"></a>

#### `read.context-renovation-7e3583888db4` / `design-bidding#open-brief`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `openRfpDesignBrief` · `POST /houses/{houseId}/design-briefs`
- **场景前置** `design-bidding#read-house`
- **资源绑定** `houseId` 来自 `house-renovation_capture_1_0`
- **请求示例** `requirements` = `"改善玄关收纳并保留两间卧室"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:subject`
- **响应中不可用的关系** `ev:propose-design-plan`
- **详情读取** `GET /design-briefs/{briefId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-13T10:00:00Z"` · `$["house_id"]` = `"house-wutong-18"` · `$["id"]` = `"home-renovation-open-brief"` · `$["requirements"]` = `"改善玄关收纳并保留两间卧室"` · `$["started_at"]` = `"2026-08-10T10:00:00Z"`

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01"></a>

## [提交装修设计方案，回应装修设计需求书](slices/cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01.json)

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-04d79f2e854f947fb2b68e28413b54b57c690ca9e33bc8b15f187a482312090d"></a>

### 设计师提交玄关收纳设计并保留两间卧室。

- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **关联任务** [服务端](tasks.md#implementation-task-9ed3e99322df729d8a2c72665dcd98140d9668afe15318af7ed98e1aa3e85806) · [前端对接](tasks.md#implementation-task-30d164e84c4cd91d30da55704035109d3683a26340464297af1177356e831aa4) · [HTTP 验收](tasks.md#implementation-task-5e714c4279b2ca7fc44e90a8349f468f284495e39f6932621c38382ffbe9e5ee)
- **输入责任** `design` · `user` · `string` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/design` · 停止当前操作

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-04d79f2e854f947fb2b68e28413b54b57c690ca9e33bc8b15f187a482312090d--ff5bfa810f80de7bca20c5872120a7c443e27f287f25ac4363973bd93ab3707d"></a>

#### `design-bidding#submit-plan`

- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `capture_2_0`
- **请求示例** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `GET /design-plans/{designPlanId}`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `$["id"]` = `"home-renovation-submit-plan"` · `$["started_at"]` = `"2026-08-10T11:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/design`

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-04d79f2e854f947fb2b68e28413b54b57c690ca9e33bc8b15f187a482312090d--a25a0c11e51d2f0add360a75ff4ccbd356c8d906da289b6677fd5fdfaa0cca97"></a>

#### `read.context-design-bidding-6bfc27a58807` / `design-bidding#submit-plan`

- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `design-bidding_capture_2_0`
- **请求示例** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `GET /design-plans/{designPlanId}`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `$["id"]` = `"home-renovation-submit-plan"` · `$["started_at"]` = `"2026-08-10T11:00:00Z"`

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-04d79f2e854f947fb2b68e28413b54b57c690ca9e33bc8b15f187a482312090d--05917863255c392ac9de548e407b5adf2d1684b10828d231554b4544fbdc0998"></a>

#### `read.context-property-6bfc27a58807` / `design-bidding#submit-plan`

- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `design-bidding_capture_2_0`
- **请求示例** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `GET /design-plans/{designPlanId}`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `$["id"]` = `"home-renovation-submit-plan"` · `$["started_at"]` = `"2026-08-10T11:00:00Z"`

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-480a6650edeabbb27bdc52580b0c4c95d672caba06f8f6e78bffbbb66759ed77"></a>

### 设计师提交玄关收纳设计并保留两间卧室。

- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **关联任务** [服务端](tasks.md#implementation-task-9ed3e99322df729d8a2c72665dcd98140d9668afe15318af7ed98e1aa3e85806) · [前端对接](tasks.md#implementation-task-30d164e84c4cd91d30da55704035109d3683a26340464297af1177356e831aa4) · [HTTP 验收](tasks.md#implementation-task-5e714c4279b2ca7fc44e90a8349f468f284495e39f6932621c38382ffbe9e5ee)
- **输入责任** `design` · `user` · `string` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design`

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-480a6650edeabbb27bdc52580b0c4c95d672caba06f8f6e78bffbbb66759ed77--105b76e30a69a0d5502b1a702a9f28fcae691a6d3930af29e15e0f70b7c85898"></a>

#### `renovation-delivery` / `design-bidding#submit-plan`

- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `capture_2_0`
- **请求示例** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `GET /design-plans/{designPlanId}`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `$["id"]` = `"home-renovation-submit-plan"` · `$["started_at"]` = `"2026-08-10T11:00:00Z"`

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-c2966c008aadcbcc1cf26b5291b3b7294f4916abc2685058bc6ed32dd4896d9b"></a>

### 设计师提交玄关收纳设计并保留两间卧室。

- **角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **业务前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **关联任务** [服务端](tasks.md#implementation-task-9ed3e99322df729d8a2c72665dcd98140d9668afe15318af7ed98e1aa3e85806) · [前端对接](tasks.md#implementation-task-30d164e84c4cd91d30da55704035109d3683a26340464297af1177356e831aa4) · [HTTP 验收](tasks.md#implementation-task-5e714c4279b2ca7fc44e90a8349f468f284495e39f6932621c38382ffbe9e5ee)
- **输入责任** `design` · `user` · `string` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `57a1d9bf-668b-42c6-8b6f-38fc54a739dc` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.id` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.started_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.expired_at` · `57a1d9bf-668b-42c6-8b6f-38fc54a739dc.design`

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-c2966c008aadcbcc1cf26b5291b3b7294f4916abc2685058bc6ed32dd4896d9b--a534de49936a9b1b3495bb322648ac8a4c2aec950f7427634f63eecbf2379bb3"></a>

#### `house-renovation` / `design-bidding#submit-plan`

- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `capture_2_0`
- **请求示例** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `GET /design-plans/{designPlanId}`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `$["id"]` = `"home-renovation-submit-plan"` · `$["started_at"]` = `"2026-08-10T11:00:00Z"`

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-c2966c008aadcbcc1cf26b5291b3b7294f4916abc2685058bc6ed32dd4896d9b--55c3b83efe6b513e9708a478b6f7d25a74ef109faea2e85968a1aa585655a99f"></a>

#### `read.context-design-bidding-7e3583888db4` / `design-bidding#submit-plan`

- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `house-renovation_capture_2_0`
- **请求示例** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `GET /design-plans/{designPlanId}`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `$["id"]` = `"home-renovation-submit-plan"` · `$["started_at"]` = `"2026-08-10T11:00:00Z"`

<a id="cap-write-route-propose-57a1d9bf-668b-42c6-8-49e07dc2779845ae5c681d0a0e8cf9c31edfb21e64f089c88ba5f1e822ef0f01--interaction-c2966c008aadcbcc1cf26b5291b3b7294f4916abc2685058bc6ed32dd4896d9b--f4bc91e4b73e6117c2e4ac654f39c1fc5b88027d7730483f6ea903d52e3adc01"></a>

#### `read.context-renovation-7e3583888db4` / `design-bidding#submit-plan`

- **执行角色** `b67a3d59-be60-4ad2-9d4f-91697845bb3a`
- **入口操作** `proposeProposalDesignPlan` · `POST /design-briefs/{briefId}/design-plan`
- **入口资格** 从 `design-bidding#submit-plan#discover` 提供的当前关系 `ev:propose-design-plan` 进入
- **场景前置** `design-bidding#open-brief` · `design-bidding#submit-plan#discover`
- **资源绑定** `briefId` 来自 `house-renovation_capture_2_0`
- **请求示例** `design` = `"保留两间卧室，沿玄关布置通顶收纳柜"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-renovation-contract`
- **详情读取** `GET /design-plans/{designPlanId}`
- **可读取的响应事实** `$["design"]` = `"保留两间卧室，沿玄关布置通顶收纳柜"` · `$["expired_at"]` = `"2026-08-12T11:00:00Z"` · `$["id"]` = `"home-renovation-submit-plan"` · `$["started_at"]` = `"2026-08-10T11:00:00Z"`

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f"></a>

## [替换户型图](slices/cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f.json)

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f--interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa"></a>

### 替换户型图

- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#create-plan` · `house-lifecycle#update-plan` · `house-lifecycle#replace-plan-discover`
- **关联任务** [服务端](tasks.md#implementation-task-0b9bbb9a7ea48dadf9d4f89bb487a533e6c3f6c1805af0365969a0d865809b2c) · [前端对接](tasks.md#implementation-task-15662e86ca54a7066264599680984d6ae2abfd7b25dca3df4038f597df990db7) · [HTTP 验收](tasks.md#implementation-task-e480d4615eeae045b0ef9a94af8b4c12796f87d62cf43d64da8ba0cbd2cb4a77)
- **输入责任** `layout` · `user` · `string` · 必填
- **输入责任** `notes` · `user` · `string` · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `drawing_code` · `service` · `string` · 禁填 · service-value
- **成功结果** `82c207a6-49af-4574-9152-2f6a66ecd723` · `82c207a6-49af-4574-9152-2f6a66ecd723.id` · `82c207a6-49af-4574-9152-2f6a66ecd723.drawing_code` · `82c207a6-49af-4574-9152-2f6a66ecd723.layout` · `82c207a6-49af-4574-9152-2f6a66ecd723.notes`
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f--interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa--c7a1c796e60112ec7d1f9d10dc399ea42bff8e86860cd6ae8c2a9d437c94cd03"></a>

#### `house-lifecycle#replace-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingFloorPlan` · `PUT /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#replace-plan-discover` 提供的当前关系 `ev:replace-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#update-plan` · `house-lifecycle#replace-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#replace-plan-discover` 的当前版本
- **请求示例** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅带玄关"`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 422` `input.forbiddenField` · `HTTP 412` `request.preconditionFailed` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f--interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa--54e3d74dff85dbe4d45a4d9dc94671693cb42afcbea861a83eb6a69a2ae29911"></a>

#### `house-renovation` / `house-lifecycle#replace-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingFloorPlan` · `PUT /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#replace-plan-discover` 提供的当前关系 `ev:replace-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#update-plan` · `house-lifecycle#replace-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#replace-plan-discover` 的当前版本
- **请求示例** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅带玄关"`

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f--interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa--c29ada5740f55cd0cb143e64b57b2c55b2d8c3fa6e1132c61efdb1482d2064c3"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#replace-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingFloorPlan` · `PUT /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#replace-plan-discover` 提供的当前关系 `ev:replace-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#update-plan` · `house-lifecycle#replace-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#replace-plan-discover` 的当前版本
- **请求示例** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅带玄关"`

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f--interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa--1067d83b672f999a66561218318db6f1fe441e000b127ed9820e72de20dd7f8c"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#replace-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingFloorPlan` · `PUT /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#replace-plan-discover` 提供的当前关系 `ev:replace-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#update-plan` · `house-lifecycle#replace-plan-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#replace-plan-discover` 的当前版本
- **请求示例** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅带玄关"`

<a id="cap-write-route-replace-82c207a6-49af-4574-9-c016b4c2297106ccff880b11fc70b4a04e390f4b1048235a2d9fba900d77118f--interaction-b3ae1f65bf6e57fc45cddc397306e9aaada20567c5e9d193469b3870d06d60fa--a7ab0fa283c6a9762bbd2ad1f56b2946fab5534c3b0ca551e896993ea5429753"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#replace-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingFloorPlan` · `PUT /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#replace-plan-discover` 提供的当前关系 `ev:replace-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#update-plan` · `house-lifecycle#replace-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#replace-plan-discover` 的当前版本
- **请求示例** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅带玄关"`

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371"></a>

## [替换房间](slices/cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371.json)

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371--interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492"></a>

### 替换房间

- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#add-room` · `house-lifecycle#update-room` · `house-lifecycle#replace-room-discover`
- **关联任务** [服务端](tasks.md#implementation-task-d4733830c633c92cd5cb64da195eeace592c1b46617d9869d3af4652f23cea1b) · [前端对接](tasks.md#implementation-task-cdf495292d71ccf75eeba89846f1dfea64df32f772cab15dea08fedf5075b154) · [HTTP 验收](tasks.md#implementation-task-99a014d5bd45c41f441fdfc61a90608e58cae57858e977c25593bb17ca74d2e4)
- **输入责任** `name` · `user` · `string` · 必填
- **输入责任** `area_sqm` · `user` · `int` · 必填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.id` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.name` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.area_sqm`
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371--interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492--7bbdf7059815656f147734fdcc84e216cb0b22c23049e80a1e103006069a0a9b"></a>

#### `house-lifecycle#replace-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingRoom` · `PUT /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#replace-room-discover` 提供的当前关系 `ev:replace-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room` · `house-lifecycle#replace-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house` · `roomId` 来自 `domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#replace-room-discover` 的当前版本
- **请求示例** `area_sqm` = `25` · `name` = `"起居室"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"起居室"`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 422` `input.forbiddenField` · `HTTP 412` `request.preconditionFailed` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371--interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492--eee7ed500b719e89d0f4f700ed8e48c64dae696b76bd9ea00b1fd438b956d3dd"></a>

#### `house-renovation` / `house-lifecycle#replace-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingRoom` · `PUT /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#replace-room-discover` 提供的当前关系 `ev:replace-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room` · `house-lifecycle#replace-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house` · `roomId` 来自 `domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#replace-room-discover` 的当前版本
- **请求示例** `area_sqm` = `25` · `name` = `"起居室"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"起居室"`

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371--interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492--d56629c6fd1fa75dc96ddfd913396695c993034c29f2bb07b2f8a542fd7c65f9"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#replace-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingRoom` · `PUT /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#replace-room-discover` 提供的当前关系 `ev:replace-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room` · `house-lifecycle#replace-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house` · `roomId` 来自 `house-renovation_domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#replace-room-discover` 的当前版本
- **请求示例** `area_sqm` = `25` · `name` = `"起居室"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"起居室"`

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371--interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492--c2dbada8b3d948f53035298cd0afd39ae7678ae73de2d518bd33a141cf93bee9"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#replace-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingRoom` · `PUT /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#replace-room-discover` 提供的当前关系 `ev:replace-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room` · `house-lifecycle#replace-room-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house` · `roomId` 来自 `house-lifecycle_domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#replace-room-discover` 的当前版本
- **请求示例** `area_sqm` = `25` · `name` = `"起居室"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"起居室"`

<a id="cap-write-route-replace-bd73fed9-5d11-485a-a-4970df5862ff283be860821200954626d330277de3dc16c116728822e2301371--interaction-615fd36d7dec5920ab4a48dedb3a36d285fea415695e06b66bdedf7a139e6492--6e5aa7569a1af64e6388facdb0bf38c36f74204383e6e207aaf209f73292f6ee"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#replace-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `replaceThingRoom` · `PUT /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#replace-room-discover` 提供的当前关系 `ev:replace-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room` · `house-lifecycle#replace-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house` · `roomId` 来自 `house-renovation_domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#replace-room-discover` 的当前版本
- **请求示例** `area_sqm` = `25` · `name` = `"起居室"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"起居室"`

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e"></a>

## [发起施工交付申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e.json)

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e--interaction-524edf2685399bc7e527eddef1ff9173cec5388ecfb58e6b2b6b1d91d4e40605"></a>

### 施工方完成装修后提交交付申请，请委托方现场验收。

- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#sign` · `renovation-delivery#request-delivery#discover`
- **关联任务** [服务端](tasks.md#implementation-task-93641da7b08f65475b9577f8f12a47b01686ad543e3cb899a189c77d03c1022d) · [前端对接](tasks.md#implementation-task-e93afe36c151dd16dc6b5a512b1140c61999f9cec9a9a32850484fa3a1a5e112) · [HTTP 验收](tasks.md#implementation-task-aac6b7d4c61f77ff09af9e2eb4c430ba2e2f9378bdf2e50e893237e55aff5ca8)
- **输入责任** `checklist` · `user` · `string` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `ab7512b0-c848-4692-a1e1-c080dde5daa8` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.id` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.started_at` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.expired_at` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.checklist`

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e--interaction-524edf2685399bc7e527eddef1ff9173cec5388ecfb58e6b2b6b1d91d4e40605--3a2ac7d4df4c7a06abb1cd94ba8a84b158a8d318b59c2298c15e0276385e0a99"></a>

#### `house-renovation` / `renovation-delivery#request-delivery`

- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `requestRequestConstructionDelivery` · `POST /renovation-contracts/{contractId}/construction-delivery`
- **入口资格** 从 `renovation-delivery#request-delivery#discover` 提供的当前关系 `ev:request-construction-delivery` 进入
- **场景前置** `renovation-delivery#sign` · `renovation-delivery#request-delivery#discover`
- **资源绑定** `contractId` 来自 `capture_6_0`
- **请求示例** `checklist` = `"核对玄关柜尺寸与卧室通行宽度"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-construction-acceptance`
- **详情读取** `GET /construction-deliveries/{constructionDeliveryId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`
- **可读取的响应事实** `$["checklist"]` = `"核对玄关柜尺寸与卧室通行宽度"` · `$["expired_at"]` = `"2026-08-26T10:00:00Z"` · `$["id"]` = `"home-renovation-request-delivery"` · `$["started_at"]` = `"2026-08-24T10:00:00Z"`

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e--interaction-524edf2685399bc7e527eddef1ff9173cec5388ecfb58e6b2b6b1d91d4e40605--94415dbab9a00b60783150ef714b7c36349d68069c097c305d1f4bdb49346121"></a>

#### `read.context-design-bidding-7e3583888db4` / `renovation-delivery#request-delivery`

- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `requestRequestConstructionDelivery` · `POST /renovation-contracts/{contractId}/construction-delivery`
- **入口资格** 从 `renovation-delivery#request-delivery#discover` 提供的当前关系 `ev:request-construction-delivery` 进入
- **场景前置** `renovation-delivery#sign` · `renovation-delivery#request-delivery#discover`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **请求示例** `checklist` = `"核对玄关柜尺寸与卧室通行宽度"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-construction-acceptance`
- **详情读取** `GET /construction-deliveries/{constructionDeliveryId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`
- **可读取的响应事实** `$["checklist"]` = `"核对玄关柜尺寸与卧室通行宽度"` · `$["expired_at"]` = `"2026-08-26T10:00:00Z"` · `$["id"]` = `"home-renovation-request-delivery"` · `$["started_at"]` = `"2026-08-24T10:00:00Z"`

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e--interaction-524edf2685399bc7e527eddef1ff9173cec5388ecfb58e6b2b6b1d91d4e40605--c3d8fa5b53c39b02c2880ad97520e736b295d4ad867b30aeabbb6b441d650544"></a>

#### `read.context-renovation-7e3583888db4` / `renovation-delivery#request-delivery`

- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `requestRequestConstructionDelivery` · `POST /renovation-contracts/{contractId}/construction-delivery`
- **入口资格** 从 `renovation-delivery#request-delivery#discover` 提供的当前关系 `ev:request-construction-delivery` 进入
- **场景前置** `renovation-delivery#sign` · `renovation-delivery#request-delivery#discover`
- **资源绑定** `contractId` 来自 `house-renovation_capture_6_0`
- **请求示例** `checklist` = `"核对玄关柜尺寸与卧室通行宽度"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-construction-acceptance`
- **详情读取** `GET /construction-deliveries/{constructionDeliveryId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`
- **可读取的响应事实** `$["checklist"]` = `"核对玄关柜尺寸与卧室通行宽度"` · `$["expired_at"]` = `"2026-08-26T10:00:00Z"` · `$["id"]` = `"home-renovation-request-delivery"` · `$["started_at"]` = `"2026-08-24T10:00:00Z"`

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e--interaction-6ddf6dd6510739ea6e3d292ef60cd45be9bb04c400a97365c5ac3b0d50e48b95"></a>

### 施工方完成装修后提交交付申请，请委托方现场验收。

- **角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **业务前置** `renovation-delivery#sign` · `renovation-delivery#request-delivery#discover`
- **关联任务** [服务端](tasks.md#implementation-task-93641da7b08f65475b9577f8f12a47b01686ad543e3cb899a189c77d03c1022d) · [前端对接](tasks.md#implementation-task-e93afe36c151dd16dc6b5a512b1140c61999f9cec9a9a32850484fa3a1a5e112) · [HTTP 验收](tasks.md#implementation-task-aac6b7d4c61f77ff09af9e2eb4c430ba2e2f9378bdf2e50e893237e55aff5ca8)
- **输入责任** `checklist` · `user` · `string` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `ab7512b0-c848-4692-a1e1-c080dde5daa8` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.id` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.started_at` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.expired_at` · `ab7512b0-c848-4692-a1e1-c080dde5daa8.checklist`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/checklist` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-ab7512b0-c848-4692-a-ef37b4557e6ce06d71bb8b3b67ec328f2ed355747dfaf39488e65c18ee2d885e--interaction-6ddf6dd6510739ea6e3d292ef60cd45be9bb04c400a97365c5ac3b0d50e48b95--28faf241f44f599ca30b4f84526c1a9c58e88074a1a3247260976a62035c79cc"></a>

#### `renovation-delivery#request-delivery`

- **执行角色** `106e200e-a81d-435f-a11a-3de9aed81901`
- **入口操作** `requestRequestConstructionDelivery` · `POST /renovation-contracts/{contractId}/construction-delivery`
- **入口资格** 从 `renovation-delivery#request-delivery#discover` 提供的当前关系 `ev:request-construction-delivery` 进入
- **场景前置** `renovation-delivery#sign` · `renovation-delivery#request-delivery#discover`
- **资源绑定** `contractId` 来自 `capture_6_0`
- **请求示例** `checklist` = `"核对玄关柜尺寸与卧室通行宽度"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-construction-acceptance`
- **详情读取** `GET /construction-deliveries/{constructionDeliveryId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.construction-complete`
- **可读取的响应事实** `$["checklist"]` = `"核对玄关柜尺寸与卧室通行宽度"` · `$["expired_at"]` = `"2026-08-26T10:00:00Z"` · `$["id"]` = `"home-renovation-request-delivery"` · `$["started_at"]` = `"2026-08-24T10:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/checklist` · `HTTP 409` `state.conflict`

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961"></a>

## [更新户型图](slices/cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961.json)

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961--interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571"></a>

### 更新户型图

- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#create-plan` · `house-lifecycle#read-plan` · `house-lifecycle#update-plan-discover`
- **关联任务** [服务端](tasks.md#implementation-task-37b42d771a61c8bf16a22b8128c1ad0c808bf6b8302c07f4c7dc19adb29c7582) · [前端对接](tasks.md#implementation-task-f420779c4861b7740277712f4bb4fc5225a827725bde4e9b922081f238cd5c96) · [HTTP 验收](tasks.md#implementation-task-8e14ce803865dca64745d8b292f836273e236c86485131a377eed76d422c06a9)
- **输入责任** `layout` · `user` · `string` · 选填
- **输入责任** `notes` · `user` · `string` · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `drawing_code` · `service` · `string` · 禁填 · service-value
- **成功结果** `82c207a6-49af-4574-9152-2f6a66ecd723` · `82c207a6-49af-4574-9152-2f6a66ecd723.id` · `82c207a6-49af-4574-9152-2f6a66ecd723.drawing_code` · `82c207a6-49af-4574-9152-2f6a66ecd723.layout` · `82c207a6-49af-4574-9152-2f6a66ecd723.notes`
- **失败与恢复** rule.floor-plan-layout-present · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961--interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571--9060af27a6533fcef6aa1e6ac7a858e09e9b7c9b32d576657ec6ecc8e67934cc"></a>

#### `house-lifecycle#update-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingFloorPlan` · `PATCH /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#update-plan-discover` 提供的当前关系 `ev:update-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#read-plan` · `house-lifecycle#update-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#update-plan-discover` 的当前版本
- **请求示例** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅带玄关"` · `$["notes"]` = `"玄关待复核"`
- **拒绝条件** `HTTP 409` `guard.rejected` · `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 422` `input.forbiddenField` · `HTTP 412` `request.preconditionFailed` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961--interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571--1dd6245e506b4a7bdc49c416501263d5e5eedcc262bd9b61e902f6fabcc94db7"></a>

#### `house-renovation` / `house-lifecycle#update-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingFloorPlan` · `PATCH /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#update-plan-discover` 提供的当前关系 `ev:update-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#read-plan` · `house-lifecycle#update-plan-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#update-plan-discover` 的当前版本
- **请求示例** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅带玄关"` · `$["notes"]` = `"玄关待复核"`

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961--interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571--fa35e26cb2426baaea9b820b726e26d42683f2c9ea527ee50ab2ff24686f5bdf"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#update-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingFloorPlan` · `PATCH /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#update-plan-discover` 提供的当前关系 `ev:update-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#read-plan` · `house-lifecycle#update-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#update-plan-discover` 的当前版本
- **请求示例** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅带玄关"` · `$["notes"]` = `"玄关待复核"`

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961--interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571--79503d411fc234ec36be93b8bec2c3e152eb8a9508c6b48b8b77cbbc740c169e"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#update-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingFloorPlan` · `PATCH /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#update-plan-discover` 提供的当前关系 `ev:update-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#read-plan` · `house-lifecycle#update-plan-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#update-plan-discover` 的当前版本
- **请求示例** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅带玄关"` · `$["notes"]` = `"玄关待复核"`

<a id="cap-write-route-update-82c207a6-49af-4574-91-06f75864c8fab9d6ba72e41f80bde9c7b65b13057451c410881e438dd9a09961--interaction-409c8007daf5bbef1962939cfb12fb8e5f7367edf9322c4130b3c4adaa2d3571--4173c58a524565707cd99b5e15a86c0121c8ad0f8b2a337f6c72369c055693ba"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#update-plan`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingFloorPlan` · `PATCH /houses/{houseId}/floor-plan`
- **入口资格** 从 `house-lifecycle#update-plan-discover` 提供的当前关系 `ev:update-floor-plan` 进入
- **场景前置** `house-lifecycle#create-plan` · `house-lifecycle#read-plan` · `house-lifecycle#update-plan-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house`
- **实例版本** 使用 `house-lifecycle#update-plan-discover` 的当前版本
- **请求示例** `layout` = `"两室一厅带玄关"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/floor-plan`
- **可读取的响应事实** `$["drawing_code"]` = `"FP-WT18"` · `$["id"]` = `"thing.floor-plan-2"` · `$["layout"]` = `"两室一厅带玄关"` · `$["notes"]` = `"玄关待复核"`

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75"></a>

## [更新房间](slices/cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75.json)

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75--interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731"></a>

### 更新房间

- **角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **业务前置** `house-lifecycle#add-room` · `house-lifecycle#update-room-discover`
- **关联任务** [服务端](tasks.md#implementation-task-9e9069331569f9b572cf096c95359893c7d442ae9194be5ed2e63763104ba31c) · [前端对接](tasks.md#implementation-task-e39cf13616e95aad32a37659181475361bafc100f391ddca9c3af0ecbecbb6af) · [HTTP 验收](tasks.md#implementation-task-ca1db4cad3ddf0f087ebcdc010fe23db61d326d2c4375ba926ba49d83250c527)
- **输入责任** `name` · `user` · `string` · 选填
- **输入责任** `area_sqm` · `user` · `int` · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `bd73fed9-5d11-485a-a0e8-675b4a1ef00c` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.id` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.name` · `bd73fed9-5d11-485a-a0e8-675b4a1ef00c.area_sqm`
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75--interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731--c42a7a9f4cc06c1a9a0221e67b96e5838ac23451c5dca8f90348db8277829891"></a>

#### `house-lifecycle#update-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingRoom` · `PATCH /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#update-room-discover` 提供的当前关系 `ev:update-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house` · `roomId` 来自 `domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#update-room-discover` 的当前版本
- **请求示例** `area_sqm` = `25`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"客厅"`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 422` `input.forbiddenField` · `HTTP 412` `request.preconditionFailed` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75--interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731--65655894599a5fac9c1e4dee6c5a4b2550341462be55df02ac79cf57e105b348"></a>

#### `house-renovation` / `house-lifecycle#update-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingRoom` · `PATCH /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#update-room-discover` 提供的当前关系 `ev:update-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room-discover`
- **资源绑定** `houseId` 来自 `domain_house-lifecycle#register-house` · `roomId` 来自 `domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#update-room-discover` 的当前版本
- **请求示例** `area_sqm` = `25`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"客厅"`

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75--interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731--04f5ad8f2f691a2893956b2766ece6610dafba7675dadde0543bf7f52766d246"></a>

#### `read.context-design-bidding-7e3583888db4` / `house-lifecycle#update-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingRoom` · `PATCH /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#update-room-discover` 提供的当前关系 `ev:update-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house` · `roomId` 来自 `house-renovation_domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#update-room-discover` 的当前版本
- **请求示例** `area_sqm` = `25`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"客厅"`

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75--interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731--b86db37780ba40e34e2cc1612a636b65d2ea9737ff61a80d6014eb36ffba5bd7"></a>

#### `read.context-property-242ba6dcf275` / `house-lifecycle#update-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingRoom` · `PATCH /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#update-room-discover` 提供的当前关系 `ev:update-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room-discover`
- **资源绑定** `houseId` 来自 `house-lifecycle_domain_house-lifecycle#register-house` · `roomId` 来自 `house-lifecycle_domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#update-room-discover` 的当前版本
- **请求示例** `area_sqm` = `25`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"客厅"`

<a id="cap-write-route-update-bd73fed9-5d11-485a-a0-3ccebda335898b5846dceb4ab94d05f6f409bb963348aa30f3456bfcba1f1a75--interaction-ef9bc6f46794622d3708089e2dcce9aea35e7d55e37bc6440bf3e014355d9731--921af1b95760fc7e83e3a5eba2bc3f33df8d89ede429f8b01fa157fe262ba4a2"></a>

#### `read.context-renovation-7e3583888db4` / `house-lifecycle#update-room`

- **执行角色** `66a59747-0508-452c-b3e9-97a2b1ec4e4c`
- **入口操作** `updateThingRoom` · `PATCH /houses/{houseId}/rooms/{roomId}`
- **入口资格** 从 `house-lifecycle#update-room-discover` 提供的当前关系 `ev:update-room` 进入
- **场景前置** `house-lifecycle#add-room` · `house-lifecycle#update-room-discover`
- **资源绑定** `houseId` 来自 `house-renovation_domain_house-lifecycle#register-house` · `roomId` 来自 `house-renovation_domain_house-lifecycle#add-room`
- **实例版本** 使用 `house-lifecycle#update-room-discover` 的当前版本
- **请求示例** `area_sqm` = `25`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /houses/{houseId}/rooms/{roomId}`
- **可读取的响应事实** `$["area_sqm"]` = `25` · `$["id"]` = `"thing.room-4"` · `$["name"]` = `"客厅"`

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5"></a>

## [接受装修设计方案并签署装修施工合同](slices/cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5.json)

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5--interaction-9b76ec21721b65968541e1235122afb5a530cec421e586b4a52e23a0ac997737"></a>

### 招标业主接受中选设计方案，签署指定房产的施工合同。

- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#submit-plan` · `renovation-delivery#sign#discover`
- **关联任务** [服务端](tasks.md#implementation-task-5ddeb07f10970e3460727c8a317ecb8100a92a5d8689f84ba119e2bc06357563) · [前端对接](tasks.md#implementation-task-89d5a7134c2ae6e3ace5f1faead8d1f61383e244fdf3b93d6088876098bdccb1) · [HTTP 验收](tasks.md#implementation-task-9c7109caa87b124526a46c3820eb6bf39fa1ae1cd61b2e68841f01e60b231b10)
- **输入责任** `scope` · `user` · `string` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `house_id` · `service` · `id` · 禁填 · service-value
- **成功结果** `f7f04439-9ec6-4a95-8120-56f15a759515` · `f7f04439-9ec6-4a95-8120-56f15a759515.id` · `f7f04439-9ec6-4a95-8120-56f15a759515.signed_at` · `f7f04439-9ec6-4a95-8120-56f15a759515.house_id` · `f7f04439-9ec6-4a95-8120-56f15a759515.scope`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/scope` · 停止当前操作

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5--interaction-9b76ec21721b65968541e1235122afb5a530cec421e586b4a52e23a0ac997737--a6b28fb30489007d6bffbfbb68c2364fe921f295bf06743e6a7508471f9b698d"></a>

#### `renovation-delivery#sign`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `sign-from-proposal.design-planContractRenovationContract` · `POST /design-briefs/{briefId}/design-plan/renovation-contracts`
- **入口资格** 从 `renovation-delivery#sign#discover` 提供的当前关系 `ev:sign-renovation-contract` 进入
- **场景前置** `design-bidding#submit-plan` · `renovation-delivery#sign#discover`
- **资源绑定** `briefId` 来自 `capture_2_0`
- **请求示例** `scope` = `"按中选方案改造玄关并保留卧室布局"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-construction-delivery`
- **详情读取** `GET /renovation-contracts/{contractId}`
- **可读取的响应事实** `$["house_id"]` = `"house-wutong-18"` · `$["id"]` = `"home-renovation-sign"` · `$["scope"]` = `"按中选方案改造玄关并保留卧室布局"` · `$["signed_at"]` = `"2026-08-10T12:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/signed_at` · `HTTP 422` `input.invalid` `/scope`

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5--interaction-efb1fa70bfc145dc254982135db6cb18b16f6bc65d74cc2fddf39e5ebb7abe7b"></a>

### 招标业主接受中选设计方案，签署指定房产的施工合同。

- **角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **业务前置** `design-bidding#submit-plan` · `renovation-delivery#sign#discover`
- **关联任务** [服务端](tasks.md#implementation-task-5ddeb07f10970e3460727c8a317ecb8100a92a5d8689f84ba119e2bc06357563) · [前端对接](tasks.md#implementation-task-89d5a7134c2ae6e3ace5f1faead8d1f61383e244fdf3b93d6088876098bdccb1) · [HTTP 验收](tasks.md#implementation-task-9c7109caa87b124526a46c3820eb6bf39fa1ae1cd61b2e68841f01e60b231b10)
- **输入责任** `scope` · `user` · `string` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `house_id` · `service` · `id` · 禁填 · service-value
- **成功结果** `f7f04439-9ec6-4a95-8120-56f15a759515` · `f7f04439-9ec6-4a95-8120-56f15a759515.id` · `f7f04439-9ec6-4a95-8120-56f15a759515.signed_at` · `f7f04439-9ec6-4a95-8120-56f15a759515.house_id` · `f7f04439-9ec6-4a95-8120-56f15a759515.scope`

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5--interaction-efb1fa70bfc145dc254982135db6cb18b16f6bc65d74cc2fddf39e5ebb7abe7b--f48f2242789209e02891e78cdc0c2db257ccc174dcc2bd32dc66c2f0601d9efe"></a>

#### `house-renovation` / `renovation-delivery#sign`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `sign-from-proposal.design-planContractRenovationContract` · `POST /design-briefs/{briefId}/design-plan/renovation-contracts`
- **入口资格** 从 `renovation-delivery#sign#discover` 提供的当前关系 `ev:sign-renovation-contract` 进入
- **场景前置** `design-bidding#submit-plan` · `renovation-delivery#sign#discover`
- **资源绑定** `briefId` 来自 `capture_2_0`
- **请求示例** `scope` = `"按中选方案改造玄关并保留卧室布局"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-construction-delivery`
- **详情读取** `GET /renovation-contracts/{contractId}`
- **可读取的响应事实** `$["house_id"]` = `"house-wutong-18"` · `$["id"]` = `"home-renovation-sign"` · `$["scope"]` = `"按中选方案改造玄关并保留卧室布局"` · `$["signed_at"]` = `"2026-08-10T12:00:00Z"`

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5--interaction-efb1fa70bfc145dc254982135db6cb18b16f6bc65d74cc2fddf39e5ebb7abe7b--7cd544e90d1c5e30411ab708374e6c7e16e3e27f9b50b36698f516b15606b848"></a>

#### `read.context-design-bidding-7e3583888db4` / `renovation-delivery#sign`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `sign-from-proposal.design-planContractRenovationContract` · `POST /design-briefs/{briefId}/design-plan/renovation-contracts`
- **入口资格** 从 `renovation-delivery#sign#discover` 提供的当前关系 `ev:sign-renovation-contract` 进入
- **场景前置** `design-bidding#submit-plan` · `renovation-delivery#sign#discover`
- **资源绑定** `briefId` 来自 `house-renovation_capture_2_0`
- **请求示例** `scope` = `"按中选方案改造玄关并保留卧室布局"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-construction-delivery`
- **详情读取** `GET /renovation-contracts/{contractId}`
- **可读取的响应事实** `$["house_id"]` = `"house-wutong-18"` · `$["id"]` = `"home-renovation-sign"` · `$["scope"]` = `"按中选方案改造玄关并保留卧室布局"` · `$["signed_at"]` = `"2026-08-10T12:00:00Z"`

<a id="cap-write-sign-f7f04439-9ec6-4a95-8120-56f15-ea500df44ed9d545425e6006fd5346ac9e76322f6bec7d79de9f398bf5057dc5--interaction-efb1fa70bfc145dc254982135db6cb18b16f6bc65d74cc2fddf39e5ebb7abe7b--1ef9457fa297e7f65c0ef96de3438290becb191a1d921a1f2b834d8679ee2342"></a>

#### `read.context-renovation-7e3583888db4` / `renovation-delivery#sign`

- **执行角色** `d212e3e5-c592-4240-a91d-c130f871fb8e`
- **入口操作** `sign-from-proposal.design-planContractRenovationContract` · `POST /design-briefs/{briefId}/design-plan/renovation-contracts`
- **入口资格** 从 `renovation-delivery#sign#discover` 提供的当前关系 `ev:sign-renovation-contract` 进入
- **场景前置** `design-bidding#submit-plan` · `renovation-delivery#sign#discover`
- **资源绑定** `briefId` 来自 `house-renovation_capture_2_0`
- **请求示例** `scope` = `"按中选方案改造玄关并保留卧室布局"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-construction-delivery`
- **详情读取** `GET /renovation-contracts/{contractId}`
- **可读取的响应事实** `$["house_id"]` = `"house-wutong-18"` · `$["id"]` = `"home-renovation-sign"` · `$["scope"]` = `"按中选方案改造玄关并保留卧室布局"` · `$["signed_at"]` = `"2026-08-10T12:00:00Z"`

## 计划缺口

- Service discovery has no separate domain implementation.
