document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('namaz-container');
    const langSelect = document.getElementById('lang-select');
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const navBtns = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');

    // --- Tab Navigation Logic ---
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active state from all buttons
            navBtns.forEach(b => {
                b.classList.remove('active', 'text-emerald-600', 'dark:text-emerald-400', 'border-b-2', 'border-emerald-500');
                b.classList.add('text-slate-500', 'dark:text-slate-400');
            });
            
            // Add active state to clicked button
            btn.classList.add('active', 'text-emerald-600', 'dark:text-emerald-400', 'border-b-2', 'border-emerald-500');
            btn.classList.remove('text-slate-500', 'dark:text-slate-400');

            // Hide all sections, show target
            const targetId = btn.getAttribute('data-target');
            sections.forEach(sec => {
                if (sec.id === targetId) {
                    sec.classList.remove('hidden');
                    sec.classList.add('block');
                } else {
                    sec.classList.add('hidden');
                    sec.classList.remove('block');
                }
            });
        });
    });

    // --- Render Cards Logic ---
    function renderCards(language) {
        container.innerHTML = ''; 

        namazData.forEach(item => {
            const card = document.createElement('div');
            card.className = 'glass-card rounded-xl p-6 md:p-8 transition-all duration-300 hover:-translate-y-1';

            // Now using an <a> tag for the reference so it acts as a hyperlink
            card.innerHTML = `
                <div class="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
                    <h2 class="text-xl font-semibold text-emerald-600 dark:text-emerald-400">${item.title}</h2>
                    <a href="${item.referenceLink}" target="_blank" rel="noopener noreferrer" 
                       class="text-xs font-medium px-3 py-1 bg-slate-100 dark:bg-purple-900/40 text-slate-600 dark:text-purple-200 border border-slate-200 dark:border-purple-800/50 rounded-full hover:bg-emerald-100 dark:hover:bg-emerald-900/40 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">
                        ${item.reference} ↗
                    </a>
                </div>
                
                <div class="mb-6 text-right">
                    <p class="arabic-text text-3xl md:text-4xl text-slate-900 dark:text-white leading-relaxed" dir="rtl">
                        ${item.arabic}
                    </p>
                </div>

                <div class="space-y-4 border-t border-slate-200 dark:border-purple-800/50 pt-4">
                    <div>
                        <p class="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Transliteration</p>
                        <p class="text-sm md:text-base font-medium italic text-slate-700 dark:text-slate-300">
                            "${item.transliteration}"
                        </p>
                    </div>
                    
                    <div>
                        <p class="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Translation</p>
                        <p class="text-sm md:text-base text-slate-800 dark:text-slate-200">
                            ${item.translations[language]}
                        </p>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    }

    // --- Local Storage Initialization ---

    // 1. Language Preference
    const savedLang = localStorage.getItem('namaz_lang') || 'english';
    langSelect.value = savedLang;
    renderCards(savedLang);

    // 2. Theme Preference
    const updateThemeIcon = (isDark) => {
        const icon = document.getElementById('theme-icon');
        if (isDark) {
            icon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>`;
        } else {
            icon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>`;
        }
    };

    const savedTheme = localStorage.getItem('namaz_theme');
    // Apply saved theme, or fallback to system preference if none is saved
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlElement.classList.add('dark');
        updateThemeIcon(true);
    } else {
        htmlElement.classList.remove('dark');
        updateThemeIcon(false);
    }

    // --- Event Listeners ---

    // Handle Language Change
    langSelect.addEventListener('change', (e) => {
        const selectedLang = e.target.value;
        renderCards(selectedLang);
        localStorage.setItem('namaz_lang', selectedLang); // Save to Local Storage
    });

    // Handle Theme Toggle
    themeToggle.addEventListener('click', () => {
        htmlElement.classList.toggle('dark');
        const isDark = htmlElement.classList.contains('dark');
        
        updateThemeIcon(isDark);
        localStorage.setItem('namaz_theme', isDark ? 'dark' : 'light'); // Save to Local Storage
    });
});