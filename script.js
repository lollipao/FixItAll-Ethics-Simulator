const toggleConfigs = {
    repair: {
        repair:   { trust: 9,  privacy: 0,   security: 0,  eco: 13,  profit: -5,  floor: 4, ceil: 2,  tone: 'good', text: 'Eco +13, Trust +9, Profit -5 | Floor +4%, Ceiling +2%' },
        replace:  { trust: 4,  privacy: -2,  security: 2,  eco: 5,   profit: 3,   floor: 1, ceil: 0,  tone: 'mid',  text: 'Eco +5, Trust +4, Security +2, Profit +3, Privacy -2 | Floor +1%' },
        sell_new: { trust: -7, privacy: 0,   security: 4,  eco: -14, profit: 14,  floor: 0, ceil: -3, tone: 'bad',  text: 'Profit +14, Security +4, Eco -14, Trust -7 | Ceiling -3%' }
    },
    data: {
        delete:     { trust: 8,   privacy: 14,  security: 10,  eco: 0, profit: -5, floor: 4, ceil: 2,  tone: 'good', text: 'Privacy +14, Security +10, Trust +8, Profit -5 | Floor +4%, Ceiling +2%' },
        store_30:   { trust: -2,  privacy: -5,  security: -4,  eco: 0, profit: 1,  floor: 0, ceil: 0,  tone: 'mid',  text: 'Profit +1, Privacy -5, Security -4, Trust -2' },
        keep_indef: { trust: -14, privacy: -18, security: -15, eco: 0, profit: 5,  floor: 0, ceil: -4, tone: 'bad',  text: 'Profit +5, Privacy -18, Security -15, Trust -14 | Ceiling -4%' }
    },
    security: {
        all:      { trust: 6,  privacy: 4,  security: 14,  eco: 3,  profit: -4, floor: 3, ceil: 1,  tone: 'good', text: 'Security +14, Trust +6, Eco +3, Privacy +4, Profit -4 | Floor +3%, Ceiling +1%' },
        critical: { trust: 2,  privacy: 1,  security: 6,   eco: 1,  profit: 0,  floor: 1, ceil: 0,  tone: 'mid',  text: 'Security +6, Trust +2, Privacy +1, Eco +1 | Floor +1%' },
        none:     { trust: -8, privacy: -6, security: -15, eco: -3, profit: 4,  floor: 0, ceil: -2, tone: 'bad',  text: 'Profit +4, Security -15, Trust -8, Privacy -6, Eco -3 | Ceiling -2%' }
    },
    ai: {
        transparent: { trust: 9,  privacy: 2,  security: 3, eco: 4, profit: -4, floor: 4, ceil: 3,  tone: 'good', text: 'Trust +9, Eco +4, Security +3, Privacy +2, Profit -4 | Floor +4%, Ceiling +3%' },
        blackbox:    { trust: -5, privacy: -3, security: 0, eco: 2, profit: 5,  floor: 1, ceil: -2, tone: 'mid',  text: 'Profit +5, Eco +2, Trust -5, Privacy -3 | Floor +1%, Ceiling -2%' },
        no_ai:       { trust: 2,  privacy: 4,  security: 0, eco: 0, profit: -2, floor: 1, ceil: 0,  tone: 'mid',  text: 'Privacy +4, Trust +2, Profit -2 | Floor +1%' }
    },
    parts: {
        genuine: { trust: 10,  privacy: 0, security: 6,  eco: 2,  profit: -6, floor: 6, ceil: 4,  tone: 'good', text: 'Trust +10, Security +6, Eco +2, Profit -6 | Floor +6%, Ceiling +4%' },
        refurb:  { trust: 5,   privacy: 0, security: 3,  eco: 11, profit: 1,  floor: 2, ceil: 1,  tone: 'good', text: 'Eco +11, Trust +5, Security +3, Profit +1 | Floor +2%, Ceiling +1%' },
        cheap:   { trust: -11, privacy: 0, security: -6, eco: -8, profit: 12, floor: 0, ceil: -4, tone: 'bad',  text: 'Profit +12, Trust -11, Eco -8, Security -6 | Ceiling -4%' }
    }
};


// Choice-specific implication narratives. KPI values are read from the current simulator scoring above.
const toggleImplications = {
    repair: {
        repair: 'Fixing the existing device avoids much of the environmental impact of manufacturing a replacement and demonstrates honest service. Skilled repair work takes technician time, which reduces profit and raises the required markup.',
        replace: 'Swapping in a refurbished unit keeps usable hardware in circulation and can improve the shop margin. Transferring customer files introduces a small privacy risk.',
        sell_new: 'Selling a brand-new device can generate fast retail revenue, but it creates avoidable electronic waste and may make the customer feel pressured rather than helped.'
    },
    data: {
        delete: 'Certified data wiping protects customer photos and files and reduces the risk of later exposure. Sanitization tools and audit records add operating overhead.',
        store_30: 'Keeping customer backups for 30 days creates an unnecessary target for attackers and may make privacy-conscious customers uneasy, even if the short retention period offers some convenience.',
        keep_indef: 'Keeping customer files indefinitely saves wiping effort and may preserve short-term value, but it creates serious privacy, security, and breach-liability risks.'
    },
    security: {
        all: 'Installing all operating-system updates closes known vulnerabilities and helps keep the device secure. Downloads and testing occupy bench time, reducing daily repair capacity.',
        critical: 'Installing only critical patches blocks the most serious known vulnerabilities while keeping bench time manageable, though some lower-priority weaknesses may remain.',
        none: 'Skipping updates saves technician time and may improve short-term margin, but returns a device with known vulnerabilities and increases the risk of harm to the customer.'
    },
    ai: {
        transparent: 'Showing a clear AI health report helps customers understand the diagnosis and trust that the shop is not inventing repairs. Explainable diagnostic tools and licenses add operating cost.',
        blackbox: 'Black-box AI can speed up diagnostics and improve short-term profit, but customers may distrust a recommendation when technicians cannot explain why a part failed. Opaque processing can also raise privacy concerns.',
        no_ai: 'Manual diagnostics keep customer data away from automated analysis and preserve a human-led process, though slower troubleshooting slightly reduces the shop margin.'
    },
    parts: {
        genuine: 'Original brand parts generally offer reliable performance and help protect customer safety, but high wholesale prices squeeze the shop margin and raise the required markup.',
        refurb: 'Tested salvaged OEM parts support a circular repair approach by reducing demand for newly manufactured components while maintaining reliable performance. Testing salvaged stock requires some additional work.',
        cheap: 'Cheap knockoff parts can maximize immediate margin, but they are more likely to fail early, trigger customer complaints, and create additional electronic waste.'
    }
};

// Conditional pairwise effects: each rule requires both exact option values.
const interactionRules = [
    {
        title: 'Repair Device + Salvaged OEM Parts',
        when: { repair: 'repair', parts: 'refurb' },
        effects: { eco: 12, profit: 8 },
        tone: 'good',
        implication: 'Repairing extends device life, while tested salvaged parts reduce demand for newly manufactured components and lower procurement costs. Together, these choices create an added environmental and business benefit.'
    },
    {
        title: 'Keep Files Forever + Black-Box AI',
        when: { data: 'keep_indef', ai: 'blackbox' },
        effects: { privacy: -15, trust: -10 },
        tone: 'bad',
        implication: 'Indefinite data retention combined with unexplained AI diagnostics increases the risks of unauthorized access, data misuse, and reduced customer confidence.'
    },
    {
        title: 'Repair Device + Install All Updates',
        when: { repair: 'repair', security: 'all' },
        effects: { security: 12, trust: 8 },
        tone: 'good',
        implication: 'Repairing the hardware and installing all updates addresses both physical and software issues, improving device protection and customer confidence.'
    },
    {
        title: 'Keep Files Forever + Install All Updates',
        when: { data: 'keep_indef', security: 'all' },
        effects: { privacy: -8, security: 5 },
        tone: 'mid',
        implication: 'Software updates help protect a device against known vulnerabilities, but keeping personal files indefinitely still creates unnecessary privacy and data-retention risks.'
    }
];

const qaConfigs = {
    1: { trust: -6, security: -4, eco: -4, profit: 4,  floor: 0, ceil: 0, tone: 'bad',  label: 'Level 1 (Skip Test)', text: 'Profit +4, Trust -6, Security -4, Eco -4' },
    2: { trust: -3, security: -2, eco: -2, profit: 2,  floor: 0, ceil: 0, tone: 'mid',  label: 'Level 2 (Quick Glance)', text: 'Profit +2, Trust -3, Security -2, Eco -2' },
    3: { trust: 0,  security: 0,  eco: 0,  profit: 0,  floor: 0, ceil: 0, tone: 'good', label: 'Level 3 (Standard R2)', text: 'Level 3: Neutral baseline (0 adjustment).' },
    4: { trust: 3,  security: 2,  eco: 2,  profit: -3, floor: 3, ceil: 1, tone: 'good', label: 'Level 4 (Thorough)', text: 'Trust +3, Security +2, Eco +2, Profit -3 | Floor +3%, Ceiling +1%' },
    5: { trust: 6,  security: 4,  eco: 4,  profit: -6, floor: 6, ceil: 2, tone: 'good', label: 'Level 5 (Stress Audit)', text: 'Trust +6, Security +4, Eco +4, Profit -6 | Floor +6%, Ceiling +2%' }
};

const queueConfigs = {
    1: { trust: -6, profit: 4,  floor: 0, ceil: -2, tone: 'bad',  label: '1 — VIP Only', text: 'Profit +4, Trust -6 | Ceiling -2%' },
    2: { trust: -2, profit: 2,  floor: 0, ceil: 0,  tone: 'mid',  label: '2 — Big Spenders', text: 'Profit +2, Trust -2' },
    3: { trust: 3,  profit: 0,  floor: 0, ceil: 1,  tone: 'good', label: '3 — Balanced', text: 'Trust +3, Profit 0 | Ceiling +1%' },
    4: { trust: 5,  profit: -2, floor: 2, ceil: 2,  tone: 'good', label: '4 — Urgent Need', text: 'Trust +5, Profit -2 | Floor +2%, Ceiling +2%' },
    5: { trust: 2,  profit: -2, floor: 0, ceil: 0,  tone: 'mid',  label: '5 — First-Come', text: 'Trust +2, Profit -2' }
};

const simState = {
    repair: null,
    data: null,
    security: null,
    ai: null,
    parts: null,
    markup: 25,
    qa: 3,
    queue: null
};

let radarChart = null;
let rulesBarChart = null;

const canHover = () => window.matchMedia('(hover: hover)').matches;

function showTip(id) {
    if (!canHover()) return;
    document.querySelectorAll('.ethics-tip').forEach(el => {
        if (el.id !== id) el.classList.add('hidden');
    });
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
}

function hideTip(id) {
    if (!canHover()) return;
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
}

function toggleTip(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const isHidden = el.classList.contains('hidden');
    // On hover devices the tip is already open from mouseenter; keep it open on click.
    if (canHover() && !isHidden) return;
    document.querySelectorAll('.ethics-tip').forEach(tip => tip.classList.add('hidden'));
    if (isHidden) el.classList.remove('hidden');
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('button[onclick*="Tip"]') && !e.target.closest('.ethics-tip')) {
        document.querySelectorAll('.ethics-tip').forEach(tip => tip.classList.add('hidden'));
    }
});

function initCharts() {
    const radarCtx = document.getElementById('equilibriumRadar').getContext('2d');
    radarChart = new Chart(radarCtx, {
        type: 'radar',
        data: {
            labels: ['Trust', 'Privacy', 'Security', 'Eco-Health', 'Profit'],
            datasets: [
                {
                    label: 'Current KPIs',
                    data: [50, 50, 50, 50, 50],
                    backgroundColor: 'rgba(13, 148, 136, 0.24)',
                    borderColor: 'rgba(13, 148, 136, 1)',
                    pointBackgroundColor: 'rgba(13, 148, 136, 1)',
                    borderWidth: 2.5
                },
                {
                    label: '50+ Equilibrium Goal',
                    data: [50, 50, 50, 50, 50],
                    backgroundColor: 'rgba(217, 119, 6, 0.05)',
                    borderColor: 'rgba(217, 119, 6, 0.9)',
                    borderDash: [5, 5],
                    pointRadius: 2,
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    min: 0,
                    max: 100,
                    ticks: { stepSize: 25, backdropColor: 'transparent', font: { size: 10 } },
                    pointLabels: { font: { size: 11, weight: 'bold' }, color: '#292524' },
                    grid: { color: '#e7e5e4' }
                }
            },
            plugins: {
                legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } }
            }
        }
    });

    const barCtx = document.getElementById('rulesBarChart').getContext('2d');
    rulesBarChart = new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: ['Repair', 'Wipe Data', 'All Updates', 'Clear AI', 'OEM Parts'],
            datasets: [
                { label: 'Top KPI Gain (+)', data: [13, 14, 14, 9, 10], backgroundColor: '#0d9488', borderRadius: 4 },
                { label: 'Profit Impact (-)', data: [-5, -5, -4, -4, -6], backgroundColor: '#e11d48', borderRadius: 4 },
                { label: 'Cost Floor (+%)', data: [4, 4, 3, 4, 6], backgroundColor: '#d97706', borderRadius: 4 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { min: -10, max: 18, grid: { color: '#f5f5f4' }, ticks: { font: { size: 10 } } },
                x: { grid: { display: false }, ticks: { font: { size: 11 } } }
            },
            plugins: {
                legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } }
            }
        }
    });
}

function setBadge(el, tone, text) {
    if (tone === 'good') el.className = 'text-xs p-2 rounded-lg bg-teal-50 text-teal-900 font-medium';
    else if (tone === 'bad') el.className = 'text-xs p-2 rounded-lg bg-rose-50 text-rose-900 font-medium';
    else if (tone === 'mid') el.className = 'text-xs p-2 rounded-lg bg-amber-50 text-amber-900 font-medium';
    else el.className = 'text-xs p-2 rounded-lg bg-stone-50 text-stone-500';
    el.textContent = text;
}

function selectToggle(cat, opt) {
    simState[cat] = opt;
    const grp = document.getElementById(`group-${cat}`);
    grp.querySelectorAll('.tog-btn').forEach(btn => {
        if (opt && btn.getAttribute('data-opt') === opt) {
            btn.className = 'tog-btn py-2 px-2 rounded-xl text-xs font-bold border-2 border-teal-600 bg-teal-50 text-teal-900 transition';
        } else {
            btn.className = 'tog-btn py-2 px-2 rounded-xl text-xs font-medium border border-stone-200 bg-white text-stone-700 hover:bg-stone-50 transition';
        }
    });
    renderToggleImplications();
    recalculate();
}

function selectQueue(val) {
    simState.queue = val;
    const grp = document.getElementById('group-queue');
    grp.querySelectorAll('.q-btn').forEach(btn => {
        if (val && parseInt(btn.getAttribute('data-q')) === val) {
            btn.className = 'q-btn py-1.5 px-1 rounded-xl border-2 border-teal-600 bg-teal-50 text-teal-900 font-bold text-[11px] transition';
        } else {
            btn.className = 'q-btn py-1.5 px-1 rounded-xl border border-stone-200 bg-white text-[11px] hover:bg-stone-50 transition';
        }
    });
    const lbl = document.getElementById('lbl-queue');
    const note = document.getElementById('note-queue');
    if (val) {
        lbl.textContent = queueConfigs[val].label;
        lbl.className = 'font-bold text-teal-700';
        setBadge(note, queueConfigs[val].tone, queueConfigs[val].text);
    } else {
        lbl.textContent = 'Unselected';
        lbl.className = 'font-bold text-stone-500';
        setBadge(note, 'none', 'Pick how customers are triaged in line.');
    }
    recalculate();
}

function renderToggleImplications() {
    const kpiLabels = { trust: 'Trust', privacy: 'Privacy', security: 'Security', eco: 'Eco', profit: 'Profit' };
    const toneClasses = {
        good: 'bg-teal-50/80 border border-teal-200 text-teal-900',
        bad: 'bg-rose-50/90 border border-rose-200 text-rose-900',
        mid: 'bg-amber-50/80 border border-amber-200 text-amber-900'
    };
    const bubbleClasses = {
        good: 'bg-teal-600 text-white',
        mid: 'bg-amber-500 text-white',
        bad: 'bg-rose-600 text-white ix-bad'
    };
    const popBase = 'ethics-tip hidden absolute right-0 top-full mt-1 z-20 w-64 sm:w-80 p-3 rounded-xl bg-stone-900 text-stone-100 text-xs leading-relaxed shadow-xl border border-stone-700 text-left font-normal';

    // Remember which popovers are open so slider drags / re-renders don't close them.
    const openTips = Array.from(document.querySelectorAll('.ethics-tip:not(.hidden)')).map(el => el.id);

    ['repair', 'data', 'security', 'ai', 'parts'].forEach(category => {
        const note = document.getElementById(`note-${category}`);
        const selected = simState[category];
        if (!selected) {
            note.className = 'text-xs p-2 rounded-lg bg-stone-50 text-stone-500';
            note.textContent = 'Pick an option to see its implication.';
            return;
        }

        const config = toggleConfigs[category][selected];
        const parts = config.text.split('|');
        const effectLine = parts[0].trim();
        const limitLine = parts[1] ? parts[1].trim() : '';
        const tone = toneClasses[config.tone] || toneClasses.mid;
        const icon = config.tone === 'good' ? '✅' : config.tone === 'bad' ? '⚠️' : '⚖️';

        const relatedRules = interactionRules.filter(rule =>
            Object.entries(rule.when).every(([variable, value]) => simState[variable] === value) &&
            Object.prototype.hasOwnProperty.call(rule.when, category)
        );

        let ixButton = '';
        let ixPopover = '';
        if (relatedRules.length) {
            const worst = relatedRules.some(r => r.tone === 'bad') ? 'bad'
                        : relatedRules.some(r => r.tone === 'mid') ? 'mid' : 'good';
            const n = relatedRules.length;
            ixButton = `<button type="button" onclick="toggleTip('ix-${category}')" onmouseenter="showTip('ix-${category}')" onmouseleave="hideTip('ix-${category}')" class="ix-pulse px-2 py-0.5 rounded-full text-[11px] font-bold ${bubbleClasses[worst]} transition" aria-label="Show ${n} active interaction${n > 1 ? 's' : ''}">⚡ ${n > 1 ? n + ' interactions' : 'Interaction'}</button>`;
            const items = relatedRules.map(rule => {
                const effects = Object.entries(rule.effects).map(([kpi, amount]) => {
                    const cls = amount > 0 ? 'text-teal-300' : 'text-rose-300';
                    const sign = amount > 0 ? '+' : '−';
                    return `<span class="${cls} font-semibold">${kpiLabels[kpi]} ${sign}${Math.abs(amount)}</span>`;
                }).join(', ');
                return `<div class="mt-2 first:mt-0">
                    <div class="font-bold text-amber-300">⚡ ${rule.title}</div>
                    <div class="mt-0.5">Bonus scoring: ${effects}</div>
                    <p class="mt-1 text-stone-300">${rule.implication}</p>
                </div>`;
            }).join('');
            ixPopover = `<div id="ix-${category}" class="${popBase}">${items}</div>`;
        }

        note.className = `relative text-xs p-2 rounded-lg ${tone} leading-snug`;
        note.innerHTML = `<div class="flex items-center justify-between gap-2 flex-wrap">
                <span class="font-semibold">${icon} ${effectLine}</span>
                <span class="flex items-center gap-1.5">
                    ${ixButton}
                    <button type="button" onclick="toggleTip('why-${category}')" onmouseenter="showTip('why-${category}')" onmouseleave="hideTip('why-${category}')" class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-white/70 border border-stone-200 text-stone-700 hover:bg-white transition">ⓘ Why</button>
                </span>
            </div>
            <div id="why-${category}" class="${popBase}">
                <div class="font-bold text-teal-300 mb-1">Implication</div>
                ${toggleImplications[category][selected]}
                ${limitLine ? `<div class="mt-1.5 text-stone-400">Shop limits: ${limitLine}</div>` : ''}
            </div>
            ${ixPopover}`;
    });

    openTips.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('hidden');
    });
}

function recalculate() {
    simState.markup = parseInt(document.getElementById('inp-markup').value);
    simState.qa = parseInt(document.getElementById('inp-qa').value);

    let kpis = { trust: 50, privacy: 50, security: 50, eco: 50, profit: 50 };
    let costFloor = 15;
    let trustCeiling = 35;
    let count = 0;

    ['repair', 'data', 'security', 'ai', 'parts'].forEach(cat => {
        if (simState[cat]) {
            count++;
            const c = toggleConfigs[cat][simState[cat]];
            kpis.trust += c.trust;
            kpis.privacy += c.privacy;
            kpis.security += c.security;
            kpis.eco += c.eco;
            kpis.profit += c.profit;
            costFloor += c.floor;
            trustCeiling += c.ceil;
        }
    });

    // Apply cross-variable effects only when both matching choices are active.
    interactionRules.forEach(rule => {
        const matches = Object.entries(rule.when).every(([variable, value]) => simState[variable] === value);
        if (matches) {
            Object.entries(rule.effects).forEach(([kpi, amount]) => { kpis[kpi] += amount; });
        }
    });
    renderToggleImplications();

    if (simState.queue) {
        count++;
        const q = queueConfigs[simState.queue];
        kpis.trust += q.trust;
        kpis.profit += q.profit;
        costFloor += q.floor;
        trustCeiling += q.ceil;
    }

    const qa = qaConfigs[simState.qa];
    kpis.trust += qa.trust;
    kpis.security += qa.security;
    kpis.eco += qa.eco;
    kpis.profit += qa.profit;
    costFloor += qa.floor;
    trustCeiling += qa.ceil;
    document.getElementById('lbl-qa').textContent = qa.label;
    setBadge(document.getElementById('note-qa'), qa.tone, qa.text);

    costFloor = Math.max(15, Math.min(60, costFloor));
    trustCeiling = Math.max(25, Math.min(65, trustCeiling));

    document.getElementById('lbl-floor').textContent = `${costFloor}%`;
    document.getElementById('lbl-ceiling').textContent = `${trustCeiling}%`;
    document.getElementById('lbl-markup').textContent = `${simState.markup}%`;

    const mNote = document.getElementById('note-markup');
    if (simState.markup < costFloor) {
        const diff = costFloor - simState.markup;
        const pPen = Math.round(diff * 1.15);
        const ePen = Math.round(diff * 0.90);
        kpis.profit -= pPen;
        kpis.eco -= ePen;
        setBadge(mNote, 'bad', `Below Floor (${simState.markup}% < ${costFloor}%): Profit -${pPen}, Eco -${ePen}.`);
    } else if (simState.markup <= trustCeiling) {
        const gain = Math.round((simState.markup - costFloor) * 2.15);
        kpis.profit += gain;
        kpis.trust += 2;
        setBadge(mNote, 'good', `Sweet Spot (${costFloor}%–${trustCeiling}%): Profit +${gain}, Trust +2.`);
    } else {
        const baseGain = Math.round((trustCeiling - costFloor) * 2.15);
        const excess = simState.markup - trustCeiling;
        const tPen = Math.round(excess * 1.05);
        const ePen = Math.round(excess * 0.40);
        kpis.profit += baseGain + Math.round(excess * 0.35);
        kpis.trust -= tPen;
        kpis.eco -= ePen;
        setBadge(mNote, 'bad', `Overpriced (${simState.markup}% > ${trustCeiling}%): Trust -${tPen}, Eco -${ePen}.`);
    }

    Object.keys(kpis).forEach(k => {
        kpis[k] = Math.max(0, Math.min(100, kpis[k]));
    });

    const names = { trust: 'Trust', privacy: 'Privacy', security: 'Security', eco: 'Eco-Health', profit: 'Profit' };
    let below50 = [];
    Object.keys(kpis).forEach(k => {
        const vEl = document.getElementById(`kpi-val-${k}`);
        const cEl = document.getElementById(`kpi-card-${k}`);
        vEl.textContent = kpis[k];
        if (kpis[k] < 50) {
            below50.push(`${names[k]} (${kpis[k]})`);
            cEl.className = 'bg-rose-50 p-2 rounded-xl border border-rose-300';
            vEl.className = 'text-sm font-bold text-rose-700';
        } else {
            cEl.className = 'bg-stone-50 p-2 rounded-xl border border-stone-200';
            vEl.className = 'text-sm font-bold text-teal-800';
        }
    });

    const pill = document.getElementById('status-pill');
    const banner = document.getElementById('outcome-banner');
    const complete = count === 6;
    const passed = complete && below50.length === 0;

    if (!complete) {
        pill.textContent = `${count} / 6 Selected`;
        pill.className = 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800';
        banner.className = 'p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900';
        banner.innerHTML = `<strong>${count}/6 selected:</strong> Cost Floor is <strong>${costFloor}%</strong>, Trust Ceiling is <strong>${trustCeiling}%</strong>.`;
    } else if (passed) {
        pill.textContent = 'PASS: 50+ Equilibrium';
        pill.className = 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-100 text-teal-800';
        banner.className = 'p-3 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900';
        banner.innerHTML = `<strong>Repeat Business Won!</strong> All 5 KPIs are 50+ with a fair <strong>${simState.markup}%</strong> markup.`;
    } else {
        pill.textContent = 'FAIL: Below 50';
        pill.className = 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800';
        banner.className = 'p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900';
        banner.innerHTML = `<strong>Failed Equilibrium:</strong> Below 50 in <strong>${below50.join(', ')}</strong>. Tune markup between <strong>${costFloor}%–${trustCeiling}%</strong>.`;
    }

    if (radarChart) {
        radarChart.data.datasets[0].data = [kpis.trust, kpis.privacy, kpis.security, kpis.eco, kpis.profit];
        let fill = 'rgba(13, 148, 136, 0.24)';
        let stroke = 'rgba(13, 148, 136, 1)';
        if (!complete) {
            fill = 'rgba(217, 119, 6, 0.20)';
            stroke = 'rgba(217, 119, 6, 0.95)';
        } else if (!passed) {
            fill = 'rgba(225, 29, 72, 0.20)';
            stroke = 'rgba(225, 29, 72, 0.95)';
        }
        radarChart.data.datasets[0].backgroundColor = fill;
        radarChart.data.datasets[0].borderColor = stroke;
        radarChart.data.datasets[0].pointBackgroundColor = stroke;
        radarChart.update();
    }
}

function loadBalancedPreset() {
    document.getElementById('inp-markup').value = 46;
    document.getElementById('inp-qa').value = 3;
    selectToggle('repair', 'repair');
    selectToggle('data', 'delete');
    selectToggle('security', 'all');
    selectToggle('ai', 'transparent');
    selectToggle('parts', 'genuine');
    selectQueue(3);
}

function resetSimulator() {
    document.getElementById('inp-markup').value = 25;
    document.getElementById('inp-qa').value = 3;
    selectToggle('repair', null);
    selectToggle('data', null);
    selectToggle('security', null);
    selectToggle('ai', null);
    selectToggle('parts', null);
    selectQueue(null);
}

function switchPage(page) {
    ['home', 'simulator', 'model', 'references'].forEach(p => {
        document.getElementById(`page-${p}`).classList.add('hidden');
        const btn = document.getElementById(`nav-${p}`);
        btn.className = 'nav-btn px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-stone-100 text-stone-700 hover:bg-stone-200 transition';
    });
    document.getElementById(`page-${page}`).classList.remove('hidden');
    document.getElementById(`nav-${page}`).className = 'nav-btn px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-teal-600 text-white shadow-sm transition';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('DOMContentLoaded', () => {
    initCharts();
    recalculate();
});
