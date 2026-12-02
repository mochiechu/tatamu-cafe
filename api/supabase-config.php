<?php
declare(strict_types=1);
header('Content-Type: application/javascript; charset=utf-8');
header('Cache-Control: no-store');
$local = [];
$localFile = dirname(__DIR__) . '/config/secrets.php';
if (!is_file($localFile)) {
    $adminFile = dirname(__DIR__) . '/admin/config/secrets.php';
    if (is_file($adminFile)) $localFile = $adminFile;
}
if (is_file($localFile)) {
    $loaded = require $localFile;
    if (is_array($loaded)) $local = $loaded;
}
$url = getenv('SUPABASE_URL') ?: ($local['url'] ?? '');
$key = getenv('SUPABASE_ANON_KEY') ?: ($local['anon_key'] ?? '');
$site = getenv('SITE_URL') ?: ($local['site_url'] ?? '');
echo 'window.TATAMU_CONFIG = ' . json_encode([
    'url' => rtrim((string)$url, '/'),
    'anonKey' => (string)$key,
    'siteUrl' => rtrim((string)$site, '/') . '/',
], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) . ';';
