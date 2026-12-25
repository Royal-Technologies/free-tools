(function () {
    const ORG = 'Royal-Technologies';
    const PAGES = 'https://royal-technologies.github.io';
    const GH = `https://github.com/${ORG}`;

    const tools = [
        // CSS & Design
        { name: 'CSS Box Shadow', repo: 'CSS-Box-Shadow', cat: 'CSS & Design', icon: '🎨', desc: 'Modern multi-layer CSS box-shadow studio with live preview and instant copy.' },
        { name: 'CSS Blob Generator', repo: 'css-blob-generator', cat: 'CSS & Design', icon: '🫧', desc: 'Organic 8-point border-radius generator with gradients, randomize, and Copy CSS.' },
        { name: 'Fancy Border Radius', repo: 'fancy-border-radius', cat: 'CSS & Design', icon: '⬡', desc: 'Visual generator for organic CSS border-radius shapes.' },
        { name: 'CSS clip-path Maker', repo: 'css-clip-path-maker', cat: 'CSS & Design', icon: '✂️', desc: 'Interactive polygon, circle, ellipse, and inset CSS clip-path editor.' },
        { name: 'Clippy', repo: 'clippy', cat: 'CSS & Design', icon: '📐', desc: 'Classic clip-path maker with presets for modern CSS layouts.' },
        { name: 'MaskCurver', repo: 'mask-curver', cat: 'CSS & Design', icon: '🧩', desc: 'SVG mask generator with curved and inverted corner presets.' },
        { name: 'Motion Path Maker', repo: 'Motion-Path-Maker', cat: 'CSS & Design', icon: '🚀', desc: 'Drag points and handles on an SVG path to edit animation curves.' },
        { name: 'Particles Generator', repo: 'Particles-Generator', cat: 'CSS & Design', icon: '✨', desc: 'Interactive tsParticles background config generator.' },

        // SVG & Maps
        { name: 'Bangladesh Division Map', repo: 'division-svg-map', cat: 'SVG & Maps', icon: '🗺️', desc: 'Interactive 8-division SVG map with English/বাংলা details, dark mode, and SVG export.' },
        { name: 'Bangladesh 64 Districts Map', repo: 'bangladesh-svg-map', cat: 'SVG & Maps', icon: '📍', desc: 'Full 64-district vector map with division filters, label toggle, and SVG export.' },
        { name: 'Google Font to SVG Path', repo: 'google-font-to-svg-path', cat: 'SVG & Maps', icon: '🔤', desc: 'Convert Google Fonts or uploaded fonts into clean SVG paths and DXF.' },
        { name: 'Branches Locator', repo: 'Branches-Locator', cat: 'SVG & Maps', icon: '🏢', desc: 'Interactive nationwide branch locator interface.' },
        { name: 'Store Locator', repo: 'Store-Locator', cat: 'SVG & Maps', icon: '🛍️', desc: 'Store and showroom finder template with clean UI.' },

        // Utilities
        { name: 'Number Cleaner Pro', repo: 'Number-Cleaner-Pro', cat: 'Utilities', icon: '📱', desc: 'Clean, normalize (+880), validate, and deduplicate Bangladesh phone numbers.' },
        { name: 'AI Label Remover', repo: 'ai-label-remover', cat: 'Utilities', icon: '🧹', desc: 'Remove AI metadata and labels from images 100% client-side in your browser.' },
        { name: 'Multi URL Opener', repo: 'Multi-URL-Opener', cat: 'Utilities', icon: '🔗', desc: 'Open multiple links simultaneously in browser tabs with one click.' },
        { name: 'Responsinator', repo: 'responsinator', cat: 'Utilities', icon: '📲', desc: 'Preview how any website looks across desktop, tablet, and mobile screen sizes.' },
        { name: 'Bangla Fonts Library', repo: 'bangla-fonts', cat: 'Utilities', icon: '🖋️', desc: 'Browse, preview, and test popular Bangla web fonts.' },
        { name: 'Passport Photo Print', repo: 'passportphotoprint', cat: 'Utilities', icon: '🪪', desc: 'Arrange passport-size photos onto printable sheets right in the browser.' },
        { name: 'Form 13 Voter Migration', repo: 'form-13-voter-migration', cat: 'Utilities', icon: '📝', desc: 'Prepare Bangladesh voter area migration Form-13 easily.' },
        { name: 'Prottoyonpotro Maker', repo: 'Prottoyonpotro', cat: 'Utilities', icon: '📄', desc: 'Create formatted Bangla certificate (প্রত্যয়নপত্র) documents online.' },

        // Generators
        { name: 'RoyalQR Studio', repo: 'RoyalQR', cat: 'Generators', icon: '▣', desc: 'Custom QR code studio with gradients, logos, frames, Wi-Fi, and vCard support.' },
        { name: 'Photo Card Generator', repo: 'photocardcenerator', cat: 'Generators', icon: '🖼️', desc: 'Design shareable news and social media photo cards directly in browser.' },
        { name: 'Student ID Card Generator', repo: 'idcardcenerator', cat: 'Generators', icon: '🎓', desc: 'Generate clean student ID cards quickly with instant export.' },
        { name: 'Number Plate Generator', repo: 'NumberPlate', cat: 'Generators', icon: '🚗', desc: 'Bangladesh vehicle number plate mockup generator.' },
        { name: 'Puzzle PNG Generator', repo: 'Puzzle', cat: 'Generators', icon: '🧩', desc: 'Create bright puzzle PNG graphics for print or web.' },
        { name: 'Sudoku Puzzle Generator', repo: 'Sudoku-Puzzle-Generator', cat: 'Generators', icon: '🔢', desc: 'Generate playable and printable Sudoku puzzles.' },
        { name: 'Magic Square Generator', repo: 'magic-square', cat: 'Generators', icon: '🧮', desc: 'Explore Srinivasa Ramanujan\'s 4×4 birthday magic square for any date.' },

        // Developer & Libraries
        { name: 'Royal News Ticker', repo: 'royal-news-ticker', cat: 'Developer', icon: '📰', desc: 'Lightweight jQuery news ticker with marquee, typewriter, slide modes, themes & docs.' },
        { name: 'RoyalAlert', repo: 'RoyalAlert', cat: 'Developer', icon: '🔔', desc: 'Zero-dependency modern Vanilla JS alerts, dialogs, and toast notifications.' },
        { name: 'Web Dev Software List', repo: 'webdevelopmentsoftware', cat: 'Developer', icon: '💻', desc: 'Curated directory of essential web development software & tools.' },

        // Islamic & Knowledge
        { name: 'Royal Noor', repo: 'Royal-Noor', cat: 'Knowledge', icon: '🌙', desc: 'Daily Islamic reminders, duas, and spiritual companion.' },
        { name: 'Islamic History', repo: 'Islamic-History', cat: 'Knowledge', icon: '📜', desc: 'Timeline and articles covering major events in Islamic history.' },
        { name: 'Royal History', repo: 'Royal-History', cat: 'Knowledge', icon: '🕰️', desc: 'Notable historical events that happened on this day.' },
        { name: 'Royal Today', repo: 'Royal-Today', cat: 'Knowledge', icon: '📅', desc: 'Daily overview of date, day highlights, and useful quick facts.' }
    ];

    const wpPlugins = [
        'BD-Cities-for-WooCommerce',
        'Royal-3-Level-States-for-Woocommerce',
        'royal-carrybee',
        'royal-doctors-serial',
        'royal-donation',
        'royal-draft-publisher',
        'Royal-Lead-Manager',
        'royal-personal-finance',
        'royal-recruitpress',
        'royal-smtp',
        'royal-woo2pdf'
    ];

    const categories = ['All', 'CSS & Design', 'SVG & Maps', 'Utilities', 'Generators', 'Developer', 'Knowledge'];
    let activeCat = 'All';

    const grid = document.getElementById('tools-grid');
    const filterBar = document.getElementById('category-filters');
    const searchInput = document.getElementById('search-input');
    const emptyState = document.getElementById('empty-state');
    const toolCount = document.getElementById('tool-count');
    const wpGrid = document.getElementById('wp-grid');

    toolCount.textContent = tools.length;

    // Build category filter pills
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-pill' + (cat === 'All' ? ' is-active' : '');
        const count = cat === 'All' ? tools.length : tools.filter(t => t.cat === cat).length;
        btn.textContent = `${cat} (${count})`;
        btn.addEventListener('click', () => {
            activeCat = cat;
            document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            render();
        });
        filterBar.appendChild(btn);
    });

    function render() {
        const q = searchInput.value.trim().toLowerCase();
        const filtered = tools.filter(t => {
            const matchCat = activeCat === 'All' || t.cat === activeCat;
            const matchQ = !q || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q) || t.repo.toLowerCase().includes(q);
            return matchCat && matchQ;
        });

        grid.innerHTML = '';
        emptyState.hidden = filtered.length > 0;

        filtered.forEach(t => {
            const card = document.createElement('article');
            card.className = 'tool-card';
            card.innerHTML = `
                <div class="card-top">
                    <span class="tool-icon" aria-hidden="true">${t.icon}</span>
                    <span class="cat-badge">${t.cat}</span>
                </div>
                <h3>${t.name}</h3>
                <p>${t.desc}</p>
                <div class="card-actions">
                    <a class="card-btn card-btn-primary" href="${PAGES}/${t.repo}/" target="_blank" rel="noopener noreferrer">Live Demo</a>
                    <a class="card-btn card-btn-secondary" href="${GH}/${t.repo}" target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    searchInput.addEventListener('input', render);

    // Render WordPress plugins
    wpPlugins.forEach(name => {
        const a = document.createElement('a');
        a.className = 'wp-link';
        a.href = `${GH}/${name}`;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.innerHTML = `<strong>${name}</strong><span>&nearr;</span>`;
        wpGrid.appendChild(a);
    });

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

    render();
})();
