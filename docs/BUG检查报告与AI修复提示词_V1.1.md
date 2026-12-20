# 牙科诊所多角色工作台原型（v1.1）Bug 检查报告与 AI 修复提示词

> 检查对象：`D:\work\fazeup\prototype\v1.1`（40 个 HTML 页面，纯静态原型，无后端、无 localStorage）
> 检查日期：2026-12-18
> 结论速览：整体结构质量高，**无致命错误**；共发现 **1 个确证的硬 Bug**、**4 类一致性/健壮性问题**、若干优化建议。

---

## 一、检查方法

对全部 40 个页面做了自动化 + 人工抽查：

| 检查项 | 结果 |
| --- | --- |
| 页面间链接死链（href 指向不存在的 html） | ✅ 0 处 |
| JS 语法检查（抽取所有 `<script>` 用 node --check） | ✅ 全部通过 |
| 内联事件调用的函数是否已定义 | ✅ 全部已定义（无误报后） |
| 弹窗/抽屉 openModal / openDrawer 的 ID 是否存在 | ✅ 全部存在 |
| 表单 submit 绑定的元素是否存在 | ✅ 全部存在 |
| 角色切换映射 ROLE_TARGETS（38 页）与下拉选项（37 页） | ✅ 完全一致且完整 |
| 页面 `<title>` 与侧边栏 active 高亮 | ✅ 40 页全部一致 |
| 内联 onclick 中 `getElementById` 引用的元素 | ⚠️ 发现 1 处缺失（见 BUG-1） |
| 共享脚本引用元素 / 状态演示配置一致性 | ⚠️ 发现一致性问题（见 BUG-2~5） |

---

## 二、发现的问题清单

### 🔴 BUG-1（确证硬 Bug，P0）：admin.html「导入数据」按钮点击报错

- **位置**：`admin.html` 约 551 行
- **现象**：按钮 `onclick="document.getElementById('adminImportInput').click()"`，但 `admin.html` 中**不存在** id 为 `adminImportInput` 的元素（该元素只存在于 `admin-import.html`）。
- **后果**：点击「导入数据」按钮时 JS 抛 `TypeError: Cannot read properties of null (reading 'click')`，无任何跳转/反馈，按钮形同失效。
- **修复建议（二选一）**：
  1. 改为页面跳转：`<a class="btn" href="admin-import.html">导入数据</a>`（推荐，与原型其它入口风格一致）；
  2. 或在 `admin.html` 内补一个 `<input type="file" id="adminImportInput" hidden>` 并绑定 change 事件。

### 🟠 BUG-2（一致性问题，P1）：医生子页面「确认方案 / 签名锁定」按钮点了不更新状态

- **位置**：`doctor-consent / doctor-consumables / doctor-followup / doctor-images / doctor-queue / doctor-plan / doctor.html` 共 7 页
- **现象**：7 个页面都渲染了 `confirmPlan()` / `signRecord()` 按钮及对应脚本，但状态 chip 元素只有：
  - `planStatus` 仅 `doctor-plan.html` 有
  - `recordStatus` 仅 `doctor.html` 有
  - 其余 5 页两个元素都没有
- **后果**：函数内有 `if(chip)` 空值保护，不报错，但点击后只有 toast 提示，**状态标签不变**，演示效果前后矛盾（弹窗提示"已确认/已签名"，页面状态仍是"待确认/草稿"）。
- **修复建议**：
  - 若这些子页面本应只读：隐藏 `confirmPlan` / `signRecord` 按钮，避免误导；
  - 若应可操作：在对应页面补上 `<span class="chip ..." id="planStatus">` / `id="recordStatus"` 元素。
  - 更优解：把"确认/签名"做成跨页共享状态（见 BUG-5）。

### 🟠 BUG-3（健壮性，P1）：patient.html 有角色切换脚本但无切换器

- **位置**：`patient.html` 约 999-1005 行
- **现象**：存在 `getElementById('roleSwitch')` 及 `ROLE_TARGETS` 跳转逻辑，但页面没有 `id="roleSwitch"` 的下拉；其余 37 个内页均有该下拉。
- **后果**：有 `if(roleSwitch)` 保护，不报错，但患者档案页无法切换角色，与其它内页体验不一致。
- **修复建议**：确认是"有意固定视角"还是"遗漏"。若遗漏，补上与其它页相同的 `<select id="roleSwitch">`。

### 🟡 BUG-4（可维护性，P2）：消息/待办 mock 数据在 30+ 页面重复硬编码

- **现象**：同一段"退费申请 ¥300 · 林芳""2 号牙椅未签到""库存临期"等待办数据，在几乎所有内页各写了一份。任何一处口径调整都要改 30+ 文件，极易漏改导致跨页不一致。
- **修复建议**：
  - 短期：抽出 `data.js` 公共脚本，统一定义 `window.MOCK`（消息、待办、患者、价格），各页读取渲染；
  - 长期：这些页面本可由模板生成——注意根目录 `build_html_site.py` 是 **V1.0 旧生成器**（只生成 11 页、CSS 变量名与数据与 v1.1 不符），**不是当前 40 页的来源**。建议以现 v1.1 页面为准重建统一模板/生成器，避免"改了脚本却不影响页面"。

### 🟡 BUG-5（原型局限，P2）：无任何跨页状态持久化

- **现象**：全站无 localStorage / sessionStorage / Cookie，签到、确认、签名、收款、审批等操作只在当前页 DOM 临时变更，刷新或跳页即丢失。
- **后果**：作为"演示原型"可接受，但无法演示"前台签到后医生队列同步""院长审批后前台待办消失"等**跨角色联动**——而这正是多角色工作台的核心卖点。
- **修复建议**：引入轻量 `localStorage` 状态层（如 `clinicDemoState`），关键动作写入，各页 DOMContentLoaded 时读取渲染，即可低成本演示跨角色闭环。

---

## 三、经核对确认「不是 bug」的项（避免误改）

- **`¥300` 与树脂充填 `¥280→¥300`**：`¥300` 是林芳的**退费申请金额**（原单已收 ¥2,800），与价格表里"树脂充填调价 ¥280→¥300（2026-12-20 生效，当前待审批）"是两回事，数字巧合，逻辑正确。
- **收费 ¥2,800**：根管 ¥1,000 + 全瓷冠 ¥1,800，在审批、患者档案、费用清单、下钻页完全一致。
- **价格数据**：`¥280/¥1,000/¥1,800/¥8,800` 等与 pricelist 标准价一致。
- **医生页 `selectedTeeth / recordStatus / planStatus` 的脚本引用**：均有 `if(...)` 空值保护，不会抛错，属共享模板复用（交互反馈问题见 BUG-2，非崩溃问题）。
- **`toggle` / `history.back` / `document.getElementById` 被扫描器标记**：均为 `this.classList.toggle(...)`、`history.back()` 等合法方法调用，误报。

---

# 四、可直接使用的 AI 修复提示词（复制以下整段）

```
你是一名资深前端工程师，接手一个牙科诊所内部多角色工作台的静态 HTML 原型（V1.1）。
项目路径：D:\work\fazeup\prototype\v1.1
目录下有 40 个独立 HTML 页面（纯静态、内联 CSS/JS、无后端、无 localStorage），覆盖前台 front-*、医生 doctor-*、护士 nurse-*、库管 storekeeper-*、院长/财务 owner-*、系统管理 admin-* 六大角色，以及 login/patient/pricing/approvals 等公共页。
所有页面共享同一套顶部导航（roleSwitch 下拉切换角色）、侧边栏、Toast/Modal/Drawer 组件和 applyState 状态演示机制。

请按下面的清单逐项修复与改进，并严格遵守约束。

【必须修复 - P0】
1. admin.html 约 551 行的「导入数据」按钮：
   onclick="document.getElementById('adminImportInput').click()" 引用了本页不存在的元素（adminImportInput 只在 admin-import.html 中），点击会抛 TypeError。
   请将该按钮改为跳转链接 <a class="btn" href="admin-import.html">导入数据</a>，与其它入口风格保持一致。

【应当修复 - P1】
2. 医生子页面（doctor-consent / doctor-consumables / doctor-followup / doctor-images / doctor-queue / doctor-plan / doctor.html）的「确认方案 confirmPlan()」与「签名锁定 signRecord()」按钮：
   目前只有 doctor-plan.html 有 id="planStatus"、doctor.html 有 id="recordStatus"，其余页面缺这两个状态 chip 元素，导致点击后仅弹 toast、状态标签不更新，演示前后矛盾。
   请逐页判断：若该页应只读，则隐藏这两个按钮；若应可操作，则补齐对应的 <span class="chip ..." id="planStatus">/id="recordStatus"> 状态元素，使点击后状态与提示一致。
3. patient.html 约 999 行有 getElementById('roleSwitch') 与 ROLE_TARGETS 切换逻辑，但本页缺少 id="roleSwitch" 的下拉（其余 37 个内页都有）。
   请确认是否为有意的固定视角；若为遗漏，补上与其它内页一致的 <select id="roleSwitch"> 结构。

【建议改进 - P2】
4. 消息/待办等 mock 数据在 30+ 页面重复硬编码（如"退费申请 ¥300·林芳""2 号牙椅未签到""库存临期"）。
   请抽取公共 data.js，用 window.MOCK 统一定义患者、价格、消息、待办等数据，各页改为读取渲染，消除跨页口径漂移风险。
5. 全站无跨页状态持久化，无法演示"前台签到→医生队列同步""院长审批→前台待办消失"等跨角色联动。
   请引入轻量 localStorage 状态层（如 clinicDemoState），关键操作写入，各页 DOMContentLoaded 读取并渲染，使原型能演示跨角色闭环。
   注意：不要引入框架或构建工具，保持纯静态、双击 HTML 即可运行。

【不要改动 / 已核实正确】
- ¥300 是退费申请金额，与价格表"树脂充填 ¥280→¥300 待审批调价"无关，数字巧合，勿改。
- 收费 ¥2,800 = 根管 ¥1,000 + 全瓷冠 ¥1,800，在审批/患者档案/价格清单/下钻页一致，勿改。
- 医生页脚本中对 selectedTeeth / recordStatus / planStatus 的引用有 if() 空值保护，不会报错，不要随意删除共享脚本。
- 角色映射 ROLE_TARGETS、各页 title 与 active 高亮、页面间链接均已全部核对正确，勿改。
- 根目录 build_html_site.py 是 V1.0 旧生成器（仅 11 页、CSS 变量与当前不符），不是当前 v1.1 页面的来源；除非我明确要求重建生成器，否则不要修改它，也不要用它重新生成页面。

【工作方式与约束】
- 先阅读目标文件相关代码再修改，保持现有视觉风格、配色、组件类名和文案语气不变。
- 逐个文件小步修改，每改一处说明「文件 / 行 / 改了什么 / 为什么」。
- 所有内联事件调用的自定义函数必须保持已定义；不要引入未定义的函数或元素 ID。
- 修改后用 node --check 校验每个被改动 HTML 内的 <script> 语法，并确认所有 href 指向存在的页面、所有 onclick 引用的元素存在。
- 不要新增第三方 CDN / 框架依赖；不要改动未列入清单的页面。
- 完成后输出一份变更清单（按 P0/P1/P2 分组）和验证结果摘要。

请开始执行。
```
