<?php
/**
 * Site Header Template
 * Architectural top bar with bespoke emblem & wordmark, left-anchored nav links,
 * shared-element Command Palette trigger (Ctrl/Cmd+K), Resume CTA, theme switcher,
 * and frosted liquid-glass mobile drawer.
 */

$cssVersion = @filemtime(__DIR__ . '/../assets/css/style.css') ?: '2';
?>
<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
    <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f1f3f6">
    <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0c0d11">
    <meta name="color-scheme" content="dark">
    <script>
        (function () {
            try {
                var saved = localStorage.getItem('portfolio-theme');
                var scheme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
                var meta = document.querySelector('meta[name="color-scheme"]');
                if (meta) meta.content = scheme;
                document.documentElement.setAttribute('data-theme', scheme);

                var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                var hash = window.location.hash;
                var isDeepLink = hash && hash !== '#' && hash !== '#overview';
                if (!reduced && !isDeepLink) {
                    var seen = sessionStorage.getItem('portfolio-intro-seen') === '1';
                    document.documentElement.setAttribute('data-hero-unmask', 'pending');
                    if (!seen) {
                        document.documentElement.setAttribute('data-intro', 'pending');
                    }
                    setTimeout(function () {
                        if (document.documentElement.getAttribute('data-intro') === 'pending') {
                            document.documentElement.setAttribute('data-intro', 'done');
                        }
                        if (document.documentElement.getAttribute('data-hero-unmask') === 'pending') {
                            document.documentElement.setAttribute('data-hero-unmask', 'done');
                        }
                    }, 3600);
                }
            } catch (_) {}
        })();
    </script>
    <title><?= htmlspecialchars($data['site']['title']) ?></title>
    <meta name="description" content="<?= htmlspecialchars($data['site']['meta_description']) ?>">
    <meta name="author" content="<?= htmlspecialchars($data['site']['author']) ?>">

    <meta property="og:type" content="website">
    <meta property="og:title" content="<?= htmlspecialchars($data['site']['title']) ?>">
    <meta property="og:description" content="<?= htmlspecialchars($data['site']['meta_description']) ?>">

    <link rel="preconnect" href="https://api.fontshare.com" crossorigin>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800,900&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">

    <link rel="stylesheet" href="assets/css/style.css?v=<?= $cssVersion ?>">
</head>
<body>

<!-- Editorial Opening Sequence (Shared-Element Brand Lockup Dock & Architectural Page Assembly) -->
<div class="intro-curtain" id="introCurtain" aria-hidden="true">
    <div class="intro-curtain-bg" id="introCurtainBg">
        <div class="intro-curtain-grid" aria-hidden="true"></div>
    </div>

    <div class="intro-stage" id="introStage">
        <div class="intro-brand-lockup" id="introBrandLockup">
            <div class="intro-emblem-dock" id="introEmblemDock">
                <svg class="intro-brand-svg" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect class="intro-mark-frame" x="1.25" y="1.25" width="25.5" height="25.5" rx="6.75" stroke="currentColor" stroke-width="1.5" pathLength="100"/>
                    <path class="intro-mark-j" d="M16.5 7.5v8.25c0 2.65-1.65 4.25-4.35 4.25-1.75 0-3.1-.75-3.9-1.95" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" pathLength="100"/>
                    <circle class="intro-mark-dot" cx="19.25" cy="19.25" r="1.75" fill="currentColor"/>
                </svg>
            </div>
            <span class="intro-wordmark-dock" id="introWordmarkDock"><?= htmlspecialchars($data['site']['author']) ?></span>
        </div>

        <div class="intro-role-line" id="introRoleLine">
            <span class="intro-role-rule" aria-hidden="true"></span>
            <span class="intro-role-text">Frontend &amp; Web Systems</span>
            <span class="intro-role-rule" aria-hidden="true"></span>
        </div>
    </div>

    <button type="button" class="intro-skip-hint" id="introSkipBtn" tabindex="-1">Skip</button>
</div>

<!-- Scroll-Linked Reading Progress Hairline -->
<div class="reading-progress-track" aria-hidden="true">
    <div class="reading-progress-fill" id="readingProgressFill"></div>
</div>

<a href="#mainContent" class="skip-link">Skip to main content</a>

<!-- Purposeful Architectural Header -->
<header class="site-header" id="siteHeader">
    <div class="header-inner">
        <div class="header-left">
            <a href="#overview" class="header-brand" aria-label="<?= htmlspecialchars($data['site']['author']) ?> — Back to top">
                <span class="header-emblem" id="headerBrandEmblem"><?= render_icon('brand-mark', 'brand-mark-svg') ?></span>
                <span class="header-wordmark" id="headerBrandWordmark"><?= htmlspecialchars($data['site']['author']) ?></span>
            </a>

            <span class="header-divider" aria-hidden="true"></span>

            <nav class="header-nav" id="headerNav" aria-label="Primary navigation">
                <a href="#overview" class="header-nav-link is-active" data-nav="overview">Overview</a>
                <a href="#work" class="header-nav-link" data-nav="work">Work</a>
                <a href="#foundations" class="header-nav-link" data-nav="foundations">Foundations</a>
                <a href="#contact" class="header-nav-link" data-nav="contact">Contact</a>
                <span class="header-nav-underline" id="headerNavUnderline" aria-hidden="true"></span>
            </nav>
        </div>

        <div class="header-right">
            <button type="button"
                    class="cmd-trigger-btn"
                    id="cmdPaletteTrigger"
                    aria-label="Open quick jump and search menu"
                    aria-haspopup="dialog"
                    aria-expanded="false"
                    aria-controls="commandPaletteBackdrop">
                <?= render_icon('search', 'icon cmd-trigger-icon') ?>
                <span class="cmd-trigger-label">Jump to...</span>
                <kbd class="cmd-trigger-kbd" aria-hidden="true">Ctrl K</kbd>
            </button>

            <button type="button"
                    class="btn btn-secondary btn-sm header-resume-btn"
                    id="openResumeModalBtn"
                    aria-haspopup="dialog"
                    aria-expanded="false"
                    aria-controls="resumeModal">
                <?= render_icon('download', 'icon') ?>
                <span>Resume</span>
            </button>

            <button type="button"
                    class="icon-action-btn theme-toggle-btn"
                    id="themeToggleBtn"
                    aria-label="Toggle dark and light theme"
                    title="Switch theme">
                <span class="icon-sun" aria-hidden="true"><?= render_icon('sun', 'icon') ?></span>
                <span class="icon-moon" aria-hidden="true"><?= render_icon('moon', 'icon') ?></span>
            </button>

            <button type="button"
                    class="icon-action-btn mobile-drawer-trigger"
                    id="mobileMenuBtn"
                    aria-label="Open navigation menu"
                    aria-expanded="false"
                    aria-controls="mobileGlassDrawer">
                <span class="hamburger-lines" aria-hidden="true">
                    <span></span>
                    <span></span>
                </span>
            </button>
        </div>
    </div>
</header>

<!-- Frosted Liquid-Glass Mobile Navigation Drawer -->
<div class="mobile-drawer-overlay" id="mobileDrawerOverlay" aria-hidden="true"></div>
<aside class="mobile-glass-drawer" id="mobileGlassDrawer" aria-label="Mobile navigation menu" aria-hidden="true">
    <div class="mobile-drawer-inner">
        <div class="mobile-drawer-label">Navigate</div>
        <nav class="mobile-drawer-nav" id="mobileDrawerNav">
            <div class="mobile-drawer-pill" id="mobileDrawerPill" aria-hidden="true"></div>
            <a href="#overview" class="mobile-drawer-link is-active" data-nav="overview">
                <span class="drawer-num">01</span>
                <span>Overview</span>
            </a>
            <a href="#work" class="mobile-drawer-link" data-nav="work">
                <span class="drawer-num">02</span>
                <span>Selected Work</span>
            </a>
            <a href="#foundations" class="mobile-drawer-link" data-nav="foundations">
                <span class="drawer-num">03</span>
                <span>Foundations &amp; Craft</span>
            </a>
            <a href="#contact" class="mobile-drawer-link" data-nav="contact">
                <span class="drawer-num">04</span>
                <span>Contact</span>
            </a>
        </nav>

        <div class="mobile-drawer-divider"></div>

        <div class="mobile-drawer-actions">
            <button type="button" class="btn btn-primary btn-sm mobile-drawer-cta" id="drawerResumeBtn">
                <?= render_icon('download', 'icon') ?>
                <span>View Resume / CV</span>
            </button>
            <a href="<?= htmlspecialchars($data['socials']['github']['url']) ?>"
               target="_blank"
               rel="noopener noreferrer"
               class="btn btn-secondary btn-sm mobile-drawer-cta">
                <?= render_icon('github', 'icon') ?>
                <span>GitHub <?= htmlspecialchars($data['socials']['github']['handle']) ?></span>
            </a>
        </div>
    </div>
</aside>
