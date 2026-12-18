<?php
/**
 * Portfolio - John Senen Estrella
 * 3rd Year BSIT Student @ NU Baliwag
 *
 * Editorial Portfolio & Archive Index architecture.
 * Loads centralized data, icon utilities, architectural header,
 * editorial sections, fullscreen case-study reader, command palette, and resume modal.
 */

declare(strict_types=1);

$data = require __DIR__ . '/data.php';
require_once __DIR__ . '/includes/icons.php';

require __DIR__ . '/includes/header.php';
?>
<main class="page-main" id="mainContent">
<?php
require __DIR__ . '/includes/intro.php';
require __DIR__ . '/includes/projects.php';
require __DIR__ . '/includes/contact.php';
?>
</main>
<?php
require __DIR__ . '/includes/footer.php';
