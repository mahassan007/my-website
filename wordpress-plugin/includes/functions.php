<?php
if (!defined('ABSPATH')) {
    exit;
}

function cgai_get_settings() {
    $defaults = [
        'firebase_api_key' => '',
        'firebase_auth_domain' => '',
        'firebase_project_id' => '',
        'firebase_storage_bucket' => '',
        'firebase_messaging_sender_id' => '',
        'firebase_app_id' => '',
        'admin_email' => '',
    ];

    $options = get_option('cgai_plugin_settings', []);
    return wp_parse_args($options, $defaults);
}
