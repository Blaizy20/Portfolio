<?php
/**
 * Section 02: Selected Work (Scalable Filter Toolbar + FLIP Grid + Zero-Shift Tiles + Fullscreen Reader)
 * Section 03: Craft & Academic Foundations (Asymmetric 5fr/7fr Bento with Kinetic Mini-Demos)
 */

function render_student_project_diagram(string $id): string {
    switch ($id) {
        case 'credencelend':
            return <<<SVG
            <svg class="project-diagram-svg" viewBox="0 0 540 132" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect class="diag-node" x="12" y="20" width="146" height="92" rx="10" stroke-width="1.25"/>
                <text class="diag-title" x="85" y="47" text-anchor="middle">Staff Web Portal</text>
                <text class="diag-sub" x="85" y="68" text-anchor="middle">Admin &amp; Cashier</text>
                <line class="diag-rule" x1="28" y1="78" x2="142" y2="78" stroke-width="1"/>
                <text class="diag-muted" x="85" y="96" text-anchor="middle">Mobile Member App</text>

                <line class="diagram-flow-line" x1="162" y1="66" x2="192" y2="66" stroke-width="1.5" stroke-dasharray="3 3"/>
                <polygon class="diag-arrow" points="190,62 197,66 190,70"/>

                <rect class="diag-node diag-node--center" x="197" y="20" width="146" height="92" rx="10" stroke-width="1.5"/>
                <text class="diag-title" x="270" y="47" text-anchor="middle">RESTful API Core</text>
                <text class="diag-sub" x="270" y="68" text-anchor="middle">Tenant Middleware</text>
                <text class="diag-muted" x="270" y="92" text-anchor="middle">Role-Based Guard</text>

                <line class="diagram-flow-line" x1="347" y1="66" x2="377" y2="66" stroke-width="1.5" stroke-dasharray="3 3"/>
                <polygon class="diag-arrow" points="375,62 382,66 375,70"/>

                <rect class="diag-node" x="382" y="20" width="146" height="92" rx="10" stroke-width="1.25"/>
                <text class="diag-title" x="455" y="47" text-anchor="middle">Multi-Tenant DB</text>
                <text class="diag-sub" x="455" y="68" text-anchor="middle">MySQL Schema</text>
                <text class="diag-muted" x="455" y="92" text-anchor="middle">FK Audit Ledgers</text>
            </svg>
SVG;

        case 'ricemill-ecommerce':
            return <<<SVG
            <svg class="project-diagram-svg" viewBox="0 0 540 132" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect class="diag-node" x="12" y="20" width="146" height="92" rx="10" stroke-width="1.25"/>
                <text class="diag-title" x="85" y="47" text-anchor="middle">Storefront &amp; 3D</text>
                <text class="diag-sub" x="85" y="68" text-anchor="middle">6 Rice Varieties</text>
                <text class="diag-muted" x="85" y="92" text-anchor="middle">Kitchen &amp; Cart UI</text>

                <line class="diagram-flow-line" x1="162" y1="66" x2="192" y2="66" stroke-width="1.5" stroke-dasharray="3 3"/>
                <polygon class="diag-arrow" points="190,62 197,66 190,70"/>

                <rect class="diag-node diag-node--center" x="197" y="20" width="146" height="92" rx="10" stroke-width="1.5"/>
                <text class="diag-title" x="270" y="47" text-anchor="middle">PHP Commerce API</text>
                <text class="diag-sub" x="270" y="68" text-anchor="middle">Checkout &amp; Stock</text>
                <text class="diag-muted" x="270" y="92" text-anchor="middle">Butil AI &amp; TTS</text>

                <line class="diagram-flow-line" x1="347" y1="66" x2="377" y2="66" stroke-width="1.5" stroke-dasharray="3 3"/>
                <polygon class="diag-arrow" points="375,62 382,66 375,70"/>

                <rect class="diag-node" x="382" y="20" width="146" height="92" rx="10" stroke-width="1.25"/>
                <text class="diag-title" x="455" y="47" text-anchor="middle">5-Module Admin</text>
                <text class="diag-sub" x="455" y="68" text-anchor="middle">Orders &amp; Media</text>
                <text class="diag-muted" x="455" y="92" text-anchor="middle">Inventory Ledger</text>
            </svg>
SVG;

        case 'blaizy-design-skill':
            return <<<SVG
            <svg class="project-diagram-svg" viewBox="0 0 540 132" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect class="diag-node" x="12" y="20" width="146" height="92" rx="10" stroke-width="1.25"/>
                <text class="diag-title" x="85" y="47" text-anchor="middle">SKILL.md Entry</text>
                <text class="diag-sub" x="85" y="68" text-anchor="middle">Art Direction Brief</text>
                <text class="diag-muted" x="85" y="92" text-anchor="middle">Scope Guardrails</text>

                <line class="diagram-flow-line" x1="162" y1="66" x2="192" y2="66" stroke-width="1.5" stroke-dasharray="3 3"/>
                <polygon class="diag-arrow" points="190,62 197,66 190,70"/>

                <rect class="diag-node diag-node--center" x="197" y="20" width="146" height="92" rx="10" stroke-width="1.5"/>
                <text class="diag-title" x="270" y="47" text-anchor="middle">Reference Specs</text>
                <text class="diag-sub" x="270" y="68" text-anchor="middle">53 Anti-Patterns</text>
                <text class="diag-muted" x="270" y="92" text-anchor="middle">Motion &amp; Recipes</text>

                <line class="diagram-flow-line" x1="347" y1="66" x2="377" y2="66" stroke-width="1.5" stroke-dasharray="3 3"/>
                <polygon class="diag-arrow" points="375,62 382,66 375,70"/>

                <rect class="diag-node" x="382" y="20" width="146" height="92" rx="10" stroke-width="1.25"/>
                <text class="diag-title" x="455" y="47" text-anchor="middle">Craft Audit Gate</text>
                <text class="diag-sub" x="455" y="68" text-anchor="middle">Zero-Slop Output</text>
                <text class="diag-muted" x="455" y="92" text-anchor="middle">Cross-Agent CLI</text>
            </svg>
SVG;

        case 'citywatch':
            return <<<SVG
            <svg class="project-diagram-svg" viewBox="0 0 540 132" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect class="diag-node" x="12" y="20" width="146" height="92" rx="10" stroke-width="1.25"/>
                <text class="diag-title" x="85" y="47" text-anchor="middle">Resident UI / UX</text>
                <text class="diag-sub" x="85" y="68" text-anchor="middle">Incident Reporting</text>
                <text class="diag-muted" x="85" y="92" text-anchor="middle">GPS Geolocation</text>

                <line class="diagram-flow-line" x1="162" y1="66" x2="192" y2="66" stroke-width="1.5" stroke-dasharray="3 3"/>
                <polygon class="diag-arrow" points="190,62 197,66 190,70"/>

                <rect class="diag-node diag-node--center" x="197" y="20" width="146" height="92" rx="10" stroke-width="1.5"/>
                <text class="diag-title" x="270" y="47" text-anchor="middle">Leaflet.js Engine</text>
                <text class="diag-sub" x="270" y="68" text-anchor="middle">Canvas Markers</text>
                <text class="diag-muted" x="270" y="92" text-anchor="middle">Django REST Core</text>

                <line class="diagram-flow-line" x1="347" y1="66" x2="377" y2="66" stroke-width="1.5" stroke-dasharray="3 3"/>
                <polygon class="diag-arrow" points="375,62 382,66 375,70"/>

                <rect class="diag-node" x="382" y="20" width="146" height="92" rx="10" stroke-width="1.25"/>
                <text class="diag-title" x="455" y="47" text-anchor="middle">Municipal Dash</text>
                <text class="diag-sub" x="455" y="68" text-anchor="middle">Live Heatmaps</text>
                <text class="diag-muted" x="455" y="92" text-anchor="middle">Resolution Stats</text>
            </svg>
SVG;

        case 'final-project':
            return <<<SVG
            <svg class="project-diagram-svg" viewBox="0 0 540 132" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect class="diag-node" x="12" y="20" width="146" height="92" rx="10" stroke-width="1.25"/>
                <text class="diag-title" x="85" y="47" text-anchor="middle">System Specs</text>
                <text class="diag-sub" x="85" y="68" text-anchor="middle">Role Flowcharts</text>
                <text class="diag-muted" x="85" y="92" text-anchor="middle">Transition Matrix</text>

                <line class="diagram-flow-line" x1="162" y1="66" x2="192" y2="66" stroke-width="1.5" stroke-dasharray="3 3"/>
                <polygon class="diag-arrow" points="190,62 197,66 190,70"/>

                <rect class="diag-node diag-node--center" x="197" y="20" width="146" height="92" rx="10" stroke-width="1.5"/>
                <text class="diag-title" x="270" y="47" text-anchor="middle">SQL Validation</text>
                <text class="diag-sub" x="270" y="68" text-anchor="middle">FK Integrity Suite</text>
                <text class="diag-muted" x="270" y="92" text-anchor="middle">Audit Queries</text>

                <line class="diagram-flow-line" x1="347" y1="66" x2="377" y2="66" stroke-width="1.5" stroke-dasharray="3 3"/>
                <polygon class="diag-arrow" points="375,62 382,66 375,70"/>

                <rect class="diag-node" x="382" y="20" width="146" height="92" rx="10" stroke-width="1.25"/>
                <text class="diag-title" x="455" y="47" text-anchor="middle">Railway Cloud</text>
                <text class="diag-sub" x="455" y="68" text-anchor="middle">Automated Deploy</text>
                <text class="diag-muted" x="455" y="92" text-anchor="middle">Live Verification</text>
            </svg>
SVG;

        case 'portfolio-site':
            return <<<SVG
            <svg class="project-diagram-svg" viewBox="0 0 540 132" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect class="diag-node" x="12" y="20" width="146" height="92" rx="10" stroke-width="1.25"/>
                <text class="diag-title" x="85" y="47" text-anchor="middle">Browser Client</text>
                <text class="diag-sub" x="85" y="68" text-anchor="middle">Semantic HTML5</text>
                <text class="diag-muted" x="85" y="92" text-anchor="middle">Zero Build Tools</text>

                <line class="diagram-flow-line" x1="162" y1="66" x2="192" y2="66" stroke-width="1.5" stroke-dasharray="3 3"/>
                <polygon class="diag-arrow" points="190,62 197,66 190,70"/>

                <rect class="diag-node diag-node--center" x="197" y="20" width="146" height="92" rx="10" stroke-width="1.5"/>
                <text class="diag-title" x="270" y="47" text-anchor="middle">Vanilla PHP Core</text>
                <text class="diag-sub" x="270" y="68" text-anchor="middle">data.php &amp; Partials</text>
                <text class="diag-muted" x="270" y="92" text-anchor="middle">WCAG 2.1 AA</text>

                <line class="diagram-flow-line" x1="347" y1="66" x2="377" y2="66" stroke-width="1.5" stroke-dasharray="3 3"/>
                <polygon class="diag-arrow" points="375,62 382,66 375,70"/>

                <rect class="diag-node" x="382" y="20" width="146" height="92" rx="10" stroke-width="1.25"/>
                <text class="diag-title" x="455" y="47" text-anchor="middle">Motion System</text>
                <text class="diag-sub" x="455" y="68" text-anchor="middle">FLIP &amp; Shared UI</text>
                <text class="diag-muted" x="455" y="92" text-anchor="middle">Reduced Motion</text>
            </svg>
SVG;

        default:
            return '';
    }
}

// Build category counts and rich payload for the fullscreen Case Study Reader
$categoryCounts = [];
$projectsPayload = [];
foreach ($data['projects'] as $idx => $project) {
    $cat = $project['category'];
    $categoryCounts[$cat] = ($categoryCounts[$cat] ?? 0) + 1;

    $liveUrl = $project['live_url'] ?? '';
    $hasDistinctLive = !empty($liveUrl) && $liveUrl !== ($project['github_url'] ?? '') && !str_starts_with($liveUrl, '#');
    $isFeatured = in_array($project['id'], ['credencelend', 'ricemill-ecommerce', 'blaizy-design-skill', 'citywatch'], true);

    $projectsPayload[] = [
        'index' => sprintf('%02d', $idx + 1),
        'id' => $project['id'],
        'title' => $project['title'],
        'subtitle' => $project['subtitle'],
        'category' => $cat,
        'badge' => $project['badge'],
        'tagline' => $project['tagline'],
        'context' => $project['context'],
        'what_broke' => $project['what_broke'],
        'takeaway' => $project['takeaway'],
        'tags' => $project['tags'],
        'github_url' => $project['github_url'],
        'live_url' => $hasDistinctLive ? $liveUrl : '',
        'featured' => $isFeatured,
        'diagram_svg' => render_student_project_diagram($project['id']),
    ];
}

$coreCourses = [
    [
        'num' => '01',
        'code' => 'IT 301',
        'discipline' => 'Web Systems',
        'title' => 'Client-Server & Dynamic Web',
        'desc' => 'Full-stack web development using server-side PHP 8 and relational MySQL, covering session security, CRUD lifecycles, and clean REST APIs.',
        'lesson' => 'Parameterized PDO queries and strict input validation prevent injection bugs by design.',
        'skills' => ['PHP 8', 'MySQL', 'REST APIs', 'Sessions'],
    ],
    [
        'num' => '02',
        'code' => 'IT 302',
        'discipline' => 'Databases',
        'title' => 'Relational DBMS & Normalization',
        'desc' => 'Relational database modeling, ERD design, 1NF–3NF schema normalization, ACID transaction safety, and strict foreign-key integrity.',
        'lesson' => 'Indexed tenant boundaries and normalized constraints keep multi-tenant queries predictable.',
        'skills' => ['SQL', '3NF Schema', 'ERD Design', 'ACID'],
    ],
    [
        'num' => '03',
        'code' => 'IT 304',
        'discipline' => 'Systems Analysis',
        'title' => 'Systems Analysis & Architecture',
        'desc' => 'Software development lifecycles, requirements modeling, UML flowcharts, Data Flow Diagrams, and deterministic role state matrices.',
        'lesson' => 'Mapping explicit role transitions before coding eliminated circular approval bugs.',
        'skills' => ['UML', 'DFD Specs', 'State Matrices', 'SDLC'],
    ],
    [
        'num' => '04',
        'code' => 'IT 303',
        'discipline' => 'Networking',
        'title' => 'Networking & Infrastructure',
        'desc' => 'OSI reference layers, IPv4 variable-length subnetting, switch and router VLAN setup, packet tracing, and access control fundamentals.',
        'lesson' => 'Tracing live packets made DNS resolution, subnet boundaries, and routing concrete.',
        'skills' => ['TCP/IP', 'IPv4 Subnetting', 'VLANs', 'Access Control'],
    ],
];
?>

<!-- =========================================================================
     SECTION 02: SELECTED WORK (ARCHIVE LEDGER + FLIP FILTER + FULLSCREEN READER)
     ========================================================================= -->
<section class="page-section work-section" id="work" tabindex="-1" aria-labelledby="workHeading">
    <div class="container">
        <div class="section-head reveal-block">
            <div class="section-head-meta">
                <span class="section-index">01</span>
                <span class="section-kicker">Selected Work</span>
            </div>
            <h2 class="section-title" id="workHeading">Systems shipped from schema to screen.</h2>
            <p class="section-subtitle">
                Cooperative lending infrastructure, interactive e-commerce, civic geospatial tools, and open-source design engineering systems. Filter by focus or open any project to read the full architecture breakdown and what broke along the way.
            </p>
        </div>

        <!-- Scalable Filter Toolbar (Search + Slot-Rolling Category Dropdown + Featured Toggle) -->
        <div class="work-toolbar reveal-block" id="workToolbar">
            <div class="work-search-wrap">
                <span class="work-search-icon" aria-hidden="true"><?= render_icon('search', 'icon') ?></span>
                <input type="search"
                       id="workSearchInput"
                       class="work-search-input"
                       placeholder="Search projects, PHP, Leaflet, SQL..."
                       aria-label="Search projects">
                <button type="button" class="work-search-clear" id="workSearchClear" aria-label="Clear search" hidden>
                    <?= render_icon('close', 'icon') ?>
                </button>
            </div>

            <div class="work-toolbar-controls">
                <!-- Custom Slot-Machine Focus Dropdown -->
                <div class="custom-dropdown" id="workCategoryDropdown">
                    <button type="button"
                            class="dropdown-trigger"
                            id="workCategoryTrigger"
                            aria-haspopup="listbox"
                            aria-expanded="false"
                            aria-controls="workCategoryMenu">
                        <span class="dropdown-prefix">Focus:</span>
                        <span class="dropdown-slot-mask" id="workCategorySlotMask">
                            <span class="dropdown-slot-val is-current">All</span>
                        </span>
                        <span class="dropdown-chevron" aria-hidden="true"><?= render_icon('chevron-down', 'icon') ?></span>
                    </button>

                    <div class="dropdown-menu" id="workCategoryMenu" role="listbox" aria-label="Filter projects by focus" aria-hidden="true">
                        <button type="button" class="dropdown-option is-selected" role="option" aria-selected="true" data-value="all" data-index="0">
                            <span class="dropdown-opt-label">All</span>
                            <span class="dropdown-opt-right">
                                <span class="dropdown-opt-count"><?= count($projectsPayload) ?></span>
                                <span class="dropdown-opt-check" aria-hidden="true"><?= render_icon('check', 'icon') ?></span>
                            </span>
                        </button>
                        <?php $optIdx = 1; foreach ($categoryCounts as $catName => $catCount): ?>
                            <button type="button" class="dropdown-option" role="option" aria-selected="false" data-value="<?= htmlspecialchars($catName) ?>" data-index="<?= $optIdx++ ?>">
                                <span class="dropdown-opt-label"><?= htmlspecialchars($catName) ?></span>
                                <span class="dropdown-opt-right">
                                    <span class="dropdown-opt-count"><?= $catCount ?></span>
                                    <span class="dropdown-opt-check" aria-hidden="true"><?= render_icon('check', 'icon') ?></span>
                                </span>
                            </button>
                        <?php endforeach; ?>
                    </div>
                </div>

                <!-- Quick Toggle: Featured Only -->
                <button type="button" class="toolbar-toggle-btn" id="workFeaturedToggle" aria-pressed="false">
                    <span class="toggle-check-box" aria-hidden="true">
                        <svg class="toggle-check-svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                            <path class="toggle-check-path" d="M3.5 8.5L6.5 11.5L12.5 4.5"></path>
                        </svg>
                    </span>
                    <span>Featured</span>
                </button>

                <button type="button" class="toolbar-reset-btn" id="workResetFilters" hidden>Reset</button>
            </div>
        </div>

        <!-- Animated FLIP Project Grid (Zero-Shift Hover Footprints) -->
        <div class="projects-ledger-grid reveal-block" id="projectsLedgerGrid">
            <?php foreach ($projectsPayload as $idx => $proj):
                $isLead = ($idx === 0);
            ?>
                <article class="project-tile spotlight-card <?= $isLead ? 'project-tile--lead' : '' ?>"
                         data-project-id="<?= htmlspecialchars($proj['id']) ?>"
                         data-category="<?= htmlspecialchars($proj['category']) ?>"
                         data-featured="<?= $proj['featured'] ? 'true' : 'false' ?>"
                         data-search="<?= htmlspecialchars(strtolower($proj['title'] . ' ' . $proj['subtitle'] . ' ' . $proj['category'] . ' ' . implode(' ', $proj['tags']) . ' ' . $proj['context'])) ?>"
                         tabindex="0"
                         role="button"
                         aria-label="Open case study: <?= htmlspecialchars($proj['title']) ?>">
                    <div class="project-tile-top">
                        <div class="project-tile-meta">
                            <span class="tile-index"><?= htmlspecialchars($proj['index']) ?></span>
                            <span class="tile-sep" aria-hidden="true">&middot;</span>
                            <span class="tile-category"><?= htmlspecialchars($proj['category']) ?></span>
                            <span class="tile-badge"><?= htmlspecialchars($proj['badge']) ?></span>
                        </div>
                        <div class="project-tile-quicklinks">
                            <a href="<?= htmlspecialchars($proj['github_url']) ?>"
                               target="_blank"
                               rel="noopener noreferrer"
                               class="tile-ext-link"
                               aria-label="Open <?= htmlspecialchars($proj['title']) ?> repository on GitHub"
                               title="View Code">
                                <?= render_icon('github', 'icon') ?>
                            </a>
                            <?php if (!empty($proj['live_url'])): ?>
                                <a href="<?= htmlspecialchars($proj['live_url']) ?>"
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   class="tile-ext-link tile-ext-link--live"
                                   aria-label="Open live demo for <?= htmlspecialchars($proj['title']) ?>"
                                   title="Live Demo">
                                    <?= render_icon('arrow-up-right', 'icon') ?>
                                </a>
                            <?php endif; ?>
                        </div>
                    </div>

                    <h3 class="project-tile-title"><?= htmlspecialchars($proj['title']) ?></h3>

                    <?php if ($isLead): ?>
                        <div class="project-tile-diagram">
                            <?= $proj['diagram_svg'] ?>
                        </div>
                    <?php endif; ?>

                    <div class="project-tile-tags">
                        <?php foreach ($proj['tags'] as $tag): ?>
                            <span class="tile-tag"><?= htmlspecialchars($tag) ?></span>
                        <?php endforeach; ?>
                    </div>

                    <!-- Fixed-Height Zero-Shift Cross-Fade Slot (0px Height Change on Hover) -->
                    <div class="project-tile-slot">
                        <div class="tile-slot-resting">
                            <span class="tile-slot-text"><?= htmlspecialchars($proj['subtitle']) ?></span>
                        </div>
                        <div class="tile-slot-hover" aria-hidden="true">
                            <span class="tile-slot-preview"><?= htmlspecialchars($proj['tagline']) ?></span>
                            <span class="tile-slot-cue">
                                <span>Read case study</span>
                                <?= render_icon('arrow-right', 'icon') ?>
                            </span>
                        </div>
                    </div>
                </article>
            <?php endforeach; ?>
        </div>

        <!-- Calm Architectural Empty State (Hidden Until Filter Matches 0) -->
        <div class="work-empty-state" id="workEmptyState" hidden>
            <div class="empty-state-icon" aria-hidden="true"><?= render_icon('search', 'icon') ?></div>
            <h3 class="empty-state-title">No matching projects</h3>
            <p class="empty-state-desc">Try a broader keyword or clear the active filter to browse all <?= count($projectsPayload) ?> projects.</p>
            <button type="button" class="btn btn-secondary btn-sm" id="emptyStateResetBtn">Show all projects</button>
        </div>

        <script type="application/json" id="projectsPayloadData"><?= json_encode($projectsPayload, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?></script>
    </div>
</section>

<!-- =========================================================================
     SECTION 03: CRAFT & ACADEMIC FOUNDATIONS (MULTI-AXIS 5fr / 7fr BENTO)
     ========================================================================= -->
<section class="page-section foundations-section" id="foundations" tabindex="-1" aria-labelledby="foundationsHeading">
    <div class="container">
        <div class="section-head reveal-block">
            <div class="section-head-meta">
                <span class="section-index">02</span>
                <span class="section-kicker">Foundations &amp; Engineering Craft</span>
            </div>
            <h2 class="section-title" id="foundationsHeading">How I build interfaces and systems.</h2>
            <p class="section-subtitle">
                Hover or click any module to step through core BSIT disciplines and live miniature mechanics behind my recent projects.
            </p>
        </div>

        <div class="bento-showcase reveal-block">
            <!-- Left Tall Card (5fr): Academic Curriculum + Zero-Overlap 4-Step Progress Bar -->
            <div class="bento-tall-card spotlight-card" id="curriculumCard">
                <div class="bento-tall-top">
                    <div class="bento-label-row">
                        <span class="bento-step-label">Academic Core &middot; NU Baliwag</span>
                        <span class="bento-code-pill" id="courseActiveCode">IT 301</span>
                    </div>

                    <!-- Zero-Overlap Connected 4-Node Stepper (Opaque Circles + Surface Halos) -->
                    <div class="course-stepper" id="courseStepper" role="tablist" aria-label="Core BSIT coursework progression">
                        <div class="course-stepper-track" aria-hidden="true">
                            <div class="course-stepper-fill" id="courseStepperFill"></div>
                        </div>
                        <?php foreach ($coreCourses as $cIdx => $course): ?>
                            <button type="button"
                                    class="course-step-node <?= $cIdx === 0 ? 'is-active' : '' ?>"
                                    role="tab"
                                    aria-selected="<?= $cIdx === 0 ? 'true' : 'false' ?>"
                                    data-course-index="<?= $cIdx ?>"
                                    aria-label="<?= htmlspecialchars($course['code'] . ': ' . $course['title']) ?>">
                                <span class="step-circle">
                                    <span class="step-circle-num"><?= htmlspecialchars($course['num']) ?></span>
                                    <svg class="step-circle-check" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                        <path d="M3.5 8.5L6.5 11.5L12.5 4.5"></path>
                                    </svg>
                                </span>
                                <span class="step-caption"><?= htmlspecialchars($course['discipline']) ?></span>
                            </button>
                        <?php endforeach; ?>
                    </div>

                    <!-- Dynamic Curriculum Preview Stage (Zero Vacant Middle Void) -->
                    <div class="course-stage-box" id="courseStageBox" aria-live="polite">
                        <div class="course-stage-discipline" id="courseStageDiscipline"><?= htmlspecialchars($coreCourses[0]['discipline']) ?></div>
                        <h3 class="course-stage-title" id="courseStageTitle"><?= htmlspecialchars($coreCourses[0]['title']) ?></h3>
                        <p class="course-stage-desc" id="courseStageDesc"><?= htmlspecialchars($coreCourses[0]['desc']) ?></p>

                        <div class="course-stage-lesson">
                            <span class="lesson-label">Key takeaway</span>
                            <p class="lesson-text" id="courseStageLesson"><?= htmlspecialchars($coreCourses[0]['lesson']) ?></p>
                        </div>

                        <div class="course-stage-skills" id="courseStageSkills">
                            <?php foreach ($coreCourses[0]['skills'] as $sk): ?>
                                <span class="tile-tag"><?= htmlspecialchars($sk) ?></span>
                            <?php endforeach; ?>
                        </div>
                    </div>
                </div>

                <div class="bento-tall-footer">
                    <div class="bento-tall-foot-copy">
                        <span class="bento-foot-title">BS in Information Technology</span>
                        <span class="bento-foot-sub">3rd Year &middot; Expected Graduation 2026</span>
                    </div>
                    <div class="nu-mini-crest" title="National University">
                        <?= render_icon('nu-logo', 'nu-mini-crest-img') ?>
                    </div>
                </div>

                <script type="application/json" id="coreCoursesData"><?= json_encode($coreCourses, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?></script>
            </div>

            <!-- Right Stacked Horizontal Kinetic Mini-Demos (7fr) -->
            <div class="bento-right-stack">
                <!-- Kinetic Mini-Demo 1: Multi-Tenant Boundary Guard -->
                <div class="bento-horiz-card spotlight-card" id="demoTenantCard" tabindex="0">
                    <div class="bento-horiz-copy">
                        <span class="bento-step-label">Systems Reliability</span>
                        <h3 class="bento-horiz-title">Strict tenant isolation by default.</h3>
                        <p class="bento-horiz-desc">
                            Every CredenceLend database join passes through tenant-scoped middleware and foreign-key verification before touching member records.
                        </p>
                        <button type="button" class="demo-trigger-link" id="demoTenantTrigger">
                            <span>Run verification check</span>
                            <?= render_icon('arrow-right', 'icon icon-glide-right') ?>
                        </button>
                    </div>

                    <div class="mini-demo-stage mini-demo-tenant" id="miniDemoTenant" aria-label="Interactive multi-tenant query check">
                        <div class="mini-query-bar">
                            <span class="mini-query-highlight" aria-hidden="true"></span>
                            <code>WHERE tenant_id = :coop_04</code>
                        </div>
                        <div class="mini-guard-row">
                            <span class="mini-guard-chip">Middleware Scope</span>
                            <span class="mini-guard-status" id="miniGuardStatus">
                                <svg class="mini-check-svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path class="mini-check-path" d="M3.5 8.5L6.5 11.5L12.5 4.5"></path>
                                </svg>
                                <span id="miniGuardStatusText">Idle</span>
                            </span>
                        </div>
                        <div class="mini-step-rail" aria-hidden="true">
                            <div class="mini-rail-line"><div class="mini-rail-progress" id="miniTenantRail"></div></div>
                            <span class="mini-rail-node" data-step="1">1</span>
                            <span class="mini-rail-node" data-step="2">2</span>
                            <span class="mini-rail-node" data-step="3">3</span>
                        </div>
                    </div>
                </div>

                <!-- Kinetic Mini-Demo 2: Tactile UI Priority FLIP & Contrast Verification -->
                <div class="bento-horiz-card spotlight-card" id="demoCraftCard" tabindex="0">
                    <div class="bento-horiz-copy">
                        <span class="bento-step-label">Interface Engineering</span>
                        <h3 class="bento-horiz-title">Physical motion, zero layout jank.</h3>
                        <p class="bento-horiz-desc">
                            GPU-composited FLIP transitions, WCAG 2.1 AA contrast discipline, and tactile controls that respect reduced-motion preferences.
                        </p>
                        <button type="button" class="demo-trigger-link" id="demoCraftTrigger">
                            <span>Cycle priority order</span>
                            <?= render_icon('arrow-right', 'icon icon-glide-right') ?>
                        </button>
                    </div>

                    <div class="mini-demo-stage mini-demo-craft" id="miniDemoCraft" aria-label="Interactive FLIP list sorting preview">
                        <div class="mini-craft-head">
                            <span class="mini-craft-sort">Sort: <strong id="miniSortLabel">Impact</strong></span>
                            <span class="mini-craft-badge" id="miniContrastBadge">
                                <span class="status-dot status-dot--live" aria-hidden="true"></span>
                                <span>AA 20.2:1</span>
                            </span>
                        </div>
                        <div class="mini-flip-list" id="miniFlipList">
                            <div class="mini-flip-row" data-key="a11y">
                                <span class="mini-row-name">Keyboard Focus</span>
                                <span class="mini-row-val">100%</span>
                            </div>
                            <div class="mini-flip-row" data-key="motion">
                                <span class="mini-row-name">60fps Composite</span>
                                <span class="mini-row-val">GPU</span>
                            </div>
                            <div class="mini-flip-row" data-key="responsive">
                                <span class="mini-row-name">Mobile Fit</span>
                                <span class="mini-row-val">375px</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- =========================================================================
     FULLSCREEN CASE-STUDY READER ("TITLE AS MAIN CHARACTER")
     ========================================================================= -->
<div class="case-reader-backdrop" id="caseStudyReader" role="dialog" aria-modal="true" aria-labelledby="readerHeroTitle" aria-hidden="true" hidden>
    <div class="case-reader-surface" id="caseReaderSurface">
        <header class="reader-topbar">
            <div class="reader-topbar-inner">
                <button type="button" class="btn btn-secondary btn-sm reader-back-btn" id="readerBackBtn">
                    <?= render_icon('arrow-left', 'icon icon-pull-left') ?>
                    <span>Back to Work</span>
                </button>
                <div class="reader-topbar-actions" id="readerTopActions"></div>
            </div>
        </header>

        <div class="reader-body-scroll" id="readerBodyScroll">
            <article class="reader-article">
                <div class="reader-meta-row reader-stagger" id="readerMetaRow"></div>
                <h1 class="reader-hero-title" id="readerHeroTitle"></h1>
                <p class="reader-subtitle reader-stagger" id="readerSubtitle"></p>

                <!-- Gliding Frosted Liquid-Glass Segmented Tabs Inside Case Study -->
                <div class="reader-tabs reader-stagger" id="readerTabs" role="tablist" aria-label="Case study view modes">
                    <div class="reader-tab-pill" id="readerTabPill" aria-hidden="true"></div>
                    <button type="button" class="reader-tab-btn is-active" data-reader-tab="overview" role="tab" aria-selected="true">
                        Overview &amp; Architecture
                    </button>
                    <button type="button" class="reader-tab-btn" data-reader-tab="retrospective" role="tab" aria-selected="false">
                        What Broke &amp; Key Lessons
                    </button>
                </div>

                <!-- Tab 1: Overview & Architecture -->
                <div class="reader-panel is-active reader-stagger" id="readerPanelOverview">
                    <p class="reader-prose" id="readerContext"></p>
                    <div class="reader-diagram-frame" id="readerDiagramFrame"></div>
                    <div class="reader-tags-row" id="readerTagsRow"></div>
                </div>

                <!-- Tab 2: Retrospective -->
                <div class="reader-panel" id="readerPanelRetro">
                    <div class="reader-retro-grid">
                        <div class="reader-retro-card">
                            <h2 class="reader-retro-heading">The Hard Part &amp; What Broke</h2>
                            <p class="reader-retro-body" id="readerWhatBroke"></p>
                        </div>
                        <div class="reader-retro-card">
                            <h2 class="reader-retro-heading">What I Learned From It</h2>
                            <p class="reader-retro-body" id="readerTakeaway"></p>
                        </div>
                    </div>
                </div>

                <!-- Previous / Next Case Study Navigation -->
                <footer class="reader-footer-nav reader-stagger" id="readerFooterNav">
                    <button type="button" class="reader-nav-btn" id="readerPrevBtn">
                        <span class="reader-nav-dir"><?= render_icon('arrow-left', 'icon') ?> Previous</span>
                        <span class="reader-nav-name" id="readerPrevName"></span>
                    </button>
                    <button type="button" class="reader-nav-btn reader-nav-btn--next" id="readerNextBtn">
                        <span class="reader-nav-dir">Next <?= render_icon('arrow-right', 'icon') ?></span>
                        <span class="reader-nav-name" id="readerNextName"></span>
                    </button>
                </footer>
            </article>
        </div>
    </div>
</div>
<!-- Floating Ghost Element for Shared-Element Title Transition -->
<div class="reader-ghost-title" id="readerGhostTitle" aria-hidden="true"></div>
