import './style.css';

const PROFILE = {
  "day": "Day097",
  "title": "After-Guest Reset Clock",
  "description": "来客やイベント後の片づけと休憩を、今の体力に合わせた30分の戻し時計にするツール",
  "genre": "productivity",
  "theme": "Custom",
  "story_summary": "来客が帰った直後、片づけたいけれど少し休みたい時 / 全部片づけなくても、今日戻す範囲と休む順番を決められる。",
  "tool_name": "After-Guest Reset Clock",
  "core_action": "energy_reset_clock",
  "twist": "散らかった部屋が、休憩を含んだ小さな時計に収まる。",
  "one_sentence": "来客やイベント後の片づけと休憩を、今の体力に合わせた30分の戻し時計にするツール",
  "display_name_ja": "来客後リセット時計",
  "purpose_line_ja": "来客やイベント後の片づけと休憩を、今の体力に合わせた30分の戻し時計にするツールです。",
  "use_case_line_ja": "来客が帰った直後、片づけたいけれど少し休みたい時に使います。",
  "how_it_works_line_ja": "30分の戻し時計と最初の一手を見る。",
  "simple_steps_ja": [
    "項目を入れる",
    "追加や編集をする",
    "結果を見る"
  ],
  "one_line_concept": "来客やイベント後の片づけと休憩を、今の体力に合わせた30分の戻し時計にするツール",
  "value_category": "感情整理",
  "target_moment": "来客が帰った直後、片づけたいけれど少し休みたい時",
  "user_pain": "片づける物が目に入り続け、休んでも落ち着かず、全部やるか全部放置になりやすい。",
  "current_workaround": "勢いで全部片づける、スマホを見て休む、翌日に回す、家族に声をかける。",
  "why_this_wins": "散らかった場所、残り体力、明日困る物、休憩したい分数を入れると、30分の戻し時計と休憩位置が出る。",
  "primary_payoff": "全部片づけなくても、今日戻す範囲と休む順番を決められる。",
  "repeat_reason": "来客人数、散らかり方、疲れ方が毎回違うから。",
  "first_20_seconds_flow": [
    "片づけたい場所と明日困る物を追加する",
    "今の体力と休憩したい分数を調整する",
    "30分の戻し時計と最初の一手を見る"
  ],
  "input_model": "mess_zone_energy_rest_rows",
  "tool_shape": "体力連動リセット時計",
  "practical_use_requirements": {
    "free_input": true,
    "sample_as_starting_point": true,
    "user_can_add_items": true,
    "user_can_edit_items": true,
    "user_can_delete_items": true,
    "result_changes_with_input": true,
    "fixed_default_choices_only_forbidden": true
  },
  "output_artifact": "30分リセット時計と休憩つき一手カード",
  "empty_state_value": "テーブル、玄関、洗面のサンプルを編集すると、戻し時計の配分が変わる。",
  "delight_hook": "散らかった部屋が、休憩を含んだ小さな時計に収まる。",
  "share_hook": "同居人に渡せる分担カードになる。",
  "interaction_hook": "最初の20秒で入力に応じた結果が変わる",
  "capture_hook": "丸い30分時計に片づけ区間と休憩区間が入り、最初の一手だけ明るく出る画面",
  "media_ready_score": 4,
  "build_to_value_ratio": 5,
  "problem_family": "post_guest_reset",
  "input_mode": "editable_zone_energy_rows",
  "interaction_pattern": "clock_segment_adjust",
  "output_mode": "reset_clock_cards",
  "output_label": "30分の戻し時計です",
  "visual_shape": "rest_cleanup_clock",
  "emotional_payoff": "疲れていても戻せる範囲が見える",
  "social_angle": "private",
  "visual_hook": "丸い30分時計に片づけ区間と休憩区間が入り、最初の一手だけ明るく出る画面",
  "source_batch_id": "batch-093-099",
  "family": "post_guest_reset",
  "mechanic": "clock_segment_adjust",
  "input_style": "editable_zone_energy_rows",
  "output_style": "reset_clock_cards",
  "audience_promise": "全部片づけなくても、今日戻す範囲と休む順番を決められる。",
  "publish_hook": "散らかった場所、残り体力、明日困る物、休憩したい分数を入れると、30分の戻し時計と休憩位置が出る。",
  "engine": "brief_locked_rows",
  "interaction_archetype": "clock_segment_adjust",
  "page_archetype": "mess_zone_editor_with_reset_clock",
  "ui_variant": "reset",
  "intro_variant": "after_guest_clock",
  "interaction_model": "editable_zone_rows_to_energy_clock",
  "primary_layout": "mess_zone_editor_with_reset_clock",
  "result_presentation_style": "reset_clock_and_rest_action_card",
  "palette_motif": "来客後リセットピーチ",
  "main_cta": "来客後30分で試す",
  "input_panel_title": "場所・体力・休憩を足す",
  "sample_panel_title": "来客後の部屋で試す",
  "guide_panel_title": "戻し時計の見どころ",
  "hero_panel_label": "今日戻す範囲",
  "output_shape": "rest_cleanup_clock",
  "state_model": "clock_segment_adjust_state",
  "core_loop": "editable_zone_energy_rows -> clock_segment_adjust -> reset_clock_cards",
  "component_pack": "rest_cleanup_clock+reset_clock_cards",
  "scaffold_id": "locked_brief_workbench",
  "single_shot_text_generator": false,
  "original_twist": "散らかった部屋が、休憩を含んだ小さな時計に収まる。",
  "original_one_sentence": "来客やイベント後の片づけと休憩を、今の体力に合わせた30分の戻し時計にするツール",
  "enhancement_source": "",
  "enhancement_candidate_id": "",
  "enhancement_adopted": false,
  "kill_condition": [
    "使う瞬間が一文で言えない",
    "結果物が入力に応じて変わらない",
    "既存ツールの見た目差分だけになる"
  ],
  "plan_scores": {
    "moment_clarity": 5,
    "value_speed": 4,
    "workaround_advantage": 4,
    "output_strength": 5,
    "repeatability": 4,
    "delight_shareability": 3,
    "build_efficiency": 5
  },
  "portfolio_decision": "Pass",
  "biggest_weakness": "片づけ優先順位づけに見えるリスク",
  "revision_note": "順序の正しさではなく、体力に合わせて今日戻す量を減らす体験にする。",
  "revise_priorities": [],
  "adopted_next_batch_complexity": false,
  "adopted_next_batch_components": false,
  "adopted_next_batch_enhancement": false,
  "next_batch_plan_source": "",
  "next_batch_slot": null,
  "next_batch_recommended_components": [],
  "next_batch_recommended_enhancement": false,
  "keywords": [
    "感情整理",
    "体力連動リセット時計",
    "post_guest_reset"
  ],
  "repo_name": "ai-dev-day-097",
  "pages_url": "https://ryo909.github.io/ai-dev-day-097/",
  "youtube_enabled": false,
  "build_config": {
    "ui_variant": "reset",
    "intro_variant": "after_guest_clock",
    "interaction_model": "editable_zone_rows_to_energy_clock",
    "primary_layout": "mess_zone_editor_with_reset_clock",
    "result_presentation_style": "reset_clock_and_rest_action_card",
    "palette_motif": "来客後リセットピーチ",
    "main_cta": "来客後30分で試す",
    "input_panel_title": "場所・体力・休憩を足す",
    "sample_panel_title": "来客後の部屋で試す",
    "guide_panel_title": "戻し時計の見どころ",
    "hero_panel_label": "今日戻す範囲",
    "output_label": "30分の戻し時計です",
    "theme": {
      "a": "#e76f51",
      "b": "#f4a261",
      "bg": "#fff7f1",
      "panel": "#ffffff",
      "ink": "#2d1d16"
    },
    "fields": [
      {
        "key": "zone",
        "label": "場所",
        "placeholder": "テーブル"
      },
      {
        "key": "minutes",
        "label": "片づけ分",
        "placeholder": "8"
      },
      {
        "key": "energy",
        "label": "体力",
        "placeholder": "低 / 中 / 高"
      },
      {
        "key": "tomorrow",
        "label": "明日困る物",
        "placeholder": "食器"
      }
    ],
    "sample": [
      {
        "zone": "テーブル",
        "minutes": "8",
        "energy": "低",
        "tomorrow": "食器"
      },
      {
        "zone": "玄関",
        "minutes": "6",
        "energy": "中",
        "tomorrow": "靴"
      },
      {
        "zone": "洗面",
        "minutes": "5",
        "energy": "低",
        "tomorrow": "タオル"
      }
    ],
    "options": {
      "restMinutes": 8
    }
  }
};
let rows = structuredClone(PROFILE.build_config.sample);

const byId = (id) => document.getElementById(id);
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const num = (value, fallback = 0) => {
  const n = Number(String(value ?? '').replace(/[^0-9.-]/g, ''));
  return Number.isFinite(n) ? n : fallback;
};

function boot() {
  byId('sampleFillBtn')?.addEventListener('click', () => {
    rows = structuredClone(PROFILE.build_config.sample);
    render();
  });
  byId('addRowBtn')?.addEventListener('click', () => {
    const row = {};
    PROFILE.build_config.fields.forEach((field) => { row[field.key] = ''; });
    rows.push(row);
    render();
  });
  render();
}

function render() {
  renderEditor();
  renderResult();
  updateCaptureReady();
}

function renderEditor() {
  const root = byId('rowEditor');
  root.innerHTML = rows.map((row, index) => `
    <article class="edit-row">
      <div class="edit-grid">
        ${PROFILE.build_config.fields.map((field) => `
          <label>
            <span>${esc(field.label)}</span>
            <input data-row="${index}" data-key="${esc(field.key)}" value="${esc(row[field.key])}" placeholder="${esc(field.placeholder)}">
          </label>
        `).join('')}
      </div>
      <button class="tiny-btn" data-delete="${index}">削除</button>
    </article>
  `).join('') || '<div class="empty-state">項目を追加すると、ここから入力できます。</div>';
  root.querySelectorAll('input[data-row]').forEach((input) => {
    input.addEventListener('input', () => {
      rows[Number(input.dataset.row)][input.dataset.key] = input.value;
      renderResult();
      updateCaptureReady();
    });
  });
  root.querySelectorAll('[data-delete]').forEach((button) => {
    button.addEventListener('click', () => {
      rows.splice(Number(button.dataset.delete), 1);
      render();
    });
  });
}

function setHero(value) {
  byId('heroStat').textContent = value;
}

function setLead(value) {
  byId('resultLead').textContent = value;
}

function setStatus(items) {
  byId('statusStrip').innerHTML = items.map((item) => `
    <div class="status-chip"><span>${esc(item.label)}</span><strong>${esc(item.value)}</strong></div>
  `).join('');
}

function renderResult() {
  const zone = byId('briefResultZone');
  if (!rows.length) {
    setHero('未入力');
    setLead(PROFILE.empty_state_value);
    setStatus([{ label: '入力', value: '0件' }, { label: '状態', value: '追加待ち' }, { label: '結果', value: '未生成' }]);
    zone.innerHTML = '<div class="empty-state">自分の項目を追加すると、ここに結果が出ます。サンプルでも試せます。</div>';
    return;
  }
  switch (PROFILE.day) {
    case 'Day093': renderHandoff(zone); break;
    case 'Day094': renderRunway(zone); break;
    case 'Day095': renderPulse(zone); break;
    case 'Day096': renderWall(zone); break;
    case 'Day097': renderClock(zone); break;
    case 'Day098': renderReceipt(zone); break;
    case 'Day099': renderTable(zone); break;
    default: renderGeneric(zone); break;
  }
}

function renderHandoff(zone) {
  const unpacked = rows.filter((row) => !/済|ok|OK/i.test(row.packed || ''));
  setHero(`${unpacked.length}件未梱包`);
  setLead('今日会う順に、持つ袋と渡す相手だけを見ます。');
  setStatus([
    { label: '手渡し', value: `${rows.length}件` },
    { label: '未梱包', value: `${unpacked.length}件` },
    { label: '袋', value: `${new Set(rows.map((r) => r.bag).filter(Boolean)).size}個` }
  ]);
  zone.innerHTML = `
    <div class="route-map">
      <div class="route-line"></div>
      ${rows.map((row, i) => {
        const notPacked = !/済|ok|OK/i.test(row.packed || '');
        return `<div class="route-stop ${notPacked ? 'warn' : ''}">
          <span class="stop-dot">${i + 1}</span>
          <strong>${esc(row.place || '会う場所')}</strong>
          <p>${esc(row.item || '物')} → ${esc(row.person || '相手')}</p>
          <em>${esc(row.bag || '袋未定')} / ${notPacked ? 'まだ入れる' : '入っています'}</em>
        </div>`;
      }).join('')}
    </div>`;
}

function renderRunway(zone) {
  const limit = PROFILE.build_config.options.meetingMinutes || 30;
  let used = 0;
  const fit = [];
  const overflow = [];
  rows.forEach((row) => {
    const minutes = Math.max(1, num(row.minutes, 5));
    if (used + minutes <= limit || /はい|必須|must/i.test(row.must || '')) {
      fit.push({ ...row, minutes, start: used });
      used += minutes;
    } else {
      overflow.push({ ...row, minutes });
    }
  });
  setHero(`${Math.min(used, limit)}/${limit}分`);
  setLead('時間内に入る議題と、退避する議題を分けます。');
  setStatus([
    { label: '時間内', value: `${fit.length}件` },
    { label: '退避', value: `${overflow.length}件` },
    { label: '残り', value: `${Math.max(0, limit - used)}分` }
  ]);
  zone.innerHTML = `
    <div class="runway">
      <div class="runway-track">
        ${fit.map((row) => `<div class="runway-block" style="flex:${row.minutes}">
          <strong>${esc(row.topic || '議題')}</strong><span>${row.minutes}分 / ${esc(row.owner || '担当')}</span>
        </div>`).join('')}
      </div>
      <div class="overflow-stack">
        ${overflow.length ? overflow.map((row) => `<div class="overflow-card"><strong>${esc(row.topic || '議題')}</strong><span>${row.minutes}分を次回へ</span></div>`).join('') : '<div class="ok-card">退避議題なし。今日の時間に収まっています。</div>'}
      </div>
    </div>`;
}

function renderPulse(zone) {
  const action = (row) => {
    const used = num(row.used, 0);
    if (used <= 1 && !row.next) return '一時停止を確認';
    if (used <= 2 && /未定|なし/.test(row.next || '')) return '停止境界';
    if (used >= 6 || row.next) return '続ける理由あり';
    return '更新前に確認';
  };
  const pause = rows.filter((row) => /停止|境界/.test(action(row))).length;
  const total = rows.reduce((sum, row) => sum + num(row.cost, 0), 0);
  setHero(`${pause}件確認`);
  setLead('月額ではなく、使った日と次の予定を一緒に見ます。');
  setStatus([
    { label: '月額合計', value: `¥${total.toLocaleString()}` },
    { label: '停止確認', value: `${pause}件` },
    { label: 'サービス', value: `${rows.length}件` }
  ]);
  zone.innerHTML = `<div class="pulse-list">
    ${rows.map((row) => {
      const used = Math.max(0, num(row.used, 0));
      const pct = Math.min(100, used * 10);
      const label = action(row);
      return `<div class="pulse-row ${/停止|境界/.test(label) ? 'warn' : ''}">
        <div><strong>${esc(row.service || 'サービス')}</strong><span>¥${num(row.cost, 0).toLocaleString()} / 更新 ${esc(row.renewal || '未定')}</span></div>
        <div class="pulse-bar"><span style="width:${Math.max(8, pct)}%"></span></div>
        <em>${esc(label)}</em>
      </div>`;
    }).join('')}
  </div>`;
}

function renderWall(zone) {
  const maxX = 180;
  const maxY = 180;
  setHero(`${rows.length}型`);
  setLead('穴を開ける前に、紙型の輪郭と避けたい場所を重ねます。');
  setStatus([
    { label: '紙型', value: `${rows.length}枚` },
    { label: '避け枠', value: `${rows.filter((r) => r.avoid).length}件` },
    { label: '確認', value: '穴位置' }
  ]);
  zone.innerHTML = `<div class="wall-canvas">
    <div class="avoid-zone">スイッチ / 家具を避ける</div>
    ${rows.map((row, i) => {
      const w = Math.max(10, Math.min(45, num(row.w, 30) / 2));
      const h = Math.max(8, Math.min(42, num(row.h, 42) / 2.2));
      const x = Math.max(2, Math.min(82, num(row.x, 40) / maxX * 100));
      const y = Math.max(8, Math.min(76, 100 - num(row.y, 120) / maxY * 100));
      return `<div class="wall-item" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">
        <strong>${esc(row.object || '飾る物')}</strong>
        <span>穴: 左${esc(row.x || '?')}cm / 床${esc(row.y || '?')}cm</span>
      </div>`;
    }).join('')}
  </div>`;
}

function renderClock(zone) {
  const rest = PROFILE.build_config.options.restMinutes || 8;
  const totalWork = rows.reduce((sum, row) => sum + num(row.minutes, 0), 0);
  const total = totalWork + rest;
  const first = rows.find((row) => /低/.test(row.energy || '')) || rows[0];
  setHero(`${Math.min(30, total)}分`);
  setLead('片づけだけでなく、休憩を含めて今日戻す量を決めます。');
  setStatus([
    { label: '片づけ', value: `${totalWork}分` },
    { label: '休憩', value: `${rest}分` },
    { label: '最初', value: first?.zone || '未定' }
  ]);
  const segments = [...rows.map((r) => ({ label: r.zone || '場所', minutes: num(r.minutes, 0), cls: /低/.test(r.energy || '') ? 'soft' : '' })), { label: '休憩', minutes: rest, cls: 'rest' }];
  let start = 0;
  zone.innerHTML = `<div class="clock-layout">
    <div class="clock-face">
      ${segments.map((seg) => {
        const deg = total ? (seg.minutes / total) * 360 : 0;
        const html = `<div class="clock-seg ${seg.cls}" style="--start:${start}deg;--size:${deg}deg"></div>`;
        start += deg;
        return html;
      }).join('')}
      <div class="clock-center"><strong>30</strong><span>min reset</span></div>
    </div>
    <div class="clock-cards">
      ${rows.map((row) => `<div class="mini-card"><strong>${esc(row.zone || '場所')}</strong><span>${esc(row.tomorrow || '明日困る物')} / ${esc(row.energy || '体力')}</span></div>`).join('')}
    </div>
  </div>`;
}

function renderReceipt(zone) {
  const total = rows.reduce((sum, row) => sum + num(row.price, 0), 0);
  const payers = [...new Set(rows.map((row) => row.payer).filter(Boolean))];
  const per = payers.length ? Math.round(total / payers.length) : 0;
  setHero(`¥${total.toLocaleString()}`);
  setLead('金額だけでなく、内訳と軽い一言が一枚で送れます。');
  setStatus([
    { label: '合計', value: `¥${total.toLocaleString()}` },
    { label: '払った人', value: `${payers.length}人` },
    { label: '目安', value: `¥${per.toLocaleString()}/人` }
  ]);
  zone.innerHTML = `<div class="receipt-paper">
    <div class="receipt-title">GROUP TAB RECEIPT</div>
    ${rows.map((row) => `<div class="receipt-line"><span>${esc(row.item || '品目')}<small>${esc(row.memo || '')}</small></span><strong>¥${num(row.price, 0).toLocaleString()}</strong><em>${esc(row.payer || '未定')}</em></div>`).join('')}
    <div class="receipt-total"><span>合計</span><strong>¥${total.toLocaleString()}</strong></div>
    <p class="receipt-note">確認だけお願いします。細かい端数は次回のおやつで調整でもOK。</p>
  </div>`;
}

function renderTable(zone) {
  const riskCount = rows.filter((row) => /こぼ|ケーブル|広げ/.test(row.risk || '')).length;
  setHero(`${riskCount}注意`);
  setLead('始まってから動かす前に、卓上の余白と危ない重なりを見ます。');
  setStatus([
    { label: '置く物', value: `${rows.length}個` },
    { label: '注意', value: `${riskCount}個` },
    { label: '中央', value: '余白あり' }
  ]);
  const positions = [
    [14, 20], [58, 18], [38, 42], [72, 55], [18, 62], [48, 70]
  ];
  zone.innerHTML = `<div class="table-stage">
    <div class="table-empty">中央の余白</div>
    ${rows.map((row, i) => {
      const [x, y] = positions[i % positions.length];
      const warn = /こぼ|ケーブル|広げ/.test(row.risk || '');
      return `<div class="table-object ${warn ? 'warn' : ''}" style="left:${x}%;top:${y}%">
        <strong>${esc(row.object || '置く物')}</strong>
        <span>${esc(row.person || '')} / ${esc(row.risk || '通常')}</span>
      </div>`;
    }).join('')}
  </div>`;
}

function renderGeneric(zone) {
  setHero(`${rows.length}件`);
  setStatus([{ label: '入力', value: `${rows.length}件` }, { label: '状態', value: '反映済み' }, { label: '結果', value: '変化あり' }]);
  zone.innerHTML = rows.map((row) => `<div class="mini-card"><strong>${esc(Object.values(row)[0] || '項目')}</strong><span>${esc(Object.values(row).slice(1).join(' / '))}</span></div>`).join('');
}

function updateCaptureReady() {
  let marker = byId('captureReadyMarker');
  if (!marker) {
    marker = document.createElement('div');
    marker.id = 'captureReadyMarker';
    marker.hidden = true;
    document.body.appendChild(marker);
  }
  const ready = {
    title: Boolean(document.querySelector('[data-ready-role="title"]')),
    primaryCta: Boolean(document.querySelector('[data-ready-role="primary-cta"]')),
    identityBlock: Boolean(document.querySelector('[data-ready-role="identity-block"]')),
    startBlock: Boolean(document.querySelector('[data-ready-role="start-block"]')),
    outputPreview: Boolean(document.querySelector('[data-ready-role="output-preview"]')),
    resultVisible: Boolean(byId('briefResultZone')?.innerText?.trim())
  };
  ready.screenshotReady = Object.values(ready).every(Boolean);
  Object.entries(ready).forEach(([key, value]) => { marker.dataset[key] = String(value); });
  marker.textContent = JSON.stringify(ready);
  window.__CAPTURE_READY__ = ready;
}

boot();
