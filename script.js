(function () {
    const DATA_URL = './tools.json';

    const grid = document.getElementById('tools-grid');
    const filterBar = document.getElementById('category-filters');
    const searchInput = document.getElementById('search-input');
    const emptyState = document.getElementById('empty-state');
    const toolCount = document.getElementById('tool-count');
    const wpGrid = document.getElementById('wp-grid');

    let tools = [];
    let pagesBase = 'https://royal-technologies.github.io';
    let githubBase = 'https://github.com/Royal-Technologies';
    let activeCat = 'All';

    function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, ch => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[ch]));
    }

    function renderFilters(categories) {
        filterBar.innerHTML = '';
        categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'filter-pill' + (cat === 'All' ? ' is-active' : '');
            const count = cat === 'All' ? tools.length : tools.filter(t => t.cat === cat).length;
            btn.textContent = `${cat} (${count})`;
            btn.addEventListener('click', () => {
                activeCat = cat;
                filterBar.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('is-active'));
                btn.classList.add('is-active');
                render();
            });
            filterBar.appendChild(btn);
        });
    }

    function render() {
        const q = searchInput.value.trim().toLowerCase();
        const filtered = tools.filter(t => {
            const matchCat = activeCat === 'All' || t.cat === activeCat;
            const matchQ = !q ||
                t.name.toLowerCase().includes(q) ||
                t.desc.toLowerCase().includes(q) ||
                t.cat.toLowerCase().includes(q) ||
                t.repo.toLowerCase().includes(q);
            return matchCat && matchQ;
        });

        grid.innerHTML = '';
        emptyState.hidden = filtered.length > 0;

        filtered.forEach(t => {
            const card = document.createElement('article');
            card.className = 'tool-card';
            card.innerHTML = `
                <div class="card-top">
                    <span class="tool-icon" aria-hidden="true">${escapeHtml(t.icon)}</span>
                    <span class="cat-badge">${escapeHtml(t.cat)}</span>
                </div>
                <h3>${escapeHtml(t.name)}</h3>
                <p>${escapeHtml(t.desc)}</p>
                <div class="card-actions">
                    <a class="card-btn card-btn-primary" href="${escapeHtml(pagesBase)}/${escapeHtml(t.repo)}/" target="_blank" rel="noopener noreferrer">Live Demo</a>
                    <a class="card-btn card-btn-secondary" href="${escapeHtml(githubBase)}/${escapeHtml(t.repo)}" target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    function renderWpPlugins(wpPlugins) {
        wpGrid.innerHTML = '';
        wpPlugins.forEach(name => {
            const a = document.createElement('a');
            a.className = 'wp-link';
            a.href = `${githubBase}/${name}`;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.innerHTML = `<strong>${escapeHtml(name)}</strong><span>&nearr;</span>`;
            wpGrid.appendChild(a);
        });
    }

    async function loadData() {
        try {
            const res = await fetch(DATA_URL, { cache: 'no-cache' });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();

            pagesBase = data.pagesBase || pagesBase;
            githubBase = data.githubBase || githubBase;
            tools = Array.isArray(data.tools) ? data.tools : [];

            const categories = Array.isArray(data.categories) && data.categories.length
                ? data.categories
                : ['All', ...new Set(tools.map(t => t.cat))];

            toolCount.textContent = tools.length;
            renderFilters(categories);
            renderWpPlugins(Array.isArray(data.wpPlugins) ? data.wpPlugins : []);
            render();
        } catch (err) {
            console.error('Failed to load tools.json:', err);
            emptyState.hidden = false;
            emptyState.innerHTML = 'Could not load <code>tools.json</code>. Please refresh or serve this page over HTTP/HTTPS.';
        }
    }

    searchInput.addEventListener('input', render);

    // Dark / Light mode toggle
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');
    themeBtn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            themeIcon.textContent = '🌙';
            themeText.textContent = 'Dark';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeIcon.textContent = '☀️';
            themeText.textContent = 'Light';
        }
    });

    loadData();
})();
