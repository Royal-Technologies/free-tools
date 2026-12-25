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

    // Embed snippet & Copy button
    const embedCodeEl = document.getElementById('embed-code');
    const copyEmbedBtn = document.getElementById('copy-embed-btn');
    const embedSnippet = `<div class="rt-ft" id="rt-free-tools">
  <style>
    .rt-ft{--b:#e2e8f0;--s:#fff;--sf:#f1f5f9;--t:#0f172a;--m:#64748b;--p:#1d4ed8;--p2:#4f46e5;--ps:#eff6ff;font-family:inherit;color:var(--t);max-width:1180px;margin:0 auto;padding:16px 0 36px}
    .rt-ft *,.rt-ft *::before,.rt-ft *::after{box-sizing:border-box}
    .rt-ft-head{text-align:center;margin-bottom:20px}
    .rt-ft-badge{display:inline-block;padding:5px 14px;border-radius:999px;background:var(--ps);color:var(--p);font-size:12px;font-weight:700;margin-bottom:12px}
    .rt-ft-search{width:100%;max-width:520px;padding:12px 16px;border-radius:12px;border:1px solid var(--b);background:var(--s);color:var(--t);font-size:15px;outline:none}
    .rt-ft-search:focus{border-color:var(--p)}
    .rt-ft-stats{font-size:13px;color:var(--m);margin-top:10px}
    .rt-ft-filters{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:18px 0 22px}
    .rt-ft-pill{padding:7px 14px;border-radius:999px;border:1px solid var(--b);background:var(--s);color:var(--m);font-size:13px;font-weight:600;cursor:pointer}
    .rt-ft-pill.is-active{background:linear-gradient(135deg,var(--p),var(--p2));border-color:transparent;color:#fff}
    .rt-ft-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
    @media(max-width:960px){.rt-ft-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:620px){.rt-ft-grid{grid-template-columns:1fr}}
    .rt-ft-card{background:var(--s);border:1px solid var(--b);border-radius:14px;padding:18px;display:flex;flex-direction:column}
    .rt-ft-card:hover{border-color:var(--p)}
    .rt-ft-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
    .rt-ft-icon{width:36px;height:36px;border-radius:9px;background:var(--ps);display:inline-flex;align-items:center;justify-content:center;font-size:18px}
    .rt-ft-cat{font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;background:var(--sf);color:var(--m)}
    .rt-ft-card h3{font-size:16px;font-weight:700;margin:0 0 6px;color:var(--t)}
    .rt-ft-card p{font-size:13px;color:var(--m);flex:1;margin:0 0 14px;line-height:1.5}
    .rt-ft-act{display:flex;gap:8px}
    .rt-ft-btn{flex:1;text-align:center;padding:8px 10px;border-radius:8px;font-size:13px;font-weight:600;text-decoration:none}
    .rt-ft-pri{background:linear-gradient(135deg,var(--p),var(--p2));color:#fff}
    .rt-ft-sec{background:var(--sf);color:var(--t);border:1px solid var(--b)}
    .rt-ft-wp{margin-top:36px}
    .rt-ft-wp h2{text-align:center;font-size:20px;margin:0 0 16px}
    .rt-ft-wp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}
    .rt-ft-wp-link{display:flex;align-items:center;justify-content:space-between;padding:11px 14px;background:var(--s);border:1px solid var(--b);border-radius:10px;color:var(--t);text-decoration:none;font-size:13px;font-weight:600}
    .rt-ft-wp-link:hover{border-color:var(--p)}
    .rt-ft-empty{text-align:center;color:var(--m);padding:24px 12px}
  </style>
  <div class="rt-ft-head">
    <span class="rt-ft-badge">100% Free &bull; Client-Side &bull; Open Source</span><br>
    <input type="search" class="rt-ft-search" id="rt-ft-search" placeholder="Search tools by name, category, or keyword..." aria-label="Search free tools">
    <div class="rt-ft-stats" id="rt-ft-stats">Loading tools...</div>
  </div>
  <div class="rt-ft-filters" id="rt-ft-filters"></div>
  <div class="rt-ft-grid" id="rt-ft-grid"></div>
  <p class="rt-ft-empty" id="rt-ft-empty" hidden>No tools match your search.</p>
  <div class="rt-ft-wp">
    <h2>Open-Source WordPress Plugins</h2>
    <div class="rt-ft-wp-grid" id="rt-ft-wp-grid"></div>
  </div>
  <script>
  (function(){
    var URL='https://royal-technologies.github.io/free-tools/tools.json';
    var g=document.getElementById('rt-ft-grid'),f=document.getElementById('rt-ft-filters'),q=document.getElementById('rt-ft-search'),e=document.getElementById('rt-ft-empty'),st=document.getElementById('rt-ft-stats'),wg=document.getElementById('rt-ft-wp-grid');
    var tools=[],pb='https://royal-technologies.github.io',gb='https://github.com/Royal-Technologies',ac='All';
    var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
    function r(){
      var v=q.value.trim().toLowerCase();
      var l=tools.filter(function(t){return(ac==='All'||t.cat===ac)&&(!v||t.name.toLowerCase().indexOf(v)>-1||t.desc.toLowerCase().indexOf(v)>-1||t.cat.toLowerCase().indexOf(v)>-1||t.repo.toLowerCase().indexOf(v)>-1);});
      g.innerHTML=l.map(function(t){return'<article class="rt-ft-card"><div class="rt-ft-top"><span class="rt-ft-icon">'+esc(t.icon)+'</span><span class="rt-ft-cat">'+esc(t.cat)+'</span></div><h3>'+esc(t.name)+'</h3><p>'+esc(t.desc)+'</p><div class="rt-ft-act"><a class="rt-ft-btn rt-ft-pri" href="'+esc(pb)+'/'+esc(t.repo)+'/" target="_blank" rel="noopener noreferrer">Live Demo</a><a class="rt-ft-btn rt-ft-sec" href="'+esc(gb)+'/'+esc(t.repo)+'" target="_blank" rel="noopener noreferrer">GitHub</a></div></article>';}).join('');
      e.hidden=l.length>0;
    }
    fetch(URL).then(function(x){if(!x.ok)throw x;return x.json();}).then(function(d){
      pb=d.pagesBase||pb;gb=d.githubBase||gb;tools=d.tools||[];var wp=d.wpPlugins||[],cats=d.categories||['All'];
      st.innerHTML='<strong>'+tools.length+'</strong> Web Tools &bull; <strong>'+wp.length+'</strong> Free WP Plugins &bull; Powered by <a href="https://www.royaltechbd.com/" target="_blank" rel="noopener noreferrer">Royal Technologies</a>';
      f.innerHTML='';cats.forEach(function(c){var b=document.createElement('button');b.type='button';b.className='rt-ft-pill'+(c==='All'?' is-active':'');var n=c==='All'?tools.length:tools.filter(function(t){return t.cat===c;}).length;b.textContent=c+' ('+n+')';b.onclick=function(){ac=c;f.querySelectorAll('.rt-ft-pill').forEach(function(x){x.classList.remove('is-active');});b.classList.add('is-active');r();};f.appendChild(b);});
      wg.innerHTML=wp.map(function(n){return'<a class="rt-ft-wp-link" href="'+esc(gb)+'/'+esc(n)+'" target="_blank" rel="noopener noreferrer"><span>'+esc(n)+'</span><span>&nearr;</span></a>';}).join('');
      r();
    }).catch(function(){st.textContent='Could not load tools list.';});
    q.addEventListener('input',r);
  })();
  <\/script>
</div>`;

    if (embedCodeEl) {
        embedCodeEl.textContent = embedSnippet;
    }
    if (copyEmbedBtn) {
        copyEmbedBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(embedSnippet).then(() => {
                const orig = copyEmbedBtn.textContent;
                copyEmbedBtn.textContent = 'Copied!';
                setTimeout(() => { copyEmbedBtn.textContent = orig; }, 1800);
            });
        });
    }

    loadData();
})();
