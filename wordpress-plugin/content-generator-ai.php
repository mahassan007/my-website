<?php
/**
 * Plugin Name: Content Generator AI
 * Description: Embed the Content Generator AI React app in WordPress via shortcode.
 * Version: 1.0.0
 * Author: Content Generator AI
 * Text Domain: content-generator-ai
 */

if (!defined('ABSPATH')) {
    exit;
}

define('CGAI_PLUGIN_DIR', plugin_dir_path(__FILE__));
define('CGAI_PLUGIN_URL', plugin_dir_url(__FILE__));

require_once CGAI_PLUGIN_DIR . 'includes/functions.php';
require_once CGAI_PLUGIN_DIR . 'includes/admin.php';
require_once CGAI_PLUGIN_DIR . 'includes/shortcode.php';
