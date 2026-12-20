# 社区牙科诊所内部多角色工作台全站 HTML 文件清单

> 依据：《社区牙科诊所内部多角色工作台HTML页面演示提示词_V1.0》方案 B  
> 配套：《社区牙科诊所内部多角色工作台全站页面清单_V1.0》《社区牙科诊所内部多角色工作台元素文档_V1.0》  
> 状态：**待确认（尚未生成任何 HTML）**  
> 日期：2026-12-18

## 一、输出目录建议

- 建议输出目录：`D:\work\fazeup\prototype\v1.1\`
- 原因：工作区已有 `prototype\牙科诊所多角色工作台原型.html`（101,345 字节，2026-12-18 13:16），为避免覆盖或混淆，新全站演示单独放入 `v1.1` 子目录。
- 每个页面为**独立单文件 HTML**，内联 CSS/JS，不引用外部库、字体或图片；页面之间用相对路径链接。
- 不生成额外的 CSS/JS/图片资源文件；`index.html` 如需要，仅作为跳转到 `login.html` 的空壳，不计为业务页面。

## 二、文件清单

| 序号 | 文件名 | 页面编号 | 页面名称 | 主要角色 | 页面目标/核心内容 | 主要跳转 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `login.html` | P-LG | 登录 | 全角色 | 统一入口；账号/密码；管理员 MFA；演示角色选择；按角色进入工作台 | `front-desk.html`、`doctor.html`、`nurse.html`、`storekeeper.html`、`owner-finance.html`、`admin.html` |
| 2 | `front-desk.html` | P-FR | 前台工作台 | 前台、财务（收款授权） | 今日预约、候补/爽约、签到叫号、建档查重、复诊回访、排班日历、收款入口、待办异常 | `patient.html`、`approvals.html`、`pricing.html`、`login.html` |
| 3 | `doctor.html` | P-DR | 医生工作台 | 医生、护士（协同） | 患者队列、患者摘要/过敏、牙位图/牙周、病历、影像附件、治疗方案版本、知情同意、耗材使用、复诊计划、病历更正 | `patient.html`、`approvals.html`、`pricing.html`、`login.html` |
| 4 | `nurse.html` | P-NU | 护士工作台 | 护士 | 配台排班、灭菌追溯、耗材领用/消耗/退库、高值耗材关联、护理记录、异常提醒 | `patient.html`、`approvals.html`、`login.html` |
| 5 | `storekeeper.html` | P-ST | 库管工作台 | 库管 | 库存列表、批次效期预警、盘点、高值一物一码、义齿加工进度、采购建议（仅待办）、退库/报损、库存流水 | `patient.html`（最小信息）、`approvals.html`、`login.html` |
| 6 | `owner-finance.html` | P-OW | 院长/财务工作台 | 负责人、财务 | 基础经营指标、项目结构、复诊/成本、日结对账、审批入口、价格版本、明细下钻 | `approvals.html`、`pricing.html`、`patient.html`、`login.html` |
| 7 | `approvals.html` | P-AP | 审批中心 | 负责人、财务、管理员、相关发起人 | 待审批列表、审批详情、审批操作、审批记录、代诊/break-glass | `front-desk.html`、`doctor.html`、`nurse.html`、`storekeeper.html`、`owner-finance.html`、`patient.html`、`pricing.html`、`admin.html`、`login.html` |
| 8 | `patient.html` | P-PT | 患者档案 | 按权限 | 患者摘要、基本信息、同意与偏好、就诊/病历/收费/耗材、重复档案合并、审计时间线 | 来源页 `front-desk.html`、`doctor.html`、`nurse.html`、`storekeeper.html`、`owner-finance.html`；`approvals.html`；`login.html` |
| 9 | `pricing.html` | P-PR | 价格主数据 | 负责人、财务、医生/前台（查看） | 价格列表、新增/编辑、版本历史、调价审批、费用清单/打印 | `owner-finance.html`、`approvals.html`、`front-desk.html`、`doctor.html`、`login.html` |
| 10 | `admin.html` | P-SA | 系统管理 | 管理员、负责人（审批） | 账号管理、角色与权限、数据字典/参数、审计日志、数据导入/导出、备份恢复记录（P1）、账号安全 | `approvals.html`、`login.html`；按叠加角色可进入对应工作台 |
| 可选 | `index.html` | — | 跳转空壳（非业务页面） | 全角色 | 仅跳转到 `login.html`，便于 GitHub Pages 根路径访问 | `login.html` |

## 三、确认后的生成顺序

1. `login.html`
2. `front-desk.html`
3. `doctor.html`
4. `nurse.html`
5. `storekeeper.html`
6. `owner-finance.html`
7. `approvals.html`
8. `patient.html`
9. `pricing.html`
10. `admin.html`
11. `index.html`（如确认需要）

> 确认后我会按上述顺序依次生成全部 HTML；不会逐页中断询问，除非发现与 PRD/页面清单冲突或需要新增页面的问题。

## 四、设计基线（建议，待确认）

### 4.1 配色

| 用途 | 建议色值 | 说明 |
| --- | --- | --- |
| 页面底色 | `#F6F8FA` | 很浅的灰蓝，避免纯白刺眼 |
| 卡片/表面 | `#FFFFFF` | 干净、留白 |
| 主色 | `#4F7C96` | 低饱和灰蓝，不刺眼 |
| 主色浅底 | `#EAF2F6` | 选中态、提示条、表头辅助 |
| 辅助色 | `#5E9A8E` | 低饱和青绿，用于次级按钮/标签 |
| 正文 | `#24313B` | 深灰蓝，不用纯黑 |
| 次要文字 | `#6F7E8A` | 说明、表头、辅助信息 |
| 边框 | `#E2E8ED` | 细边框，低对比 |
| 成功 | `#4F8C72` | 柔和绿，配文字标签 |
| 警告 | `#C69A5A` | 柔和棕黄，配文字标签 |
| 危险 | `#C46868` | 柔和红，配文字标签 |
| 信息 | `#5B84A8` | 柔和蓝 |

> 状态标签采用“浅色背景 + 深色文字 + 文字标签”，不使用高饱和色块，不只靠颜色区分状态。

### 4.2 字体与布局

- 字体：`Microsoft YaHei` / `PingFang SC` / `Noto Sans SC` / `system-ui`，不加载外部字体。
- 正文 14px，表格 13–14px，辅助 12px，页面标题 20–24px。
- 顶部栏 56px；左侧导航 208px；内容区留白 24px；卡片圆角 12px；边框 1px；阴影轻。
- 桌面 1440px、兼容 1366×768，平板 1024px 可用；触控目标 ≥44px。
- 整体风格：清新、简洁、留白充足；以浅灰蓝底 + 白色卡片 + 低饱和蓝绿为主；避免高饱和渐变、炫光、强阴影。

## 五、需你确认的事项

1. **输出目录**：是否使用 `prototype/v1.1/`？现有 `prototype/牙科诊所多角色工作台原型.html` 我不会改动。
2. **是否生成 `index.html`**：建议生成一个只跳转到 `login.html` 的空壳，方便 GitHub Pages 根路径访问；如不需要，入口直接用 `login.html`。
3. **配色**：是否采用第四节建议的柔和配色？如你有指定主色/品牌色，请提供色值。
4. **单文件方式**：按提示词文档方案 B，每个页面独立单文件 HTML、内联 CSS/JS，不生成额外 CSS/JS 文件；如需共享 `styles.css`/`app.js`，需另行确认。

## 六、生成前检查

- 只生成清单中的 10 个业务页面（外加可选的 `index.html` 跳转壳），不新增页面。
- 每个页面均支持 `?state=empty`、`?state=no-permission` 等演示状态。
- 页面间跳转关系与《全站页面清单》一致，不出现死链。
- 不实现多租户/SaaS、外部实时集成、采购单、DICOM/PACS、独立 PWA/原生 App、离线写入等一期外功能。
- 所有患者为 Mock 数据，手机号/证件号脱敏；成本价只在财务/负责人页面出现。

---

**当前状态**：等待确认，尚未生成 HTML。确认后按第三节顺序生成。
