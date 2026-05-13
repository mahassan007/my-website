<?php
if (!defined('ABSPATH')) {
    exit;
}

function cgai_register_settings() {
    register_setting(
        'cgai_plugin_settings',
        'cgai_plugin_settings',
        [
            'sanitize_callback' => 'cgai_sanitize_settings',
            'default' => [],
        ]
    );
}
add_action('admin_init', 'cgai_register_settings');

function cgai_sanitize_settings($input) {
    if (!is_array($input)) {
        return [];
    }

    return array_map('sanitize_text_field', $input);
}

function cgai_add_settings_page() {
    add_options_page(
        'Content Generator AI',
        'Content Generator AI',
        'manage_options',
        'cgai-plugin-settings',
        'cgai_render_settings_page'
    );
}
add_action('admin_menu', 'cgai_add_settings_page');

function cgai_render_settings_page() {
    $settings = cgai_get_settings();
    ?>
    <div class="wrap">
        <h1>Content Generator AI Settings</h1>
        <form method="post" action="options.php">
            <?php settings_fields('cgai_plugin_settings'); ?>
            <?php do_settings_sections('cgai_plugin_settings'); ?>
            <table class="form-table">
                <tr>
                    <th scope="row"><label for="firebase_api_key">Firebase API Key</label></th>
                    <td><input name="cgai_plugin_settings[firebase_api_key]" type="text" id="firebase_api_key" value="<?php echo esc_attr($settings['firebase_api_key']); ?>" class="regular-text" /></td>
                </tr>
                <tr>
                    <th scope="row"><label for="firebase_auth_domain">Firebase Auth Domain</label></th>
                    <td><input name="cgai_plugin_settings[firebase_auth_domain]" type="text" id="firebase_auth_domain" value="<?php echo esc_attr($settings['firebase_auth_domain']); ?>" class="regular-text" /></td>
                </tr>
                <tr>
                    <th scope="row"><label for="firebase_project_id">Firebase Project ID</label></th>
                    <td><input name="cgai_plugin_settings[firebase_project_id]" type="text" id="firebase_project_id" value="<?php echo esc_attr($settings['firebase_project_id']); ?>" class="regular-text" /></td>
                </tr>
                <tr>
                    <th scope="row"><label for="firebase_storage_bucket">Firebase Storage Bucket</label></th>
                    <td><input name="cgai_plugin_settings[firebase_storage_bucket]" type="text" id="firebase_storage_bucket" value="<?php echo esc_attr($settings['firebase_storage_bucket']); ?>" class="regular-text" /></td>
                </tr>
                <tr>
                    <th scope="row"><label for="firebase_messaging_sender_id">Firebase Messaging Sender ID</label></th>
                    <td><input name="cgai_plugin_settings[firebase_messaging_sender_id]" type="text" id="firebase_messaging_sender_id" value="<?php echo esc_attr($settings['firebase_messaging_sender_id']); ?>" class="regular-text" /></td>
                </tr>
                <tr>
                    <th scope="row"><label for="firebase_app_id">Firebase App ID</label></th>
                    <td><input name="cgai_plugin_settings[firebase_app_id]" type="text" id="firebase_app_id" value="<?php echo esc_attr($settings['firebase_app_id']); ?>" class="regular-text" /></td>
                </tr>
                <tr>
                    <th scope="row"><label for="admin_email">Admin Email</label></th>
                    <td><input name="cgai_plugin_settings[admin_email]" type="email" id="admin_email" value="<?php echo esc_attr($settings['admin_email']); ?>" class="regular-text" /></td>
                </tr>
            </table>
            <?php submit_button(); ?>
        </form>
        <p>Use the shortcode <code>[content_generator_ai]</code> inside any post or page to render the app.</p>
    </div>
    <?php
}
