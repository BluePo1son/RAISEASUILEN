# 提示词：让牙科诊所原型实现"角色行动可响应、多页面数据互相影响"

> 用法：把下面代码块内的全部文字复制给另一个 AI 执行。
> 说明：本提示词基于目录当前真实状态撰写（已有 `data.js` 第一版联动），目标是**续做完善**，不是推倒重来。

---

```
你是资深前端工程师。请接手一个牙科诊所内部多角色工作台的静态 HTML 原型，让它实现"跨角色联动"：某个角色页面上的操作，要能反映到其他相关角色页面上。

【项目位置与现状 — 务必先读代码再动手】
目录：D:\work\fazeup\prototype\v1.1
- 约 40 个独立 HTML 页面，纯静态、内联 CSS/JS，无后端、无框架。角色包括：前台 front-*、医生 doctor-*、护士 nurse-*、库管 storekeeper-*、院长/财务 owner-*、系统管理 admin-*，以及 login / patient / pricing / approvals 公共页。
- 所有内页已引入 <script src="data.js"></script>，且已有统一的 toast / openModal / showConfirm / applyState 工具函数。
- 关键：data.js 已经存在并实现了第一版联动，请先完整阅读它（约 277 行），理解以下现状后再改：
  1. window.MOCK：集中存放 patients / prices / messages / todos / approvals 共享模拟数据。
  2. window.ClinicState：基于 localStorage（key 名 clinicDemoState）的读写层，已有 get(bucket,fallback)、setAppointment(patient,status)、setApproval(id,status)、setRecord(patient,status)、setPlan(patient,status)、reset()。写入即持久化。
  3. renderAll() 渲染器：renderPatients / renderNotify（按角色过滤消息，签到过的患者消息、已关闭的审批会自动隐藏）/ renderTodos / renderPrices / syncAppointments（按状态刷新预约 chip 和按钮）。DOMContentLoaded 时执行，并暴露 window.ClinicData.refresh() 供页面手动触发。
- 已接入状态层的动作（不要重复实现，只需检查是否覆盖完整）：
  * front-desk.html 的 checkIn()：写入 setAppointment(name,'已签到') 并 refresh。
  * doctor.html 与 doctor-plan.html 的 signRecord() / confirmPlan()：写入 setRecord / setPlan 并 refresh。
  * approvals.html 的 submitApproval()：写入 setApproval 并 refresh；applyStoredApprovals() 在加载时回填审批状态。
- 已核实正确的既有机制，请勿改动或重做：角色映射 ROLE_TARGETS、各页 title 与侧边栏 active、applyState 状态演示、价格表数据（根管¥1,000+全瓷冠¥1,800=¥2,800）、退费¥300 与树脂充填调价¥280→¥300 是两回事。

【当前最大缺口 — 本次核心任务】
现在状态写进 localStorage 后，只有"当前页面"刷新会更新；其他已打开的标签页/页面不会感知变化，必须手动刷新才同步。跨角色联动的核心价值（前台签到→医生队列和护士待办同时变化→院长待办消失）因此无法实现。请完成以下改造：

1. 在 data.js 增加"跨标签页实时同步"：
   - 监听 window 的 'storage' 事件：当 key 为 clinicDemoState 时，调用 renderAll() 让本页重新渲染（storage 事件只会在其他标签页触发，正是我们要的）。
   - 同时支持 BroadcastChannel（如 channel 名 'clinic-demo'）：任一页写入状态后 postMessage 通知，其他页收到后 renderAll()。作为 storage 事件的补充/替代，二选一或都做均可，但要有注释说明。
   - 保证循环不会触发：renderAll 只读取渲染、不再写状态。

2. 把"写状态 + 通知刷新"收口成统一入口，避免每个页面各写各的：
   - 在 ClinicState 内部封装一个 commit()：写 localStorage 后，既触发本页 ClinicData.refresh()，又通过 BroadcastChannel 通知其他页。让 setAppointment / setApproval / setRecord / setPlan / reset 都走这个入口。
   - 页面里现有的 "ClinicState.setXxx(...); ClinicData.refresh();" 两行调用可保留（幂等），不要破坏已有行为。

3. 补全尚未接入状态层的业务动作（这些目前只改本页 DOM、不写状态，跳页即失效）：
   - 前台收款 confirmPayment()：写入一条收费/流水状态（如 setCharge(patient, amount)），院长日结/明细页应能体现。
   - 前台新建预约、患者建档提交：写入 appointments/records 相应状态。
   - 护士灭菌登记、耗材领用：写入 sterilization / consumables 状态，库管库存页应能看到消耗。
   - 库管报损/盘点、发起采购：写入 inventory 状态。
   - 管理员账号停用/角色变更：写入 accounts 状态，登录页或其他页可按此过滤。
   新增 bucket 时同步在 ClinicState 增加对应 setXxx 方法，并在 renderAll 里增加相应渲染/联动逻辑（若这些页面当前没有对应 DOM 锚点，则先只写状态 + 预留渲染函数，用注释标注 TODO，不要硬塞 UI）。

4. 增加"一键重置演示状态"的统一入口：
   - 多数页面已有"恢复演示数据"按钮，请把它们统一绑定到 ClinicState.reset() + ClinicData.refresh()，并通过 BroadcastChannel 通知其他页一起复位。若某页没有该按钮，不必新增。

5. 联动自检清单（改完逐项验证，作为交付的一部分报告结果）：
   - 开两个标签页：A=front-desk.html，B=doctor.html 和 nurse.html。在 A 给"林芳"签到，B 不刷新应能看到状态/待办变化（或至少 B 刷新后状态正确，且 storage 事件确实触发）。
   - 在 approvals.html 通过/驳回一条审批，front-desk.html 与所有页面的"消息与待办"铃铛数字应减少，对应待办消失。
   - 在 doctor.html 签名/确认方案后，patient.html 与 doctor-plan.html 状态一致。
   - 管理员页重置后，所有标签页状态一起回到初始。

【必须遵守的约束】
- 保持纯静态、双击 HTML 可运行；不引入任何框架、构建工具或 CDN 依赖（原生 JS + localStorage + BroadcastChannel 即可）。
- 保持现有视觉风格、配色、组件类名、文案语气和内联事件写法不变；不做视觉重做。
- 逐个文件小步修改，每处说明"文件 / 行 / 改了什么 / 为什么"。不要改动未列入清单的页面。
- 不要修改或重新生成 build_html_site.py：它是 V1.0 旧生成器（仅 11 页、CSS 变量与当前不符），不是当前 v1.1 页面的来源。
- 修改后用 node --check 校验每个改动 HTML 内的 <script> 语法；确认所有 href 指向存在的页面、所有 onclick 引用的元素 ID 存在、所有内联事件调用的自定义函数已定义。
- 严禁把文件保存到 D:\work\fazeup\prototype\v1.1 之外；不要创建新目录。

【交付物】
1. 按上面 5 项任务逐条完成的改动说明。
2. 一份联动自检结果表（场景 / 操作 / 期望 / 实测 / 是否通过）。
3. 明确列出仍未实现或有已知限制的点（例如：不同浏览器之间不共享 localStorage，跨设备联动需要后端，本方案仅覆盖同一浏览器多标签页演示）。

请从阅读 data.js 和抽查 front-desk.html、approvals.html 开始，然后动手。
```
