<?php
/**
 * Contact Section & PHP Form Processing Template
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
        $formMessage = 'Please enter a valid email address so I can get back to you.';
    } else {
        $formStatus = 'success';
        $formMessage = 'Thanks for reaching out, ' . htmlspecialchars($name) . '! Your message was received. I will reply soon.';
    }
}
?>
<section class="content-section" id="contact">
    <div class="section-heading">
        <h2 class="section-title">Say Hello</h2>
        <p class="section-subtitle">
            Open to discussing 3rd year IT practicum (OJT) opportunities, academic collaborations, and coursework feedback. Feel free to reach out via the form below or directly through email.
        </p>
    </div>

    <div class="contact-layout">
        <!-- Direct Student Channels -->
        <div class="contact-details-box">
            <h3 class="contact-box-title">Direct Reach-out</h3>
            <p class="contact-box-desc">
                Always open to discussing software projects, IT practicum placement, and academic mentorship.
            </p>

            <div class="contact-methods">
                <div class="contact-method-card contact-method-card--email">
                    <a href="mailto:<?= htmlspecialchars($data['site']['email']) ?>" class="contact-method-link" aria-label="Email <?= htmlspecialchars($data['site']['email']) ?>">
                        <div class="contact-method-icon">
                            <?= render_icon('mail') ?>
                        </div>
                        <div class="contact-method-copy">
                            <div class="method-label">Direct Email</div>
                            <div class="method-val"><?= htmlspecialchars($data['site']['email']) ?></div>
                        </div>
                    </a>
                    <div class="copy-proximity-wrap">
                        <span class="proximity-feedback-pill" id="emailCopyPill" role="status" aria-live="polite" aria-hidden="true">Copied</span>
                        <button type="button"
                                class="copy-inline-btn"
                                id="copyEmailBtn"
                                data-copy-value="<?= htmlspecialchars($data['site']['email']) ?>"
                                aria-label="Copy email address to clipboard">
                            <span class="copy-btn-icon copy-btn-icon--default"><?= render_icon('copy') ?></span>
                            <span class="copy-btn-icon copy-btn-icon--done" aria-hidden="true">
                                <svg class="icon stroke-check-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path class="stroke-check-path" d="M20 6L9 17l-5-5"></path>
                                </svg>
                            </span>
                            <span class="copy-btn-label">Copy</span>
                        </button>
                    </div>
                </div>

                <div class="contact-method-card">
                    <div class="contact-method-icon">
                        <?= render_icon('map-pin') ?>
                    </div>
                    <div>
                        <div class="method-label">Campus Location</div>
                        <div class="method-val"><?= htmlspecialchars($data['site']['location']) ?></div>
                    </div>
                </div>

                <div class="contact-method-card">
                    <div class="contact-method-icon">
                        <?= render_icon('book') ?>
                    </div>
                    <div>
                        <div class="method-label">Academic Program</div>
                        <div class="method-val"><?= htmlspecialchars(($data['site']['degree'] ?? 'BSIT') . ' · ' . ($data['site']['institution'] ?? 'NU Baliwag')) ?></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Contact Form -->
        <div class="contact-form-box" id="contactFormBox">
            <?php if ($formStatus && $formMessage): ?>
                <div class="form-alert alert-<?= $formStatus ?>" role="alert">
                    <?= $formMessage ?>
                </div>
            <?php endif; ?>

            <div class="contact-form-stage is-visible" id="contactFormStage">
                <form action="#contact" method="POST" class="student-form" id="studentContactForm" novalidate>
                    <div class="form-group-row">
                        <div class="form-group" data-field="name">
                            <label for="contactName" class="form-label">Your Name <span class="required">*</span></label>
                            <input type="text" 
                                   id="contactName" 
                                   name="name" 
                                   class="form-control" 
                                   required 
                                   autocomplete="name"
                                   placeholder="Juan Dela Cruz"
                                   aria-describedby="contactNameError"
                                   value="<?= htmlspecialchars($_POST['name'] ?? '') ?>">
                            <span class="field-error-msg" id="contactNameError" role="alert" aria-live="polite"></span>
                        </div>

                        <div class="form-group" data-field="email">
                            <label for="contactEmail" class="form-label">Your Email <span class="required">*</span></label>
                            <input type="email" 
                                   id="contactEmail" 
                                   name="email" 
                                   class="form-control" 
                                   required 
                                   autocomplete="email"
                                   placeholder="juandelacruz@example.com"
                                   aria-describedby="contactEmailError"
                                   value="<?= htmlspecialchars($_POST['email'] ?? '') ?>">
                            <span class="field-error-msg" id="contactEmailError" role="alert" aria-live="polite"></span>
                        </div>
                    </div>

                    <div class="form-group" data-field="subject">
                        <label for="contactSubject" class="form-label">Subject</label>
                        <input type="text" 
                               id="contactSubject" 
                               name="subject" 
                               class="form-control" 
                               placeholder="Practicum / OJT Inquiry or Project Discussion"
                               value="<?= htmlspecialchars($_POST['subject'] ?? '') ?>">
                    </div>

                    <div class="form-group" data-field="message">
                        <label for="contactMessage" class="form-label">Message <span class="required">*</span></label>
                        <textarea id="contactMessage" 
                                  name="message" 
                                  class="form-control form-textarea" 
                                  rows="5" 
                                  required 
                                  placeholder="Hi John, I saw your work on CredenceLend and would like to connect about an internship opportunity."
                                  aria-describedby="contactMessageError"><?= htmlspecialchars($_POST['message'] ?? '') ?></textarea>
                        <span class="field-error-msg" id="contactMessageError" role="alert" aria-live="polite"></span>
                    </div>

                    <button type="submit" name="student_contact_submit" value="1" class="btn btn-primary submit-btn" id="contactSubmitBtn">
                        <span class="submit-btn-label">Send Note</span>
                        <span class="submit-btn-icon submit-btn-icon--send"><?= render_icon('send') ?></span>
                        <span class="submit-btn-spinner" aria-hidden="true"></span>
                        <span class="submit-btn-icon submit-btn-icon--check" aria-hidden="true">
                            <svg class="icon stroke-check-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path class="stroke-check-path" d="M20 6L9 17l-5-5"></path>
                            </svg>
                        </span>
                    </button>
                </form>
            </div>

            <!-- Two-Beat Post-Submit Confirmation Card (Hidden Until Submitted via JS) -->
            <div class="contact-confirm-stage" id="contactConfirmStage" aria-live="polite" hidden>
                <div class="confirm-badge-pop" aria-hidden="true">
                    <svg class="confirm-check-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                        <path class="confirm-check-path" d="M20 6L9 17l-5-5"></path>
                    </svg>
                </div>
                <h3 class="confirm-stage-title" id="confirmStageTitle">Note received</h3>
                <p class="confirm-stage-body" id="confirmStageBody">
                    Thanks for reaching out. Your note is in and I will reply soon.
                </p>
                <div class="confirm-stage-meta" id="confirmStageMeta"></div>
                <div class="confirm-stage-actions">
                    <button type="button" class="btn btn-secondary btn-sm confirm-reset-btn" id="contactResetBtn">
                        <?= render_icon('rotate-ccw') ?>
                        <span>Send another note</span>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- SPA View Stepper Navigation -->
    <div class="spa-view-stepper">
        <a href="#projects" class="btn btn-secondary btn-sm spa-stepper-btn" data-section="projects">
            <?= render_icon('chevron-left') ?>
            <span class="stepper-num">02</span>
            <span>Projects</span>
        </a>
        <a href="#intro" class="btn btn-secondary btn-sm spa-stepper-btn" data-section="intro">
            <span>Back to Intro</span>
            <span class="stepper-num">01</span>
            <?= render_icon('chevron-right') ?>
        </a>
    </div>
</section>
