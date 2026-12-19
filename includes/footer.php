<?php
/**
 * Site Footer Template
 * Editorial colophon, shared-element Command Palette (Ctrl/Cmd+K),
 * Resume Modal, Mobile Floating Dock, and cache-busted JS engine.
 */

$jsVersion = @filemtime(__DIR__ . '/../assets/js/main.js') ?: '2';
?>
<footer class="site-footer">
    <div class="container">
        <div class="footer-inner">
            <div class="footer-brand">
                <span class="footer-mark"><?= render_icon('brand-mark', 'brand-mark-svg') ?></span>
                <span>&copy; <?= date('Y') ?> <?= htmlspecialchars($data['site']['author']) ?></span>
            </div>
            <div class="footer-links">
                <a href="#overview" class="footer-link">Back to top</a>
                <span class="footer-dot" aria-hidden="true">&middot;</span>
                <a href="<?= htmlspecialchars($data['socials']['github']['url']) ?>" target="_blank" rel="noopener noreferrer" class="footer-link">GitHub</a>
                <span class="footer-dot" aria-hidden="true">&middot;</span>
                <button type="button" class="footer-link footer-link-btn" id="footerCmdTrigger">Quick Jump (Ctrl K)</button>
            </div>
        </div>
    </div>
</footer>

<!-- Shared-Element Command Palette (Ctrl+K / Cmd+K) -->
<div class="cmd-backdrop" id="commandPaletteBackdrop" role="dialog" aria-modal="true" aria-label="Quick navigation and actions" aria-hidden="true" hidden>
    <div class="cmd-dialog" id="commandPaletteDialog">
        <div class="cmd-search-header">
            <span class="cmd-search-icon" aria-hidden="true"><?= render_icon('search', 'icon') ?></span>
            <input type="text"
                   id="cmdPaletteInput"
                   class="cmd-search-input"
                   placeholder="Jump to section, open case study, or run action..."
                   autocomplete="off"
                   aria-label="Filter commands">
            <kbd class="cmd-esc-kbd" aria-hidden="true">ESC</kbd>
        </div>

        <div class="cmd-results-list" id="cmdResultsList" role="listbox" aria-label="Available commands">
            <div class="cmd-group cmd-group--recent" id="cmdRecentGroup" role="group" aria-labelledby="cmdGroupRecent" hidden>
                <div class="cmd-group-header" id="cmdGroupRecent">
                    <span class="cmd-group-label">Recent</span>
                    <div class="cmd-group-header-actions">
                        <button type="button" class="cmd-recent-clear" id="cmdRecentClearBtn" aria-label="Clear recent history">Clear</button>
                        <span class="cmd-group-count" id="cmdRecentCount" aria-hidden="true">0</span>
                    </div>
                </div>
                <div class="cmd-group-items" id="cmdRecentList"></div>
            </div>

            <div class="cmd-group" role="group" aria-labelledby="cmdGroupSections">
                <div class="cmd-group-header" id="cmdGroupSections">
                    <span class="cmd-group-label">Sections</span>
                    <span class="cmd-group-count" aria-hidden="true">4</span>
                </div>
                <div class="cmd-group-items">
                    <button type="button" class="cmd-item is-highlighted" role="option" data-cmd-type="anchor" data-cmd-target="#overview" data-cmd-keywords="overview hero home intro top">
                        <span class="cmd-item-main">
                            <span class="cmd-item-icon" aria-hidden="true"><?= render_icon('compass', 'icon') ?></span>
                            <span class="cmd-item-title">Overview &amp; Live Index</span>
                        </span>
                        <span class="cmd-item-hint">01</span>
                    </button>
                    <button type="button" class="cmd-item" role="option" data-cmd-type="anchor" data-cmd-target="#work" data-cmd-keywords="work projects systems portfolio archive">
                        <span class="cmd-item-main">
                            <span class="cmd-item-icon" aria-hidden="true"><?= render_icon('grid', 'icon') ?></span>
                            <span class="cmd-item-title">Selected Work</span>
                        </span>
                        <span class="cmd-item-hint">02</span>
                    </button>
                    <button type="button" class="cmd-item" role="option" data-cmd-type="anchor" data-cmd-target="#foundations" data-cmd-keywords="foundations coursework craft demos skills bsit nu baliwag">
                        <span class="cmd-item-main">
                            <span class="cmd-item-icon" aria-hidden="true"><?= render_icon('layers', 'icon') ?></span>
                            <span class="cmd-item-title">Foundations &amp; Engineering Craft</span>
                        </span>
                        <span class="cmd-item-hint">03</span>
                    </button>
                    <button type="button" class="cmd-item" role="option" data-cmd-type="anchor" data-cmd-target="#contact" data-cmd-keywords="contact email ojt practicum hire message">
                        <span class="cmd-item-main">
                            <span class="cmd-item-icon" aria-hidden="true"><?= render_icon('mail', 'icon') ?></span>
                            <span class="cmd-item-title">Contact &amp; OJT Inquiry</span>
                        </span>
                        <span class="cmd-item-hint">04</span>
                    </button>
                </div>
            </div>

            <div class="cmd-group" role="group" aria-labelledby="cmdGroupActions">
                <div class="cmd-group-header" id="cmdGroupActions">
                    <span class="cmd-group-label">Quick Actions</span>
                    <span class="cmd-group-count" aria-hidden="true">4</span>
                </div>
                <div class="cmd-group-items">
                    <button type="button" class="cmd-item" role="option" data-cmd-type="action" data-cmd-target="replay-intro" data-cmd-keywords="replay reopen restart intro opening sequence motion animation transition monogram dock">
                        <span class="cmd-item-main">
                            <span class="cmd-item-icon" aria-hidden="true"><?= render_icon('rotate-ccw', 'icon') ?></span>
                            <span class="cmd-item-title">Replay Opening Sequence</span>
                        </span>
                        <span class="cmd-item-hint">Motion</span>
                    </button>
                    <button type="button" class="cmd-item" role="option" data-cmd-type="action" data-cmd-target="resume" data-cmd-keywords="resume cv pdf education">
                        <span class="cmd-item-main">
                            <span class="cmd-item-icon" aria-hidden="true"><?= render_icon('download', 'icon') ?></span>
                            <span class="cmd-item-title">Open Resume / Curriculum Vitae</span>
                        </span>
                        <span class="cmd-item-hint">Modal</span>
                    </button>
                    <button type="button" class="cmd-item" role="option" data-cmd-type="action" data-cmd-target="toggle-theme" data-cmd-keywords="theme dark light mode switch appearance">
                        <span class="cmd-item-main">
                            <span class="cmd-item-icon" aria-hidden="true"><?= render_icon('sliders', 'icon') ?></span>
                            <span class="cmd-item-title">Toggle Dark / Light Theme</span>
                        </span>
                        <span class="cmd-item-hint">Theme</span>
                    </button>
                    <button type="button" class="cmd-item" role="option" data-cmd-type="action" data-cmd-target="copy-email" data-cmd-keywords="copy email address johnsenenestrella">
                        <span class="cmd-item-main">
                            <span class="cmd-item-icon" aria-hidden="true"><?= render_icon('copy', 'icon') ?></span>
                            <span class="cmd-item-title">Copy Email Address</span>
                        </span>
                        <span class="cmd-item-hint"><?= htmlspecialchars($data['site']['email']) ?></span>
                    </button>
                </div>
            </div>

            <div class="cmd-group" role="group" aria-labelledby="cmdGroupCases">
                <div class="cmd-group-header" id="cmdGroupCases">
                    <span class="cmd-group-label">Case Studies</span>
                    <span class="cmd-group-count" aria-hidden="true"><?= count($data['projects']) ?></span>
                </div>
                <div class="cmd-group-items">
                    <?php foreach ($data['projects'] as $proj): ?>
                        <button type="button"
                                class="cmd-item"
                                role="option"
                                data-cmd-type="case"
                                data-cmd-target="<?= htmlspecialchars($proj['id']) ?>"
                                data-cmd-keywords="<?= htmlspecialchars(strtolower($proj['title'] . ' ' . $proj['category'] . ' ' . implode(' ', $proj['tags']))) ?>">
                            <span class="cmd-item-main">
                                <span class="cmd-item-icon" aria-hidden="true"><?= render_icon('code', 'icon') ?></span>
                                <span class="cmd-item-title"><?= htmlspecialchars($proj['title']) ?></span>
                            </span>
                            <span class="cmd-item-hint">Case Study</span>
                        </button>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>

        <div class="cmd-empty" id="cmdEmpty" hidden>No matching commands found.</div>

        <div class="cmd-footer-hints" aria-hidden="true">
            <span><kbd>&uarr;</kbd> <kbd>&darr;</kbd> Navigate</span>
            <span><kbd>&crarr;</kbd> Open</span>
            <span><kbd>ESC</kbd> Close</span>
        </div>
    </div>
</div>

<?php
require_once __DIR__ . '/resume_modal.php';
require_once __DIR__ . '/mobile_nav.php';
?>

<script src="assets/js/main.js?v=<?= $jsVersion ?>"></script>
</body>
</html>
