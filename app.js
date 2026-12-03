const garageData = [
    {
        name: 'Troller TX4',
        year: '2021',
        color: 'N/A',
        type: 'Jipe',
        category: 'Off-Road Puro',
        owner: 'Minha',
        value: 45000,
        description: 'Força bruta e capacidade para qualquer terreno.',
        image: 'https://images.unsplash.com/photo-1624092229581-31b9686d70e0?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Jipe off-road em estrada de terra'
    },
    {
        name: 'BMW X5 xDrive50e M Sport',
        year: '2026',
        color: 'Preto Safira',
        type: 'SUV Híbrido Plug-in',
        category: 'SUV Premium',
        owner: 'Minha',
        value: 105000,
        description: 'Performance M Sport com eficiência plug-in — presença, conforto e tecnologia.',
        image: 'https://images.unsplash.com/photo-1653227230187-93bcb9a9a8ca?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'BMW X5 preta'
    },
    {
        name: 'Mercedes G63 Brabus V8',
        year: '2026',
        color: 'Cinza Metálico',
        type: 'Super SUV Elite',
        category: 'Super SUV Elite',
        owner: 'Minha',
        value: 600000,
        description: 'O ápice do refinamento automotivo e potência.',
        image: 'https://images.unsplash.com/photo-1617060572121-d867f8d8110f?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Mercedes-Benz G 63 cinza metálico'
    }
];

const financeData = {
    labels: ['Ativos Imobiliários', 'Capital de Expansão', 'Liquidez & Globais', 'Garagem & Frota'],
    values: [7000000, 3250000, 1200000, 750000],
    colors: ['#1E3A8A', '#D97706', '#10B981', '#475569']
};

const PATRIMONY_TOTAL = financeData.values.reduce((sum, value) => sum + value, 0);
const BIRTH_DATE = new Date(1993, 4, 19);
const BIRTH_META = {
    day: 19,
    month: 5,
    year: 1993,
    hour: 22,
    minute: 50,
    city: 'Belo Horizonte, Brazil',
    cityHidden: 'Belo Horizonte',
    country: 'BR',
    region: 'MG',
    // Astro-Seek: 19°55'S, 43°56'W (sirka/delka smer: 0=N/E, 1=S/W)
    latDeg: 19,
    latMin: 55,
    latDir: 1,
    lonDeg: 43,
    lonMin: 56,
    lonDir: 1
};

function birthParamsForAstroSeek() {
    return {
        narozeni_den: String(BIRTH_META.day),
        narozeni_mesic: String(BIRTH_META.month),
        narozeni_rok: String(BIRTH_META.year),
        narozeni_hodina: String(BIRTH_META.hour).padStart(2, '0'),
        narozeni_minuta: String(BIRTH_META.minute).padStart(2, '0'),
        narozeni_sekunda: '00',
        narozeni_city: BIRTH_META.city,
        narozeni_mesto_hidden: BIRTH_META.cityHidden,
        narozeni_stat_hidden: BIRTH_META.country,
        narozeni_podstat_kratky_hidden: BIRTH_META.region,
        narozeni_sirka_stupne: String(BIRTH_META.latDeg),
        narozeni_sirka_minuty: String(BIRTH_META.latMin),
        narozeni_sirka_smer: String(BIRTH_META.latDir),
        narozeni_delka_stupne: String(BIRTH_META.lonDeg),
        narozeni_delka_minuty: String(BIRTH_META.lonMin),
        narozeni_delka_smer: String(BIRTH_META.lonDir),
        narozeni_timezone_form: 'auto',
        narozeni_timezone_dst_form: 'auto',
        house_system: 'placidus'
    };
}

function buildAstroSeekNatalUrl() {
    const params = new URLSearchParams({
        input_natal: '1',
        send_calculation: '1',
        ...birthParamsForAstroSeek()
    });
    return `https://horoscopes.astro-seek.com/calculate-birth-chart-horoscope-online/?${params.toString()}`;
}

function buildAstroSeekTransitUrl(refDate = new Date()) {
    const params = new URLSearchParams({
        input_transit: '1',
        send_calculation: '1',
        ...birthParamsForAstroSeek(),
        tranzit_den: String(refDate.getDate()),
        tranzit_mesic: String(refDate.getMonth() + 1),
        tranzit_rok: String(refDate.getFullYear()),
        tranzit_hodina: '12',
        tranzit_minuta: '00'
    });
    return `https://horoscopes.astro-seek.com/transit-chart-planet-astrology-calculator/?${params.toString()}`;
}

/** Longitudes eclípticas tropicais (0–360) — mapa 19/05/1993 22:50 Belo Horizonte, Placidus */
const NATAL_POINTS = [
    { id: 'Sol', label: 'Sol natal', lon: 59.07, weight: 5 },
    { id: 'Lua', label: 'Lua natal', lon: 41.56, weight: 4 },
    { id: 'Ascendente', label: 'Ascendente', lon: 314.94, weight: 5 },
    { id: 'MC', label: 'Meio do Céu', lon: 223.76, weight: 4 },
    { id: 'Venus', label: 'Vênus natal', lon: 15.42, weight: 3 },
    { id: 'Marte', label: 'Marte natal', lon: 131.09, weight: 3 },
    { id: 'Saturno', label: 'Saturno natal', lon: 329.96, weight: 4 }
];

const TRANSIT_BODIES = [
    { key: 'Sun', id: 'Sol', label: 'Sol', weight: 5, outer: false },
    { key: 'Moon', id: 'Lua', label: 'Lua', weight: 4, outer: false },
    { key: 'Mercury', id: 'Mercurio', label: 'Mercúrio', weight: 2, outer: false },
    { key: 'Venus', id: 'Venus', label: 'Vênus', weight: 3, outer: false },
    { key: 'Mars', id: 'Marte', label: 'Marte', weight: 3, outer: false },
    { key: 'Jupiter', id: 'Jupiter', label: 'Júpiter', weight: 3, outer: false },
    { key: 'Saturn', id: 'Saturno', label: 'Saturno', weight: 5, outer: false },
    { key: 'Uranus', id: 'Urano', label: 'Urano', weight: 2, outer: true },
    { key: 'Neptune', id: 'Netuno', label: 'Netuno', weight: 2, outer: true },
    { key: 'Pluto', id: 'Plutao', label: 'Plutão', weight: 2, outer: true }
];

const ASPECT_DEFS = [
    { id: 'conjunct', angle: 0, orb: 8, outerOrb: 3, label: 'conjunção', symbol: '☌' },
    { id: 'sextile', angle: 60, orb: 4, outerOrb: 2.5, label: 'sextil', symbol: '⚹' },
    { id: 'square', angle: 90, orb: 6, outerOrb: 3, label: 'quadratura', symbol: '□' },
    { id: 'trine', angle: 120, orb: 6, outerOrb: 3, label: 'trígono', symbol: '△' },
    { id: 'opposite', angle: 180, orb: 6, outerOrb: 3, label: 'oposição', symbol: '☍' }
];

const SKY_PHRASES = {
    'Saturno|square|Sol': 'Saturno tensiona o Sol natal: disciplina do provedor — estrutura antes da expansão.',
    'Saturno|conjunct|Ascendente': 'Saturno no Ascendente: presença séria e autoridade que se constrói no silêncio.',
    'Saturno|conjunct|Saturno': 'Saturno ao Saturno natal: ciclo de maturidade — consolidar o que já é sólido.',
    'Lua|conjunct|Lua': 'Lua à Lua natal: emoção estável, presença no concreto e renovação do templo interior.',
    'Lua|conjunct|Sol': 'Lua ao Sol natal: ânimo sensorial alinhado à identidade — corpo e vontade no mesmo passo.',
    'Lua|trine|Ascendente': 'Lua em harmonia com o Ascendente: forma pública acolhedora, visão clara sem ruído.',
    'Sol|conjunct|Sol': 'Sol ao Sol natal: foco na identidade e na obra que dura — mestria da terra, não pressa.',
    'Sol|trine|Ascendente': 'Sol em harmonia com o Ascendente: a forma pública brilha com autenticidade serena.',
    'Sol|square|Saturno': 'Sol em tensão com Saturno natal: freio sábio — escolher o essencial e cumprir.',
    'Venus|conjunct|Venus': 'Vênus à Vênus natal: valores e desejo conscientes — iniciativa refinada.',
    'Venus|trine|Ascendente': 'Vênus em harmonia com o Ascendente: magnetismo discreto e estética da presença.',
    'Marte|conjunct|Marte': 'Marte ao Marte natal: vitalidade no ofício e no corpo — acção limpa, sem dispersão.',
    'Marte|trine|Sol': 'Marte em harmonia com o Sol: energia a serviço da construção paciente.',
    'Marte|square|Ascendente': 'Marte tensiona o Ascendente: canalizar força no domínio corporal e na palavra justa.',
    'Jupiter|trine|Sol': 'Júpiter em harmonia com o Sol: expansão com fé — crescer sem abandonar a raiz.',
    'Jupiter|conjunct|MC': 'Júpiter no Meio do Céu: abertura pública e legado — profundidade com alcance.',
    'Mercurio|conjunct|Sol': 'Mercúrio junto ao Sol natal: pensamento limpo e palavra alinhada à Fonte.',
    'Mercurio|trine|Ascendente': 'Mercúrio em harmonia com o Ascendente: visão clara partilhada com soberania.',
    'Plutao|conjunct|MC': 'Plutão no Meio do Céu: vocação de profundidade — transformar o que toca o mundo.',
    'Urano|trine|Ascendente': 'Urano em harmonia com o Ascendente: visão original sem perder a constância.',
    'Netuno|trine|Lua': 'Netuno em harmonia com a Lua: fé interior, sonhos conscientes e silêncio regenerativo.'
};

const SKY_FALLBACK_BY_ASPECT = {
    conjunct: 'encontro directo — integrar a qualidade deste trânsito na presença diária.',
    sextile: 'oportunidade suave — cooperar com o céu sem forçar o ritmo.',
    square: 'tensão fértil — disciplina e discernimento antes de avançar.',
    trine: 'fluxo favorável — construir com a graça do momento, sem complacência.',
    opposite: 'espelho e equilíbrio — honrar o pólo oposto sem abdicar do centro.'
};

const SKY_FALLBACK_BY_PLANET = {
    Sol: 'Identidade e propósito sob luz.',
    Lua: 'Clima emocional e raízes do dia a dia.',
    Mercurio: 'Pensamento, palavra e discernimento.',
    Venus: 'Valores, desejo e estética da vida.',
    Marte: 'Acção, corpo e iniciativa.',
    Jupiter: 'Expansão com fé e sentido.',
    Saturno: 'Estrutura, tempo e soberania.',
    Urano: 'Visão, libertação e originalidade.',
    Netuno: 'Fé, silêncio e imaginação sagrada.',
    Plutao: 'Profundidade e transformação real.'
};

function angleSeparation(a, b) {
    let d = Math.abs(a - b) % 360;
    if (d > 180) d = 360 - d;
    return d;
}

function matchAspect(transitLon, natalLon, isOuter) {
    const sep = angleSeparation(transitLon, natalLon);
    let best = null;
    ASPECT_DEFS.forEach((aspect) => {
        const maxOrb = isOuter ? aspect.outerOrb : aspect.orb;
        const orb = Math.abs(sep - aspect.angle);
        if (orb <= maxOrb && (!best || orb < best.orb)) {
            best = { ...aspect, orb };
        }
    });
    return best;
}

function getWeekBounds(ref = new Date()) {
    const start = new Date(ref);
    start.setHours(0, 0, 0, 0);
    const day = start.getDay();
    const mondayOffset = day === 0 ? -6 : 1 - day;
    start.setDate(start.getDate() + mondayOffset);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    end.setHours(23, 59, 59, 999);
    return { start, end };
}

function formatWeekRangeLabel(start, end) {
    const optsDay = { day: 'numeric' };
    const optsMonth = { month: 'short' };
    const sameMonth = start.getMonth() === end.getMonth();
    const startDay = start.toLocaleDateString('pt-BR', optsDay);
    const endDay = end.toLocaleDateString('pt-BR', optsDay);
    const month = end.toLocaleDateString('pt-BR', optsMonth).replace('.', '');
    if (sameMonth) {
        return `Semana de ${startDay}–${endDay} ${month}`;
    }
    const startMonth = start.toLocaleDateString('pt-BR', optsMonth).replace('.', '');
    return `Semana de ${startDay} ${startMonth} – ${endDay} ${month}`;
}

function eclipticLongitude(Astronomy, bodyKey, date) {
    const time = Astronomy.MakeTime(date);
    const body = Astronomy.Body[bodyKey];
    const vec = Astronomy.GeoVector(body, time, true);
    return Astronomy.Ecliptic(vec).elon;
}

function phraseForHighlight(hit) {
    const key = `${hit.transitId}|${hit.aspectId}|${hit.natalId}`;
    if (SKY_PHRASES[key]) return SKY_PHRASES[key];
    const planetLead = SKY_FALLBACK_BY_PLANET[hit.transitLabel] || 'O céu convida à atenção.';
    const aspectTail = SKY_FALLBACK_BY_ASPECT[hit.aspectId] || 'honrar o tempo presente.';
    return `${hit.transitLabel} em ${hit.aspectLabel} com ${hit.natalLabel}: ${planetLead} ${aspectTail}`;
}

function scoreHighlight(hit) {
    return (hit.transitWeight * hit.natalWeight) / (hit.orb + 0.45);
}

function computeSkyWeekHighlights(Astronomy, refDate = new Date()) {
    const { start, end } = getWeekBounds(refDate);
    const bestByPair = new Map();

    for (let dayOffset = 0; dayOffset < 7; dayOffset += 1) {
        const sample = new Date(start);
        sample.setDate(start.getDate() + dayOffset);
        sample.setHours(12, 0, 0, 0);

        TRANSIT_BODIES.forEach((body) => {
            let lon;
            try {
                lon = eclipticLongitude(Astronomy, body.key, sample);
            } catch (err) {
                return;
            }

            NATAL_POINTS.forEach((natal) => {
                const aspect = matchAspect(lon, natal.lon, body.outer);
                if (!aspect) return;

                const pairKey = `${body.id}|${aspect.id}|${natal.id}`;
                const hit = {
                    pairKey,
                    transitId: body.id,
                    transitLabel: body.label,
                    transitWeight: body.weight,
                    natalId: natal.id,
                    natalLabel: natal.label,
                    natalWeight: natal.weight,
                    aspectId: aspect.id,
                    aspectLabel: aspect.label,
                    aspectSymbol: aspect.symbol,
                    orb: aspect.orb,
                    date: sample
                };
                hit.score = scoreHighlight(hit);
                hit.phrase = phraseForHighlight(hit);

                const prev = bestByPair.get(pairKey);
                if (!prev || hit.orb < prev.orb - 0.05 || (Math.abs(hit.orb - prev.orb) <= 0.05 && hit.score > prev.score)) {
                    bestByPair.set(pairKey, hit);
                }
            });
        });
    }

    const ranked = Array.from(bestByPair.values()).sort((a, b) => b.score - a.score || a.orb - b.orb);
    return {
        start,
        end,
        rangeLabel: formatWeekRangeLabel(start, end),
        highlights: ranked.slice(0, 5)
    };
}

function buildSkyWeekSummary(highlights) {
    if (!highlights.length) {
        return 'Conselho da semana: manter a rotina sagrada, a fé no tempo certo e a construção paciente do que já é teu.';
    }

    const hard = highlights.filter((h) => h.aspectId === 'square' || h.aspectId === 'opposite');
    const soft = highlights.filter((h) => h.aspectId === 'trine' || h.aspectId === 'sextile' || h.aspectId === 'conjunct');
    const bodies = new Set(highlights.map((h) => h.transitId));
    const touchesSaturn = highlights.some((h) => h.transitId === 'Saturno' || h.natalId === 'Saturno');
    const touchesMoon = highlights.some((h) => h.transitId === 'Lua' || h.natalId === 'Lua');
    const touchesSun = highlights.some((h) => h.transitId === 'Sol' || h.natalId === 'Sol');
    const touchesAsc = highlights.some((h) => h.natalId === 'Ascendente');

    const parts = [];

    if (hard.length >= soft.length) {
        parts.push('A semana pede discernimento antes da expansão');
    } else if (soft.length && hard.length) {
        parts.push('Há fluxo a aproveitar, mas com freio sábio nos pontos de tensão');
    } else {
        parts.push('O céu favorece construir com constância e sem pressa');
    }

    if (touchesSaturn && hard.some((h) => h.transitId === 'Saturno' || h.natalId === 'Saturno')) {
        parts.push('honrar o limite de Saturno — estrutura, silêncio e o essencial cumprido');
    } else if (touchesMoon && hard.some((h) => h.transitId === 'Lua' || h.aspectId === 'opposite')) {
        parts.push('cuidar do clima emocional e do espelho do dia a dia sem abdicar do centro');
    }

    if (soft.length && touchesSun) {
        parts.push('deixar a identidade e a obra avançarem no ritmo da terra, não da urgência');
    } else if (soft.length && touchesAsc) {
        parts.push('a forma pública pode brilhar com clareza — presença serena, palavra justa');
    } else if (bodies.has('Marte') || highlights.some((h) => h.natalId === 'Marte')) {
        parts.push('canalizar a força no corpo e no ofício, com acção limpa');
    }

    if (parts.length === 1) {
        parts.push('presença, fé e a soberania de quem constrói para durar');
    }

    return `Conselho da semana: ${parts.join('; ')}.`;
}

function renderSkyWeek() {
    const root = document.getElementById('sky-week');
    const rangeEl = document.getElementById('sky-week-range');
    const listEl = document.getElementById('sky-week-highlights');
    const summaryEl = document.getElementById('sky-week-summary');
    const statusEl = document.getElementById('sky-week-status');
    const transitLink = document.getElementById('astro-seek-transit-link');

    if (!root || !listEl) return;

    if (transitLink) transitLink.href = buildAstroSeekTransitUrl();

    const Astronomy = window.Astronomy;
    if (!Astronomy || typeof Astronomy.GeoVector !== 'function') {
        if (statusEl) {
            statusEl.hidden = false;
            statusEl.textContent = 'Cálculo do céu indisponível neste momento. O mapa natal permanece acima.';
        }
        const bounds = getWeekBounds();
        if (rangeEl) rangeEl.textContent = formatWeekRangeLabel(bounds.start, bounds.end);
        listEl.innerHTML = '';
        if (summaryEl) summaryEl.textContent = '';
        return;
    }

    let week;
    try {
        week = computeSkyWeekHighlights(Astronomy);
    } catch (err) {
        if (statusEl) {
            statusEl.hidden = false;
            statusEl.textContent = 'Não foi possível calcular os trânsitos desta semana.';
        }
        return;
    }

    if (statusEl) {
        statusEl.hidden = true;
        statusEl.textContent = '';
    }
    if (rangeEl) rangeEl.textContent = week.rangeLabel;

    if (!week.highlights.length) {
        listEl.innerHTML = '<li class="text-sm text-brand-text-light">Semana de céu calmo nos aspectos principais — manter a rotina sagrada e a constância.</li>';
    } else {
        listEl.innerHTML = week.highlights.map((h) => {
            const dayLabel = h.date.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric' });
            return `<li class="text-sm text-brand-text leading-relaxed">
                <span class="font-semibold text-brand-primary">${h.transitLabel} ${h.aspectSymbol} ${h.natalLabel}</span>
                <span class="text-brand-text-light"> · orbe ${h.orb.toFixed(1)}° · ${dayLabel}</span>
                <span class="block text-brand-text-light mt-0.5">${h.phrase}</span>
            </li>`;
        }).join('');
    }

    if (summaryEl) summaryEl.textContent = buildSkyWeekSummary(week.highlights);
}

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

function formatBRL(value) {
    const number = Number(value);
    if (!Number.isFinite(number) || number < 0) return '—';
    return number.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        maximumFractionDigits: number >= 1000 ? 0 : 2
    });
}

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function badgeClassForFaixa(faixa) {
    if (faixa === 1 || faixa === 2) {
        return 'bg-brand-primary text-white';
    }
    if (faixa === 3) {
        return 'bg-slate-700 text-white';
    }
    return 'bg-slate-400 text-white';
}

let objetivosData = null;
let temploWritable = false;

function tagClassForFaixa(faixa) {
    if (faixa === 1 || faixa === 2) {
        return 'text-brand-accent';
    }
    return 'text-slate-500';
}

function todayIso() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${month}-${day}`;
}

function objetivoActionsHtml(item) {
    if (!temploWritable) return '';
    const done = String(item.status || 'open').toLowerCase() === 'done';
    if (done) {
        return `
            <div class="mt-3 flex flex-wrap gap-2">
                <button type="button" class="objetivo-action text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-lg border border-slate-200 text-brand-primary hover:bg-slate-50" data-action="reabrir" data-objetivo-id="${escapeHtml(item.id)}">Reabrir</button>
            </div>
        `;
    }
    return `
        <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" class="objetivo-action text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-lg border border-emerald-200 text-emerald-800 hover:bg-emerald-50" data-action="presente" data-objetivo-id="${escapeHtml(item.id)}">Presente</button>
            <button type="button" class="objetivo-action text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-lg border border-slate-200 text-brand-primary hover:bg-slate-50" data-action="have" data-objetivo-id="${escapeHtml(item.id)}">Já tenho</button>
        </div>
    `;
}

function renderObjetivoCard(item) {
    const done = String(item.status || 'open').toLowerCase() === 'done';
    const faixa = Number(item.faixa) || 1;
    const have = String(item.have || '').trim();
    const checklist = Array.isArray(item.checklist) ? item.checklist : [];
    const checklistHtml = checklist.length
        ? `<ul class="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-brand-text leading-snug">${
            checklist.map((entry) => (
                `<li class="flex gap-2"><span class="text-brand-accent" aria-hidden="true">·</span><span>${escapeHtml(entry)}</span></li>`
            )).join('')
        }</ul>`
        : '';
    const haveHtml = !done && have
        ? `<p class="mt-2 text-sm text-brand-text leading-snug"><span class="font-semibold text-brand-primary">Já tenho:</span> ${escapeHtml(have)}</p>`
        : '';
    const statusLabel = done
        ? '<span class="ml-2 text-xs font-bold uppercase tracking-wider text-emerald-800">Presente</span>'
        : '<span class="ml-2 text-xs font-normal text-brand-text-light">estimado</span>';
    const borderClass = done ? 'border-emerald-100' : 'border-slate-100';
    return `
        <li class="bg-white p-5 rounded-xl border ${borderClass} shadow-sm flex gap-4" data-objetivo-id="${escapeHtml(item.id)}">
            <span class="flex-shrink-0 w-10 h-10 rounded-full ${badgeClassForFaixa(faixa)} text-sm font-bold flex items-center justify-center">${escapeHtml(item.rank)}</span>
            <div class="min-w-0 flex-1">
                <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h4 class="font-serif font-bold text-lg text-brand-primary">${escapeHtml(item.title)}</h4>
                    <p class="text-[10px] font-bold uppercase tracking-wider ${tagClassForFaixa(faixa)} shrink-0">${escapeHtml(item.tag || '')}</p>
                </div>
                <p class="text-sm text-brand-text-light mt-1 leading-relaxed">${escapeHtml(item.description || '')}</p>
                ${checklistHtml}
                ${haveHtml}
                <p class="mt-3 text-sm font-semibold text-brand-primary">
                    ~${formatBRL(item.price_brl)}
                    ${statusLabel}
                </p>
                ${objetivoActionsHtml(item)}
            </div>
        </li>
    `;
}

function formatMarcoAmount(marco) {
    const amount = Number(marco.amount);
    const currency = String(marco.currency || 'BRL').toUpperCase();
    if (!Number.isFinite(amount) || amount <= 0) return '—';
    if (currency === 'USD') {
        return amount.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        });
    }
    return formatBRL(amount);
}

function renderMarcosFromData(data) {
    const root = document.getElementById('marcos-list');
    if (!root) return;
    const marcos = Array.isArray(data.marcos) ? data.marcos : [];
    if (!marcos.length) {
        root.innerHTML = '';
        return;
    }
    root.innerHTML = `
        <div class="border-b border-slate-100 pb-4 mb-6">
            <span class="text-xs font-bold uppercase tracking-widest text-brand-accent">Marcos de liquidez</span>
            <h3 class="text-2xl font-serif font-bold text-brand-primary mt-1">Patrimônio real</h3>
            <p class="text-sm text-brand-text-light mt-1">O Stock US sugere um consumo leve do lucro do dia; o progresso destes marcos usa o montante real do patrimônio.</p>
        </div>
        <ul class="grid sm:grid-cols-2 gap-4">
            ${marcos.map((marco) => `
                <li class="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                    <p class="text-[10px] font-bold uppercase tracking-wider text-brand-accent">${escapeHtml(String(marco.currency || 'BRL'))}</p>
                    <h4 class="font-serif font-bold text-lg text-brand-primary mt-1">${escapeHtml(marco.title || '')}</h4>
                    <p class="text-sm font-semibold text-brand-primary mt-2">${escapeHtml(formatMarcoAmount(marco))}</p>
                    <p class="text-sm text-brand-text-light mt-2 leading-relaxed">${escapeHtml(marco.blurb || '')}</p>
                </li>
            `).join('')}
        </ul>
    `;
}

function renderObjetivosFromData(data) {
    const root = document.getElementById('objetivos-list');
    if (!root) return;
    objetivosData = data;

    renderMarcosFromData(data);

    const faixas = Array.isArray(data.faixas) ? data.faixas : [];
    const items = Array.isArray(data.items) ? data.items.slice() : [];
    items.sort((a, b) => (Number(a.rank) || 0) - (Number(b.rank) || 0));

    if (!items.length) {
        root.innerHTML = '<p class="text-sm text-brand-text-light">Nenhum objetivo em objetivos.json.</p>';
        renderBensFromObjetivos(data);
        return;
    }

    const byFaixa = new Map();
    items.forEach((item) => {
        const key = Number(item.faixa) || 1;
        if (!byFaixa.has(key)) byFaixa.set(key, []);
        byFaixa.get(key).push(item);
    });

    const metaById = new Map(faixas.map((faixa) => [Number(faixa.id), faixa]));
    const order = [...byFaixa.keys()].sort((a, b) => a - b);

    root.innerHTML = order.map((faixaId) => {
        const meta = metaById.get(faixaId) || {};
        const group = byFaixa.get(faixaId) || [];
        const start = Number(group[0]?.rank) || 1;
        const blurb = meta.blurb
            ? `<p class="text-sm text-brand-text-light mt-1">${escapeHtml(meta.blurb)}</p>`
            : '';
        return `
            <div>
                <div class="border-b border-slate-100 pb-4 mb-6">
                    <span class="text-xs font-bold uppercase tracking-widest text-brand-accent">${escapeHtml(meta.label || `Faixa ${faixaId}`)}</span>
                    <h3 class="text-2xl font-serif font-bold text-brand-primary mt-1">${escapeHtml(meta.title || '')}</h3>
                    ${blurb}
                </div>
                <ol class="space-y-3" ${start > 1 ? `start="${start}"` : ''}>
                    ${group.map(renderObjetivoCard).join('')}
                </ol>
            </div>
        `;
    }).join('');

    root.querySelectorAll('.objetivo-action').forEach((button) => {
        button.addEventListener('click', onObjetivoAction);
    });
    renderBensFromObjetivos(data);
}

async function probeTemploWritable() {
    try {
        const response = await fetch('/api/health', { cache: 'no-store' });
        if (!response.ok) return false;
        const data = await response.json();
        return Boolean(data && data.ok && data.writable);
    } catch (_error) {
        return false;
    }
}

async function patchObjetivo(itemId, body) {
    const response = await fetch(`/api/objetivos/${encodeURIComponent(itemId)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.ok) {
        throw new Error(data.message || `HTTP ${response.status}`);
    }
    return data.item;
}

async function onObjetivoAction(event) {
    const button = event.currentTarget;
    const action = button.getAttribute('data-action');
    const itemId = button.getAttribute('data-objetivo-id');
    if (!action || !itemId || !temploWritable) return;

    let body = null;
    if (action === 'presente') {
        body = { status: 'done', done_at: todayIso() };
    } else if (action === 'reabrir') {
        body = { status: 'open' };
    } else if (action === 'have') {
        const current = Array.isArray(objetivosData?.items)
            ? objetivosData.items.find((row) => row.id === itemId)
            : null;
        const next = window.prompt('O que já existe no mundo material?', String(current?.have || ''));
        if (next === null) return;
        body = { have: next.trim() };
    } else {
        return;
    }

    button.disabled = true;
    try {
        const item = await patchObjetivo(itemId, body);
        if (objetivosData && Array.isArray(objetivosData.items)) {
            const index = objetivosData.items.findIndex((row) => row.id === itemId);
            if (index >= 0) {
                objetivosData.items[index] = { ...objetivosData.items[index], ...item };
            }
            renderObjetivosFromData(objetivosData);
        } else {
            await loadObjetivos();
        }
    } catch (error) {
        console.error('patch objetivo', error);
        window.alert(`Não foi possível gravar: ${error.message || error}`);
        button.disabled = false;
    }
}

async function loadObjetivos() {
    const root = document.getElementById('objetivos-list');
    if (!root) return;
    try {
        temploWritable = await probeTemploWritable();
        const response = await fetch(`objetivos.json?v=${Date.now()}`);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        renderObjetivosFromData(data);
    } catch (error) {
        console.error('objetivos.json', error);
        root.innerHTML = '<p class="text-sm text-red-700">Não foi possível carregar objetivos.json.</p>';
    }
}

function bensRoomLabel(item) {
    const tag = String(item.tag || '').toLowerCase();
    const title = String(item.title || '').toLowerCase();
    if (title.includes('lava-louças') || title.includes('geladeira')) return 'Cozinha';
    if (title.includes('lava e seca') || title.includes('lavanderia')) return 'Lavanderia';
    if (tag.includes('ofício') || title.includes('monitor') || title.includes('macbook')) return 'Ofício';
    return item.tag || 'Lar';
}

function renderBensFromObjetivos(data) {
    const root = document.getElementById('bens-lar-oficio');
    if (!root) return;
    const items = Array.isArray(data?.items) ? data.items : [];
    const visible = items
        .filter((item) => item && item.bens === true)
        .filter((item) => {
            const done = String(item.status || 'open').toLowerCase() === 'done';
            const have = String(item.have || '').trim();
            return done || Boolean(have);
        })
        .sort((a, b) => (Number(a.rank) || 0) - (Number(b.rank) || 0));

    if (!visible.length) {
        root.innerHTML = '<p class="text-sm text-brand-text-light md:col-span-2 xl:col-span-3">Nenhum bem de lar/ofício marcado como presente ou “já tenho” ainda.</p>';
        return;
    }

    root.innerHTML = visible.map((item) => {
        const done = String(item.status || 'open').toLowerCase() === 'done';
        const have = String(item.have || '').trim();
        const room = bensRoomLabel(item);
        const title = done ? item.title : have;
        const body = done
            ? (item.description || '')
            : `Alvo: ${item.title}`;
        const badge = done
            ? '<span class="ml-2 text-[10px] font-bold uppercase tracking-wider text-emerald-800">Presente</span>'
            : '<span class="ml-2 text-[10px] font-bold uppercase tracking-wider text-brand-accent">Já tenho</span>';
        return `
            <article class="bg-white p-5 rounded-xl border border-slate-100 shadow-sm card-hover transition duration-300" data-objetivo-id="${escapeHtml(item.id)}">
                <span class="text-[10px] font-bold uppercase tracking-widest text-brand-accent">${escapeHtml(room)}</span>
                <h4 class="font-serif font-bold text-lg text-brand-primary mt-1">${escapeHtml(title)}${badge}</h4>
                <p class="text-xs text-brand-text-light mt-2 leading-relaxed">${escapeHtml(body)}</p>
            </article>
        `;
    }).join('');
}

function renderExperienciaBlock(block) {
    const image = block.image || {};
    const stat = block.stat || {};
    const badge = block.badge || {};
    return `
        <div class="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center flex flex-col justify-between">
            <div>
                <h3 class="text-xl font-bold mb-2">${escapeHtml(block.title || '')}</h3>
                <p class="text-sm text-brand-text-light mb-6">${escapeHtml(block.blurb || '')}</p>
                <div class="h-40 rounded-xl overflow-hidden relative mb-6">
                    <img src="${escapeHtml(image.src || '')}" alt="${escapeHtml(image.alt || '')}" loading="lazy" class="w-full h-full object-cover" />
                </div>
                <div class="relative w-40 h-40 mx-auto bg-slate-100 rounded-full flex items-center justify-center border-8 ${escapeHtml(stat.ring || 'border-brand-primary')} mb-6">
                    <div class="text-center">
                        <span class="text-4xl font-bold ${escapeHtml(stat.valueClass || 'text-brand-primary')} block">${escapeHtml(stat.value || '')}</span>
                        <span class="text-xs text-slate-500 uppercase">${escapeHtml(stat.label || '')}</span>
                    </div>
                </div>
            </div>
            <div class="w-full py-2.5 rounded-full font-semibold text-center select-none border ${escapeHtml(badge.class || 'bg-slate-50 text-brand-primary border-slate-200')}">
                ${escapeHtml(badge.text || '')}
            </div>
        </div>
    `;
}

function renderExperienciasFromData(data) {
    const root = document.getElementById('experiencias-root');
    if (!root) return;
    const blocks = Array.isArray(data?.blocks) ? data.blocks : [];
    if (!blocks.length) {
        root.innerHTML = '<p class="text-sm text-brand-text-light md:col-span-2">Nenhuma experiência em experiencias.json.</p>';
        return;
    }
    root.innerHTML = blocks.map(renderExperienciaBlock).join('');
}

async function loadExperiencias() {
    const root = document.getElementById('experiencias-root');
    if (!root) return;
    try {
        const response = await fetch(`experiencias.json?v=${Date.now()}`);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        renderExperienciasFromData(await response.json());
    } catch (error) {
        console.error('experiencias.json', error);
        root.innerHTML = '<p class="text-sm text-red-700 md:col-span-2">Não foi possível carregar experiencias.json.</p>';
    }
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
    if (item.name.includes('BMW')) return '#1C69D4';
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
        card.className = `rounded-xl overflow-hidden shadow-sm border border-slate-200 border-l-4 card-hover flex flex-col ${isHers ? 'bg-slate-50/70 border-slate-300' : 'bg-white'}`;
        card.style.borderLeftColor = getBorderColor(item);

        card.innerHTML = `
            <div class="aspect-[16/10] bg-slate-100 overflow-hidden">
                <img src="${escapeHtml(item.image || '')}" alt="${escapeHtml(item.imageAlt || item.name)}" loading="lazy" class="w-full h-full object-cover" />
            </div>
            <div class="p-6 flex flex-col justify-between flex-1">
                <div>
                    <span class="text-[10px] font-bold uppercase tracking-wide text-brand-accent">${escapeHtml(item.category)}</span>
                    <div class="flex justify-between items-start gap-2 mb-2 mt-1">
                        <h4 class="font-bold text-lg leading-tight flex items-center gap-1.5 flex-wrap">
                            ${escapeHtml(item.name)}
                            ${isHers ? '<span class="text-[10px] bg-slate-900 text-white font-bold px-1.5 py-0.5 rounded-full uppercase">Dela</span>' : ''}
                        </h4>
                        <span class="text-xs bg-slate-100 px-2 py-1 rounded text-slate-600 shrink-0">${escapeHtml(item.year)}</span>
                    </div>
                    <p class="text-sm text-brand-text-light mb-1">${escapeHtml(item.type)}</p>
                    <p class="text-xs text-brand-text-light mb-2">${escapeHtml(item.description)}</p>
                    <p class="text-xs text-brand-text-light">Cor: ${escapeHtml(item.color)}</p>
                </div>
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
        objetivos: 'view-objetivos',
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
    const astroSeekLink = document.getElementById('astro-seek-link');

    if (ageEl) ageEl.textContent = `${calculateAge(BIRTH_DATE)} anos`;
    if (patrimonyEl) patrimonyEl.textContent = formatCompactUSD(PATRIMONY_TOTAL);
    if (garageEl) garageEl.textContent = `${garageData.length} veículos`;
    if (astroSeekLink) astroSeekLink.href = buildAstroSeekNatalUrl();
    renderSkyWeek();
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
    loadObjetivos();
    loadExperiencias();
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
        const keys = ['1', '2', '3', '4', '5', '6', '7', '8'];
        const index = keys.indexOf(event.key);
        if (index === -1) return;

        const button = document.querySelectorAll('.nav-item')[index];
        if (button) setActiveMainTab(button);
    });
});
