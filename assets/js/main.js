/**
 * Portfolio Motion & Interaction Engine — John Senen Estrella
 *
 * Modules:
 * 0. Editorial Opening Sequence (Shared-Element Monogram Dock & Hero Unmask)
 * 1. Theme Switcher (Dark Obsidian Carbon / Light Paper)
 * 2. Scroll-Linked Reading Progress Hairline
 * 3. Guided Anchor Scrolling + Arrival Highlights + Nav/Dock Gliding Pills
 * 4. Frosted Liquid-Glass Mobile Navigation Drawer
 * 5. Unhurried One-Way Scroll Reveals (Set-Persisted)
 * 6. Kinetic Swiss Hero Index + Live Spec Stage
 * 7. Scalable Filter Toolbar (Slot-Machine Dropdown + 5-Step FLIP Grid)
 * 8. "Title as Main Character" Fullscreen Case-Study Reader + Gliding Tabs
 * 9. Zero-Overlap 4-Node Academic Curriculum Stepper
 * 10. Hover/Click Kinetic Mini-Demos (Tenant Guard + FLIP Priority Sort)
 * 11. Shared-Element Command Palette (Ctrl+K / Cmd+K)
 * 12. Accessible Resume Modal (Focus Trap + Trigger Restore)
 * 13. Focused Pointer-Tracking Card Spotlights
 * 14. Direct Email Inline Copy with Local Proximity Feedback
 * 15. Contact Form Inline Validation + Two-Beat Before -> After Confirmation
 */

const REDUCED_MOTION_QUERY = window.matchMedia('(prefers-reduced-motion: reduce)');
const isReducedMotion = () => REDUCED_MOTION_QUERY.matches;

document.addEventListener('DOMContentLoaded', () => {
    initOpeningSequence();
    initTheme();
    initReadingProgress();
    initGuidedNavigation();
    initMobileDrawer();
    initScrollReveals();
    initHeroSwissIndex();
    initWorkFiltersAndFlip();
    initCaseStudyReader();
    initCurriculumStepper();
    initKineticMiniDemos();
    initCommandPalette();
    initResumeModal();
    initPointerSpotlights();
    initEmailCopyProximity();
    initContactFormFlow();
});

/* ==========================================================================
   0. Editorial Opening Sequence (Shared-Element Brand Dock & Page Assembly)
   ========================================================================== */
function initOpeningSequence() {
    const root = document.documentElement;
    const curtain = document.getElementById('introCurtain');
    const emblemDock = document.getElementById('introEmblemDock');
    const wordmarkDock = document.getElementById('introWordmarkDock');
    const roleLine = document.getElementById('introRoleLine');
    const skipBtn = document.getElementById('introSkipBtn');
    const headerEmblem = document.getElementById('headerBrandEmblem');
    const headerWordmark = document.getElementById('headerBrandWordmark');

    const pendingTimers = new Set();
    let runId = 0;

    function schedule(fn, ms) {
        const id = setTimeout(() => {
            pendingTimers.delete(id);
            fn();
        }, ms);
        pendingTimers.add(id);
        return id;
    }

    function clearAllTimers() {
        pendingTimers.forEach(id => clearTimeout(id));
        pendingTimers.clear();
    }

    function wait(ms) {
        return new Promise(resolve => schedule(resolve, ms));
    }

    function markIntroSeen() {
        try {
            sessionStorage.setItem('portfolio-intro-seen', '1');
        } catch (_) {}
    }

    function resetDockEl(el) {
        if (!el) return;
        el.style.transition = '';
        el.style.transform = '';
        el.style.opacity = '';
    }

    function resetCurtainInlineState() {
        resetDockEl(emblemDock);
        resetDockEl(wordmarkDock);
        if (roleLine) roleLine.classList.remove('is-exiting');
        if (curtain) curtain.classList.remove('is-replay-entering', 'is-replay-visible', 'is-resetting');
        if (headerEmblem) headerEmblem.classList.remove('is-docking-target');
        if (headerWordmark) headerWordmark.classList.remove('is-docking-target');
    }

    function finishImmediately() {
        runId++;
        clearAllTimers();
        resetCurtainInlineState();
        markIntroSeen();
        root.setAttribute('data-intro', 'done');
        root.setAttribute('data-hero-unmask', 'done');
        window.syncNavIndicators?.(false);
    }

    function runHeroUnmaskOnly() {
        const currentRun = ++runId;
        clearAllTimers();
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                if (currentRun !== runId) return;
                root.setAttribute('data-hero-unmask', 'active');
                schedule(() => {
                    if (currentRun !== runId) return;
                    root.setAttribute('data-hero-unmask', 'done');
                    window.syncNavIndicators?.(false);
                }, 1680);
            });
        });
    }

    function computeFlipDock(sourceEl, targetEl) {
        if (!sourceEl || !targetEl) return null;
        const startRect = sourceEl.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();
        if (startRect.width <= 0 || targetRect.width <= 0 || targetRect.height <= 0) return null;
        return {
            dx: (targetRect.left + targetRect.width / 2) - (startRect.left + startRect.width / 2),
            dy: (targetRect.top + targetRect.height / 2) - (startRect.top + startRect.height / 2),
            scale: targetRect.width / startRect.width
        };
    }

    function assembleIntoPage(currentRun) {
        if (currentRun !== runId) return;

        if (roleLine) roleLine.classList.add('is-exiting');

        // Measure both emblem and wordmark BEFORE transitioning so both glide into the real navbar lockup
        const emblemVector = computeFlipDock(emblemDock, headerEmblem);
        const wordmarkVector = computeFlipDock(wordmarkDock, headerWordmark);

        if (emblemVector && headerEmblem) {
            headerEmblem.classList.add('is-docking-target');
        }
        if (wordmarkVector && headerWordmark) {
            headerWordmark.classList.add('is-docking-target');
        }

        // Switch wordmark off its reveal keyframe and anchor at neutral (0, 0) before applying FLIP glide
        root.setAttribute('data-intro', 'assembling');
        if (wordmarkDock) {
            wordmarkDock.style.transition = 'none';
            wordmarkDock.style.transform = 'translate3d(0, 0, 0) scale(1)';
            void wordmarkDock.offsetWidth;
        }

        if (emblemVector && emblemDock) {
            emblemDock.style.transition = 'transform 1120ms cubic-bezier(0.22, 1, 0.36, 1)';
            emblemDock.style.transform = `translate3d(${emblemVector.dx.toFixed(2)}px, ${emblemVector.dy.toFixed(2)}px, 0) scale(${emblemVector.scale.toFixed(4)})`;
        }

        if (wordmarkVector && wordmarkDock) {
            wordmarkDock.style.transition = 'transform 1150ms cubic-bezier(0.22, 1, 0.36, 1) 50ms';
            wordmarkDock.style.transform = `translate3d(${wordmarkVector.dx.toFixed(2)}px, ${wordmarkVector.dy.toFixed(2)}px, 0) scale(${wordmarkVector.scale.toFixed(4)})`;
        }

        // Assemble header chrome, converging hero columns & Swiss index directly as the blueprint clears
        schedule(() => {
            if (currentRun !== runId) return;
            root.setAttribute('data-hero-unmask', 'active');
        }, 200);

        // Seamless pixel-exact handoff of both logo & wordmark into the real sticky header
        schedule(() => {
            if (currentRun !== runId) return;
            if (headerEmblem) headerEmblem.classList.remove('is-docking-target');
            if (headerWordmark) headerWordmark.classList.remove('is-docking-target');
            if (emblemDock) emblemDock.style.opacity = '0';
            if (wordmarkDock) wordmarkDock.style.opacity = '0';
            root.setAttribute('data-intro', 'done');
            resetCurtainInlineState();
            window.syncNavIndicators?.(false);
        }, 1220);

        // Clear temporary assembly overrides once all staggered sections have settled
        schedule(() => {
            if (currentRun !== runId) return;
            root.setAttribute('data-hero-unmask', 'done');
            window.syncNavIndicators?.(false);
        }, 1960);
    }

    function runOpeningAssembly({ isReplay = false } = {}) {
        if (!curtain || !emblemDock || isReducedMotion()) {
            finishImmediately();
            if (isReplay) window.smoothGlideTo?.('#overview');
            return;
        }

        const currentRun = ++runId;
        clearAllTimers();
        resetCurtainInlineState();
        markIntroSeen();

        const startTraceAndAssemble = () => {
            if (currentRun !== runId) return;
            const fontsGate = document.fonts?.ready
                ? Promise.race([document.fonts.ready.catch(() => {}), wait(1360)])
                : Promise.resolve();
            Promise.all([wait(1420), fontsGate]).then(() => assembleIntoPage(currentRun));
        };

        if (isReplay) {
            // Softly dissolve blueprint canvas over current view before resetting scroll to top
            curtain.classList.add('is-resetting', 'is-replay-entering');
            root.setAttribute('data-intro', 'pending');
            requestAnimationFrame(() => {
                if (currentRun !== runId) return;
                curtain.classList.add('is-replay-visible');
            });

            schedule(() => {
                if (currentRun !== runId) return;
                window.scrollTo({ top: 0, behavior: 'auto' });
                root.setAttribute('data-hero-unmask', 'pending');
                curtain.classList.remove('is-replay-entering', 'is-replay-visible');
                void curtain.offsetWidth;
                curtain.classList.remove('is-resetting');
                startTraceAndAssemble();
            }, 310);
        } else {
            root.setAttribute('data-intro', 'pending');
            root.setAttribute('data-hero-unmask', 'pending');
            startTraceAndAssemble();
        }
    }

    window.replayOpeningSequence = () => runOpeningAssembly({ isReplay: true });

    if (skipBtn) {
        skipBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            finishImmediately();
        });
    }

    if (curtain) {
        curtain.addEventListener('click', () => {
            if (root.getAttribute('data-intro') === 'pending') {
                finishImmediately();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && root.getAttribute('data-intro') === 'pending') {
            finishImmediately();
        }
    });

    if (isReducedMotion()) {
        finishImmediately();
        return;
    }

    const introState = root.getAttribute('data-intro');
    const heroUnmaskState = root.getAttribute('data-hero-unmask');

    if (introState === 'pending') {
        runOpeningAssembly({ isReplay: false });
    } else if (heroUnmaskState === 'pending') {
        runHeroUnmaskOnly();
    }
}

/* ==========================================================================
   1. Theme Switcher (<meta name="color-scheme"> + data-theme + cross-tab sync)
   ========================================================================== */
function initTheme() {
    const themeBtn = document.getElementById('themeToggleBtn');
    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');

    function applyThemeState(theme, animate = false) {
        const nextScheme = theme === 'light' ? 'light' : 'dark';
        if (animate && !isReducedMotion()) {
            document.documentElement.classList.add('theme-transitioning');
            document.documentElement.setAttribute('data-theme', nextScheme);
            if (colorSchemeMeta) colorSchemeMeta.content = nextScheme;
            setTimeout(() => document.documentElement.classList.remove('theme-transitioning'), 380);
        } else {
            document.documentElement.setAttribute('data-theme', nextScheme);
            if (colorSchemeMeta) colorSchemeMeta.content = nextScheme;
        }
    }

    function setTheme(theme, animate = false) {
        applyThemeState(theme, animate);
        try {
            localStorage.setItem('portfolio-theme', theme);
        } catch (_) {}
    }

    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        setTheme(current === 'light' ? 'dark' : 'light', true);
    }

    window.addEventListener('storage', (e) => {
        if (e.key === 'portfolio-theme' && (e.newValue === 'light' || e.newValue === 'dark')) {
            applyThemeState(e.newValue, false);
        }
    });

    window.togglePortfolioTheme = toggleTheme;
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
}

/* ==========================================================================
   2. Scroll-Linked Reading Progress Hairline (CSS Scroll-Driven Native + JS Fallback)
   ========================================================================== */
function initReadingProgress() {
    const fill = document.getElementById('readingProgressFill');
    if (!fill) return;

    // Native compositor-thread CSS scroll-driven animation handles progress when supported
    if (window.CSS?.supports?.('animation-timeline', 'scroll()') && !isReducedMotion()) {
        return;
    }

    let ticking = false;
    function update() {
        const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
        fill.style.transform = `scaleX(${ratio.toFixed(4)})`;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }, { passive: true });

    window.addEventListener('resize', update, { passive: true });
    update();
}

/* ==========================================================================
   3. Guided Anchor Scrolling, Arrival Highlights & Gliding Active Indicators
   ========================================================================== */
function initGuidedNavigation() {
    const header = document.getElementById('siteHeader');
    const navLinks = Array.from(document.querySelectorAll('.header-nav-link[data-nav]'));
    const navUnderline = document.getElementById('headerNavUnderline');
    const mobileItems = Array.from(document.querySelectorAll('.mobile-nav-item[data-nav]'));
    const mobilePill = document.getElementById('mobileGlassIndicator');
    const drawerLinks = Array.from(document.querySelectorAll('.mobile-drawer-link[data-nav]'));
    const drawerPill = document.getElementById('mobileDrawerPill');

    const sectionIds = ['overview', 'work', 'foundations', 'contact'];
    const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

    let scrollAnimFrame = null;
    let activeId = 'overview';
    let lockedTargetId = null;
    let spyUnlockTimer = null;

    function movePill(pillEl, targetEl, animate = true) {
        if (!pillEl || !targetEl) return;
        const left = targetEl.offsetLeft;
        const top = targetEl.offsetTop;
        const width = targetEl.offsetWidth;
        const height = targetEl.offsetHeight;
        if (width === 0 || height === 0) return;

        if (!animate || isReducedMotion()) pillEl.style.transition = 'none';
        else pillEl.style.transition = '';

        pillEl.style.transform = `translate3d(${left}px, ${top}px, 0)`;
        pillEl.style.width = `${width}px`;
        pillEl.style.height = `${height}px`;
        pillEl.style.opacity = '1';

        if (!animate || isReducedMotion()) {
            void pillEl.offsetHeight;
            pillEl.style.transition = '';
        }
    }

    function moveUnderline(targetEl, animate = true) {
        if (!navUnderline || !targetEl) return;
        const left = targetEl.offsetLeft + 10;
        const width = Math.max(0, targetEl.offsetWidth - 20);
        if (width === 0) return;

        if (!animate || isReducedMotion()) navUnderline.style.transition = 'none';
        else navUnderline.style.transition = '';

        navUnderline.style.transform = `translate3d(${left}px, 0, 0)`;
        navUnderline.style.width = `${width}px`;
        navUnderline.style.opacity = '1';

        if (!animate || isReducedMotion()) {
            void navUnderline.offsetHeight;
            navUnderline.style.transition = '';
        }
    }

    function setActiveNav(id, animate = true) {
        activeId = id;
        let activeDesktopLink = null;
        let activeMobileItem = null;
        let activeDrawerLink = null;

        // Toggle active classes and ARIA first so post-weight layout measurements are exact
        navLinks.forEach(link => {
            const match = link.getAttribute('data-nav') === id;
            link.classList.toggle('is-active', match);
            if (match) {
                link.setAttribute('aria-current', 'location');
                activeDesktopLink = link;
            } else {
                link.removeAttribute('aria-current');
            }
        });

        mobileItems.forEach(item => {
            const match = item.getAttribute('data-nav') === id;
            item.classList.toggle('is-active', match);
            if (match) {
                item.setAttribute('aria-current', 'location');
                activeMobileItem = item;
            } else {
                item.removeAttribute('aria-current');
            }
        });

        drawerLinks.forEach(link => {
            const match = link.getAttribute('data-nav') === id;
            link.classList.toggle('is-active', match);
            if (match) {
                link.setAttribute('aria-current', 'location');
                activeDrawerLink = link;
            } else {
                link.removeAttribute('aria-current');
            }
        });

        if (activeDesktopLink) moveUnderline(activeDesktopLink, animate);
        if (activeMobileItem) movePill(mobilePill, activeMobileItem, animate);
        if (activeDrawerLink) movePill(drawerPill, activeDrawerLink, animate);
    }

    window.syncNavIndicators = (animate = false) => setActiveNav(activeId, animate);

    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function getTargetY(targetEl) {
        const headerHeight = header ? header.offsetHeight : 68;
        const rawY = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        return Math.max(0, Math.min(rawY, maxScroll));
    }

    function releaseSpyLockAfterSettle(delay = 140) {
        if (spyUnlockTimer) clearTimeout(spyUnlockTimer);
        spyUnlockTimer = setTimeout(() => {
            lockedTargetId = null;
            spyUnlockTimer = null;
        }, delay);
    }

    function cancelProgrammaticScroll(syncSpy = false) {
        if (scrollAnimFrame) {
            cancelAnimationFrame(scrollAnimFrame);
            scrollAnimFrame = null;
        }
        if (spyUnlockTimer) {
            clearTimeout(spyUnlockTimer);
            spyUnlockTimer = null;
        }
        if (lockedTargetId !== null) {
            lockedTargetId = null;
            if (syncSpy) updateSpy(true);
        }
    }

    function triggerArrivalHighlight(sectionEl) {
        if (!sectionEl || isReducedMotion()) return;
        sectionEl.classList.remove('is-arrived');
        void sectionEl.offsetWidth;
        sectionEl.classList.add('is-arrived');
        setTimeout(() => sectionEl.classList.remove('is-arrived'), 1300);
    }

    function smoothGlideTo(targetSelector, options = {}) {
        const id = targetSelector.replace(/^#/, '');
        const target = document.getElementById(id);
        if (!target) return;

        if (typeof window.closeMobileDrawer === 'function') {
            window.closeMobileDrawer();
        }

        if (scrollAnimFrame) {
            cancelAnimationFrame(scrollAnimFrame);
            scrollAnimFrame = null;
        }
        if (spyUnlockTimer) {
            clearTimeout(spyUnlockTimer);
            spyUnlockTimer = null;
        }

        // Lock scroll spy to the clicked destination before scrolling begins so the
        // desktop underline and mobile glass pill highlight immediately and never snap back.
        lockedTargetId = id;
        setActiveNav(id, true);

        const finishGlide = () => {
            scrollAnimFrame = null;
            if (options.focusTarget) {
                try {
                    target.focus({ preventScroll: true });
                } catch (_) {}
            }
            triggerArrivalHighlight(target);
            releaseSpyLockAfterSettle(140);
        };

        const initialTargetY = getTargetY(target);

        if (isReducedMotion()) {
            window.scrollTo({ top: initialTargetY, behavior: 'auto' });
            finishGlide();
            return;
        }

        const startY = window.scrollY;
        const initialDistance = initialTargetY - startY;
        if (Math.abs(initialDistance) < 4) {
            finishGlide();
            return;
        }

        const duration = Math.min(680, Math.max(380, Math.abs(initialDistance) * 0.32));
        const startTime = performance.now();

        function step(now) {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            // Re-read target Y dynamically so content-visibility: auto sections stay exact
            const liveTargetY = getTargetY(target);
            const nextY = startY + (liveTargetY - startY) * easeOutCubic(progress);
            window.scrollTo(0, nextY);

            if (progress < 1) {
                scrollAnimFrame = requestAnimationFrame(step);
            } else {
                window.scrollTo(0, getTargetY(target));
                finishGlide();
            }
        }

        scrollAnimFrame = requestAnimationFrame(step);
    }

    window.smoothGlideTo = smoothGlideTo;

    document.addEventListener('click', (e) => {
        const anchor = e.target.closest('a[href^="#"]');
        if (!anchor) return;
        const hash = anchor.getAttribute('href');
        if (!hash || hash === '#' || hash === '#resumeModal') return;

        const targetId = hash.slice(1);
        if (sectionIds.includes(targetId)) {
            e.preventDefault();
            smoothGlideTo(hash, { focusTarget: e.detail === 0 });
            if (window.location.hash !== hash) {
                try {
                    history.pushState(null, '', hash);
                } catch (_) {}
            }
        }
    });

    // Release programmatic scroll lock immediately if the user manually scrolls mid-glide
    window.addEventListener('wheel', () => {
        if (lockedTargetId !== null) cancelProgrammaticScroll(true);
    }, { passive: true });

    window.addEventListener('touchmove', () => {
        if (lockedTargetId !== null) cancelProgrammaticScroll(true);
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (lockedTargetId === null) return;
        if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
            cancelProgrammaticScroll(true);
        }
    });

    window.addEventListener('popstate', () => {
        const hashId = window.location.hash.replace(/^#/, '');
        if (sectionIds.includes(hashId)) {
            smoothGlideTo(`#${hashId}`);
        }
    });

    // Scroll Spy (tracks manual scrolling without overriding clicked navigation targets)
    let spyTicking = false;
    function resolveActiveSection() {
        const offset = (header ? header.offsetHeight : 68) + window.innerHeight * 0.28;
        let current = sectionIds[0];

        for (const sec of sections) {
            const top = sec.getBoundingClientRect().top;
            if (top <= offset) {
                current = sec.id;
            }
        }

        // If scrolled all the way to the bottom, activate Contact cleanly
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
            current = 'contact';
        }

        return current;
    }

    function updateSpy(animate = true) {
        spyTicking = false;
        if (lockedTargetId !== null) return;

        const current = resolveActiveSection();
        if (current !== activeId) {
            setActiveNav(current, animate);
        }
    }

    window.addEventListener('scroll', () => {
        if (lockedTargetId !== null) return;
        if (!spyTicking) {
            spyTicking = true;
            requestAnimationFrame(() => updateSpy(true));
        }
    }, { passive: true });

    window.addEventListener('resize', () => setActiveNav(activeId, false));
    if (document.fonts?.ready) {
        document.fonts.ready.then(() => setActiveNav(activeId, false));
    }

    const initialHash = window.location.hash.replace(/^#/, '');
    const initialId = sectionIds.includes(initialHash) ? initialHash : resolveActiveSection();
    setActiveNav(initialId, false);
    setTimeout(() => {
        if (lockedTargetId === null) {
            setActiveNav(resolveActiveSection(), false);
        } else {
            setActiveNav(activeId, false);
        }
    }, 140);
}

/* ==========================================================================
   4. Frosted Liquid-Glass Mobile Navigation Drawer
   ========================================================================== */
function initMobileDrawer() {
    const trigger = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileGlassDrawer');
    const overlay = document.getElementById('mobileDrawerOverlay');
    const drawerResumeBtn = document.getElementById('drawerResumeBtn');

    if (!trigger || !drawer || !overlay) return;

    function openDrawer() {
        trigger.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        drawer.classList.add('is-open');
        drawer.setAttribute('aria-hidden', 'false');
        overlay.classList.add('is-open');
        overlay.setAttribute('aria-hidden', 'false');
        requestAnimationFrame(() => window.syncNavIndicators?.(false));
    }

    function closeDrawer() {
        trigger.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        overlay.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
    }

    window.closeMobileDrawer = closeDrawer;

    trigger.addEventListener('click', () => {
        if (drawer.classList.contains('is-open')) closeDrawer();
        else openDrawer();
    });

    overlay.addEventListener('click', closeDrawer);

    if (drawerResumeBtn) {
        drawerResumeBtn.addEventListener('click', () => {
            closeDrawer();
            window.openResumeModal?.(drawerResumeBtn);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
            closeDrawer();
            trigger.focus();
        }
    });
}

/* ==========================================================================
   5. Unhurried One-Way Scroll Reveals (Set-Persisted)
   ========================================================================== */
function initScrollReveals() {
    const blocks = Array.from(document.querySelectorAll('.reveal-block'));
    if (!blocks.length) return;

    const revealed = new Set();

    if (isReducedMotion() || !('IntersectionObserver' in window)) {
        blocks.forEach(el => {
            revealed.add(el);
            el.classList.add('is-revealed');
        });
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !revealed.has(entry.target)) {
                revealed.add(entry.target);
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.14,
        rootMargin: '0px 0px -60px 0px',
    });

    blocks.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
            revealed.add(el);
            el.classList.add('is-revealed');
        } else {
            observer.observe(el);
        }
    });
}

/* ==========================================================================
   6. Kinetic Swiss Hero Index & Live Spec Stage
   ========================================================================== */
function initHeroSwissIndex() {
    const dataEl = document.getElementById('swissSpecsData');
    const listEl = document.getElementById('swissIndexList');
    const pillEl = document.getElementById('swissGlassPill');
    const stageEl = document.getElementById('swissSpecStage');
    const tagEl = document.getElementById('swissSpecTag');
    const metricEl = document.getElementById('swissSpecMetric');
    const titleEl = document.getElementById('swissSpecTitle');
    const detailEl = document.getElementById('swissSpecDetail');
    const actionBtn = document.getElementById('swissSpecAction');
    const actionLabel = document.getElementById('swissSpecActionLabel');

    if (!dataEl || !listEl || !pillEl || !stageEl) return;

    let specs = [];
    try {
        specs = JSON.parse(dataEl.textContent || '[]');
    } catch (_) {
        return;
    }

    const rows = Array.from(listEl.querySelectorAll('.swiss-index-row'));
    let activeIdx = 0;
    let swapTimer = null;

    function positionPill(row, animate = true) {
        if (!row) return;
        const left = row.offsetLeft;
        const top = row.offsetTop;
        const width = row.offsetWidth;
        const height = row.offsetHeight;
        if (!width || !height) return;

        if (!animate || isReducedMotion()) pillEl.style.transition = 'none';
        else pillEl.style.transition = '';

        pillEl.style.transform = `translate3d(${left}px, ${top}px, 0)`;
        pillEl.style.width = `${width}px`;
        pillEl.style.height = `${height}px`;
        pillEl.style.opacity = '1';

        if (!animate || isReducedMotion()) {
            void pillEl.offsetHeight;
            pillEl.style.transition = '';
        }
    }

    function selectSpec(index, animate = true) {
        const spec = specs[index];
        if (!spec) return;
        const isSame = index === activeIdx;
        activeIdx = index;

        rows.forEach((row, rIdx) => {
            const match = rIdx === index;
            row.classList.toggle('is-active', match);
            row.setAttribute('aria-selected', match ? 'true' : 'false');
            if (match) positionPill(row, animate);
        });

        if (isSame && animate) return;

        const applyContent = () => {
            if (tagEl) tagEl.textContent = spec.tag;
            if (metricEl) metricEl.textContent = spec.metric;
            if (titleEl) titleEl.textContent = spec.title;
            if (detailEl) detailEl.textContent = spec.detail;
            if (actionLabel) actionLabel.textContent = spec.cta_label;
            if (actionBtn) {
                actionBtn.setAttribute('data-target', spec.cta_target);
                actionBtn.setAttribute('data-action-type', spec.cta_type);
            }
        };

        if (!animate || isReducedMotion()) {
            applyContent();
            return;
        }

        if (swapTimer) clearTimeout(swapTimer);
        stageEl.classList.add('is-swapping');
        swapTimer = setTimeout(() => {
            applyContent();
            stageEl.classList.remove('is-swapping');
            swapTimer = null;
        }, 145);
    }

    rows.forEach((row, idx) => {
        row.addEventListener('click', () => selectSpec(idx, true));
        row.addEventListener('mouseenter', () => {
            if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                selectSpec(idx, true);
            }
        });
        row.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                const next = e.key === 'ArrowDown' ? (idx + 1) % rows.length : (idx - 1 + rows.length) % rows.length;
                rows[next].focus();
                selectSpec(next, true);
            }
        });
    });

    if (actionBtn) {
        actionBtn.addEventListener('click', () => {
            const type = actionBtn.getAttribute('data-action-type');
            const target = actionBtn.getAttribute('data-target');
            if (type === 'case' && target) {
                window.openProjectCaseStudy?.(target, titleEl);
            } else if (type === 'anchor' && target) {
                window.smoothGlideTo?.(target);
            }
        });
    }

    positionPill(rows[0], false);
    window.addEventListener('resize', () => positionPill(rows[activeIdx], false));
    if (document.fonts?.ready) {
        document.fonts.ready.then(() => positionPill(rows[activeIdx], false));
    }
}

/* ==========================================================================
   7. Scalable Work Filter Toolbar (Slot-Machine Dropdown + 5-Step FLIP Grid)
   ========================================================================== */
function initWorkFiltersAndFlip() {
    const grid = document.getElementById('projectsLedgerGrid');
    const searchInput = document.getElementById('workSearchInput');
    const clearBtn = document.getElementById('workSearchClear');
    const dropdown = document.getElementById('workCategoryDropdown');
    const ddTrigger = document.getElementById('workCategoryTrigger');
    const ddMenu = document.getElementById('workCategoryMenu');
    const slotMask = document.getElementById('workCategorySlotMask');
    const featuredToggle = document.getElementById('workFeaturedToggle');
    const resetBtn = document.getElementById('workResetFilters');
    const emptyState = document.getElementById('workEmptyState');
    const emptyResetBtn = document.getElementById('emptyStateResetBtn');

    if (!grid) return;

    const allCards = Array.from(grid.querySelectorAll('.project-tile'));
    const cardOriginalIndex = new Map(allCards.map((card, i) => [card, i]));
    const options = ddMenu ? Array.from(ddMenu.querySelectorAll('.dropdown-option')) : [];

    let selectedCategory = 'all';
    let selectedOptionIndex = 0;
    let featuredOnly = false;
    let query = '';
    let visibleIds = new Set(allCards.map(c => c.getAttribute('data-project-id')));
    let visibleOrderKey = allCards.map(c => c.getAttribute('data-project-id')).join('|');
    let minHeightTimer = null;
    const cardCleanupTimers = new WeakMap();

    function scoreProjectCard(card, normQuery) {
        if (!normQuery) return 1;
        const title = (card.querySelector('.project-tile-title')?.textContent || '').trim().toLowerCase();
        const cat = (card.getAttribute('data-category') || '').toLowerCase();
        const hay = card.getAttribute('data-search') || '';
        if (title.startsWith(normQuery)) return 4;
        if (title.split(/[\s\-:/]+/).some(word => word.startsWith(normQuery))) return 3;
        if (title.includes(normQuery)) return 2;
        if (cat.includes(normQuery)) return 1.5;
        if (hay.includes(normQuery)) return 1;
        return 0;
    }

    function setDropdownOpen(open) {
        if (!dropdown || !ddTrigger || !ddMenu) return;
        dropdown.classList.toggle('is-open', open);
        ddTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
        ddMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    }

    function rollSlotLabel(nextLabel, direction) {
        if (!slotMask) return;
        const currentEl = slotMask.querySelector('.is-current');
        if (currentEl && currentEl.textContent === nextLabel) return;

        // Clear any in-flight exiting nodes so rapid clicks never stack overlapping labels
        slotMask.querySelectorAll('.slot-exit-up, .slot-exit-down').forEach(node => node.remove());

        if (isReducedMotion() || !currentEl) {
            const span = document.createElement('span');
            span.className = 'dropdown-slot-val is-current';
            span.textContent = nextLabel;
            slotMask.replaceChildren(span);
            return;
        }

        currentEl.classList.remove('is-current', 'slot-enter-up', 'slot-enter-down');
        currentEl.classList.add(direction >= 0 ? 'slot-exit-up' : 'slot-exit-down');
        setTimeout(() => currentEl.remove(), 220);

        const nextEl = document.createElement('span');
        nextEl.className = `dropdown-slot-val is-current ${direction >= 0 ? 'slot-enter-up' : 'slot-enter-down'}`;
        nextEl.textContent = nextLabel;
        slotMask.appendChild(nextEl);
    }

    function applyFlipFilter() {
        const normQuery = query.trim().toLowerCase();
        const isFiltered = selectedCategory !== 'all' || featuredOnly || normQuery.length > 0;
        if (resetBtn) resetBtn.hidden = !isFiltered;
        if (clearBtn) clearBtn.hidden = normQuery.length === 0;

        const scoredMatches = [];
        allCards.forEach(card => {
            const cat = card.getAttribute('data-category') || '';
            const feat = card.getAttribute('data-featured') === 'true';
            const matchCat = selectedCategory === 'all' || cat === selectedCategory;
            const matchFeat = !featuredOnly || feat;
            const score = scoreProjectCard(card, normQuery);
            if (matchCat && matchFeat && score > 0) {
                scoredMatches.push({ card, score, idx: cardOriginalIndex.get(card) ?? 0 });
            }
        });

        if (normQuery) {
            scoredMatches.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
        }

        const matchingCards = scoredMatches.map(entry => entry.card);
        const nextOrderKey = matchingCards.map(c => c.getAttribute('data-project-id')).join('|');
        if (nextOrderKey === visibleOrderKey) {
            if (emptyState) emptyState.hidden = matchingCards.length > 0;
            return;
        }

        const nextIds = new Set(matchingCards.map(c => c.getAttribute('data-project-id')));
        const hasLead = matchingCards.some(c => c.classList.contains('project-tile--lead'));
        grid.setAttribute('data-visible-count', String(matchingCards.length));
        grid.setAttribute('data-has-lead', hasLead ? 'true' : 'false');

        if (isReducedMotion()) {
            matchingCards.forEach(card => {
                card.classList.remove('is-exiting-flip', 'is-entering-flip');
                card.style.animationDelay = '';
            });
            grid.replaceChildren(...matchingCards);
            visibleIds = nextIds;
            visibleOrderKey = nextOrderKey;
            if (emptyState) emptyState.hidden = matchingCards.length > 0;
            return;
        }

        // Clear any leftover exit ghosts from rapid typing before snapshotting
        grid.querySelectorAll('.project-tile[aria-hidden="true"]').forEach(ghost => ghost.remove());

        // Step 1: FIRST — Snapshot positions of currently rendered cards & lock minHeight
        const gridRect = grid.getBoundingClientRect();
        const firstRects = new Map();
        Array.from(grid.children).forEach(child => {
            if (child.classList.contains('project-tile')) {
                firstRects.set(child, child.getBoundingClientRect());
            }
        });

        if (minHeightTimer) clearTimeout(minHeightTimer);
        grid.style.minHeight = `${gridRect.height}px`;

        // Step 2: EXIT — Detach excluded cards at exact coordinates and animate downward
        const exitingCards = [];
        Array.from(grid.children).forEach(child => {
            const id = child.getAttribute('data-project-id');
            if (child.classList.contains('project-tile') && !nextIds.has(id)) {
                const r = firstRects.get(child);
                if (r) {
                    const ghost = child.cloneNode(true);
                    ghost.removeAttribute('id');
                    ghost.setAttribute('aria-hidden', 'true');
                    ghost.style.position = 'absolute';
                    ghost.style.left = `${r.left - gridRect.left}px`;
                    ghost.style.top = `${r.top - gridRect.top}px`;
                    ghost.style.width = `${r.width}px`;
                    ghost.style.height = `${r.height}px`;
                    ghost.style.margin = '0';
                    ghost.style.zIndex = '0';
                    exitingCards.push(ghost);
                }
            }
        });

        // Step 3: RECONCILE — Mount surviving + entering cards in clean relevance order
        grid.replaceChildren();
        matchingCards.forEach((card, idx) => {
            const prevTimer = cardCleanupTimers.get(card);
            if (prevTimer) clearTimeout(prevTimer);
            card.classList.remove('is-exiting-flip', 'is-entering-flip');
            card.style.animationDelay = '';
            card.style.transition = '';
            card.style.transform = '';
            grid.appendChild(card);

            if (!visibleIds.has(card.getAttribute('data-project-id'))) {
                card.style.animationDelay = `${Math.min(idx * 55, 220)}ms`;
                card.classList.add('is-entering-flip');
            }
        });

        // Re-append ghosts so they drop gracefully without affecting layout
        exitingCards.forEach(ghost => {
            grid.appendChild(ghost);
            requestAnimationFrame(() => ghost.classList.add('is-exiting-flip'));
            setTimeout(() => ghost.remove(), 360);
        });

        // Step 4: INVERT & PLAY — Glide surviving cards smoothly from old -> new coordinates
        matchingCards.forEach(card => {
            const prevRect = firstRects.get(card);
            if (!prevRect) return;
            const nextRect = card.getBoundingClientRect();
            const dx = prevRect.left - nextRect.left;
            const dy = prevRect.top - nextRect.top;
            if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;

            card.style.transition = 'none';
            card.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
            void card.offsetHeight;
            card.style.transition = 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)';
            card.style.transform = 'translate3d(0, 0, 0)';
            const cleanup = setTimeout(() => {
                card.style.transition = '';
                card.style.transform = '';
            }, 540);
            cardCleanupTimers.set(card, cleanup);
        });

        visibleIds = nextIds;
        visibleOrderKey = nextOrderKey;
        if (emptyState) emptyState.hidden = matchingCards.length > 0;

        minHeightTimer = setTimeout(() => {
            grid.style.minHeight = '';
            minHeightTimer = null;
        }, 560);
    }

    if (ddTrigger) {
        ddTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            setDropdownOpen(!dropdown.classList.contains('is-open'));
        });
    }

    options.forEach(opt => {
        opt.addEventListener('click', () => {
            const val = opt.getAttribute('data-value') || 'all';
            const idx = Number(opt.getAttribute('data-index') || 0);
            const label = opt.querySelector('.dropdown-opt-label')?.textContent || 'All';
            const direction = idx - selectedOptionIndex;
            selectedOptionIndex = idx;
            selectedCategory = val;

            options.forEach(o => {
                const match = o === opt;
                o.classList.toggle('is-selected', match);
                o.setAttribute('aria-selected', match ? 'true' : 'false');
            });

            rollSlotLabel(label, direction);
            setDropdownOpen(false);
            applyFlipFilter();
        });
    });

    document.addEventListener('click', (e) => {
        if (dropdown && !dropdown.contains(e.target)) {
            setDropdownOpen(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && dropdown?.classList.contains('is-open')) {
            setDropdownOpen(false);
            ddTrigger?.focus();
        }
    });

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            query = searchInput.value;
            applyFlipFilter();
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            query = '';
            if (searchInput) {
                searchInput.value = '';
                searchInput.focus();
            }
            applyFlipFilter();
        });
    }

    if (featuredToggle) {
        featuredToggle.addEventListener('click', () => {
            featuredOnly = !featuredOnly;
            featuredToggle.classList.toggle('is-active', featuredOnly);
            featuredToggle.setAttribute('aria-pressed', featuredOnly ? 'true' : 'false');
            applyFlipFilter();
        });
    }

    function resetAllFilters() {
        query = '';
        if (searchInput) searchInput.value = '';
        featuredOnly = false;
        if (featuredToggle) {
            featuredToggle.classList.remove('is-active');
            featuredToggle.setAttribute('aria-pressed', 'false');
        }
        selectedCategory = 'all';
        const direction = 0 - selectedOptionIndex;
        selectedOptionIndex = 0;
        options.forEach((o, idx) => {
            o.classList.toggle('is-selected', idx === 0);
            o.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
        });
        rollSlotLabel('All', direction);
        applyFlipFilter();
    }

    if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

    grid.setAttribute('data-visible-count', String(allCards.length));
    grid.setAttribute('data-has-lead', allCards.some(c => c.classList.contains('project-tile--lead')) ? 'true' : 'false');
}

/* ==========================================================================
   8. "Title as Main Character" Fullscreen Case-Study Reader
   ========================================================================== */
function initCaseStudyReader() {
    const payloadEl = document.getElementById('projectsPayloadData');
    const reader = document.getElementById('caseStudyReader');
    const bodyScroll = document.getElementById('readerBodyScroll');
    const backBtn = document.getElementById('readerBackBtn');
    const topActions = document.getElementById('readerTopActions');
    const metaRow = document.getElementById('readerMetaRow');
    const heroTitle = document.getElementById('readerHeroTitle');
    const subtitleEl = document.getElementById('readerSubtitle');
    const contextEl = document.getElementById('readerContext');
    const diagramFrame = document.getElementById('readerDiagramFrame');
    const tagsRow = document.getElementById('readerTagsRow');
    const whatBrokeEl = document.getElementById('readerWhatBroke');
    const takeawayEl = document.getElementById('readerTakeaway');
    const prevBtn = document.getElementById('readerPrevBtn');
    const nextBtn = document.getElementById('readerNextBtn');
    const prevNameEl = document.getElementById('readerPrevName');
    const nextNameEl = document.getElementById('readerNextName');
    const ghostTitle = document.getElementById('readerGhostTitle');
    const tabBtns = Array.from(document.querySelectorAll('.reader-tab-btn'));
    const tabPill = document.getElementById('readerTabPill');
    const overviewPanel = document.getElementById('readerPanelOverview');
    const retroPanel = document.getElementById('readerPanelRetro');

    if (!payloadEl || !reader || !heroTitle) return;

    let projects = [];
    try {
        projects = JSON.parse(payloadEl.textContent || '[]');
    } catch (_) {
        return;
    }

    let currentProjectIndex = 0;
    let originTitleEl = null;
    let lastTriggerEl = null;
    let tabSwapTimer = null;

    function updateReaderTabPill(activeBtn, animate = true) {
        if (!tabPill || !activeBtn) return;
        const left = activeBtn.offsetLeft;
        const top = activeBtn.offsetTop;
        const width = activeBtn.offsetWidth;
        const height = activeBtn.offsetHeight;
        if (!width || !height) return;

        if (!animate || isReducedMotion()) tabPill.style.transition = 'none';
        else tabPill.style.transition = '';

        tabPill.style.transform = `translate3d(${left}px, ${top}px, 0)`;
        tabPill.style.width = `${width}px`;
        tabPill.style.height = `${height}px`;
        tabPill.style.opacity = '1';

        if (!animate || isReducedMotion()) {
            void tabPill.offsetHeight;
            tabPill.style.transition = '';
        }
    }

    function setReaderTab(tabName, animate = true) {
        const targetBtn = tabBtns.find(b => b.getAttribute('data-reader-tab') === tabName) || tabBtns[0];
        tabBtns.forEach(b => {
            const match = b === targetBtn;
            b.classList.toggle('is-active', match);
            b.setAttribute('aria-selected', match ? 'true' : 'false');
        });
        updateReaderTabPill(targetBtn, animate);

        const incoming = tabName === 'retrospective' ? retroPanel : overviewPanel;
        const outgoing = tabName === 'retrospective' ? overviewPanel : retroPanel;

        if (tabSwapTimer) {
            clearTimeout(tabSwapTimer);
            tabSwapTimer = null;
        }
        overviewPanel?.classList.remove('is-exiting');
        retroPanel?.classList.remove('is-exiting');

        if (!animate || isReducedMotion() || !outgoing?.classList.contains('is-active')) {
            outgoing?.classList.remove('is-active');
            incoming?.classList.add('is-active');
            return;
        }

        outgoing.classList.remove('is-active');
        outgoing.classList.add('is-exiting');
        tabSwapTimer = setTimeout(() => {
            outgoing.classList.remove('is-exiting');
            incoming?.classList.add('is-active');
            tabSwapTimer = null;
        }, 155);
    }

    tabBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            if (!btn.classList.contains('is-active')) {
                setReaderTab(btn.getAttribute('data-reader-tab'), true);
            }
        });
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                const next = e.key === 'ArrowRight' ? (idx + 1) % tabBtns.length : (idx - 1 + tabBtns.length) % tabBtns.length;
                tabBtns[next].focus();
                setReaderTab(tabBtns[next].getAttribute('data-reader-tab'), true);
            }
        });
    });

    function populateReader(idx) {
        const project = projects[idx];
        if (!project) return;
        currentProjectIndex = idx;

        if (metaRow) {
            const numSpan = document.createElement('span');
            numSpan.className = 'tile-index';
            numSpan.textContent = project.index;

            const sep = document.createElement('span');
            sep.textContent = '·';
            sep.setAttribute('aria-hidden', 'true');

            const catSpan = document.createElement('span');
            catSpan.textContent = project.category;

            const badgeSpan = document.createElement('span');
            badgeSpan.className = 'tile-badge';
            badgeSpan.textContent = project.badge;

            metaRow.replaceChildren(numSpan, sep, catSpan, badgeSpan);
        }

        heroTitle.textContent = project.title;
        if (subtitleEl) subtitleEl.textContent = project.subtitle;
        if (contextEl) contextEl.textContent = project.context;
        if (diagramFrame) diagramFrame.innerHTML = project.diagram_svg || '';
        if (whatBrokeEl) whatBrokeEl.textContent = project.what_broke;
        if (takeawayEl) takeawayEl.textContent = project.takeaway;

        if (tagsRow) {
            const tagNodes = project.tags.map(tag => {
                const span = document.createElement('span');
                span.className = 'tile-tag';
                span.textContent = tag;
                return span;
            });
            tagsRow.replaceChildren(...tagNodes);
        }

        if (topActions) {
            const actionNodes = [];
            const ghLink = document.createElement('a');
            ghLink.href = project.github_url;
            ghLink.target = '_blank';
            ghLink.rel = 'noopener noreferrer';
            ghLink.className = 'btn btn-secondary btn-sm';
            ghLink.innerHTML = '<span>Code</span><svg class="icon icon-diag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>';
            actionNodes.push(ghLink);

            if (project.live_url) {
                const liveLink = document.createElement('a');
                liveLink.href = project.live_url;
                liveLink.target = '_blank';
                liveLink.rel = 'noopener noreferrer';
                liveLink.className = 'btn btn-primary btn-sm';
                liveLink.innerHTML = '<span>Live Demo</span><svg class="icon icon-diag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>';
                actionNodes.push(liveLink);
            }
            topActions.replaceChildren(...actionNodes);
        }

        const prevIdx = (idx - 1 + projects.length) % projects.length;
        const nextIdx = (idx + 1) % projects.length;
        if (prevNameEl) prevNameEl.textContent = projects[prevIdx].title;
        if (nextNameEl) nextNameEl.textContent = projects[nextIdx].title;
        if (prevBtn) prevBtn.setAttribute('data-jump-idx', String(prevIdx));
        if (nextBtn) nextBtn.setAttribute('data-jump-idx', String(nextIdx));

        setReaderTab('overview', false);
    }

    function openCaseStudy(projectId, sourceTitleEl = null, triggerEl = null) {
        const idx = projects.findIndex(p => p.id === projectId);
        if (idx === -1) return;

        window.recordCommandHistory?.('case', projectId);

        originTitleEl = sourceTitleEl;
        lastTriggerEl = triggerEl || sourceTitleEl || document.activeElement;

        const startRect = sourceTitleEl ? sourceTitleEl.getBoundingClientRect() : null;
        const startFontSize = sourceTitleEl ? parseFloat(getComputedStyle(sourceTitleEl).fontSize) : 24;

        populateReader(idx);
        if (bodyScroll) bodyScroll.scrollTop = 0;

        reader.hidden = false;
        reader.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-locked');

        // Measure landing rect invisibly for shared-element Title as Main Character glide
        if (startRect && ghostTitle && !isReducedMotion() && startRect.width > 0) {
            heroTitle.classList.add('is-ghost-hidden');
            reader.classList.remove('is-content-ready');

            void reader.offsetHeight;
            const endRect = heroTitle.getBoundingClientRect();
            const endFontSize = parseFloat(getComputedStyle(heroTitle).fontSize) || 40;
            const scale = Math.max(0.45, Math.min(1.2, startFontSize / endFontSize));
            const dx = startRect.left - endRect.left;
            const dy = startRect.top - endRect.top;

            ghostTitle.textContent = projects[idx].title;
            ghostTitle.style.display = 'block';
            ghostTitle.style.left = `${endRect.left}px`;
            ghostTitle.style.top = `${endRect.top}px`;
            ghostTitle.style.width = `${endRect.width}px`;
            ghostTitle.style.fontSize = `${endFontSize}px`;
            ghostTitle.style.transition = 'none';
            ghostTitle.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
            ghostTitle.style.opacity = '1';

            void ghostTitle.offsetHeight;

            requestAnimationFrame(() => {
                reader.classList.add('is-open');
                ghostTitle.style.transition = 'transform 760ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease';
                ghostTitle.style.transform = 'translate3d(0, 0, 0) scale(1)';
            });

            setTimeout(() => {
                reader.classList.add('is-content-ready');
                updateReaderTabPill(tabBtns[0], false);
            }, 340);

            setTimeout(() => {
                heroTitle.classList.remove('is-ghost-hidden');
                ghostTitle.style.display = 'none';
                backBtn?.focus();
            }, 780);
        } else {
            heroTitle.classList.remove('is-ghost-hidden');
            requestAnimationFrame(() => {
                reader.classList.add('is-open', 'is-content-ready');
                updateReaderTabPill(tabBtns[0], false);
                backBtn?.focus();
            });
        }
    }

    function closeCaseStudy() {
        if (!reader.classList.contains('is-open')) return;

        const nearTop = !bodyScroll || bodyScroll.scrollTop < 120;
        const canReverse = nearTop && originTitleEl && document.body.contains(originTitleEl) && ghostTitle && !isReducedMotion();

        if (canReverse) {
            const endRect = heroTitle.getBoundingClientRect();
            const targetRect = originTitleEl.getBoundingClientRect();
            const isTargetVisible = targetRect.bottom > 0 && targetRect.top < window.innerHeight;

            if (isTargetVisible && targetRect.width > 0) {
                const startFontSize = parseFloat(getComputedStyle(heroTitle).fontSize) || 40;
                const targetFontSize = parseFloat(getComputedStyle(originTitleEl).fontSize) || 24;
                const scale = Math.max(0.45, Math.min(1.2, targetFontSize / startFontSize));
                const dx = targetRect.left - endRect.left;
                const dy = targetRect.top - endRect.top;

                ghostTitle.textContent = heroTitle.textContent;
                ghostTitle.style.display = 'block';
                ghostTitle.style.left = `${endRect.left}px`;
                ghostTitle.style.top = `${endRect.top}px`;
                ghostTitle.style.width = `${endRect.width}px`;
                ghostTitle.style.fontSize = `${startFontSize}px`;
                ghostTitle.style.transition = 'none';
                ghostTitle.style.transform = 'translate3d(0, 0, 0) scale(1)';
                ghostTitle.style.opacity = '1';

                heroTitle.classList.add('is-ghost-hidden');
                void ghostTitle.offsetHeight;

                reader.classList.remove('is-content-ready', 'is-open');
                ghostTitle.style.transition = 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease 320ms';
                ghostTitle.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
                ghostTitle.style.opacity = '0';

                setTimeout(() => {
                    ghostTitle.style.display = 'none';
                    heroTitle.classList.remove('is-ghost-hidden');
                    reader.hidden = true;
                    reader.setAttribute('aria-hidden', 'true');
                    document.body.classList.remove('modal-locked');
                    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') lastTriggerEl.focus();
                }, 540);
                return;
            }
        }

        reader.classList.remove('is-content-ready', 'is-open');
        setTimeout(() => {
            reader.hidden = true;
            reader.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-locked');
            if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') lastTriggerEl.focus();
        }, isReducedMotion() ? 20 : 380);
    }

    window.openProjectCaseStudy = openCaseStudy;

    // Bind project tiles (click + keyboard Enter/Space)
    document.querySelectorAll('.project-tile').forEach(tile => {
        const pid = tile.getAttribute('data-project-id');
        const titleNode = tile.querySelector('.project-tile-title');

        tile.addEventListener('click', (e) => {
            if (e.target.closest('a')) return; // Let GitHub / Live links open normally
            openCaseStudy(pid, titleNode, tile);
        });

        tile.addEventListener('keydown', (e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a')) {
                e.preventDefault();
                openCaseStudy(pid, titleNode, tile);
            }
        });
    });

    if (backBtn) backBtn.addEventListener('click', closeCaseStudy);

    [prevBtn, nextBtn].forEach(navBtn => {
        if (!navBtn) return;
        navBtn.addEventListener('click', () => {
            const nextIdx = Number(navBtn.getAttribute('data-jump-idx') || 0);
            originTitleEl = document.querySelector(`.project-tile[data-project-id="${projects[nextIdx].id}"] .project-tile-title`);
            populateReader(nextIdx);
            if (bodyScroll) bodyScroll.scrollTo({ top: 0, behavior: isReducedMotion() ? 'auto' : 'smooth' });
            requestAnimationFrame(() => updateReaderTabPill(tabBtns[0], false));
        });
    });

    const READER_FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    document.addEventListener('keydown', (e) => {
        if (!reader.classList.contains('is-open')) return;
        if (e.key === 'Escape') {
            e.preventDefault();
            closeCaseStudy();
            return;
        }
        if (e.key === 'Tab') {
            const focusables = Array.from(reader.querySelectorAll(READER_FOCUSABLE)).filter(el => el.offsetParent !== null);
            if (!focusables.length) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });

    window.addEventListener('resize', () => {
        if (reader.classList.contains('is-open')) {
            const activeTab = tabBtns.find(b => b.classList.contains('is-active')) || tabBtns[0];
            updateReaderTabPill(activeTab, false);
        }
    });
}

/* ==========================================================================
   9. Zero-Overlap 4-Node Academic Curriculum Stepper
   ========================================================================== */
function initCurriculumStepper() {
    const dataEl = document.getElementById('coreCoursesData');
    const stepper = document.getElementById('courseStepper');
    const fill = document.getElementById('courseStepperFill');
    const stage = document.getElementById('courseStageBox');
    const codePill = document.getElementById('courseActiveCode');
    const disciplineEl = document.getElementById('courseStageDiscipline');
    const titleEl = document.getElementById('courseStageTitle');
    const descEl = document.getElementById('courseStageDesc');
    const lessonEl = document.getElementById('courseStageLesson');
    const skillsEl = document.getElementById('courseStageSkills');

    if (!dataEl || !stepper || !stage) return;

    let courses = [];
    try {
        courses = JSON.parse(dataEl.textContent || '[]');
    } catch (_) {
        return;
    }

    const nodes = Array.from(stepper.querySelectorAll('.course-step-node'));
    let activeIdx = 0;
    let swapTimer = null;

    function activateCourse(idx, animate = true) {
        const course = courses[idx];
        if (!course) return;
        activeIdx = idx;

        nodes.forEach((node, nIdx) => {
            node.classList.toggle('is-active', nIdx === idx);
            node.classList.toggle('is-completed', nIdx < idx);
            node.setAttribute('aria-selected', nIdx === idx ? 'true' : 'false');
        });

        if (fill) {
            const pct = nodes.length > 1 ? (idx / (nodes.length - 1)) * 100 : 0;
            fill.style.width = `${pct}%`;
        }

        const renderCourse = () => {
            if (codePill) codePill.textContent = course.code;
            if (disciplineEl) disciplineEl.textContent = course.discipline;
            if (titleEl) titleEl.textContent = course.title;
            if (descEl) descEl.textContent = course.desc;
            if (lessonEl) lessonEl.textContent = course.lesson;
            if (skillsEl) {
                const skillNodes = course.skills.map(sk => {
                    const span = document.createElement('span');
                    span.className = 'tile-tag';
                    span.textContent = sk;
                    return span;
                });
                skillsEl.replaceChildren(...skillNodes);
            }
        };

        if (!animate || isReducedMotion()) {
            renderCourse();
            return;
        }

        if (swapTimer) clearTimeout(swapTimer);
        stage.classList.add('is-swapping');
        swapTimer = setTimeout(() => {
            renderCourse();
            stage.classList.remove('is-swapping');
            swapTimer = null;
        }, 140);
    }

    nodes.forEach((node, idx) => {
        node.addEventListener('click', () => activateCourse(idx, true));
        node.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                const next = e.key === 'ArrowRight' ? (idx + 1) % nodes.length : (idx - 1 + nodes.length) % nodes.length;
                nodes[next].focus();
                activateCourse(next, true);
            }
        });
    });

    activateCourse(0, false);
}

/* ==========================================================================
   10. Hover / Click Kinetic Product Mini-Demos (Calm at Rest, Live on Hover/Click)
   ========================================================================== */
function initKineticMiniDemos() {
    // Mini-Demo 1: Multi-Tenant Boundary Guard
    const tenantCard = document.getElementById('demoTenantCard');
    const tenantStage = document.getElementById('miniDemoTenant');
    const tenantTrigger = document.getElementById('demoTenantTrigger');
    const guardStatusText = document.getElementById('miniGuardStatusText');
    const tenantRail = document.getElementById('miniTenantRail');
    const tenantNodes = tenantStage ? Array.from(tenantStage.querySelectorAll('.mini-rail-node')) : [];

    if (tenantCard && tenantStage) {
        let tenantTimers = [];
        let tenantPinned = false;

        function clearTenantTimers() {
            tenantTimers.forEach(t => clearTimeout(t));
            tenantTimers = [];
        }

        function setTenantStep(step) {
            tenantStage.classList.remove('step-1', 'step-2', 'step-3');
            if (step > 0) tenantStage.classList.add(`step-${step}`);

            if (tenantRail) {
                tenantRail.style.width = step === 0 ? '0%' : step === 1 ? '0%' : step === 2 ? '50%' : '100%';
            }
            tenantNodes.forEach((node, idx) => {
                const n = idx + 1;
                node.classList.toggle('is-active', n === step);
                node.classList.toggle('is-done', n < step || step === 3);
            });

            if (guardStatusText) {
                guardStatusText.textContent = step === 0 ? 'Idle' : step === 1 ? 'Scoping...' : step === 2 ? 'Guarding...' : 'Verified';
            }
        }

        function runTenantSequence(loop = false) {
            clearTenantTimers();
            if (isReducedMotion()) {
                setTenantStep(3);
                return;
            }
            setTenantStep(1);
            tenantTimers.push(setTimeout(() => setTenantStep(2), 620));
            tenantTimers.push(setTimeout(() => setTenantStep(3), 1280));
            if (loop) {
                tenantTimers.push(setTimeout(() => {
                    setTenantStep(0);
                    tenantTimers.push(setTimeout(() => runTenantSequence(true), 420));
                }, 2600));
            }
        }

        tenantCard.addEventListener('mouseenter', () => {
            if (!tenantPinned) runTenantSequence(true);
        });

        tenantCard.addEventListener('mouseleave', () => {
            if (!tenantPinned) {
                clearTenantTimers();
                setTenantStep(0);
            }
        });

        if (tenantTrigger) {
            tenantTrigger.addEventListener('click', () => {
                tenantPinned = true;
                runTenantSequence(false);
            });
        }
    }

    // Mini-Demo 2: Physical FLIP Priority Reordering
    const craftCard = document.getElementById('demoCraftCard');
    const craftTrigger = document.getElementById('demoCraftTrigger');
    const sortLabelEl = document.getElementById('miniSortLabel');
    const flipList = document.getElementById('miniFlipList');

    if (craftCard && flipList) {
        const SORTS = [
            { label: 'Impact', order: ['a11y', 'motion', 'responsive'] },
            { label: 'Performance', order: ['motion', 'responsive', 'a11y'] },
            { label: 'Reach', order: ['responsive', 'a11y', 'motion'] },
        ];
        let sortIdx = 0;
        let craftInterval = null;

        function applyMiniFlip(nextIdx) {
            const rows = Array.from(flipList.querySelectorAll('.mini-flip-row'));
            const firstRects = new Map(rows.map(r => [r, r.getBoundingClientRect()]));

            sortIdx = nextIdx;
            const spec = SORTS[sortIdx];
            if (sortLabelEl) sortLabelEl.textContent = spec.label;

            spec.order.forEach(key => {
                const row = rows.find(r => r.getAttribute('data-key') === key);
                if (row) flipList.appendChild(row);
            });

            if (isReducedMotion()) return;

            rows.forEach(row => {
                const prev = firstRects.get(row);
                const next = row.getBoundingClientRect();
                const dy = prev.top - next.top;
                if (Math.abs(dy) < 0.5) return;
                row.style.transition = 'none';
                row.style.transform = `translate3d(0, ${dy}px, 0)`;
                void row.offsetHeight;
                row.style.transition = 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)';
                row.style.transform = 'translate3d(0, 0, 0)';
                setTimeout(() => {
                    row.style.transition = '';
                    row.style.transform = '';
                }, 480);
            });
        }

        craftCard.addEventListener('mouseenter', () => {
            if (isReducedMotion()) return;
            clearInterval(craftInterval);
            applyMiniFlip((sortIdx + 1) % SORTS.length);
            craftInterval = setInterval(() => {
                applyMiniFlip((sortIdx + 1) % SORTS.length);
            }, 1350);
        });

        craftCard.addEventListener('mouseleave', () => {
            clearInterval(craftInterval);
            craftInterval = null;
            if (sortIdx !== 0) applyMiniFlip(0);
        });

        if (craftTrigger) {
            craftTrigger.addEventListener('click', () => {
                clearInterval(craftInterval);
                applyMiniFlip((sortIdx + 1) % SORTS.length);
            });
        }
    }
}

/* ==========================================================================
   11. Shared-Element Command Palette (Ctrl+K / Cmd+K)
   ========================================================================== */
function initCommandPalette() {
    const trigger = document.getElementById('cmdPaletteTrigger');
    const footerTrigger = document.getElementById('footerCmdTrigger');
    const backdrop = document.getElementById('commandPaletteBackdrop');
    const dialog = document.getElementById('commandPaletteDialog');
    const input = document.getElementById('cmdPaletteInput');
    const resultsList = document.getElementById('cmdResultsList');
    const emptyEl = document.getElementById('cmdEmpty');

    if (!backdrop || !dialog || !input || !resultsList) return;

    const recentGroup = document.getElementById('cmdRecentGroup');
    const recentList = document.getElementById('cmdRecentList');
    const recentCountEl = document.getElementById('cmdRecentCount');
    const recentClearBtn = document.getElementById('cmdRecentClearBtn');

    const RECENT_STORAGE_KEY = 'portfolio-cmd-recent';
    const MAX_RECENT_ITEMS = 3;

    const staticGroups = Array.from(resultsList.querySelectorAll('.cmd-group:not(.cmd-group--recent)'));
    const canonicalItems = Array.from(resultsList.querySelectorAll('.cmd-group:not(.cmd-group--recent) .cmd-item'));
    const itemMeta = new Map();
    const canonicalByActionKey = new Map();

    staticGroups.forEach((group, gIdx) => {
        const list = group.querySelector('.cmd-group-items');
        const groupItems = Array.from(group.querySelectorAll('.cmd-item'));
        groupItems.forEach((item, iIdx) => {
            const type = item.getAttribute('data-cmd-type') || '';
            const target = item.getAttribute('data-cmd-target') || '';
            const actionKey = `${type}:${target}`;
            itemMeta.set(item, {
                group,
                container: list,
                originalIndex: iIdx,
                key: `${gIdx}:${iIdx}`,
                actionKey
            });
            if (type && target) canonicalByActionKey.set(actionKey, item);
        });
    });

    let recentKeys = [];
    try {
        const raw = localStorage.getItem(RECENT_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) {
            recentKeys = parsed
                .filter(k => typeof k === 'string' && canonicalByActionKey.has(k))
                .slice(0, MAX_RECENT_ITEMS);
        }
    } catch (_) {}

    function persistRecentKeys() {
        try {
            if (recentKeys.length) localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentKeys));
            else localStorage.removeItem(RECENT_STORAGE_KEY);
        } catch (_) {}
    }

    function renderRecentItems() {
        if (!recentList || !recentGroup) return [];
        const nodes = [];
        recentKeys.forEach((actionKey, idx) => {
            const source = canonicalByActionKey.get(actionKey);
            if (!source) return;
            const clone = source.cloneNode(true);
            clone.removeAttribute('id');
            clone.classList.remove('is-highlighted', 'is-cmd-entering');
            clone.style.transition = '';
            clone.style.transform = '';
            clone.style.animationDelay = '';
            clone.hidden = false;
            clone.setAttribute('data-cmd-recent', 'true');
            clone.setAttribute('data-cmd-recent-key', `recent:${idx}:${actionKey}`);
            const hint = clone.querySelector('.cmd-item-hint');
            if (hint) {
                hint.classList.add('cmd-item-hint--recent');
                hint.textContent = idx === 0 ? 'Last used' : 'Recent';
            }
            nodes.push(clone);
        });
        recentList.replaceChildren(...nodes);
        if (recentCountEl) recentCountEl.textContent = String(nodes.length);
        return nodes;
    }

    function recordCommandHistory(type, target) {
        if (!type || !target) return;
        const actionKey = `${type}:${target}`;
        if (!canonicalByActionKey.has(actionKey)) return;
        recentKeys = [actionKey, ...recentKeys.filter(k => k !== actionKey)].slice(0, MAX_RECENT_ITEMS);
        persistRecentKeys();
        renderRecentItems();
    }

    window.recordCommandHistory = recordCommandHistory;
    renderRecentItems();

    let activeTrigger = null;
    let highlightedIdx = 0;
    let lastOrderKey = '';
    let prevVisibleSet = new Set();
    let heightMorphTimer = null;
    const flipCleanupTimers = new WeakMap();

    function getVisibleItems() {
        return Array.from(resultsList.querySelectorAll('.cmd-item:not(.cmd-item-exit-ghost)')).filter(it => !it.hidden && !it.closest('.cmd-group')?.hidden);
    }

    function updateHighlight(idx, scroll = true) {
        const allRendered = Array.from(resultsList.querySelectorAll('.cmd-item:not(.cmd-item-exit-ghost)'));
        const visible = getVisibleItems();
        allRendered.forEach(it => it.classList.remove('is-highlighted'));
        if (!visible.length) return;
        highlightedIdx = (idx + visible.length) % visible.length;
        visible[highlightedIdx].classList.add('is-highlighted');
        if (scroll) visible[highlightedIdx].scrollIntoView({ block: 'nearest' });
    }

    function scoreCommandItem(item, q) {
        if (!q) return 1;
        const title = (item.querySelector('.cmd-item-title')?.textContent || '').trim().toLowerCase();
        const hint = (item.querySelector('.cmd-item-hint')?.textContent || '').trim().toLowerCase();
        const kw = (item.getAttribute('data-cmd-keywords') || '').toLowerCase();
        if (title.startsWith(q)) return 4;
        if (title.split(/[\s\-:/]+/).some(word => word.startsWith(q))) return 3;
        if (title.includes(q)) return 2;
        if (hint.includes(q)) return 1.5;
        if (kw.includes(q)) return 1;
        return 0;
    }

    function clearCmdExitGhosts() {
        resultsList.querySelectorAll('.cmd-item-exit-ghost').forEach(g => g.remove());
    }

    function clearInlineFlip(el) {
        const prev = flipCleanupTimers.get(el);
        if (prev) clearTimeout(prev);
        el.style.transition = '';
        el.style.transform = '';
    }

    function filterCommands({ animate = true } = {}) {
        const q = input.value.trim().toLowerCase();
        const shouldAnimate = animate && !isReducedMotion() && backdrop.classList.contains('is-open');
        const showRecent = !q && recentKeys.length > 0 && Boolean(recentGroup && recentList);
        const recentRenderedItems = recentList ? Array.from(recentList.querySelectorAll('.cmd-item')) : [];

        // Score & sort matching canonical items within each static group by relevance
        const nextGroupPlans = [];
        const nextVisibleList = [];

        if (showRecent) {
            recentRenderedItems.forEach(item => nextVisibleList.push(item));
        }

        staticGroups.forEach(group => {
            const container = group.querySelector('.cmd-group-items');
            const groupItems = canonicalItems.filter(it => itemMeta.get(it)?.group === group);
            const matched = [];
            const excluded = [];

            groupItems.forEach(item => {
                const score = scoreCommandItem(item, q);
                const orig = itemMeta.get(item)?.originalIndex ?? 0;
                if (score > 0) matched.push({ item, score, orig });
                else excluded.push({ item, orig });
            });

            if (q) {
                matched.sort((a, b) => (b.score - a.score) || (a.orig - b.orig));
            } else {
                matched.sort((a, b) => a.orig - b.orig);
            }
            excluded.sort((a, b) => a.orig - b.orig);

            matched.forEach(m => nextVisibleList.push(m.item));
            nextGroupPlans.push({ group, container, matched, excluded });
        });

        const nextOrderKey = nextVisibleList.map(it => it.getAttribute('data-cmd-recent-key') || itemMeta.get(it)?.key || '').join('|');
        const nextVisibleSet = new Set(nextVisibleList);

        if (shouldAnimate && nextOrderKey === lastOrderKey) {
            if (emptyEl) emptyEl.hidden = nextVisibleList.length > 0;
            return;
        }

        // Step 1: FIRST — Snapshot current list height + positions of visible items & group headers
        clearCmdExitGhosts();
        const startHeight = shouldAnimate ? resultsList.getBoundingClientRect().height : 0;
        const listRect = shouldAnimate ? resultsList.getBoundingClientRect() : null;
        const prevRects = new Map();
        const exitGhosts = [];
        const allGroups = recentGroup ? [recentGroup, ...staticGroups] : staticGroups;
        const currentAllItems = Array.from(resultsList.querySelectorAll('.cmd-item:not(.cmd-item-exit-ghost)'));

        if (shouldAnimate && listRect) {
            allGroups.forEach(group => {
                if (group.hidden) return;
                const headerEl = group.querySelector('.cmd-group-header');
                if (headerEl) {
                    clearInlineFlip(headerEl);
                    prevRects.set(headerEl, headerEl.getBoundingClientRect());
                }
            });

            currentAllItems.forEach(item => {
                if (item.hidden || item.closest('.cmd-group')?.hidden) return;
                clearInlineFlip(item);
                const rect = item.getBoundingClientRect();
                prevRects.set(item, rect);

                if (!nextVisibleSet.has(item) && rect.bottom > listRect.top && rect.top < listRect.bottom) {
                    const ghost = item.cloneNode(true);
                    ghost.removeAttribute('id');
                    ghost.setAttribute('aria-hidden', 'true');
                    ghost.setAttribute('tabindex', '-1');
                    ghost.classList.remove('is-highlighted', 'is-cmd-entering');
                    ghost.classList.add('cmd-item-exit-ghost');
                    ghost.style.left = `${rect.left - listRect.left}px`;
                    ghost.style.top = `${rect.top - listRect.top + resultsList.scrollTop}px`;
                    ghost.style.width = `${rect.width}px`;
                    ghost.style.height = `${rect.height}px`;
                    exitGhosts.push(ghost);
                }
            });
        }

        // Step 2: RECONCILE — Toggle Recent group and re-append sorted canonical items
        let enterIndex = 0;
        if (recentGroup) {
            recentGroup.hidden = !showRecent;
            if (showRecent) {
                recentRenderedItems.forEach(item => {
                    item.hidden = false;
                    item.classList.remove('is-cmd-entering');
                    item.style.animationDelay = '';
                    if (shouldAnimate && !prevVisibleSet.has(item)) {
                        item.style.animationDelay = `${Math.min(enterIndex * 24, 100)}ms`;
                        item.classList.add('is-cmd-entering');
                        enterIndex++;
                        const cleanup = setTimeout(() => {
                            item.classList.remove('is-cmd-entering');
                            item.style.animationDelay = '';
                        }, 390);
                        flipCleanupTimers.set(item, cleanup);
                    }
                });
            }
        }

        nextGroupPlans.forEach(({ group, container, matched, excluded }) => {
            if (container) {
                matched.forEach(({ item }) => {
                    item.hidden = false;
                    item.classList.remove('is-cmd-entering');
                    item.style.animationDelay = '';
                    container.appendChild(item);

                    if (shouldAnimate && !prevVisibleSet.has(item)) {
                        item.style.animationDelay = `${Math.min(enterIndex * 24, 120)}ms`;
                        item.classList.add('is-cmd-entering');
                        enterIndex++;
                        const cleanup = setTimeout(() => {
                            item.classList.remove('is-cmd-entering');
                            item.style.animationDelay = '';
                        }, 390);
                        flipCleanupTimers.set(item, cleanup);
                    }
                });
                excluded.forEach(({ item }) => {
                    item.hidden = true;
                    item.classList.remove('is-cmd-entering');
                    item.style.animationDelay = '';
                    container.appendChild(item);
                });
            }

            group.hidden = matched.length === 0;
            const countEl = group.querySelector('.cmd-group-count');
            if (countEl) countEl.textContent = String(matched.length);
        });

        if (emptyEl) emptyEl.hidden = nextVisibleList.length > 0;

        // Step 3: PLAY — Smooth container height morph + FLIP glide on surviving rows/headers + exit ghosts
        if (shouldAnimate) {
            if (heightMorphTimer) clearTimeout(heightMorphTimer);
            resultsList.style.transition = 'none';
            resultsList.style.height = 'auto';
            const endHeight = resultsList.getBoundingClientRect().height;

            if (Math.abs(endHeight - startHeight) > 1) {
                resultsList.style.height = `${startHeight}px`;
                void resultsList.offsetHeight;
                resultsList.style.transition = 'height 260ms cubic-bezier(0.22, 1, 0.36, 1)';
                resultsList.style.height = `${endHeight}px`;
                heightMorphTimer = setTimeout(() => {
                    resultsList.style.height = '';
                    resultsList.style.transition = '';
                    heightMorphTimer = null;
                }, 280);
            } else {
                resultsList.style.height = '';
                resultsList.style.transition = '';
            }

            exitGhosts.forEach(ghost => {
                resultsList.appendChild(ghost);
                requestAnimationFrame(() => ghost.classList.add('is-exiting'));
                setTimeout(() => ghost.remove(), 210);
            });

            const animTargets = [];
            allGroups.forEach(group => {
                if (group.hidden) return;
                const headerEl = group.querySelector('.cmd-group-header');
                if (headerEl && prevRects.has(headerEl)) animTargets.push(headerEl);
            });
            nextVisibleList.forEach(item => {
                if (prevRects.has(item)) animTargets.push(item);
            });

            animTargets.forEach(el => {
                const prev = prevRects.get(el);
                const next = el.getBoundingClientRect();
                const dy = prev.top - next.top;
                if (Math.abs(dy) < 0.5) return;

                el.style.transition = 'none';
                el.style.transform = `translate3d(0, ${dy.toFixed(2)}px, 0)`;
                void el.offsetHeight;
                el.style.transition = 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)';
                el.style.transform = 'translate3d(0, 0, 0)';
                const cleanup = setTimeout(() => {
                    el.style.transition = '';
                    el.style.transform = '';
                }, 320);
                flipCleanupTimers.set(el, cleanup);
            });
        } else {
            if (heightMorphTimer) clearTimeout(heightMorphTimer);
            resultsList.style.height = '';
            resultsList.style.transition = '';
        }

        lastOrderKey = nextOrderKey;
        prevVisibleSet = nextVisibleSet;
        updateHighlight(0, !shouldAnimate);
    }

    function openPalette(fromTrigger = null) {
        activeTrigger = fromTrigger || trigger;
        const startRect = activeTrigger && activeTrigger.offsetParent !== null ? activeTrigger.getBoundingClientRect() : null;

        renderRecentItems();
        input.value = '';
        filterCommands({ animate: false });
        resultsList.scrollTop = 0;

        backdrop.hidden = false;
        backdrop.setAttribute('aria-hidden', 'false');
        trigger?.setAttribute('aria-expanded', 'true');
        document.body.classList.add('modal-locked');

        if (startRect && !isReducedMotion()) {
            dialog.style.transition = 'none';
            dialog.style.transform = '';
            void backdrop.offsetHeight;
            const endRect = dialog.getBoundingClientRect();
            const dx = startRect.left - endRect.left;
            const dy = startRect.top - endRect.top;
            const sx = Math.max(0.25, startRect.width / endRect.width);
            const sy = Math.max(0.12, startRect.height / endRect.height);

            dialog.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
            dialog.style.opacity = '0.6';
            void dialog.offsetHeight;

            requestAnimationFrame(() => {
                backdrop.classList.add('is-open');
                dialog.style.transition = 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease';
                dialog.style.transform = 'translate3d(0, 0, 0) scale(1)';
                dialog.style.opacity = '1';
            });
        } else {
            dialog.style.transform = '';
            dialog.style.opacity = '1';
            requestAnimationFrame(() => backdrop.classList.add('is-open'));
        }

        setTimeout(() => input.focus(), 60);
    }

    function closePalette(restoreFocus = true) {
        if (!backdrop.classList.contains('is-open')) return;
        const endTriggerRect = activeTrigger && activeTrigger.offsetParent !== null ? activeTrigger.getBoundingClientRect() : null;

        backdrop.classList.remove('is-open');
        trigger?.setAttribute('aria-expanded', 'false');

        if (endTriggerRect && !isReducedMotion()) {
            const curRect = dialog.getBoundingClientRect();
            const dx = endTriggerRect.left - curRect.left;
            const dy = endTriggerRect.top - curRect.top;
            const sx = Math.max(0.25, endTriggerRect.width / curRect.width);
            const sy = Math.max(0.12, endTriggerRect.height / curRect.height);

            dialog.style.transition = 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease';
            dialog.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
            dialog.style.opacity = '0';
        }

        setTimeout(() => {
            clearCmdExitGhosts();
            if (heightMorphTimer) {
                clearTimeout(heightMorphTimer);
                heightMorphTimer = null;
            }
            resultsList.style.height = '';
            resultsList.style.transition = '';
            backdrop.hidden = true;
            backdrop.setAttribute('aria-hidden', 'true');
            dialog.style.transition = '';
            dialog.style.transform = '';
            dialog.style.opacity = '';
            document.body.classList.remove('modal-locked');
            if (restoreFocus && activeTrigger && typeof activeTrigger.focus === 'function') {
                activeTrigger.focus();
            }
        }, isReducedMotion() ? 20 : 270);
    }

    function executeItem(item) {
        if (!item) return;
        const type = item.getAttribute('data-cmd-type');
        const target = item.getAttribute('data-cmd-target');

        recordCommandHistory(type, target);
        closePalette(false);

        setTimeout(() => {
            if (type === 'anchor' && target) {
                window.smoothGlideTo?.(target);
            } else if (type === 'case' && target) {
                const tileTitle = document.querySelector(`.project-tile[data-project-id="${target}"] .project-tile-title`);
                window.openProjectCaseStudy?.(target, tileTitle);
            } else if (type === 'action') {
                if (target === 'resume') window.openResumeModal?.(trigger);
                else if (target === 'toggle-theme') window.togglePortfolioTheme?.();
                else if (target === 'replay-intro') window.replayOpeningSequence?.();
                else if (target === 'copy-email') {
                    window.smoothGlideTo?.('#contact');
                    setTimeout(() => document.getElementById('copyEmailBtn')?.click(), 520);
                }
            }
        }, isReducedMotion() ? 30 : 240);
    }

    if (trigger) trigger.addEventListener('click', () => openPalette(trigger));
    if (footerTrigger) footerTrigger.addEventListener('click', () => openPalette(footerTrigger));

    backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closePalette(true);
    });

    input.addEventListener('input', () => filterCommands({ animate: true }));

    if (recentClearBtn) {
        recentClearBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            recentKeys = [];
            persistRecentKeys();
            filterCommands({ animate: true });
            renderRecentItems();
            input.focus();
        });
    }

    resultsList.addEventListener('click', (e) => {
        const item = e.target.closest('.cmd-item:not(.cmd-item-exit-ghost)');
        if (item && resultsList.contains(item)) {
            executeItem(item);
        }
    });

    resultsList.addEventListener('mouseover', (e) => {
        const item = e.target.closest('.cmd-item:not(.cmd-item-exit-ghost)');
        if (!item || !resultsList.contains(item)) return;
        const visible = getVisibleItems();
        const idx = visible.indexOf(item);
        if (idx !== -1 && idx !== highlightedIdx) updateHighlight(idx, false);
    });

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (backdrop.classList.contains('is-open')) closePalette(true);
            else openPalette(trigger);
            return;
        }

        if (!backdrop.classList.contains('is-open')) return;

        if (e.key === 'Escape') {
            e.preventDefault();
            closePalette(true);
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            updateHighlight(highlightedIdx + 1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            updateHighlight(highlightedIdx - 1);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            const visible = getVisibleItems();
            if (visible[highlightedIdx]) executeItem(visible[highlightedIdx]);
        }
    });
}

/* ==========================================================================
   12. Native Top-Layer Resume <dialog> (Light-Dismiss + Exit Transition Fallback)
   ========================================================================== */
function initResumeModal() {
    const modal = document.getElementById('resumeModal');
    const openBtns = document.querySelectorAll('#openResumeModalBtn, #introResumeBtn');
    const closeBtn = document.getElementById('closeResumeModalBtn');
    const closeFooterBtn = document.getElementById('closeResumeModalFooterBtn');

    if (!modal || typeof modal.showModal !== 'function') return;

    let lastFocusedTrigger = null;
    let supportsDisplayTransition;

    function canTransitionDisplay() {
        if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
        if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
            return false;
        }
        const probe = document.createElement('div');
        probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
        document.body.appendChild(probe);
        getComputedStyle(probe).display;
        probe.style.display = 'none';
        supportsDisplayTransition = getComputedStyle(probe).display === 'block';
        probe.remove();
        return supportsDisplayTransition;
    }

    function supportsTopLayerExit() {
        return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
    }

    function openModal(triggerEl) {
        if (modal.open) return;
        window.recordCommandHistory?.('action', 'resume');
        lastFocusedTrigger = triggerEl instanceof HTMLElement ? triggerEl : document.activeElement;
        modal.removeAttribute('data-closing');
        modal.showModal();
        openBtns.forEach(btn => btn.setAttribute('aria-expanded', 'true'));
        closeBtn?.focus();
    }

    async function closeModal() {
        if (!modal.open) return;

        if (!supportsTopLayerExit() && !isReducedMotion()) {
            modal.setAttribute('data-closing', '');
            const animations = modal.getAnimations({ subtree: true });
            if (animations.length > 0) {
                await Promise.race([
                    Promise.allSettled(animations.map(a => a.finished)),
                    new Promise(r => setTimeout(r, 600)),
                ]);
            }
            if (!modal.hasAttribute('data-closing')) return;
            modal.removeAttribute('data-closing');
        }

        modal.close();
    }

    window.openResumeModal = openModal;

    openBtns.forEach(btn => btn.addEventListener('click', () => openModal(btn)));
    closeBtn?.addEventListener('click', closeModal);
    closeFooterBtn?.addEventListener('click', closeModal);

    // Route native close requests (Esc / closedby light-dismiss) through animated exit helper
    modal.addEventListener('cancel', (event) => {
        if (!supportsTopLayerExit() && !isReducedMotion()) {
            event.preventDefault();
            closeModal();
        }
    });

    // Mandatory Safari fallback for declarative closedby="any" light-dismiss
    if (!('closedBy' in HTMLDialogElement.prototype)) {
        modal.addEventListener('click', (event) => {
            if (event.target !== modal) return;
            const rect = modal.getBoundingClientRect();
            const isInside = (
                rect.top <= event.clientY &&
                event.clientY <= rect.top + rect.height &&
                rect.left <= event.clientX &&
                event.clientX <= rect.left + rect.width
            );
            if (!isInside) closeModal();
        });
    }

    modal.addEventListener('close', () => {
        modal.removeAttribute('data-closing');
        openBtns.forEach(btn => btn.setAttribute('aria-expanded', 'false'));
        if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
            lastFocusedTrigger.focus();
        }
    });
}

/* ==========================================================================
   13. Focused Pointer-Tracking Card Spotlights
   ========================================================================== */
function initPointerSpotlights() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (isReducedMotion()) return;

    document.querySelectorAll('.spotlight-card').forEach(card => {
        card.addEventListener('pointermove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
            card.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
        }, { passive: true });
    });
}

/* ==========================================================================
   14. Direct Email Inline Copy with Local Proximity Feedback
   ========================================================================== */
function initEmailCopyProximity() {
    const copyBtn = document.getElementById('copyEmailBtn');
    const copyPill = document.getElementById('emailCopyPill');
    if (!copyBtn) return;

    const labelEl = copyBtn.querySelector('.copy-btn-label');
    let resetTimer = null;

    async function writeClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return true;
        }
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        let ok = false;
        try {
            ok = document.execCommand('copy');
        } catch (_) {
            ok = false;
        }
        document.body.removeChild(helper);
        return ok;
    }

    copyBtn.addEventListener('click', async () => {
        const email = copyBtn.getAttribute('data-copy-value') || '';
        if (!email) return;

        let copied = false;
        try {
            copied = await writeClipboard(email);
        } catch (_) {
            copied = false;
        }

        if (resetTimer) clearTimeout(resetTimer);
        copyBtn.classList.remove('is-copied');
        void copyBtn.offsetWidth;
        copyBtn.classList.add('is-copied');
        if (labelEl) labelEl.textContent = copied ? 'Copied' : 'Ready';

        if (copyPill) {
            copyPill.textContent = copied ? 'Email copied' : email;
            copyPill.setAttribute('aria-hidden', 'false');
            copyPill.classList.add('is-visible');
        }

        resetTimer = setTimeout(() => {
            copyBtn.classList.remove('is-copied');
            if (labelEl) labelEl.textContent = 'Copy';
            if (copyPill) {
                copyPill.classList.remove('is-visible');
                copyPill.setAttribute('aria-hidden', 'true');
            }
            resetTimer = null;
        }, 2100);
    });
}

/* ==========================================================================
   15. Progressive Contact Form (Inline Errors + Two-Beat Confirmation)
   ========================================================================== */
function initContactFormFlow() {
    const form = document.getElementById('studentContactForm');
    const formStage = document.getElementById('contactFormStage');
    const confirmStage = document.getElementById('contactConfirmStage');
    const submitBtn = document.getElementById('contactSubmitBtn');
    const resetBtn = document.getElementById('contactResetBtn');
    const confirmTitle = document.getElementById('confirmStageTitle');
    const confirmBody = document.getElementById('confirmStageBody');
    const confirmMeta = document.getElementById('confirmStageMeta');

    if (!form || !formStage || !confirmStage || !submitBtn) return;

    const submitLabel = submitBtn.querySelector('.submit-btn-label');
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const subjectInput = document.getElementById('contactSubject');
    const messageInput = document.getElementById('contactMessage');

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const supportsUserInvalid = window.CSS?.supports?.('selector(:user-invalid)') ?? false;
    const dirtyState = new WeakMap();
    const announced = new WeakSet();

    // Single polite live region for accessible post-interaction error announcements
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.className = 'visually-hidden';
    document.body.append(announcer);
    let announceTimer = null;
    let announcedField = null;

    function linkError(inputEl, shown) {
        const errorId = inputEl?.dataset?.error;
        if (!errorId) return;
        const ids = (inputEl.getAttribute('aria-describedby') || '').split(/\s+/).filter(id => id && id !== errorId);
        if (shown) ids.push(errorId);
        if (ids.length) inputEl.setAttribute('aria-describedby', ids.join(' '));
        else inputEl.removeAttribute('aria-describedby');
    }

    function announceFieldError(inputEl) {
        const errorId = inputEl?.dataset?.error;
        const errorEl = errorId ? document.getElementById(errorId) : null;
        if (!errorEl) return;
        const label = inputEl.labels?.[0] ? `${inputEl.labels[0].textContent.replace('*', '').trim()}: ` : '';
        clearTimeout(announceTimer);
        announcer.textContent = '';
        announcedField = inputEl;
        announceTimer = setTimeout(() => {
            announcer.textContent = label + errorEl.textContent.trim();
        }, 450);
    }

    function setFieldError(inputEl, message, announce = false) {
        if (!inputEl) return;
        const group = inputEl.closest('.form-group');
        const errorId = inputEl.dataset?.error;
        const errorEl = errorId ? document.getElementById(errorId) : null;

        if (message) {
            if (group) {
                group.classList.add('has-error');
                group.classList.remove('is-shaking');
                void group.offsetWidth;
                group.classList.add('is-shaking');
            }
            if (!supportsUserInvalid) {
                inputEl.classList.add('user-invalid-fallback');
                inputEl.classList.remove('user-valid-fallback');
            }
            inputEl.setAttribute('aria-invalid', 'true');
            linkError(inputEl, true);
            if (errorEl) errorEl.textContent = message;
            if (announce && !announced.has(inputEl)) {
                announceFieldError(inputEl);
                announced.add(inputEl);
            }
        } else {
            if (group) group.classList.remove('has-error', 'is-shaking');
            if (!supportsUserInvalid) {
                inputEl.classList.remove('user-invalid-fallback');
                if (inputEl.value.trim()) inputEl.classList.add('user-valid-fallback');
            }
            inputEl.setAttribute('aria-invalid', 'false');
            linkError(inputEl, false);
            announced.delete(inputEl);
            if (announcedField === inputEl) {
                clearTimeout(announceTimer);
                announcer.textContent = '';
            }
        }
    }

    function validateSingleField(inputEl, announce = false) {
        if (!inputEl) return true;
        const val = inputEl.value.trim();
        if (inputEl === nameInput && !val) {
            setFieldError(inputEl, 'Please enter your name.', announce);
            return false;
        }
        if (inputEl === emailInput && (!val || !EMAIL_REGEX.test(val))) {
            setFieldError(inputEl, 'Please enter a valid email address (e.g. name@company.com).', announce);
            return false;
        }
        if (inputEl === messageInput && !val) {
            setFieldError(inputEl, 'Please write a brief message before sending.', announce);
            return false;
        }
        setFieldError(inputEl, '');
        return true;
    }

    [nameInput, emailInput, messageInput].forEach(el => {
        if (!el) return;
        el.addEventListener('blur', () => {
            const state = dirtyState.get(el) || { touched: false };
            if (state.touched) validateSingleField(el, true);
        });
        el.addEventListener('input', () => {
            dirtyState.set(el, { touched: true });
            if (el.getAttribute('aria-invalid') === 'true' || el.closest('.form-group')?.classList.contains('has-error')) {
                validateSingleField(el, false);
            }
        });
    });

    function showConfirmTwoBeat(senderName, senderEmail, senderSubject) {
        const cleanName = senderName.trim();
        if (confirmTitle) confirmTitle.textContent = `Thanks for reaching out, ${cleanName}`;
        if (confirmBody) confirmBody.textContent = 'Your message was received. I review notes regularly and will reply directly to your email.';
        if (confirmMeta) {
            const topic = senderSubject.trim() ? ` · Topic: ${senderSubject.trim()}` : '';
            confirmMeta.textContent = `Reply address: ${senderEmail.trim()}${topic}`;
        }

        if (isReducedMotion()) {
            formStage.hidden = true;
            confirmStage.hidden = false;
            confirmStage.classList.add('is-entering');
            resetBtn?.focus();
            return;
        }

        formStage.classList.remove('is-entering');
        formStage.classList.add('is-exiting');

        setTimeout(() => {
            formStage.hidden = true;
            formStage.classList.remove('is-exiting');
            confirmStage.hidden = false;
            confirmStage.classList.remove('is-exiting', 'is-entering');
            void confirmStage.offsetWidth;
            confirmStage.classList.add('is-entering');
            resetBtn?.focus();
        }, 230);
    }

    function restoreFormTwoBeat() {
        form.reset();
        [nameInput, emailInput, messageInput].forEach(el => {
            if (el) {
                dirtyState.delete(el);
                el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
            }
            setFieldError(el, '');
        });
        submitBtn.disabled = false;
        submitBtn.classList.remove('is-loading', 'is-done');
        if (submitLabel) submitLabel.textContent = 'Send Note';

        if (isReducedMotion()) {
            confirmStage.hidden = true;
            confirmStage.classList.remove('is-entering', 'is-exiting');
            formStage.hidden = false;
            nameInput?.focus();
            return;
        }

        confirmStage.classList.remove('is-entering');
        confirmStage.classList.add('is-exiting');

        setTimeout(() => {
            confirmStage.hidden = true;
            confirmStage.classList.remove('is-exiting');
            formStage.hidden = false;
            formStage.classList.remove('is-exiting', 'is-entering');
            void formStage.offsetWidth;
            formStage.classList.add('is-entering');
            nameInput?.focus();
        }, 230);
    }

    resetBtn?.addEventListener('click', restoreFormTwoBeat);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nameVal = (nameInput?.value || '').trim();
        const emailVal = (emailInput?.value || '').trim();
        const subjectVal = (subjectInput?.value || '').trim();
        const messageVal = (messageInput?.value || '').trim();

        let firstInvalid = null;

        if (!validateSingleField(nameInput, false)) {
            firstInvalid = firstInvalid || nameInput;
        }

        if (!validateSingleField(emailInput, false)) {
            firstInvalid = firstInvalid || emailInput;
        }

        if (!validateSingleField(messageInput, false)) {
            firstInvalid = firstInvalid || messageInput;
        }

        if (firstInvalid) {
            firstInvalid.focus();
            return;
        }

        submitBtn.disabled = true;
        submitBtn.classList.add('is-loading');
        if (submitLabel) submitLabel.textContent = 'Sending...';

        const payload = new FormData(form);
        payload.set('student_contact_submit', '1');

        try {
            await fetch(window.location.pathname + window.location.search, {
                method: 'POST',
                body: payload,
                headers: { 'X-Requested-With': 'fetch' },
            });
        } catch (_) {}

        submitBtn.classList.remove('is-loading');
        submitBtn.classList.add('is-done');
        if (submitLabel) submitLabel.textContent = 'Sent';

        setTimeout(() => {
            showConfirmTwoBeat(nameVal, emailVal, subjectVal);
        }, isReducedMotion() ? 40 : 420);
    });
}
