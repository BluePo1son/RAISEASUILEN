# AI 修复提示词：牙科诊所工作台原型 v1.1 复查问题

> 用法：把下面代码块内的全部文字复制给另一个 AI 执行。提示词已自包含，对方无需阅读本对话。
> 依据：2026-12-20《复查报告_v1.1_20261220.md》。

---

```
你是资深前端工程师。请修复一个牙科诊所内部多角色工作台静态 HTML 原型中，复查发现的 3 个问题和 3 个待完善项。

【项目位置与现状 — 务必先读代码再动手】
目录：D:\work\fazeup\prototype\v1.1
- 约 40 个独立 HTML 页面，纯静态、内联 CSS/JS，无后端、无框架；角色含前台 front-*、医生 doctor-*、护士 nurse-*、库管 storekeeper-*、院长/财务 owner-*、系统管理 admin-*，及 login / patient / pricing / approvals 公共页。
- 全部 38 个内页已引入 <script src="data.js"></script>。
- data.js（约 553 行）是共享状态层，请先完整阅读后再改。关键结构：
  * window.MOCK：集中共享数据（patients / prices / messages / todos / approvals），并保存了 INITIAL_APPROVALS 初始快照（data.js:124）。
  * STATE_KEY = 'clinicDemoState'（localStorage）。
  * BroadcastChannel 通道 'clinic-demo'（data.js:132-147），storage 监听（data.js:149-158）。
  * commit()（data.js:174-191）：写 localStorage → 本页 ClinicData.refresh() → channel.postMessage。
  * window.ClinicState（data.js:210-276）：get / setAppointment / setApproval / setRecord / setPlan / setCharge / setSterilization / setConsumable / setInventory / setAccount / setPatientRegistration / reset。
  * 渲染器：renderPatients / renderNotify / renderTodos / renderPrices / syncAppointments / syncDoctorStatus / syncApprovalView / renderCharges / renderInventory / renderAccounts，统一由 renderAll()（data.js:531-542）调用，DOMContentLoaded 时执行，暴露 window.ClinicData.refresh()。
  * window.resetDemoData()（data.js:546-552）：ClinicState.reset() → refresh() → applyState('normal')。
- 已知技术体检基线（改完须保持）：JS 语法 0 报错、页面间死链 0、重复 ID 0、内联事件引用缺失元素 0。

【要修复的真实问题 — 按优先级】

■ P1-1 重置后审批状态不回退
位置：data.js 的 syncApprovalView()（约 293-319 行），重点 297-298 行。
现象：函数只处理 `saved[id]` 存在的项；点击"恢复演示数据"后 localStorage 被清空，saved 为空，循环直接跳过，审批行的状态 chip 不会还原为初始"待审批"，页面停留在旧的"已通过/已驳回"，必须手动刷新。
根因：无 saved 值时没有回退到初始快照。
要求：当 `saved[id]` 不存在时，使用 window.MOCK.approvals[id].status 作为回退值（MOCK.approvals 在 reset 时已由 restoreApprovals() 还原为 INITIAL_APPROVALS）；确保重置后本页立即显示"待审批"等初始状态，无需刷新。注意 approvals.html 另有自己的 applyStoredApprovals()（DOMContentLoaded 调用），不要破坏它，二者结果须一致。

■ P1-2 跨标签页同步双通道未互斥（重复渲染 + 重置竞态）
位置：data.js:132-147（BroadcastChannel 建立与 onmessage）与 data.js:149-158（storage 监听）。
现象：代码注释声称 BroadcastChannel 是 fast path、storage 是 fallback，但实现未互斥。一次写入会让其他标签页收到两次渲染通知（channel + storage）；重置时两条路径都调用 restoreApprovals()，存在状态抖动风险。
要求：实现真正的降级互斥——在 storage 监听开头加判断：若 channel 已成功建立则直接 return（BroadcastChannel 可用时只走它）。确保 BroadcastChannel 不可用的浏览器/上下文仍可靠降级到 storage。保持重置能同步到所有标签页。

■ P2-3 收款后"应收合计"被错误增加
位置：data.js 的 renderCharges()（约 451-481 行），具体是 457-466 行的 id 列表。
现象：新增收款总额 total 被同时加到 8 个字段，其中包括应收类字段 financeDueTotal / drilldownDueTotal / dayCloseDueTotal（还有应收合计对应的其它 Due 字段）。业务上收款后应收应减少或不变，不该增加，评审时口径错误。
要求：把应收类（`*DueTotal`）从"base + total"的累加列表中移除，改为 base - total（反映收款冲减应收），或至少不再增加。实收/营收类（financeActualTotal / dayCloseActualTotal / frontDeskTodayReceived / ownerTodayRevenue）保持 base + total 不变。ownerChargeRows 明细行追加保持不变。

【要完善的 3 项 — 若时间有限可延后，但请尽量完成】

■ 待完善 1：护士配台状态随前台签到联动
位置：nurse.html 配台表患者行（约 581 行起，当前是普通 <a class="patient-cell">），以及 data.js 的 syncAppointments()（约 401-432 行）。
现象：syncAppointments() 只认 [data-patient] 属性，该属性当前只在 front-desk.html、doctor-queue.html 存在；护士页没有，所以前台给林芳签到后护士配台表状态不变。
要求：给护士配台表患者行加 data-patient 与 data-base-status（以及必要时 data-base-tone）锚点；在 syncAppointments() 中扩展护士状态文案映射（签到→"已到诊"之类），保持护士页原有视觉风格与文案语气。

■ 待完善 2：灭菌追溯 / 采购建议只写状态未渲染
位置：data.js:503-504 的 TODO 注释，以及 nurse-sterilization.html、storekeeper-purchase.html 的列表区。
现象：护士灭菌登记、库管采购建议已写入 localStorage，但对应页面无稳定 DOM 锚点渲染，联动演示时"写了看不到"。
要求：为这两个页面的列表加稳定 DOM 锚点（如 id 前缀 data-*），并在 renderAll() 增加相应渲染函数，读取 ClinicState.get('sterilization', []) 与 ClinicState.get('inventory', {}).purchaseRequests 渲染。若页面结构确实不适合，保留 TODO 但补充说明，不要硬塞 UI。

■ 待完善 3：待办列表联动覆盖不全
位置：data.js 的 renderTodos()（约 373-388 行），容器 id 为 frontDeskTodoList。
现象：该容器只在 front-desk-alerts.html 存在，前台主工作台、院长页的待办区不会因审批通过而消失。
要求：统一各页面待办区容器 id 或按角色渲染；目标——某条审批通过后，所有相关角色页的待办区同步移除该条。若改动面过大，请至少让前台主工作台 front-desk.html 与院长 owner-finance.html 的待办区接入。

【严禁改动 / 已核实正确，勿误改】
- 收款"待收 ¥280"与收费清单一致（树脂充填 2 颗 ¥560，折扣 ¥280，待收 ¥280），金额解析正确，不是 bug。
- 收费 ¥2,800（根管 ¥1,000 + 全瓷冠 ¥1,800）、退费 ¥300、树脂充填调价 ¥280→¥300（2026-12-20 生效、当前待审批）跨页一致，都是正确数据；¥300 退费与调价是两回事。
- 医生页共享脚本中对 selectedTeeth / recordStatus / planStatus 的引用有 if() 空值保护，不报错，不要随意删除共享脚本。
- approvals.html 的 applyStoredApprovals() 与 data.js 的 syncApprovalView() 加载时执行两次但结果一致，不冲突；真正问题是 P1-1 的 reset 回退。
- login.html 引入 data.js 无害（renderAll 因无对应 DOM 锚点自动跳过），不要移除。
- 角色映射 ROLE_TARGETS、各页 title 与侧边栏 active、applyState 状态演示、所有 href 链接均已核对正确，勿改。
- 根目录 build_html_site.py 是 V1.0 旧生成器（仅 11 页、CSS 变量与当前不符），不是当前 v1.1 页面的来源；不要修改它，也不要用它重新生成页面。

【工作方式与约束】
- 保持纯静态、双击 HTML 可运行；不引入框架、构建工具、第三方 CDN 依赖（原生 JS + localStorage + BroadcastChannel 即可）。
- 保持现有视觉风格、配色、组件类名、文案语气和内联事件写法不变；不做视觉重做。
- 逐个文件小步修改，每处说明"文件 / 行 / 改了什么 / 为什么"。只改与上述任务相关的文件。
- 修改后用 node --check 校验每个改动 HTML 内的 <script> 语法，以及 data.js 本身；确认死链 0、重复 ID 0、内联事件引用缺失元素 0。
- 严禁把文件保存到 D:\work\fazeup\prototype\v1.1 之外；不要创建新目录。
- 不要修改用户未要求的表单字段、业务规则或演示数据数值。

【交付物】
1. 按 P1-1 / P1-2 / P2-3 / 待完善 1-3 逐条列出改动说明（文件 / 行 / 内容 / 原因）。
2. 验证结果摘要：node --check 结果、死链/重复 ID/缺失元素扫描结果。
3. 一份"关键联动自检表"：场景 / 操作 / 期望 / 实测 / 是否通过。至少覆盖：
   a. 审批通过后，各角色页消息铃铛数字减少、对应待办消失；
   b. 点"恢复演示数据"后，审批状态立即回到"待审批"，无需刷新；
   c. 开两个标签页，前台签到后医生/护士页状态同步变化；
   d. 收款后营收/实收增加、应收不再增加；
   e. 灭菌/采购/报损写入后对应页可见（若完成待完善 2）。
4. 明确列出未完成项、已知限制（如：localStorage 不跨浏览器/跨设备，本方案仅覆盖同一浏览器多标签页演示，跨设备仍需后端）。

请从阅读 data.js 与 approvals.html 开始，然后按上述优先级动手。
```
