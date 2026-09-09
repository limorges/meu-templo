const garageData = [
    { name: 'Honda XRE 300', year: '2016-2018', color: 'Preta', type: 'Moto Urbana', category: 'Moto', owner: 'Minha', value: 5000, description: 'Liberdade e agilidade diária.' },
    { name: 'Mitsubishi Pajero TR4 Aut.', year: '2007', color: 'Preto', type: 'SUV', category: 'Off-Road Prático', owner: 'Minha', value: 10000, description: 'Robustez urbana e para trilhas.' },
    { name: 'Troller TX4', year: '2021', color: 'N/A', type: 'Jipe', category: 'Off-Road Puro', owner: 'Minha', value: 45000, description: 'Força bruta e capacidade para qualquer terreno.' },
    { name: 'Dodge RAM', year: '2026', color: 'Preta', type: 'Picape Premium', category: 'Picape Premium', owner: 'Dela', value: 80000, description: 'Conforto, potência e luxo.' },
    { name: 'BYD Leopard 5', year: '2026', color: 'Preto', type: 'Híbrido Off-Road', category: 'Híbrido Moderno', owner: 'Minha', value: 90000, description: 'Engenharia híbrida off-road, impetuosidade e tecnologia.' },
    { name: 'Mercedes G63 Brabus V8', year: '2026', color: 'Cinza Metálico', type: 'Super SUV Elite', category: 'Super SUV Elite', owner: 'Minha', value: 600000, description: 'O ápice do refinamento automotivo e potência.' }
];

const financeData = {
    labels: ['Ativos Imobiliários', 'Capital de Expansão', 'Liquidez & Globais', 'Garagem & Frota'],
    values: [7000000, 3250000, 1200000, 750000],
    colors: ['#1E3A8A', '#D97706', '#10B981', '#475569']
};

const PATRIMONY_TOTAL = financeData.values.reduce((sum, value) => sum + value, 0);
const BIRTH_DATE = new Date(1993, 4, 19);

let financeChartInstance = null;

function formatUSD(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
}

function formatUSDDetailed(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
}

function formatCompactUSD(value) {
    if (value >= 1_000_000) {
        return '$' + (value / 1_000_000).toLocaleString('en-US', { maximumFractionDigits: 1 }) + 'M';
    }
    if (value >= 1_000) {
        return '$' + (value / 1_000).toLocaleString('en-US', { maximumFractionDigits: 0 }) + 'k';
    }
    return formatUSD(value);
}

function calculateAge(birthDate) {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age -= 1;
    }
    return age;
}

function getGarageTotal() {
    return garageData.reduce((sum, item) => sum + item.value, 0);
}

function getBorderColor(item) {
    if (item.owner === 'Dela') return '#111827';
    if (item.name.includes('Mercedes')) return '#4B5563';
    if (item.name.includes('BYD')) return '#3B82F6';
    return '#64748B';
}

function renderGarage() {
    const grid = document.getElementById('garage-grid');
    const totalEl = document.getElementById('garage-total');
    if (!grid) return;

    grid.innerHTML = '';
    garageData.forEach(item => {
        const card = document.createElement('article');
        const isHers = item.owner === 'Dela';
        card.className = `rounded-xl p-6 shadow-sm border border-slate-200 border-l-4 card-hover flex flex-col justify-between ${isHers ? 'bg-slate-50/70 border-slate-300' : 'bg-white'}`;
        card.style.borderLeftColor = getBorderColor(item);

        card.innerHTML = `
            <div>
                <span class="text-[10px] font-bold uppercase tracking-wide text-brand-accent">${item.category}</span>
                <div class="flex justify-between items-start gap-2 mb-2 mt-1">
                    <h4 class="font-bold text-lg leading-tight flex items-center gap-1.5 flex-wrap">
                        ${item.name}
                        ${isHers ? '<span class="text-[10px] bg-slate-900 text-white font-bold px-1.5 py-0.5 rounded-full uppercase">Dela</span>' : ''}
                    </h4>
                    <span class="text-xs bg-slate-100 px-2 py-1 rounded text-slate-600 shrink-0">${item.year}</span>
                </div>
                <p class="text-sm text-brand-text-light mb-1">${item.type}</p>
                <p class="text-xs text-brand-text-light mb-2">${item.description}</p>
                <p class="text-xs text-brand-text-light">Cor: ${item.color}</p>
                <p class="text-sm font-bold text-brand-primary mt-3">${formatUSD(item.value)}</p>
            </div>
        `;
        grid.appendChild(card);
    });

    if (totalEl) {
        totalEl.textContent = formatUSDDetailed(getGarageTotal());
    }
}

function getTheme() {
    if (window.MeuTemploTheme && typeof window.MeuTemploTheme.getTheme === 'function') {
        return window.MeuTemploTheme.getTheme();
    }
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function getChartTickColor() {
    return getComputedStyle(document.documentElement).getPropertyValue('--brand-text-light').trim() || '#94A3B8';
}

function initFinanceChart() {
    const canvas = document.getElementById('financeChart');
    if (!canvas || typeof Chart === 'undefined') return;

    const ctx = canvas.getContext('2d');
    if (financeChartInstance) financeChartInstance.destroy();

    const tickColor = getChartTickColor();
    const isDark = getTheme() === 'dark';

    financeChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: financeData.labels,
            datasets: [{
                label: 'Patrimônio Atual (USD)',
                data: financeData.values,
                backgroundColor: financeData.colors,
                borderRadius: 8,
                maxBarThickness: 72
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                    titleColor: isDark ? '#E2E8F0' : '#334155',
                    bodyColor: isDark ? '#CBD5E1' : '#64748B',
                    borderColor: isDark ? '#334155' : '#E2E8F0',
                    borderWidth: 1,
                    callbacks: {
                        label(context) {
                            const value = context.raw;
                            const pct = ((value / PATRIMONY_TOTAL) * 100).toFixed(1);
                            return `${formatUSDDetailed(value)} (${pct}%)`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        maxRotation: 45,
                        minRotation: 0,
                        font: { size: 11 },
                        color: tickColor
                    },
                    grid: { display: false }
                },
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'Valor em USD', color: tickColor },
                    ticks: {
                        color: tickColor,
                        callback(value) {
                            return formatCompactUSD(value);
                        }
                    },
                    grid: {
                        color: isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(148, 163, 184, 0.2)'
                    }
                }
            }
        }
    });
}

function setupThemeToggle() {
    document.addEventListener('themechange', () => {
        if (financeChartInstance) initFinanceChart();
    });
}

function setActiveMainTab(button, { updateHash = true } = {}) {
    const navButtons = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view-section');

    navButtons.forEach(b => {
        const selected = b === button;
        b.classList.toggle('active', selected);
        b.setAttribute('aria-selected', selected.toString());
    });

    const targetId = button.getAttribute('data-target');
    views.forEach(view => {
        const isActive = view.id === targetId;
        view.classList.toggle('hidden', !isActive);
    });

    if (updateHash) {
        history.replaceState(null, '', `#${targetId.replace('view-', '')}`);
    }

    if (targetId === 'view-financas') {
        requestAnimationFrame(initFinanceChart);
    }

    if (targetId === 'view-identidade') {
        const activeSub = document.querySelector('.sub-tab.active') || document.querySelector('.sub-tab[data-subtarget="sub-carater"]');
        if (activeSub) setActiveSubTab(activeSub);
    } else {
        document.querySelectorAll('.nav-subitem').forEach(item => {
            item.classList.remove('active');
        });
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setActiveSubTab(tab) {
    const targetSubId = tab.getAttribute('data-subtarget');
    const subTabs = document.querySelectorAll('.sub-tab');
    const subViews = document.querySelectorAll('.identity-subview');
    const navSubItems = document.querySelectorAll('.nav-subitem');

    subTabs.forEach(t => {
        const selected = t.getAttribute('data-subtarget') === targetSubId;
        t.classList.toggle('active', selected);
        t.classList.toggle('bg-brand-primary', selected);
        t.classList.toggle('text-white', selected);
        t.classList.toggle('bg-slate-200', !selected);
        t.classList.toggle('text-slate-700', !selected);
        t.classList.toggle('hover:bg-slate-300', !selected);
        t.setAttribute('aria-selected', selected.toString());
    });

    navSubItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('data-subtarget') === targetSubId);
    });

    subViews.forEach(view => {
        view.classList.toggle('hidden', view.id !== targetSubId);
    });
}

function activateIdentitySub(subtarget) {
    const identidadeNav = document.querySelector('.nav-item[data-target="view-identidade"]');
    if (identidadeNav) setActiveMainTab(identidadeNav);

    const contentTab = document.querySelector(`.sub-tab[data-subtarget="${subtarget}"]`);
    if (contentTab) setActiveSubTab(contentTab);
}

function navigateFromHash() {
    const hash = window.location.hash.replace('#', '');
    const sectionMap = {
        identidade: 'view-identidade',
        relacionamento: 'view-relacionamento',
        financas: 'view-financas',
        filantropia: 'view-filantropia',
        bens: 'view-bens',
        experiencias: 'view-experiencias',
        circulo: 'view-circulo'
    };

    const targetId = sectionMap[hash];
    if (!targetId) return;

    const button = document.querySelector(`.nav-item[data-target="${targetId}"]`);
    if (button) setActiveMainTab(button, { updateHash: false });
}

function updateDynamicContent() {
    const ageEl = document.getElementById('profile-age');
    const patrimonyEl = document.getElementById('header-patrimony');
    const garageEl = document.getElementById('header-garage');

    if (ageEl) ageEl.textContent = `${calculateAge(BIRTH_DATE)} anos`;
    if (patrimonyEl) patrimonyEl.textContent = formatCompactUSD(PATRIMONY_TOTAL);
    if (garageEl) garageEl.textContent = `${garageData.length} veículos`;
}

let printRestoreState = null;
let isPrintPreparing = false;

function revealAllContentForPrint() {
    if (printRestoreState) return;

    const views = document.querySelectorAll('.view-section');
    const subViews = document.querySelectorAll('.identity-subview');
    const activeView = document.querySelector('.view-section:not(.hidden)');
    const activeSub = document.querySelector('.identity-subview:not(.hidden)');

    printRestoreState = {
        viewId: activeView ? activeView.id : null,
        subId: activeSub ? activeSub.id : null
    };

    views.forEach(view => view.classList.remove('hidden'));
    subViews.forEach(view => view.classList.remove('hidden'));
    initFinanceChart();
}

function waitForImage(img, timeoutMs = 12000) {
    if (img.complete && img.naturalWidth > 0) {
        return Promise.resolve();
    }

    return new Promise((resolve) => {
        const done = () => {
            clearTimeout(timer);
            resolve();
        };
        const timer = setTimeout(done, timeoutMs);
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
    });
}

function loadAllImagesForPrint() {
    const images = Array.from(document.querySelectorAll('main img'));

    return Promise.all(images.map((img) => {
        img.setAttribute('loading', 'eager');
        img.setAttribute('decoding', 'sync');

        // Força o browser a pedir a imagem (lazy em secções ocultas não carrega).
        const src = img.currentSrc || img.getAttribute('src');
        if (src) {
            img.src = src;
        }

        return waitForImage(img);
    }));
}

async function prepareForPrint() {
    revealAllContentForPrint();
    await loadAllImagesForPrint();
}

function restoreAfterPrint() {
    if (!printRestoreState) return;

    const { viewId, subId } = printRestoreState;
    printRestoreState = null;

    if (viewId) {
        const navBtn = document.querySelector(`.nav-item[data-target="${viewId}"]`);
        if (navBtn) setActiveMainTab(navBtn, { updateHash: false });
    }

    if (subId) {
        const subTab = document.querySelector(`.sub-tab[data-subtarget="${subId}"]`);
        if (subTab) setActiveSubTab(subTab);
    }
}

function setupPrint() {
    const printBtn = document.getElementById('btn-print');

    if (printBtn) {
        printBtn.addEventListener('click', async () => {
            if (isPrintPreparing) return;
            isPrintPreparing = true;

            const originalLabel = printBtn.innerHTML;
            printBtn.disabled = true;
            printBtn.setAttribute('aria-busy', 'true');
            printBtn.innerHTML = '<span aria-hidden="true">⏳</span> A preparar imagens…';

            try {
                await prepareForPrint();
                // Um frame para o layout/pintura das imagens antes do diálogo.
                await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
                window.print();
            } finally {
                printBtn.disabled = false;
                printBtn.removeAttribute('aria-busy');
                printBtn.innerHTML = originalLabel;
                isPrintPreparing = false;
            }
        });
    }

    window.addEventListener('beforeprint', () => {
        revealAllContentForPrint();
    });
    window.addEventListener('afterprint', restoreAfterPrint);
}

function setupBackToTop() {
    const button = document.getElementById('back-to-top');
    if (!button) return;

    window.addEventListener('scroll', () => {
        button.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderGarage();
    updateDynamicContent();
    setupThemeToggle();
    setupBackToTop();
    setupPrint();
    navigateFromHash();

    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', (event) => {
            setActiveMainTab(event.currentTarget);
        });
    });

    document.querySelectorAll('.nav-item-jump').forEach(btn => {
        btn.addEventListener('click', (event) => {
            const targetId = event.currentTarget.getAttribute('data-target');
            const navBtn = document.querySelector(`.nav-item[data-target="${targetId}"]`);
            if (navBtn) setActiveMainTab(navBtn);
        });
    });

    document.querySelectorAll('.nav-subitem').forEach(btn => {
        btn.addEventListener('click', (event) => {
            const subtarget = event.currentTarget.getAttribute('data-subtarget');
            activateIdentitySub(subtarget);
        });
    });

    document.querySelectorAll('.sub-tab').forEach(tab => {
        tab.addEventListener('click', (event) => {
            setActiveSubTab(event.currentTarget);
        });
    });

    window.addEventListener('hashchange', navigateFromHash);

    document.addEventListener('keydown', (event) => {
        if (!event.altKey) return;
        const keys = ['1', '2', '3', '4', '5', '6', '7'];
        const index = keys.indexOf(event.key);
        if (index === -1) return;

        const button = document.querySelectorAll('.nav-item')[index];
        if (button) setActiveMainTab(button);
    });
});
