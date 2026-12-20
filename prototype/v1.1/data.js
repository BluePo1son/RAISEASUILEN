/* Shared demo data, renderers and cross-page clinicDemoState. */
(function () {
  'use strict';

  window.MOCK = {
    patients: [
      {
        id: 'P20261218-001', name: '林芳', initial: '林', avatar: '',
        gender: '女', age: 34, phone: '138****1234', searchPhone: '1381234',
        visit: '今日 09:00 初诊', tag: '青霉素过敏', tagClass: 'danger'
      },
      {
        id: 'P20261218-002', name: '周明', initial: '周', avatar: 'teal',
        gender: '男', age: 45, phone: '139****5678', searchPhone: '1395678',
        visit: '今日 10:00 复诊', tag: '复诊', tagClass: 'info'
      },
      {
        id: 'P20261218-003', name: '陈小雨', initial: '陈', avatar: 'warn',
        gender: '女', age: 8, phone: '137****2468', searchPhone: '1372468',
        visit: '监护人陈先生', tag: '未成年人', tagClass: 'neutral'
      },
      {
        id: 'P20261218-004', name: '吴阿姨', initial: '吴', avatar: '',
        gender: '女', age: 62, phone: '136****1357', searchPhone: '1361357',
        visit: '复诊回访待办', tag: '待回访', tagClass: 'warning'
      }
    ],
    prices: [
      { code: 'JC-001', name: '初诊口腔检查', category: '检查', unit: '次', standard: '¥30', minimum: '¥20' },
      { code: 'YF-001', name: '全口洁牙（超声波+抛光）', category: '预防', unit: '次', standard: '¥200', minimum: '¥150' },
      { code: 'YT-001', name: '树脂充填（简单）', category: '牙体牙髓', unit: '颗', standard: '¥280', minimum: '¥220' },
      { code: 'YT-004', name: '根管治疗（后牙）', category: '牙体牙髓', unit: '颗', standard: '¥1,000', minimum: '¥800' },
      { code: 'WK-001', name: '简单拔牙', category: '口腔外科', unit: '颗', standard: '¥200', minimum: '¥150' },
      { code: 'XF-002', name: '全瓷冠', category: '修复', unit: '颗', standard: '¥1,800', minimum: '¥1,500' },
      { code: 'ZZ-001', name: '单颗种植修复打包价', category: '种植', unit: '颗', standard: '¥8,800', minimum: '¥7,800' },
      { code: 'ZJ-001', name: '传统托槽正畸（青少年）', category: '正畸', unit: '例', standard: '¥12,000', minimum: '¥10,000' }
    ],
    messages: [
      {
        id: 'msg-checkin', roles: ['front', 'doctor', 'nurse', 'store', 'owner', 'shared'],
        chip: '紧急', tone: 'danger', title: '2 号牙椅今日复诊患者尚未签到',
        desc: '前台待办 · 09:00 林芳', appointmentPatient: '林芳'
      },
      {
        id: 'msg-refund', roles: ['front', 'doctor', 'nurse', 'store', 'owner', 'shared'],
        chip: '审批', tone: 'warning', title: '1 笔退费申请等待复核',
        desc: '审批中心 · ¥300 · 林芳', approvalId: 'AP-20261218-01'
      },
      {
        id: 'msg-expiry', roles: ['front', 'doctor', 'nurse', 'store', 'owner', 'shared'],
        chip: '库存', tone: 'info', title: '1 个批次将在 30 天内到期',
        desc: '库管工作台 · 树脂材料'
      },
      {
        id: 'msg-admin-backup', roles: ['admin'], chip: '系统', tone: 'success',
        title: '每日全备已完成', desc: '2026-12-18 02:00 · 保留 30 天'
      },
      {
        id: 'msg-admin-permission', roles: ['admin'], chip: '审批', tone: 'warning',
        title: '权限变更待负责人审批', desc: '陈护士 · 增加耗材退库权限',
        approvalId: 'AP-20261218-05'
      },
      {
        id: 'msg-admin-import', roles: ['admin'], chip: '导入', tone: 'info',
        title: '患者导入任务待确认', desc: '128 行 · 2 行校验错误'
      }
    ],
    todos: [
      {
        id: 'todo-discount', chip: '审批', tone: 'warning',
        title: '折扣申请被退回，需补充原因', desc: '审批中心 · 周明 · 10:15',
        approvalId: 'AP-20261218-02'
      },
      {
        id: 'todo-expiry', chip: '库存', tone: 'danger',
        title: '1 个树脂材料批次将在 30 天内到期', desc: '库管工作台 · 批次 2027-06-30'
      },
      {
        id: 'todo-noshow', chip: '提醒', tone: 'info',
        title: '今日 1 位患者爽约，号源已释放', desc: '孙女士 · 09:30',
        action: '处理'
      }
    ],
    approvals: {
      'AP-20261218-01': {
        type: '退费 / 部分退费', patient: '林芳', amount: '¥300', applicant: '前台 王敏',
        time: '2026-12-18 10:05', before: '已收 ¥2,800', after: '退费 ¥300',
        reason: '治疗方案调整，未执行项目退费', source: 'front-desk.html', sourceLabel: '前台工作台',
        status: '待审批', statusClass: 'warning'
      },
      'AP-20261218-02': {
        type: '改价 / 折扣', patient: '周明', amount: '低于最低成交价', applicant: '前台 王敏',
        time: '2026-12-18 10:15', before: '标准价 ¥560', after: '折后 ¥400（低于最低成交价）',
        reason: '老患者优惠，申请负责人审批', source: 'front-desk.html', sourceLabel: '前台工作台',
        status: '待审批', statusClass: 'warning'
      },
      'AP-20261218-03': {
        type: '耗材报损 / 盘亏', patient: '树脂材料 · 批次 2027-06-30', amount: '1 支', applicant: '库管 刘师傅',
        time: '2026-12-18 09:50', before: '库存 12 支', after: '报损 1 支',
        reason: '光照固化不完全，无法继续使用', source: 'storekeeper.html', sourceLabel: '库管工作台',
        status: '待审批', statusClass: 'warning'
      },
      'AP-20261218-04': {
        type: '病历更正', patient: '林芳', amount: '补充牙位描述', applicant: '医生 张医生',
        time: '2026-12-18 09:40', before: '原病历（已签名锁定）', after: '新增更正记录',
        reason: '补充 46 牙位描述，不覆盖原记录', source: 'doctor.html', sourceLabel: '医生工作台',
        status: '待审批', statusClass: 'warning'
      },
      'AP-20261218-05': {
        type: '权限变更 / 账号停用', patient: '陈护士', amount: '角色权限调整', applicant: '系统管理员',
        time: '2026-12-18 09:30', before: '护士', after: '护士 + 耗材退库',
        reason: '配台岗位调整，需增加耗材退库权限', source: 'admin.html', sourceLabel: '系统管理',
        status: '待审批', statusClass: 'warning'
      },
      'AP-20261218-06': {
        type: '代诊 / break-glass', patient: '周明', amount: '48 小时内补审', applicant: '医生 李医生',
        time: '2026-12-18 09:10', before: '无授权', after: '临时访问（限时/限患者）',
        reason: '急诊处理，事后补审批与复核', source: 'doctor.html', sourceLabel: '医生工作台',
        status: '待补审', statusClass: 'danger'
      }
    }
  };

  var INITIAL_APPROVALS = JSON.parse(JSON.stringify(window.MOCK.approvals));
  var STATE_KEY = 'clinicDemoState';
  var CLOSED_APPROVAL = ['已通过', '已驳回', '已退回', '已处理'];
  var CHANNEL_NAME = 'clinic-demo';
  var channel = null;

  // BroadcastChannel is the fast path; the storage listener below is the
  // fallback for browsers/contexts where BroadcastChannel is unavailable.
  try {
    if ('BroadcastChannel' in window) {
      channel = new BroadcastChannel(CHANNEL_NAME);
      channel.onmessage = function (event) {
        var message = event.data || {};
        if (message.type !== 'clinic-state-changed') return;
        if (message.reset) {
          restoreApprovals();
          if (window.applyState) {
            try { window.applyState('normal'); } catch (e) {}
          }
        }
        renderAll();
      };
    }
  } catch (e) {}

  window.addEventListener('storage', function (event) {
    // BroadcastChannel is active: use it as the single notification path.
    if (channel) return;
    if (event.key !== STATE_KEY && event.key !== null) return;
    if (event.key === null || event.newValue === null) {
      restoreApprovals();
      if (window.applyState) {
        try { window.applyState('normal'); } catch (e) {}
      }
    }
    renderAll();
  });

  function readState() {
    try {
      return JSON.parse(localStorage.getItem(STATE_KEY) || '{}') || {};
    } catch (e) {
      return {};
    }
  }

  function writeState(state) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function commit(state, cleared) {
    if (cleared) {
      try { localStorage.removeItem(STATE_KEY); } catch (e) {}
    } else {
      writeState(state);
    }
    if (window.ClinicData) window.ClinicData.refresh();
    else renderAll();
    if (channel) {
      try {
        channel.postMessage({
          type: 'clinic-state-changed',
          reset: !!cleared,
          at: Date.now()
        });
      } catch (e) {}
    }
  }

  function patchState(bucket, key, value) {
    var state = readState();
    state[bucket] = state[bucket] || {};
    state[bucket][key] = value;
    state.updatedAt = new Date().toISOString();
    commit(state);
  }

  function appendState(bucket, item) {
    var state = readState();
    var list = Array.isArray(state[bucket]) ? state[bucket] : [];
    list.push(item);
    state[bucket] = list;
    state.updatedAt = new Date().toISOString();
    commit(state);
  }

  window.ClinicState = {
    get: function (bucket, fallback) {
      var state = readState();
      return state[bucket] !== undefined ? state[bucket] : fallback;
    },
    setAppointment: function (patient, status) { patchState('appointments', patient, status); },
    setApproval: function (id, status) { patchState('approvals', id, status); },
    setRecord: function (patient, status) { patchState('records', patient, status); },
    setPlan: function (patient, status) { patchState('plans', patient, status); },
    setCharge: function (patient, amount, paymentChannel) {
      appendState('charges', {
        id: 'CHG-' + Date.now(),
        patient: patient,
        amount: Number(amount) || 0,
        channel: paymentChannel || '微信',
        at: new Date().toISOString()
      });
    },
    setSterilization: function (pack, data) {
      appendState('sterilization', Object.assign({
        id: 'STER-' + Date.now(),
        pack: pack,
        at: new Date().toISOString()
      }, data || {}));
    },
    setConsumable: function (material, data) {
      appendState('consumables', Object.assign({
        id: 'CONS-' + Date.now(),
        material: material,
        quantity: 0,
        at: new Date().toISOString()
      }, data || {}));
    },
    setInventory: function (kind, data) {
      var state = readState();
      state.inventory = state.inventory || {};
      state.inventory[kind] = Array.isArray(state.inventory[kind]) ? state.inventory[kind] : [];
      state.inventory[kind].push(Object.assign({
        id: 'INV-' + Date.now(),
        at: new Date().toISOString()
      }, data || {}));
      state.updatedAt = new Date().toISOString();
      commit(state);
    },
    setAccount: function (account, data) {
      var state = readState();
      state.accounts = state.accounts || {};
      state.accounts[account] = Object.assign({}, state.accounts[account] || {}, data || {});
      state.accounts[account].account = account;
      state.updatedAt = new Date().toISOString();
      commit(state);
    },
    setPatientRegistration: function (name, data) {
      var state = readState();
      state.records = state.records || {};
      state.records['registration:' + name] = Object.assign({
        status: '已建档',
        at: new Date().toISOString()
      }, data || {});
      state.updatedAt = new Date().toISOString();
      commit(state);
    },
    reset: function () {
      restoreApprovals();
      commit(null, true);
    }
  };

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function restoreApprovals() {
    if (!window.MOCK || !window.MOCK.approvals) return;
    var target = window.MOCK.approvals;
    Object.keys(target).forEach(function (key) { delete target[key]; });
    Object.keys(INITIAL_APPROVALS).forEach(function (key) {
      target[key] = JSON.parse(JSON.stringify(INITIAL_APPROVALS[key]));
    });
  }

  function syncApprovalView() {
    var saved = ClinicState.get('approvals', {});
    var data = window.MOCK && window.MOCK.approvals ? window.MOCK.approvals : {};
    Object.keys(data).forEach(function (id) {
      var status = saved[id] || data[id].status;
      var statusClass = saved[id]
        ? (status === '已通过' || status === '已处理' ? 'success' : status === '已驳回' || status === '待补审' ? 'danger' : 'warning')
        : data[id].statusClass;
      data[id].status = status;
      data[id].statusClass = statusClass;
      var row = document.querySelector('.approval-row[data-id="' + id + '"]');
      if (!row) return;
      var chip = row.querySelector('.row-status');
      if (chip) {
        chip.className = 'chip ' + data[id].statusClass + ' row-status';
        chip.innerHTML = '<span class="dot"></span>' + esc(data[id].status);
      }
    });
    var detailId = document.getElementById('detailId');
    if (detailId) {
      var selected = data[detailId.textContent.trim()];
      var detailStatus = document.getElementById('detailStatus');
      if (selected && detailStatus) {
        detailStatus.className = 'chip ' + selected.statusClass;
        detailStatus.innerHTML = '<span class="dot"></span>' + esc(selected.status);
      }
    }
  }

  function currentRole() {
    var select = document.getElementById('roleSwitch');
    return (select && select.value) ? select.value : 'shared';
  }

  function closedApproval(id) {
    var approvals = ClinicState.get('approvals', {});
    return !!(id && approvals[id] && CLOSED_APPROVAL.indexOf(approvals[id]) !== -1);
  }

  function renderPatients() {
    var root = document.getElementById('patientSearchResults');
    if (!root) return;
    root.innerHTML = window.MOCK.patients.map(function (p) {
      var search = p.name + ' ' + p.searchPhone + ' 病历号 ' + p.id + ' ' + p.tag;
      return '<a class="list-item patient-result" href="patient.html" data-search="' + esc(search) + '">' +
        '<span class="avatar-sm ' + esc(p.avatar) + '">' + esc(p.initial) + '</span>' +
        '<span class="list-main"><span class="list-title">' + esc(p.name) + '</span>' +
        '<span class="list-desc">' + esc(p.gender) + ' · ' + esc(p.age) + '岁 · ' + esc(p.phone) + ' · ' + esc(p.visit) + '</span></span>' +
        '<span class="chip ' + esc(p.tagClass) + '"><span class="dot"></span>' + esc(p.tag) + '</span></a>';
    }).join('');
  }

  function renderNotify() {
    var root = document.getElementById('notifyList');
    if (!root) return;
    var role = currentRole();
    var appointments = ClinicState.get('appointments', {});
    var list = window.MOCK.messages.filter(function (m) {
      if (m.roles.indexOf(role) === -1) return false;
      if (m.appointmentPatient && appointments[m.appointmentPatient] === '已签到') return false;
      if (m.approvalId && closedApproval(m.approvalId)) return false;
      return true;
    });
    root.innerHTML = list.length ? list.map(function (m) {
      return '<div class="list-item">' +
        '<span class="chip ' + esc(m.tone) + '"><span class="dot"></span>' + esc(m.chip) + '</span>' +
        '<div class="list-main"><div class="list-title">' + esc(m.title) + '</div>' +
        '<div class="list-desc">' + esc(m.desc) + '</div></div>' +
        '<span class="card-link" role="button" tabindex="0" onclick="toast(\'已打开待办详情（演示）\')" style="cursor:pointer">查看</span></div>';
    }).join('') : '<div class="list-item"><div class="list-main"><div class="list-title">暂无待办</div><div class="list-desc">当前账号没有未处理提醒</div></div></div>';

    var bell = document.querySelector('header.topbar button.icon-btn[onclick*="notifyModal"]');
    if (bell) {
      var badge = bell.querySelector('.badge');
      if (badge) {
        badge.textContent = String(list.length);
        badge.style.display = list.length ? '' : 'none';
      }
    }
  }

  function renderTodos() {
    var root = document.getElementById('frontDeskTodoList');
    if (!root) return;
    var list = window.MOCK.todos.filter(function (t) {
      return !(t.approvalId && closedApproval(t.approvalId));
    });
    root.innerHTML = list.map(function (t) {
      var action = t.action
        ? '<button class="btn small ghost" type="button" onclick="toast(\'已标记为已处理（演示）\')">' + esc(t.action) + '</button>'
        : '<span class="card-link">查看</span>';
      return '<div class="list-item"' + (t.action ? '' : ' role="button" tabindex="0" onclick="toast(\'已打开待办详情（演示）\')" style="cursor:pointer"') + '>' +
        '<span class="chip ' + esc(t.tone) + '"><span class="dot"></span>' + esc(t.chip) + '</span>' +
        '<div class="list-main"><div class="list-title">' + esc(t.title) + '</div><div class="list-desc">' + esc(t.desc) + '</div></div>' +
        action + '</div>';
    }).join('');
  }

  function renderPrices() {
    var root = document.getElementById('priceTableBody');
    if (!root) return;
    root.innerHTML = window.MOCK.prices.map(function (p) {
      return '<tr><td>' + esc(p.code) + '</td><td><span class="cell-main">' + esc(p.name) + '</span></td>' +
        '<td>' + esc(p.category) + '</td><td>' + esc(p.unit) + '</td><td>' + esc(p.standard) + '</td>' +
        '<td>' + esc(p.minimum) + '</td><td><span class="chip success"><span class="dot"></span>启用</span></td>' +
        '<td><button class="btn small ghost" type="button" onclick="openPriceEdit(\'' + esc(p.code) + '\')">编辑</button></td></tr>';
    }).join('');
  }

  function syncAppointments() {
    var appointments = ClinicState.get('appointments', {});
    var role = currentRole();
    document.querySelectorAll('[data-patient]').forEach(function (el) {
      var patient = el.getAttribute('data-patient');
      var saved = appointments[patient];
      var status = saved || el.getAttribute('data-base-status');
      if (!status) return;
      var displayStatus = (saved === '已签到' && role === 'nurse') ? '已到诊' : status;
      var chip = el.querySelector('.chip');
      if (chip) {
        chip.className = 'chip ' + (saved ? (saved === '已签到' ? 'success' : 'info') : (el.getAttribute('data-base-tone') || 'info'));
        chip.innerHTML = '<span class="dot"></span>' + esc(displayStatus);
      }
      var button = el.querySelector('button[onclick^="checkIn"]');
      if (button) {
        if (saved === '已签到') {
          button.disabled = true;
          button.textContent = status;
        } else {
          button.disabled = false;
          button.textContent = el.getAttribute('data-base-button') || '签到';
        }
      }
    });
    document.querySelectorAll('[data-appointment-patient]').forEach(function (chip) {
      var patient = chip.getAttribute('data-appointment-patient');
      var saved = appointments[patient];
      var status = saved || chip.getAttribute('data-base-status') || '';
      if (!status) return;
      chip.className = 'chip ' + (saved ? (saved === '已签到' ? 'success' : 'info') : (chip.getAttribute('data-base-tone') || 'info'));
      chip.innerHTML = '<span class="dot"></span>' + esc(status);
    });
  }

  function syncDoctorStatus() {
    var records = ClinicState.get('records', {});
    var plans = ClinicState.get('plans', {});
    [
      { id: 'recordStatus', value: records['林芳'], base: '病历草稿' },
      { id: 'patientRecordStatus', value: records['林芳'], base: '病历草稿' },
      { id: 'planStatus', value: plans['林芳'], base: '待患者确认' },
      { id: 'patientPlanStatus', value: plans['林芳'], base: '待患者确认' }
    ].forEach(function (item) {
      var chip = document.getElementById(item.id);
      if (!chip) return;
      var value = item.value || item.base;
      chip.className = 'chip ' + (value.indexOf('已') === 0 ? 'success' : 'warning');
      chip.innerHTML = '<span class="dot"></span>' + esc(value);
    });
  }

  function renderCharges() {
    var charges = ClinicState.get('charges', []);
    if (!Array.isArray(charges)) charges = [];
    var total = charges.reduce(function (sum, charge) {
      return sum + (Number(charge.amount) || 0);
    }, 0);
    [
      'ownerTodayRevenue',
      'frontDeskTodayReceived',
      'dayCloseActualTotal',
      'financeActualTotal',
      'drilldownActualTotal'
    ].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var base = Number(el.getAttribute('data-base') || 0);
      el.textContent = '¥' + (base + total).toLocaleString('en-US');
    });
    [
      'dayCloseDueTotal',
      'financeDueTotal',
      'drilldownDueTotal'
    ].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var base = Number(el.getAttribute('data-base') || 0);
      el.textContent = '¥' + Math.max(0, base - total).toLocaleString('en-US');
    });

    var rows = document.getElementById('ownerChargeRows');
    if (!rows) return;
    rows.innerHTML = charges.map(function (charge) {
      var label = '新增收款 · ' + (charge.channel || '微信');
      return '<tr><td>' + esc(charge.patient) + '</td><td>' + esc(label) + '</td>' +
        '<td>¥' + (Number(charge.amount) || 0).toLocaleString('en-US') + '</td>' +
        '<td>前台</td><td><a class="btn small ghost" href="patient.html">查看</a></td></tr>';
    }).join('');
  }

  function renderInventory() {
    var consumables = ClinicState.get('consumables', []);
    if (!Array.isArray(consumables)) consumables = [];
    var inventory = ClinicState.get('inventory', {});
    var losses = inventory && Array.isArray(inventory.losses) ? inventory.losses : [];

    document.querySelectorAll('[data-inventory-item]').forEach(function (row) {
      var item = row.getAttribute('data-inventory-item');
      var base = Number(row.getAttribute('data-stock') || 0);
      var used = consumables
        .filter(function (record) { return record.material === item; })
        .reduce(function (sum, record) { return sum + (Number(record.quantity) || 0); }, 0);
      var lost = losses
        .filter(function (record) { return record.item === item; })
        .reduce(function (sum, record) { return sum + (Number(record.quantity) || 0); }, 0);
      var cell = row.querySelector('[data-stock-cell]');
      if (cell) {
        cell.textContent = Math.max(0, base - used - lost) + ' ' + (row.getAttribute('data-unit') || '');
      }
    });
  }

  function renderSterilizationTrace() {
    var root = document.getElementById('sterilizeTraceList');
    if (!root) return;
    var records = ClinicState.get('sterilization', []);
    if (!Array.isArray(records)) records = [];
    var wrap = document.getElementById('sterilizeTraceWrap');
    if (wrap) wrap.style.display = records.length ? '' : 'none';
    root.innerHTML = records.slice().reverse().map(function (record) {
      var release = record.release || '待放行';
      var failed = record.biological === '未通过';
      var tone = failed ? 'danger' : (release === '已放行' ? 'success' : 'warning');
      var label = failed ? '已隔离' : release;
      var desc = '化学监测 ' + (record.chemical || '—') +
        ' · 生物监测 ' + (record.biological || '—') +
        (record.patient && record.patient !== '暂不关联' ? ' · ' + record.patient : '');
      return '<div class="list-item">' +
        '<span class="avatar-sm teal">包</span>' +
        '<div class="list-main"><div class="list-title">' + esc(record.pack || '未命名器械包') +
        ' · 锅次 ' + esc(record.batch || '—') + '</div>' +
        '<div class="list-desc">' + esc(desc) + '</div></div>' +
        '<span class="chip ' + tone + '"><span class="dot"></span>' + esc(label) + '</span>' +
        '</div>';
    }).join('');
  }

  function renderPurchaseRequests() {
    var root = document.getElementById('purchaseRequestList');
    if (!root) return;
    var inventory = ClinicState.get('inventory', {});
    var records = inventory && Array.isArray(inventory.purchaseRequests) ? inventory.purchaseRequests : [];
    var wrap = document.getElementById('purchaseRequestWrap');
    if (wrap) wrap.style.display = records.length ? '' : 'none';
    root.innerHTML = records.slice().reverse().map(function (record) {
      return '<div class="list-item">' +
        '<span class="avatar-sm warn">采</span>' +
        '<div class="list-main"><div class="list-title">' + esc(record.item || '采购建议') + '</div>' +
        '<div class="list-desc">已生成采购待办 · 仅生成待办，不做采购单</div></div>' +
        '<span class="chip info"><span class="dot"></span>已生成</span></div>';
    }).join('');
  }

  function renderAccounts() {
    var accounts = ClinicState.get('accounts', {});
    var roleClass = {
      '前台': 'primary', '医生': 'teal', '护士': 'info', '库管': 'warning',
      '财务/收银': 'warning', '诊所负责人': 'success', '系统管理员': 'neutral'
    };
    document.querySelectorAll('[data-account]').forEach(function (row) {
      var login = row.getAttribute('data-account');
      var saved = accounts && accounts[login];
      var role = (saved && saved.role) || row.getAttribute('data-base-role') || '';
      var status = (saved && saved.status) || row.getAttribute('data-base-status') || '启用';
      var roleChip = row.querySelector('td:nth-child(3) .chip');
      if (roleChip && role) {
        roleChip.className = 'chip ' + (roleClass[role] || 'neutral');
        roleChip.innerHTML = '<span class="dot"></span>' + esc(role);
      }
      var statusChip = row.querySelector('td:nth-child(4) .chip');
      if (statusChip) {
        statusChip.className = 'chip ' + (status === '启用' ? 'success' : 'neutral');
        statusChip.innerHTML = '<span class="dot"></span>' + esc(status);
      }
    });
  }

  function renderAll() {
    renderPatients();
    renderNotify();
    renderTodos();
    renderPrices();
    syncAppointments();
    syncDoctorStatus();
    syncApprovalView();
    renderCharges();
    renderInventory();
    renderSterilizationTrace();
    renderPurchaseRequests();
    renderAccounts();
  }

  document.addEventListener('DOMContentLoaded', renderAll);
  window.ClinicData = { refresh: renderAll };
  window.resetDemoData = function () {
    if (window.ClinicState) window.ClinicState.reset();
    if (window.ClinicData) window.ClinicData.refresh();
    if (window.applyState) {
      try { window.applyState('normal'); } catch (e) {}
    }
  };
})();
