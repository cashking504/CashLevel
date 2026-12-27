// Shared by the local demo and cloud beta. No bank credentials or network calls.
const Payday = (() => {
  const cents = value => Math.round(num(value) * 100);
  const monthKey = date => date.getFullYear() * 100 + date.getMonth() + 1;
  function analyze(rows) {
    const history = new Map();
    let deposit;
    for (const row of rows) {
      if (row.pending || row.reversed || !cents(row.amount)) continue;
      if (row.direction === 'in' && row.category === 'income' &&
          (!deposit || row.month > deposit.month)) deposit = row;
      if (row.direction !== 'out' ||
          !['housing','transport','utilities','debt','subscriptions'].includes(row.category)) continue;
      const key = row.name.trim().toLowerCase();
      if (!history.has(key)) history.set(key, new Map());
      history.get(key).set(row.month, row);
    }
    const recurring = [];
    for (const months of history.values()) {
      const last = Math.max(...months.keys());
      if (months.has(last-1) && months.has(last-2)) recurring.push(months.get(last));
    }
    return {deposit, recurring};
  }
  function example(profile) {
    const {deposit, recurring} = analyze(demoTransactions(profile));
    if (!deposit) return 'No sample deposit found.';
    const reserve = recurring.reduce((n,r) => n+cents(r.amount),0);
    const difference = cents(deposit.amount)-reserve;
    return '<p>Sample deposit <b>'+money(deposit.amount)+'</b></p>'+
      recurring.map(r => line(esc(r.name),money(r.amount))).join('')+
      line('Estimated recurring bills',money(reserve/100))+
      line(difference < 0 ? 'Shortfall' : 'Left after these bills', money(Math.abs(difference)/100))+
      '<small>Based on three fictional months. Estimates use the latest payment. Other spending and savings are excluded. Your plan stays unchanged.</small>';
  }
  function totals(local) {
    const now = new Date(), month = monthKey(now);
    const items = s.bills.map((bill,i) => ({bill,i}));
    if (local && num(s.oneTime)) items.push({bill:{name:'One-time bills',amount:s.oneTime,paidMonth:s.oneTimePaid},i:'once'});
    const active = items.filter(x => cents(x.bill.amount));
    const unpaid = active.filter(x => x.bill.paidMonth !== month);
    const total = unpaid.reduce((n,x) => n+cents(x.bill.amount),0);
    return {now,month,active,unpaid,total};
  }
  function unpaidLabel(local) {
    const {active,total} = totals(local);
    return active.length ? money(total/100)+' unpaid' : 'Plan this month’s bills';
  }
  function panel(local = false) {
    const {now,month,active,unpaid,total} = totals(local);
    return `<section id="payday" data-month="${month}" data-local="${local}" style="min-width:0;overflow-wrap:anywhere">
      <div class="tag">SMART PAYDAY · ${now.toLocaleString('en-US',{month:'long'}).toUpperCase()}</div>
      <h2 aria-live="polite">${active.length ? money(total/100)+' unpaid' : 'Plan this month’s bills'}</h2>
      ${active.length ? '<small>'+unpaid.length+' of '+active.length+' left · Tracking only. No payments are sent.</small>' : '<p>Add bills in Budget to see them here.</p>'}
      ${active.map(({bill,i}) => `<label style="display:flex;align-items:center;gap:10px;min-height:44px;margin:0;border-bottom:1px solid var(--line);cursor:pointer">
        <input type="checkbox" data-paid="${i}" aria-label="Paid · ${esc(bill.name || 'Bill')} · ${money(bill.amount)}" style="width:21px;height:21px;flex:none;padding:0;margin:0;accent-color:var(--accent)" ${bill.paidMonth===month?'checked':''}>
        <span style="flex:1">${esc(bill.name || 'Bill')}${bill.paidMonth===month?' · Paid':''}</span><b>${money(bill.amount)}</b></label>`).join('')}
      <small>Check off paid items. Your monthly budget already includes them.</small>
      <button class="secondary wide" data-action="openBudget">Edit budget</button>
      <details style="margin-top:12px"><summary style="cursor:pointer;font-weight:700;padding:8px 0">Try a fictional payday</summary>
        <label>Sample account<select data-profile style="width:100%;font-size:16px;padding:10px"><option value="steady">Steady income</option><option value="variable">Variable income</option></select></label>
        <div data-preview aria-live="polite">${example('steady')}</div>
      </details></section>`;
  }
  function refresh() {
    const card = document.getElementById('payday');
    if (!card) return;
    const local = card.dataset.local==='true';
    card.outerHTML = panel(local);
    const label = document.querySelector('[data-unpaid]');
    if (label) label.textContent = unpaidLabel(local);
  }
  document.addEventListener('change', e => {
    const t = e.target, card = t.closest('#payday');
    if (!card) return;
    if (t.matches('[data-profile]')) {
      card.querySelector('[data-preview]').innerHTML = example(t.value);
      return;
    }
    if (!t.matches('[data-paid]')) return;
    const month = monthKey(new Date());
    if (+card.dataset.month !== month) return refresh();
    const id = t.dataset.paid;
    if (id==='once') s.oneTimePaid = t.checked ? month : 0;
    else s.bills[+id].paidMonth = t.checked ? month : 0;
    save();
    refresh();
    document.querySelector('#payday [data-paid="'+id+'"]')?.focus({preventScroll:true});
  });
  function checkMonth() {
    const card = document.getElementById('payday');
    if (card && +card.dataset.month !== monthKey(new Date())) refresh();
  }
  document.addEventListener('visibilitychange',checkMonth);
  setInterval(checkMonth,60000);
  return {panel, analyze, unpaidLabel};
})();
window.PaydayPanel = Payday.panel;
