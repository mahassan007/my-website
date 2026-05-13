<?php
if (!defined('ABSPATH')) {
    exit;
}

function cgai_enqueue_assets() {
    $manifest_path = CGAI_PLUGIN_DIR . 'dist/manifest.json';
    if (!file_exists($manifest_path)) {
        return;
    }

    $manifest = json_decode(file_get_contents($manifest_path), true);
    if (!is_array($manifest) || !isset($manifest['src/main.jsx'])) {
        return;
    }

    $entry = $manifest['src/main.jsx'];
    $script_src = CGAI_PLUGIN_URL . 'dist/' . $entry['file'];

    wp_register_script('cgai-app', $script_src, [], null, true);

    if (!empty($entry['css'])) {
        foreach ($entry['css'] as $index => $css_file) {
            wp_enqueue_style('cgai-style-' . $index, CGAI_PLUGIN_URL . 'dist/' . $css_file, [], null);
        }
    }

    $settings = cgai_get_settings();
    $data = [
        'firebase' => [
            'apiKey' => $settings['firebase_api_key'],
            'authDomain' => $settings['firebase_auth_domain'],
            'projectId' => $settings['firebase_project_id'],
            'storageBucket' => $settings['firebase_storage_bucket'],
            'messagingSenderId' => $settings['firebase_messaging_sender_id'],
            'appId' => $settings['firebase_app_id'],
        ],
        'adminEmail' => $settings['admin_email'],
    ];

    wp_add_inline_script('cgai-app', 'window.CGAISettings = ' . wp_json_encode($data) . ';', 'before');
    wp_enqueue_script('cgai-app');
}

function cgai_shortcode() {
    cgai_enqueue_assets();
    return '<div id="content-generator-ai"></div>';
}

add_shortcode('content_generator_ai', 'cgai_shortcode');
