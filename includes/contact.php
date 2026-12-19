<?php
/**
 * Section 04: Closing Architectural Contact Band & Interactive Reach-Out
 * Keeps full PHP POST fallback alongside progressive JS inline validation,
 * micro-shake errors, proximity email copy, and two-beat Before -> After confirmation.
 */

$formMessage = null;
$formStatus = null;

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && isset($_POST['student_contact_submit'])) {
    $name = trim(filter_input(INPUT_POST, 'name', FILTER_SANITIZE_SPECIAL_CHARS) ?? '');
    $email = trim(filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL) ?? '');
    $subject = trim(filter_input(INPUT_POST, 'subject', FILTER_SANITIZE_SPECIAL_CHARS) ?? '');
    $message = trim(filter_input(INPUT_POST, 'message', FILTER_SANITIZE_SPECIAL_CHARS) ?? '');

    if (empty($name) || empty($email) || empty($message)) {
        $formStatus = 'error';
        $formMessage = 'Please fill out your name, email, and message.';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $formStatus = 'error';
        $formMessage = 'Enter a valid email address so I can get back to you.';
    } else {
        $formStatus = 'success';
        $formMessage = 'Thanks for reaching out, ' . htmlspecialchars($name) . '. Your note was received and I will reply soon.';
    }
}
?>
<section class="page-section contact-section" id="contact" tabindex="-1" aria-labelledby="contactHeading">
    <div class="container">
        <div class="contact-architectural-frame reveal-block">
            <div class="contact-grid">
                <!-- Left Column: Standalone Closing Headline + Proximity-Grouped Trust Bar + Direct Channels -->
                <div class="contact-info-col">
                    <div class="section-head-meta">
                        <span class="section-index">03</span>
                        <span class="section-kicker">Contact</span>
                    </div>

                    <h2 class="contact-headline" id="contactHeading">
                        Let's build something <em class="hero-serif-accent">worth using</em>.
                    </h2>

                    <!-- Compact Proximity-Grouped Standalone Availability Bar (width: fit-content) -->
                    <div class="trust-bar" aria-label="Availability details">
                        <span class="trust-item">
                            <?= render_icon('check', 'icon trust-check') ?>
                            <span>Available for OJT</span>
                        </span>
                        <span class="trust-sep" aria-hidden="true"></span>
                        <span class="trust-item">
                            <?= render_icon('check', 'icon trust-check') ?>
                            <span>Baliwag &amp; Remote</span>
                        </span>
                        <span class="trust-sep" aria-hidden="true"></span>
                        <span class="trust-item">
                            <?= render_icon('check', 'icon trust-check') ?>
                            <span>Direct reply</span>
                        </span>
                    </div>

                    <div class="contact-channels">
                        <!-- Direct Email Card with Inline Proximity Copy Button -->
                        <div class="channel-card channel-card--email">
                            <a href="mailto:<?= htmlspecialchars($data['site']['email']) ?>" class="channel-link" aria-label="Send email to <?= htmlspecialchars($data['site']['email']) ?>">
                                <span class="channel-icon" aria-hidden="true"><?= render_icon('mail', 'icon') ?></span>
                                <span class="channel-copy">
                                    <span class="channel-label">Direct Email</span>
                                    <span class="channel-val"><?= htmlspecialchars($data['site']['email']) ?></span>
                                </span>
                            </a>
                            <div class="copy-proximity-wrap">
                                <span class="proximity-feedback-pill" id="emailCopyPill" role="status" aria-live="polite" aria-hidden="true">Email copied</span>
                                <button type="button"
                                        class="copy-inline-btn"
                                        id="copyEmailBtn"
                                        data-copy-value="<?= htmlspecialchars($data['site']['email']) ?>"
                                        aria-label="Copy email address">
                                    <span class="copy-btn-icon copy-btn-icon--default"><?= render_icon('copy', 'icon') ?></span>
                                    <span class="copy-btn-icon copy-btn-icon--done" aria-hidden="true">
                                        <svg class="icon stroke-check-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path class="stroke-check-path" d="M20 6L9 17l-5-5"></path>
                                        </svg>
                                    </span>
                                    <span class="copy-btn-label">Copy</span>
                                </button>
                            </div>
                        </div>

                        <div class="channel-card">
                            <span class="channel-icon" aria-hidden="true"><?= render_icon('map-pin', 'icon') ?></span>
                            <span class="channel-copy">
                                <span class="channel-label">Location</span>
                                <span class="channel-val"><?= htmlspecialchars($data['site']['location']) ?></span>
                            </span>
                        </div>

                        <div class="channel-card">
                            <span class="channel-icon" aria-hidden="true"><?= render_icon('book', 'icon') ?></span>
                            <span class="channel-copy">
                                <span class="channel-label">Academic Program</span>
                                <span class="channel-val"><?= htmlspecialchars(($data['site']['degree'] ?? 'BSIT') . ' · ' . ($data['site']['institution'] ?? 'NU Baliwag')) ?></span>
                            </span>
                        </div>
                    </div>

                    <div class="contact-socials">
                        <?php foreach ($data['socials'] as $social): ?>
                            <a href="<?= htmlspecialchars($social['url']) ?>"
                               target="<?= str_starts_with($social['url'], 'mailto:') ? '_self' : '_blank' ?>"
                               rel="noopener noreferrer"
                               class="social-pill-link">
                                <?= render_icon($social['icon'], 'icon') ?>
                                <span><?= htmlspecialchars($social['name']) ?></span>
                                <?= render_icon('arrow-up-right', 'icon icon-diag') ?>
                            </a>
                        <?php endforeach; ?>
                    </div>
                </div>

                <!-- Right Column: Clean Contact Form + Two-Beat Confirmation Stage -->
                <div class="contact-form-panel" id="contactFormBox">
                    <?php if ($formStatus && $formMessage): ?>
                        <div class="form-alert alert-<?= $formStatus ?>" role="alert">
                            <?= $formMessage ?>
                        </div>
                    <?php endif; ?>

                    <div class="contact-form-stage is-visible" id="contactFormStage">
                        <form action="#contact" method="POST" class="contact-form" id="studentContactForm" novalidate>
                            <div class="form-row-two">
                                <div class="form-group" data-field="name">
                                    <label for="contactName" class="form-label">Your Name <span class="required">*</span></label>
                                    <input type="text"
                                           id="contactName"
                                           name="name"
                                           class="form-control"
                                           required
                                           autocomplete="name"
                                           placeholder="Juan Dela Cruz"
                                           aria-invalid="false"
                                           data-error="contactNameError"
                                           value="<?= htmlspecialchars($_POST['name'] ?? '') ?>">
                                    <span class="field-error-msg" id="contactNameError">Please enter your name.</span>
                                </div>

                                <div class="form-group" data-field="email">
                                    <label for="contactEmail" class="form-label">Your Email <span class="required">*</span></label>
                                    <input type="email"
                                           id="contactEmail"
                                           name="email"
                                           class="form-control"
                                           required
                                           autocomplete="email"
                                           placeholder="name@company.com"
                                           aria-invalid="false"
                                           data-error="contactEmailError"
                                           value="<?= htmlspecialchars($_POST['email'] ?? '') ?>">
                                    <span class="field-error-msg" id="contactEmailError">Please enter a valid email address (e.g. name@company.com).</span>
                                </div>
                            </div>

                            <div class="form-group" data-field="subject">
                                <label for="contactSubject" class="form-label">Subject</label>
                                <input type="text"
                                       id="contactSubject"
                                       name="subject"
                                       class="form-control"
                                       aria-invalid="false"
                                       placeholder="Frontend OJT / Practicum or Project Collaboration"
                                       value="<?= htmlspecialchars($_POST['subject'] ?? '') ?>">
                            </div>

                            <div class="form-group" data-field="message">
                                <label for="contactMessage" class="form-label">Message <span class="required">*</span></label>
                                <textarea id="contactMessage"
                                          name="message"
                                          class="form-control form-textarea"
                                          rows="4"
                                          required
                                          placeholder="Hi John, I saw your frontend design skill (blaizy-design-skill) and would like to connect about an internship role."
                                          aria-invalid="false"
                                          data-error="contactMessageError"><?= htmlspecialchars($_POST['message'] ?? '') ?></textarea>
                                <span class="field-error-msg" id="contactMessageError">Please write a brief message before sending.</span>
                            </div>

                            <div class="form-submit-row">
                                <button type="submit" name="student_contact_submit" value="1" class="btn btn-primary submit-btn" id="contactSubmitBtn">
                                    <span class="submit-btn-label">Send Note</span>
                                    <span class="submit-btn-icon submit-btn-icon--send"><?= render_icon('send', 'icon') ?></span>
                                    <span class="submit-btn-spinner" aria-hidden="true"></span>
                                    <span class="submit-btn-icon submit-btn-icon--check" aria-hidden="true">
                                        <svg class="icon stroke-check-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path class="stroke-check-path" d="M20 6L9 17l-5-5"></path>
                                        </svg>
                                    </span>
                                </button>
                            </div>
                        </form>
                    </div>

                    <!-- Two-Beat Post-Submit Confirmation Stage -->
                    <div class="contact-confirm-stage" id="contactConfirmStage" aria-live="polite" hidden>
                        <div class="confirm-badge-pop" aria-hidden="true">
                            <svg class="confirm-check-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                <path class="confirm-check-path" d="M20 6L9 17l-5-5"></path>
                            </svg>
                        </div>
                        <h3 class="confirm-stage-title" id="confirmStageTitle">Note received</h3>
                        <p class="confirm-stage-body" id="confirmStageBody">
                            Thanks for reaching out. Your message is in and I will reply directly to your email.
                        </p>
                        <div class="confirm-stage-meta" id="confirmStageMeta"></div>
                        <div class="confirm-stage-actions">
                            <button type="button" class="btn btn-secondary btn-sm confirm-reset-btn" id="contactResetBtn">
                                <?= render_icon('rotate-ccw', 'icon') ?>
                                <span>Send another note</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
