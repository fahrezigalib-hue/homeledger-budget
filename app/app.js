// HomeLedger — every number on the page is computed here from data.js, so the
// cards, the chart, the plan table and the goals never disagree. Adding an
// expense mutates the same ledger and re-renders everything from it.
const $ = (id) => document.getElementById(id);
const money = (n) => "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
const money2 = (n) => "$" + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function totals() {
  const income = LEDGER.income.reduce((s, i) => s + i.amount, 0);
  const budget = LEDGER.categories.reduce((s, c) => s + c.budget, 0);
  const spent = LEDGER.categories.reduce((s, c) => s + c.spent, 0);
  return { income, budget, spent, left: budget - spent };
}

function renderOverview() {
  const t = totals();
  const daysLeft = LEDGER.daysInMonth - LEDGER.today + 1;
  const over = LEDGER.categories.filter((c) => c.spent > c.budget);
  $("lede").textContent =
    `${daysLeft} days of ${LEDGER.month.split(" ")[0]} left. The Millers have spent ${money(t.spent)} of a ` +
    `${money(t.budget)} spending plan and set ${money(LEDGER.savingsPlanned)} aside — ` +
    (over.length
      ? `${over.map((c) => c.name).join(", ")} ran over its limit; everything else is inside.`
      : "every category is inside its limit.");
  const rate = Math.round((LEDGER.savingsPlanned / t.income) * 100);
  $("cards").innerHTML = [
    { label: "Income (take-home)", value: money(t.income), sub: LEDGER.income.map((i) => i.name).join(" + ") },
    { label: "Spent so far", value: money(t.spent), sub: `${Math.round((t.spent / t.budget) * 100)}% of the ${money(t.budget)} plan` },
    { label: "Left to spend", value: money(t.left), sub: `${money(Math.round(t.left / daysLeft))} a day for the last ${daysLeft} days`, warn: t.left < 0 },
    { label: "Set aside (savings)", value: money(LEDGER.savingsPlanned), sub: `${rate}% of income, split across 3 goals` },
  ].map((c) => `<div class="card${c.warn ? " warn" : ""}"><div class="label">${c.label}</div><div class="value">${c.value}</div><div class="sub">${c.sub}</div></div>`).join("");
  $("bills").innerHTML = LEDGER.bills
    .map((b) => `<li><span class="date">${b.date}</span><span class="name">${b.name}</span><span class="amt">${money(b.amount)}</span></li>`)
    .join("");
  drawChart();
  const overCat = over[0];
  $("chartnote").textContent = overCat
    ? `Each bar is a category: the filled part is spent, the pale part is what is left of its limit. ` +
      `${overCat.name} is the bar that overflows — ${money(overCat.spent - overCat.budget)} past its limit.`
    : `Each bar is a category: the filled part is spent, the pale part is what is left of its limit. No bar overflows.`;
}

function drawChart() {
  const cv = $("chart");
  const ctx = cv.getContext("2d");
  const W = cv.width, rowH = 40, top = 8, labelW = 150, valW = 170;
  ctx.clearRect(0, 0, W, cv.height);
  const max = Math.max(...LEDGER.categories.map((c) => Math.max(c.budget, c.spent)));
  const barMax = W - labelW - valW;
  ctx.font = "600 15px 'Avenir Next', 'Segoe UI', sans-serif";
  LEDGER.categories.forEach((c, i) => {
    const y = top + i * rowH;
    ctx.fillStyle = "#22302a";
    ctx.textAlign = "left";
    ctx.fillText(c.name, 4, y + 22);
    const bw = Math.max(2, (c.budget / max) * barMax);
    const sw = Math.max(2, (c.spent / max) * barMax);
    ctx.fillStyle = "#dcebe2";
    roundRect(ctx, labelW, y + 6, bw, 16, 8); ctx.fill();
    ctx.fillStyle = c.spent > c.budget ? "#b3382e" : "#1e6b4f";
    roundRect(ctx, labelW, y + 6, Math.min(sw, barMax), 16, 8); ctx.fill();
    ctx.fillStyle = "#66736c";
    ctx.fillText(`${money(c.spent)} of ${money(c.budget)}`, labelW + Math.max(bw, Math.min(sw, barMax)) + 12, y + 22);
  });
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function renderPlan() {
  $("budgetrows").innerHTML = LEDGER.categories.map((c) => {
    const left = c.budget - c.spent;
    const pct = Math.min(100, Math.round((c.spent / c.budget) * 100));
    return `<tr>
      <td>${c.name}</td><td>${money(c.budget)}</td><td>${money(c.spent)}</td>
      <td class="${left < 0 ? "over" : ""}">${left < 0 ? "−" + money(-left) + " over" : money(left)}</td>
      <td class="barcol"><div class="barwrap"><div class="barfill${left < 0 ? " over" : ""}" style="width:${pct}%"></div></div></td>
    </tr>`;
  }).join("");
  const t = totals();
  $("budgetfoot").innerHTML =
    `<tr><td>All categories</td><td>${money(t.budget)}</td><td>${money(t.spent)}</td><td>${money(t.left)} left</td><td class="barcol"></td></tr>`;

  // The 50/30/20 check, on budgeted amounts (the plan, not the accident of spending).
  const inc = t.income;
  const sum = (bucket) => LEDGER.categories.filter((c) => c.bucket === bucket).reduce((s, c) => s + c.budget, 0);
  const rows = [
    { name: "Needs", amount: sum("needs"), guide: 50, good: false, say: "Rent and two kids in the city push needs past the guide — the plan accepts it and trims wants instead." },
    { name: "Wants", amount: sum("wants"), guide: 30, good: true, say: "Well under the guide: dining, fun, clothing and home treats together are a tenth of pay." },
    { name: "Savings", amount: LEDGER.savingsPlanned, guide: 20, good: true, say: "A hair under the guide's 20% — it reaches it in any month without a repair bill." },
  ];
  $("rule").innerHTML = rows.map((r) => {
    const pct = (r.amount / inc) * 100;
    return `<div class="rule-row">
      <div class="rule-head"><span><strong>${r.name}</strong> — ${money(r.amount)} planned</span><span class="rv">${pct.toFixed(1)}% of pay · guide ${r.guide}%</span></div>
      <div class="ruletrack"><div class="rulefill${r.good ? " good" : ""}" style="width:${Math.min(100, pct)}%"></div></div>
      <p class="note">${r.say}</p>
    </div>`;
  }).join("");
}

function renderActivity() {
  $("activitylist").innerHTML = LEDGER.activity
    .map((a) => `<li><span class="date">${a.date}</span><span class="name">${a.name}</span><span class="cat">${a.category}</span><span class="amt">−${money2(a.amount)}</span></li>`)
    .join("");
}

function renderGoals() {
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  $("goalslede").textContent =
    `${money(LEDGER.savingsPlanned)} of every month's pay is split three ways, the day the salaries land — ` +
    `what is left is what the budget above has to live on.`;
  $("goalgrid").innerHTML = LEDGER.goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    const months = Math.ceil((g.target - g.saved) / g.monthly);
    // Counting from November 2026 (month index 10, year 2026).
    const idx = 10 + months;
    const eta = `${MONTHS[idx % 12]} ${2026 + Math.floor(idx / 12)}`;
    return `<div class="goal">
      <h3>${g.name}</h3>
      <div><span class="big">${money(g.saved)}</span> <span class="of">of ${money(g.target)} · ${pct}%</span></div>
      <div class="barwrap"><div class="barfill" style="width:${pct}%"></div></div>
      <div class="eta">${money(g.monthly)} a month → done around ${eta} (${months} month${months === 1 ? "" : "s"})</div>
      <p class="gnote">${g.note}</p>
    </div>`;
  }).join("");
}

function wireForm() {
  const sel = $("f-cat");
  sel.innerHTML = LEDGER.categories.map((c) => `<option>${c.name}</option>`).join("");
  $("addform").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const name = $("f-name").value.trim();
    const amt = Number($("f-amt").value);
    if (!name || !(amt > 0)) return;
    const cat = LEDGER.categories.find((c) => c.name === sel.value);
    cat.spent += amt;
    LEDGER.activity.unshift({ date: "Nov 29", name, category: cat.name, amount: -amt });
    renderOverview(); renderPlan(); renderActivity();
    $("addnote").textContent =
      `Added: ${money2(amt)} to ${cat.name} (now ${money(cat.spent)} of ${money(cat.budget)} this month). ` +
      `The overview cards, the chart and the plan table above all moved with it.`;
    ev.target.reset();
  });
}

function wireNav() {
  const links = [...document.querySelectorAll(".navlink")];
  const setActive = () => {
    const h = location.hash || "#overview";
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === h));
  };
  window.addEventListener("hashchange", setActive);
  setActive();
}

function applyView() {
  // A ?view=<section> link opens the site focused on that one section —
  // handy for sharing a direct link to the plan or a goal.
  const view = new URLSearchParams(location.search).get("view");
  if (!view) return;
  const ids = ["overview", "plan", "activity", "goals"];
  if (!ids.includes(view)) return;
  for (const id of ids) {
    if (id !== view) document.getElementById(id).style.display = "none";
  }
  document.querySelectorAll(".navlink").forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === `#${view}`));
}

renderOverview();
renderPlan();
renderActivity();
renderGoals();
wireForm();
wireNav();
applyView();
