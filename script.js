document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic copyright year
    document.getElementById('copyright-year').textContent = new Date().getFullYear();

    // Element selectors
    const mapGrid = document.getElementById('map-grid');
    const highlightsContainer = document.getElementById('highlights-container');
    const highlightPrev = document.getElementById('highlight-prev');
    const highlightNext = document.getElementById('highlight-next');

    const dynamicFilterCheckboxes = document.getElementById('dynamic-filter-checkboxes');

    const sectionsBtn = document.getElementById('sections-toggle-btn');
    const sectionsMenu = document.getElementById('sections-menu');
    const sectionsChevron = document.getElementById('sections-chevron');

    const searchToggleBtn = document.getElementById('search-toggle-btn');
    const floatingSearchBar = document.getElementById('floating-search-bar');
    const closeFloatingSearchBtn = document.getElementById('close-floating-search');
    const searchIcon = document.getElementById('search-btn-icon');
    const mapSearchInput = document.getElementById('map-search-input');
    const clearSearchBtn = document.getElementById('clear-search-btn');

    const filtersBtn = document.getElementById('filters-toggle-btn');
    const filtersMenu = document.getElementById('filters-menu');
    const filtersChevron = document.getElementById('filters-chevron');
    const filtersWrapper = document.getElementById('filters-dropdown-wrapper');
    const clearFiltersBtn = document.getElementById('clear-filters-btn');
    const noResults = document.getElementById('no-results');

    // Language selector elements
    const desktopLangToggleBtn = document.getElementById('desktop-lang-toggle-btn');
    const desktopLangMenu = document.getElementById('desktop-lang-menu');
    const desktopLangChevron = document.getElementById('desktop-lang-chevron');
    const desktopLangCurrent = document.getElementById('desktop-lang-current');
    const desktopLangWrapper = document.getElementById('desktop-lang-wrapper');
    const mobileLangButtons = document.querySelectorAll('.mobile-lang-btn');

    let currentLanguage = 'LV';

    // Function to update all static localized texts
    function updateStaticTexts(lang) {
        // 1. Desktop & Mobile Navigation Links
        const desktopNavLinks = document.querySelectorAll('#desktop-nav a');
        desktopNavLinks.forEach(link => {
            const text = lang === 'EN' ? link.getAttribute('data-en') : link.getAttribute('data-lv');
            if (text) link.textContent = text;
        });

        // Sync Mobile Navigation Links
        desktopNavLinks.forEach((desktopLink) => {
            const index = desktopLink.getAttribute('data-nav-index');
            const matchingMobileLink = document.querySelector(`#mobile-nav a[data-nav-index="${index}"]`);
            if (matchingMobileLink) {
                const mobileTextSpan = matchingMobileLink.querySelector('.nav-text');
                if (mobileTextSpan) {
                    mobileTextSpan.textContent = desktopLink.textContent.trim();
                }
                matchingMobileLink.setAttribute('href', desktopLink.getAttribute('href'));
            }
        });

        // 2. Hero Section
        const heroTitle = document.getElementById('hero-title');
        const heroDesc = document.getElementById('hero-desc');
        if (heroTitle) heroTitle.textContent = lang === 'EN' ? heroTitle.getAttribute('data-en') : heroTitle.getAttribute('data-lv');
        if (heroDesc) heroDesc.textContent = lang === 'EN' ? heroDesc.getAttribute('data-en') : heroDesc.getAttribute('data-lv');

        // 3. Highlights Header
        const highlightsTitle = document.getElementById('highlights-title');
        if (highlightsTitle) highlightsTitle.textContent = lang === 'EN' ? highlightsTitle.getAttribute('data-en') : highlightsTitle.getAttribute('data-lv');

        // 4. Thematic Maps Section Headers
        const mapsTitle = document.getElementById('maps-title');
        const mapsDesc = document.getElementById('maps-desc');
        if (mapsTitle) mapsTitle.textContent = lang === 'EN' ? mapsTitle.getAttribute('data-en') : mapsTitle.getAttribute('data-lv');
        if (mapsDesc) mapsDesc.textContent = lang === 'EN' ? mapsDesc.getAttribute('data-en') : mapsDesc.getAttribute('data-lv');
        
        // 5. Site Navigation Menu Headers
        const siteNavTitle = document.getElementById('site-nav-title');
        if (siteNavTitle) {
            const iconHTML = '<span class="material-icons text-brand-KaraliskiZeltainais">explore</span>';
            const text = lang === 'EN' ? siteNavTitle.getAttribute('data-en') : siteNavTitle.getAttribute('data-lv');
            siteNavTitle.innerHTML = iconHTML + ' ' + text;
        }

        // 6. Map Search
        const MapSearchTitle = document.getElementById('map-search-title');
        if (MapSearchTitle) MapSearchTitle.textContent = lang === 'EN' ? MapSearchTitle.getAttribute('data-en') : MapSearchTitle.getAttribute('data-lv');

        // 7. Accessibility Menu Localized Texts
        const accessMenu = document.getElementById('accessibility-menu');
        if (accessMenu) {
            const translatableElements = accessMenu.querySelectorAll('[data-en], [data-lv]');
            translatableElements.forEach(el => {
                const tText = lang === 'EN' ? el.getAttribute('data-en') : el.getAttribute('data-lv');
                if (tText) el.textContent = tText;
            });
        }

        // 8. Footer Section
        const footerTitle = document.getElementById('footer-title');
        const footerCopy = document.getElementById('footer-copy');
        const footerPrivacyBtn = document.getElementById('footer-privacy-btn');
        const footerCookiesBtn = document.getElementById('footer-cookies-btn');
        if (footerTitle) footerTitle.textContent = lang === 'EN' ? footerTitle.getAttribute('data-en') : footerTitle.getAttribute('data-lv');
        if (footerPrivacyBtn) footerPrivacyBtn.textContent = lang === 'EN' ? footerPrivacyBtn.getAttribute('data-en') : footerPrivacyBtn.getAttribute('data-lv');
        if (footerCookiesBtn) footerCookiesBtn.textContent = lang === 'EN' ? footerCookiesBtn.getAttribute('data-en') : footerCookiesBtn.getAttribute('data-lv');
        if (footerCopy) {
            const year = new Date().getFullYear();
            const textTpl = lang === 'EN' ? footerCopy.getAttribute('data-en') : footerCopy.getAttribute('data-lv');
            footerCopy.innerHTML = textTpl.replace("<span id='copyright-year'></span>", `<span id="copyright-year">${year}</span>`);
        }
    }

    function setLanguage(lang) {
        currentLanguage = lang;
        if (desktopLangCurrent) desktopLangCurrent.textContent = lang;
        
        // Highlight active state in mobile menu
        mobileLangButtons.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('bg-brand-KaraliskiZeltainais', 'text-brand-Balts', 'border-brand-KaraliskiZeltainais');
                btn.classList.remove('bg-brand-Balts', 'text-brand-Melns', 'border-neutral-200');
            } else {
                btn.classList.remove('bg-brand-KaraliskiZeltainais', 'text-brand-Balts', 'border-brand-KaraliskiZeltainais');
                btn.classList.add('bg-brand-Balts', 'text-brand-Melns', 'border-neutral-200');
            }
        });

        // Update static localized texts
        updateStaticTexts(currentLanguage);

        // Re-render dynamic maps, categories, and highlights with the selected language
        if (window.lastLoadedMaps) {
            renderMapCards(window.lastLoadedMaps, currentLanguage);
            renderCategoriesUI(window.lastLoadedMaps, currentLanguage);
        }
        if (window.lastLoadedHighlights) {
            renderHighlights(window.lastLoadedHighlights, currentLanguage);
        }
    }

    desktopLangToggleBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        desktopLangMenu.classList.toggle('hidden');
        desktopLangChevron.classList.toggle('rotate-180');
    });

    document.querySelectorAll('.desktop-lang-option').forEach(option => {
        option.addEventListener('click', (e) => {
            const selectedLang = e.target.getAttribute('data-lang');
            setLanguage(selectedLang);
            desktopLangMenu.classList.add('hidden');
            desktopLangChevron.classList.remove('rotate-180');
        });
    });

    mobileLangButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const selectedLang = e.target.getAttribute('data-lang');
            setLanguage(selectedLang);
            closeSectionsMenu();
        });
    });

    // Initialize default language
    setLanguage('LV');

    // Render highlights slideshow with dynamic language support
    let currentHighlightPage = 0;
    let totalHighlightPages = 1;

    function getCardsPerView() {
        if (window.innerWidth >= 768) return 3; // Desktop max 3
        if (window.innerWidth >= 640) return 2; // Tablet 2
        return 1; // Mobile 1
    }

    function renderHighlights(highlightsData, lang) {
        if (!highlightsContainer) return;
        highlightsContainer.innerHTML = '';
        const paginationContainer = document.getElementById('highlights-pagination');
        if (paginationContainer) paginationContainer.innerHTML = '';

        if (!highlightsData || highlightsData.length === 0) {
            highlightsContainer.innerHTML = '<p class="text-xs text-neutral-400">No highlights available at the moment.</p>';
            return;
        }

        const perView = getCardsPerView();
        totalHighlightPages = Math.ceil(highlightsData.length / perView);

        for (let i = 0; i < totalHighlightPages; i++) {
            const pageContainer = document.createElement('div');
            pageContainer.className = 'flex-shrink-0 w-full flex flex-wrap justify-center items-center gap-6';

            const pageItems = highlightsData.slice(i * perView, (i + 1) * perView);

            pageItems.forEach(item => {
                const slideItem = document.createElement('div');
                slideItem.className = 'w-full sm:w-[calc((100%-24px)/2)] md:w-[calc((100%-48px)/3)] flex flex-col items-center group cursor-pointer';

                const title = lang === 'EN' && item.titleEn ? item.titleEn : item.titleLv;

                slideItem.innerHTML = `
                    <a href="${item.mapUrl}" target="_blank" rel="noopener noreferrer" class="block w-full flex flex-col items-center">
                        <div class="relative aspect-[4/3] w-11/12 sm:w-4/5 md:w-3/4 max-w-[320px] rounded-2xl overflow-hidden mx-auto">
                            <img src="${item.imageUrl}" 
                                 alt="${title}" 
                                 class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                 onerror="this.onerror=null; this.src='https://placehold.co/600x450/ffffff/000000?text=Highlight';">
                            
                            <div class="absolute inset-0 transition-colors duration-300"></div>
                        </div>
                    </a>
                    <div class="mt-2.5 text-center w-full px-1">
                        <h3 class="text-xs text-brand-Melns transition-colors tracking-tight truncate text-center">
                            ${title}
                        </h3>
                    </div>
                `;
                pageContainer.appendChild(slideItem);
            });

            highlightsContainer.appendChild(pageContainer);
        }

        updatePaginationDots();
        scrollToPage(currentHighlightPage);
    }

    function updatePaginationDots() {
        const paginationContainer = document.getElementById('highlights-pagination');
        if (!paginationContainer) return;
        paginationContainer.innerHTML = '';

        for (let i = 0; i < totalHighlightPages; i++) {
            const dot = document.createElement('button');
            dot.className = `h-2 rounded-full transition-all duration-300 ${i === currentHighlightPage ? 'w-6 bg-brand-KaraliskiZeltainais' : 'w-2 bg-neutral-300 hover:bg-neutral-400'}`;
            dot.setAttribute('aria-label', `Page ${i + 1}`);
            dot.addEventListener('click', () => {
                currentHighlightPage = i;
                scrollToPage(currentHighlightPage);
            });
            paginationContainer.appendChild(dot);
        }
    }

    function scrollToPage(pageIndex) {
        if (!highlightsContainer) return;
        const containerWidth = highlightsContainer.clientWidth;
        const scrollTarget = pageIndex * containerWidth;

        highlightsContainer.scrollTo({ left: scrollTarget, behavior: 'smooth' });
        highlightActiveDot(pageIndex);
    }

    function highlightActiveDot(pageIndex) {
        const paginationContainer = document.getElementById('highlights-pagination');
        if (!paginationContainer) return;
        const dots = paginationContainer.children;
        for (let i = 0; i < dots.length; i++) {
            if (i === pageIndex) {
                dots[i].className = 'h-2 w-6 rounded-full bg-brand-KaraliskiZeltainais transition-all duration-300';
            } else {
                dots[i].className = 'h-2 w-2 rounded-full bg-neutral-300 hover:bg-neutral-400 transition-all duration-300';
            }
        }
    }

    // Navigation buttons (with wrapping loop)
    highlightPrev?.addEventListener('click', () => {
        if (totalHighlightPages > 0) {
            if (currentHighlightPage > 0) {
                currentHighlightPage--;
            } else {
                currentHighlightPage = totalHighlightPages - 1; // Wrap to last page
            }
            scrollToPage(currentHighlightPage);
        }
    });

    highlightNext?.addEventListener('click', () => {
        if (totalHighlightPages > 0) {
            if (currentHighlightPage < totalHighlightPages - 1) {
                currentHighlightPage++;
            } else {
                currentHighlightPage = 0; // Wrap to first page
            }
            scrollToPage(currentHighlightPage);
        }
    });

    // Track user scroll behavior
    let scrollTimeout;
    highlightsContainer?.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            const containerWidth = highlightsContainer.clientWidth;
            if (containerWidth > 0) {
                const newPage = Math.round(highlightsContainer.scrollLeft / containerWidth);
                if (newPage !== currentHighlightPage && newPage >= 0 && newPage < totalHighlightPages) {
                    currentHighlightPage = newPage;
                    highlightActiveDot(currentHighlightPage);
                }
            }
        }, 50);
    });

    // Handle responsive recalculations
    window.addEventListener('resize', () => {
        const highlightsDataWindow = window.lastLoadedHighlights || [];
        if (highlightsDataWindow.length > 0) {
            if (currentHighlightPage >= Math.ceil(highlightsDataWindow.length / getCardsPerView())) {
                currentHighlightPage = 0;
            }
            renderHighlights(highlightsDataWindow, currentLanguage);
        }
    });

    // 1. Render map cards dynamically with language support
    function renderMapCards(data, lang) {
        if (!mapGrid) return;
        mapGrid.innerHTML = '';
        data.forEach(item => {
            const card = document.createElement('div');
            card.className = 'map-card group w-full sm:w-[calc((100%-32px)/2)] md:w-[calc((100%-64px)/3)] lg:w-[calc((100%-96px)/4)]';
            card.setAttribute('data-category', item.category);

            const title = lang === 'EN' && item.titleEn ? item.titleEn : item.titleLv;
            const description = lang === 'EN' && item.descriptionEn ? item.descriptionEn : item.descriptionLv;
            const categoryLabel = lang === 'EN' && item.categoryLabelEn ? item.categoryLabelEn : item.categoryLabelLv;

            card.innerHTML = `
                <a href="${item.mapUrl}" target="_blank" rel="noopener noreferrer" class="block">
                    <div class="relative aspect-square w-full rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300">
                        <img src="${item.imageUrl}" 
                             alt="${title}" 
                             class="w-full h-full object-cover transition-transform duration-300"
                             onerror="this.onerror=null; this.src='https://placehold.co/600x600/ffffff/000000?text=${encodeURIComponent(categoryLabel)}';">
                        
                        <div class="absolute inset-0 transition-colors duration-150"></div>
                    </div>
                </a>
                <div class="mt-3.5 text-center">
                    <h3 class="text-m font-extrabold text-brand-Melns transition-colors tracking-tight map-title">
                        ${title}
                    </h3>
                    ${description ? `<p class="hidden map-desc">${description}</p>` : ''}
                </div>
            `;
            mapGrid.appendChild(card);
        });
    }

    // 2. Render filters dynamically with language support
    function renderCategoriesUI(data, lang) {
        if (!dynamicFilterCheckboxes) return;
        const categoriesMap = new Map();
        data.forEach(item => {
            if (!categoriesMap.has(item.category)) {
                const label = lang === 'EN' && item.categoryLabelEn ? item.categoryLabelEn : item.categoryLabelLv;
                categoriesMap.set(item.category, label);
            }
        });

        dynamicFilterCheckboxes.innerHTML = '';

        categoriesMap.forEach((label, key) => {
            const labelElem = document.createElement('label');
            labelElem.className = 'flex items-center gap-3 cursor-pointer p-1.5 rounded-lg hover:bg-neutral-100 transition-colors';
            labelElem.innerHTML = `
                <input type="checkbox" value="${key}" class="filter-checkbox h-4 w-4 text-brand-KaraliskiZeltainais border-2 border-black rounded focus:ring-brand-KaraliskiZeltainais accent-brand-KaraliskiZeltainais cursor-pointer">
                <span class="text-xs font-bold text-brand-Melns tracking-wider">${label}</span>
            `;
            dynamicFilterCheckboxes.appendChild(labelElem);
        });
    }

    // 3. Fetch JSON data
    const jsonFileUrl = './maps.json'; 

    fetch(jsonFileUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(jsonData => {
            const mapsData = Array.isArray(jsonData) ? jsonData : jsonData.maps;
            const highlightsData = Array.isArray(jsonData) ? [] : jsonData.highlights;

            window.lastLoadedMaps = mapsData;
            window.lastLoadedHighlights = highlightsData;

            renderMapCards(mapsData, currentLanguage);
            renderCategoriesUI(mapsData, currentLanguage);
            renderHighlights(highlightsData, currentLanguage);
        })
        .catch(error => {
            console.error('Error loading map data JSON:', error);
            if (mapGrid) {
                mapGrid.innerHTML = '<p class="text-red-600 font-bold text-center col-span-full">Failed to load map cards configuration.</p>';
            }
        });

    // Search bar logic
    function openSearch() {
        floatingSearchBar.classList.remove('-translate-x-96', 'opacity-0', 'pointer-events-none');
        floatingSearchBar.classList.add('translate-x-0', 'opacity-100', 'pointer-events-auto');
        
        searchIcon.textContent = 'close';
        searchToggleBtn.classList.add('');
        setTimeout(() => mapSearchInput.focus(), 300);
    }

    function closeSearch() {
        floatingSearchBar.classList.remove('translate-x-0', 'opacity-100', 'pointer-events-auto');
        floatingSearchBar.classList.add('-translate-x-96', 'opacity-0', 'pointer-events-none');
        
        searchIcon.textContent = 'search';
        searchToggleBtn.classList.remove('bg-brand-LVSarkans');

        if (mapSearchInput.value !== '') {
            mapSearchInput.value = '';
            clearSearchBtn.classList.add('hidden');
            applyFiltersAndSearch();
        }
    }

    const sectionsMenuPanel = document.getElementById('sections-menu-panel');

    function closeSectionsMenu() {
        sectionsMenu?.classList.add('pointer-events-none');
        sectionsMenuPanel?.classList.add('-translate-y-full', 'opacity-0');
        sectionsChevron?.classList.remove('rotate-180');
    }

    function openSectionsMenu() {
        sectionsMenu?.classList.remove('pointer-events-none');
        sectionsMenuPanel?.classList.remove('-translate-y-full', 'opacity-0');
        sectionsChevron?.classList.add('rotate-180');
    }

    searchToggleBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        closeSectionsMenu();
        
        const isOpen = floatingSearchBar.classList.contains('opacity-100');
        if (!isOpen) {
            openSearch();
        } else {
            closeSearch();
        }
    });

    closeFloatingSearchBtn?.addEventListener('click', closeSearch);

    mapSearchInput?.addEventListener('input', () => {
        if (mapSearchInput.value.trim() !== '') {
            clearSearchBtn.classList.remove('hidden');
        } else {
            clearSearchBtn.classList.add('hidden');
        }
        applyFiltersAndSearch();
    });

    clearSearchBtn?.addEventListener('click', () => {
        mapSearchInput.value = '';
        clearSearchBtn.classList.add('hidden');
        applyFiltersAndSearch();
        mapSearchInput.focus();
    });

    // Sections menu logic
    sectionsBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        const isClosed = sectionsMenuPanel?.classList.contains('-translate-y-full');
        if (isClosed) {
            openSectionsMenu();
        } else {
            closeSectionsMenu();
        }
    });

    document.addEventListener('click', (e) => {
        if (!sectionsMenu?.contains(e.target) && !sectionsBtn?.contains(e.target)) {
            closeSectionsMenu();
        }
        if (!desktopLangWrapper?.contains(e.target)) {
            desktopLangMenu?.classList.add('hidden');
            desktopLangChevron?.classList.remove('rotate-180');
        }
        if (!filtersWrapper?.contains(e.target)) {
            filtersMenu?.classList.add('hidden');
            filtersChevron?.classList.remove('rotate-180');
        }
        const accessContainer = document.getElementById('accessibility-container');
        const accessMenu = document.getElementById('accessibility-menu');
        if (accessContainer && !accessContainer.contains(e.target)) {
            accessMenu.classList.add('hidden');
        }
    });

    // Close overlay on clicking mobile links
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            closeSectionsMenu();
        });
    });

    // Filters drop-down logic
    filtersBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = filtersMenu.classList.contains('hidden');
        if (isHidden) {
            filtersMenu.classList.remove('hidden');
            filtersChevron.classList.add('rotate-180');
        } else {
            filtersMenu.classList.add('hidden');
            filtersChevron.classList.remove('rotate-180');
        }
    });

    // Combined filtering & search
    function applyFiltersAndSearch() {
        const selectedCategories = Array.from(document.querySelectorAll('.filter-checkbox'))
            .filter(cb => cb.checked)
            .map(cb => cb.value);

        const searchQuery = mapSearchInput?.value.toLowerCase().trim() || '';
        const mapCards = document.querySelectorAll('.map-card');

        let visibleCount = 0;

        mapCards.forEach(card => {
            const cardCat = card.getAttribute('data-category');
            const titleText = card.querySelector('.map-title')?.textContent.toLowerCase() || '';
            const descText = card.querySelector('.map-desc')?.textContent.toLowerCase() || '';

            const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(cardCat);
            const matchesSearch = searchQuery === '' || titleText.includes(searchQuery) || descText.includes(searchQuery);

            if (matchesCategory && matchesSearch) {
                card.classList.remove('hidden');
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        if (visibleCount === 0) {
            noResults?.classList.remove('hidden');
        } else {
            noResults?.classList.add('hidden');
        }
    }

    dynamicFilterCheckboxes?.addEventListener('change', (e) => {
        if (e.target.classList.contains('filter-checkbox')) {
            applyFiltersAndSearch();
        }
    });

    clearFiltersBtn?.addEventListener('click', () => {
        document.querySelectorAll('.filter-checkbox').forEach(cb => cb.checked = false);
        applyFiltersAndSearch();
    });

    // --- ACCESSIBILITY WIDGET LOGIC ---
    const accessToggleBtn = document.getElementById('accessibility-toggle-btn');
    const accessibilityMenu = document.getElementById('accessibility-menu');

    accessToggleBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        accessibilityMenu.classList.toggle('hidden');
    });

    let textScaleLevel = 0; // 0: default, 1: large, 2: extra large

    function updateTextScale() {
        document.body.classList.remove('access-text-lg', 'access-text-xl');
        if (textScaleLevel === 1) {
            document.body.classList.add('access-text-lg');
        } else if (textScaleLevel === 2) {
            document.body.classList.add('access-text-xl');
        }
    }

    document.getElementById('access-larger')?.addEventListener('click', () => {
        if (textScaleLevel < 2) {
            textScaleLevel++;
            updateTextScale();
        }
    });

    document.getElementById('access-smaller')?.addEventListener('click', () => {
        if (textScaleLevel > 0) {
            textScaleLevel--;
            updateTextScale();
        }
    });

    function setExclusiveVisualMode(mode) {
        const isGrayscaleActive = document.body.classList.contains('access-melnbalts');
        const isHighContrastActive = document.body.classList.contains('access-high-contrast');
        const isNegContrastActive = document.body.classList.contains('access-neg-contrast');

        // Clear all mutually exclusive modes from the body
        document.body.classList.remove('access-melnbalts', 'access-high-contrast', 'access-neg-contrast');

        if (mode === 'grayscale' && !isGrayscaleActive) {
            document.body.classList.add('access-melnbalts');
        } else if (mode === 'contrast' && !isHighContrastActive) {
            document.body.classList.add('access-high-contrast');
        } else if (mode === 'neg-contrast' && !isNegContrastActive) {
            document.body.classList.add('access-neg-contrast');
        }
    }

    document.getElementById('access-grayscale')?.addEventListener('click', (e) => {
        e.preventDefault();
        setExclusiveVisualMode('grayscale');
    });

    document.getElementById('access-contrast')?.addEventListener('click', () => {
        setExclusiveVisualMode('contrast');
    });

    document.getElementById('access-neg-contrast')?.addEventListener('click', () => {
        setExclusiveVisualMode('neg-contrast');
    });

    document.getElementById('access-underline')?.addEventListener('click', () => {
        document.body.classList.toggle('access-underline-links');
    });

    document.getElementById('access-bold')?.addEventListener('click', () => {
        document.body.classList.toggle('access-bold-text');
    });

    document.getElementById('access-reset')?.addEventListener('click', () => {
        textScaleLevel = 0;
        document.body.classList.remove(
            'access-text-lg', 'access-text-xl', 
            'access-melnbalts', 'access-high-contrast', 'access-neg-contrast', 
            'access-underline-links', 'access-bold-text'
        );
        accessibilityMenu?.classList.add('hidden');
    });
});
