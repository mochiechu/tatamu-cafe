<?php
// Local-only settings. Copy to secrets.php; never commit secrets.php.
// The service_role key is server-side only and must never be exposed to browser code.
return [
    'url' => 'https://YOUR-PROJECT.supabase.co',
    'anon_key' => 'YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY',
    'site_url' => 'http://localhost:8000',
    'service_role_key' => '',
    'admin_manager_email' => '',
    'admin_manager_username' => '',
];
