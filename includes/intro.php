<?php
/**
 * Section 01: Kinetic Swiss Editorial Hero + Proof & Stack Strip
 * Opens immediately above the fold with editorial typography pairing,
 * interactive Kinetic Swiss Index (gliding glass pill + live spec stage),
 * tech stack showcase, and ONE high-contrast color-inverted focal proof card.
 */

$focusSpecs = [
    [
        'num' => '01',
        'label' => 'Frontend UI & Design Systems',
        'tag' => 'Core Craft',
        'metric' => 'WCAG 2.1 AA · 20.2:1',
        'title' => 'Responsive interfaces engineered to feel tactile and calm.',
        'detail' => 'Component tokens, semantic HTML5, fluid micro-interactions, and keyboard-first accessibility without framework bloat.',
        'cta_label' => 'Explore portfolio craft',
        'cta_target' => 'portfolio-site',
        'cta_type' => 'case',
    ],
    [
        'num' => '02',
        'label' => 'Multi-Tenant Web Systems',
        'tag' => 'Production System',
        'metric' => '5 Staff Roles · Tenant Isolated',
        'title' => 'CredenceLend cooperative lending architecture.',
        'detail' => 'Relational MySQL schemas, strict tenant-key middleware, and unified PHP / REST APIs serving web staff and mobile members.',
        'cta_label' => 'Read CredenceLend case study',
        'cta_target' => 'credencelend',
        'cta_type' => 'case',
    ],
    [
        'num' => '03',
        'label' => 'Civic Geospatial UX',
        'tag' => 'Frontend Lead',
        'metric' => 'Canvas Markers · 60fps Pan',
        'title' => 'CityWatch incident reporting & municipal heatmaps.',
        'detail' => 'Interactive Leaflet.js coordinate pinpointing, mobile-first citizen reporting flows, and live resolution analytics.',
        'cta_label' => 'Read CityWatch case study',
        'cta_target' => 'citywatch',
        'cta_type' => 'case',
    ],
    [
        'num' => '04',
        'label' => 'Practicum & Internship Ready',
        'tag' => '3rd Year BSIT · NU Baliwag',
        'metric' => 'AY 2024–2025 · Open Now',
        'title' => 'Seeking Frontend Development or UI/UX OJT placement.',
        'detail' => 'Ready to contribute across design engineering, accessible UI components, and full-stack PHP/JS web applications.',
        'cta_label' => 'Start a conversation',
        'cta_target' => '#contact',
        'cta_type' => 'anchor',
    ],
];

$techChips = ['TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'PHP 8', 'MySQL'];
?>
<section class="hero-section" id="overview" tabindex="-1" aria-labelledby="heroHeading">
    <div class="container">
        <div class="hero-grid">
            <!-- Left Column: Bold Left-Aligned Editorial Thesis -->
            <div class="hero-thesis">
                <div class="hero-identity-row">
                    <div class="hero-monogram" title="<?= htmlspecialchars($data['site']['author']) ?>">
                        <?php if (!empty($data['site']['avatar_photo']) && file_exists(__DIR__ . '/../' . $data['site']['avatar_photo'])): ?>
                            <img src="<?= htmlspecialchars($data['site']['avatar_photo']) ?>" alt="<?= htmlspecialchars($data['site']['author']) ?>" class="hero-avatar-img">
                        <?php else: ?>
                            <span>JSE</span>
                        <?php endif; ?>
                    </div>
                    <div class="hero-identity-meta">
                        <span class="hero-identity-role"><?= htmlspecialchars($data['site']['role']) ?></span>
                        <span class="hero-identity-place"><?= htmlspecialchars($data['site']['institution']) ?> &middot; <?= htmlspecialchars($data['site']['location']) ?></span>
                    </div>
                </div>

                <h1 class="hero-headline" id="heroHeading">
                    Interfaces built to feel <em class="hero-serif-accent">considered</em>, fast, and human.
                </h1>

                <p class="hero-summary">
                    I'm <strong><?= htmlspecialchars($data['site']['author']) ?></strong>, a 3rd-year BSIT student at National University Baliwag. I design and engineer responsive web interfaces, component systems, and database-backed applications that turn complex workflows into clear software.
                </p>

                <div class="hero-actions">
                    <a href="#work" class="btn btn-primary hero-cta-primary">
                        <span>Explore Selected Work</span>
                        <?= render_icon('arrow-right', 'icon icon-glide-right') ?>
                    </a>
                    <button type="button" class="btn btn-secondary hero-cta-sweep" id="introResumeBtn" aria-haspopup="dialog" aria-expanded="false" aria-controls="resumeModal">
                        <?= render_icon('download', 'icon icon-nudge-down') ?>
                        <span>Read Resume / CV</span>
                    </button>
                </div>

                <!-- Quiet Grounding Strip (Proximity-Grouped, Hairline Separated) -->
                <div class="hero-grounding-strip">
                    <span class="grounding-item">
                        <span class="status-dot status-dot--live" aria-hidden="true"></span>
                        <span><?= htmlspecialchars($data['site']['availability']) ?></span>
                    </span>
                    <span class="grounding-sep" aria-hidden="true"></span>
                    <span class="grounding-item"><?= htmlspecialchars($data['site']['term']) ?></span>
                    <span class="grounding-sep" aria-hidden="true"></span>
                    <a href="<?= htmlspecialchars($data['socials']['github']['url']) ?>" target="_blank" rel="noopener noreferrer" class="grounding-link">
                        <span>GitHub <?= htmlspecialchars($data['socials']['github']['handle']) ?></span>
                        <?= render_icon('arrow-up-right', 'icon icon-diag') ?>
                    </a>
                </div>
            </div>

            <!-- Right Column: Kinetic Swiss Poster Index & Live Spec Stage -->
            <div class="swiss-panel spotlight-card" id="heroSwissPanel">
                <div class="swiss-panel-head">
                    <span class="swiss-panel-title">Index &amp; Live Focus</span>
                    <span class="swiss-panel-count">01 &ndash; 04</span>
                </div>

                <div class="swiss-index-list" id="swissIndexList" role="tablist" aria-label="Portfolio focus index">
                    <div class="swiss-glass-pill" id="swissGlassPill" aria-hidden="true"></div>
                    <?php foreach ($focusSpecs as $idx => $spec): ?>
                        <button type="button"
                                class="swiss-index-row <?= $idx === 0 ? 'is-active' : '' ?>"
                                role="tab"
                                aria-selected="<?= $idx === 0 ? 'true' : 'false' ?>"
                                data-spec-index="<?= $idx ?>">
                            <span class="swiss-row-num"><?= htmlspecialchars($spec['num']) ?></span>
                            <span class="swiss-row-label"><?= htmlspecialchars($spec['label']) ?></span>
                            <span class="swiss-row-arrow" aria-hidden="true"><?= render_icon('arrow-right', 'icon') ?></span>
                        </button>
                    <?php endforeach; ?>
                </div>

                <div class="swiss-spec-stage" id="swissSpecStage" aria-live="polite">
                    <?php $firstSpec = $focusSpecs[0]; ?>
                    <div class="swiss-spec-meta">
                        <span class="swiss-spec-tag" id="swissSpecTag"><?= htmlspecialchars($firstSpec['tag']) ?></span>
                        <span class="swiss-spec-metric" id="swissSpecMetric"><?= htmlspecialchars($firstSpec['metric']) ?></span>
                    </div>
                    <h2 class="swiss-spec-title" id="swissSpecTitle"><?= htmlspecialchars($firstSpec['title']) ?></h2>
                    <p class="swiss-spec-detail" id="swissSpecDetail"><?= htmlspecialchars($firstSpec['detail']) ?></p>
                    <button type="button"
                            class="swiss-spec-action"
                            id="swissSpecAction"
                            data-target="<?= htmlspecialchars($firstSpec['cta_target']) ?>"
                            data-action-type="<?= htmlspecialchars($firstSpec['cta_type']) ?>">
                        <span id="swissSpecActionLabel"><?= htmlspecialchars($firstSpec['cta_label']) ?></span>
                        <?= render_icon('arrow-right', 'icon icon-glide-right') ?>
                    </button>
                </div>

                <script type="application/json" id="swissSpecsData"><?= json_encode($focusSpecs, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?></script>
            </div>
        </div>

        <!-- Asymmetric Proof & Stack Cluster (7fr Neutral Stack + 5fr SINGLE Color-Inverted Focal Card) -->
        <div class="proof-cluster reveal-block">
            <div class="proof-stack-card spotlight-card">
                <div class="proof-card-top">
                    <div>
                        <span class="proof-kicker">Core Toolkit &amp; Academic Standing</span>
                        <h2 class="proof-heading">Frontend craft backed by systems fundamentals.</h2>
                    </div>
                    <div class="nu-badge-cluster" title="National University Baliwag">
                        <div class="nu-crest-box">
                            <?= render_icon('nu-logo', 'nu-crest-img') ?>
                        </div>
                        <div class="nu-crest-meta">
                            <span class="nu-crest-name"><?= htmlspecialchars($data['site']['institution']) ?></span>
                            <span class="nu-crest-sub">3rd Year BSIT</span>
                        </div>
                    </div>
                </div>

                <div class="tech-dock-row" role="list" aria-label="Core technologies">
                    <?php foreach ($techChips as $chip):
                        $slug = strtolower(trim(preg_replace('/[^a-z0-9]+/i', '', $chip)));
                        if (str_starts_with($slug, 'php')) $slug = 'php';
                        elseif (str_contains($slug, 'mysql')) $slug = 'mysql';
                        elseif (str_contains($slug, 'typescript')) $slug = 'typescript';
                        elseif (str_contains($slug, 'javascript')) $slug = 'javascript';
                        elseif (str_contains($slug, 'html')) $slug = 'html5';
                        elseif (str_contains($slug, 'css')) $slug = 'css3';
                    ?>
                        <div class="tech-dock-tile tech-dock-tile--<?= htmlspecialchars($slug) ?>" role="listitem" tabindex="0" aria-label="<?= htmlspecialchars($chip) ?>">
                            <?= render_tech_icon($chip, 'tech-dock-icon') ?>
                            <span class="tech-dock-name"><?= htmlspecialchars($chip) ?></span>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>

            <!-- Elevated Architectural Focal Proof Card (Calm Obsidian Depth, Zero Glare) -->
            <div class="proof-focal-card spotlight-card">
                <div class="proof-focal-top">
                    <span class="proof-focal-eyebrow">Target Milestone</span>
                    <span class="proof-focal-status">
                        <span class="proof-focal-dot" aria-hidden="true"></span>
                        <span>Open now</span>
                    </span>
                </div>
                <div class="proof-focal-body">
                    <h2 class="proof-focal-title">Open for OJT &amp; Practicum</h2>
                    <p class="proof-focal-desc">
                        Preparing for incoming 3rd-year industry practicum in Frontend Development, UI/UX Engineering, or Full-Stack Web Systems.
                    </p>
                </div>
                <div class="proof-focal-footer">
                    <a href="#contact" class="proof-focal-link">
                        <span>Discuss an opportunity</span>
                        <?= render_icon('arrow-right', 'icon icon-glide-right') ?>
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>
