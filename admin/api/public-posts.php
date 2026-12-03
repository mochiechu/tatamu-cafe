<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function public_posts_respond(int $status, array $data): void
{
    http_response_code($status);
    echo json_encode($data, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);
    exit;
}

function public_posts_site_html(): string
{
    $root = dirname(__DIR__, 2);
    $blogFile = $root . '/blog.php';
    if (is_file($blogFile) && is_file($root . '/includes/paths.php')) {
        ob_start();
        require $blogFile;
        return (string)ob_get_clean();
    }

    $local = [];
    $configFile = dirname(__DIR__) . '/config/secrets.php';
    $sharedConfig = $root . '/config/secrets.php';
    if (is_file($root . '/includes/paths.php') && is_file($sharedConfig)) {
        $configFile = $sharedConfig;
    } elseif (!is_file($configFile) && is_file($sharedConfig)) {
        $configFile = $sharedConfig;
    }
    if (is_file($configFile)) {
        $loaded = require $configFile;
        if (is_array($loaded)) $local = $loaded;
    }
    $siteUrl = rtrim((string)(getenv('SITE_URL') ?: ($local['site_url'] ?? '')), '/');
    $parts = parse_url($siteUrl);
    if (!$parts || !isset($parts['scheme'], $parts['host'])
        || !in_array(strtolower($parts['scheme']), ['http', 'https'], true)) {
        public_posts_respond(503, ['error' => 'SITE_URL admin belum mengarah ke situs publik.']);
    }
    if (!function_exists('curl_init')) {
        public_posts_respond(503, ['error' => 'Ekstensi cURL PHP diperlukan untuk membaca artikel situs publik.']);
    }

    $curl = curl_init($siteUrl . '/blog.php');
    if ($curl === false) public_posts_respond(500, ['error' => 'Tidak bisa menyiapkan permintaan ke situs publik.']);
    curl_setopt_array($curl, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_MAXREDIRS => 3,
        CURLOPT_CONNECTTIMEOUT => 8,
        CURLOPT_TIMEOUT => 20,
        CURLOPT_HTTPHEADER => ['Accept: text/html'],
    ]);
    $html = curl_exec($curl);
    $status = (int)curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    curl_close($curl);
    if (!is_string($html) || $status < 200 || $status >= 300) {
        public_posts_respond(502, ['error' => 'Tidak bisa membaca halaman blog situs publik.']);
    }
    return $html;
}

function public_posts_text(DOMXPath $xpath, string $query, ?DOMNode $context = null): string
{
    $node = $xpath->query($query, $context)->item(0);
    if (!$node) return '';
    return trim(preg_replace('/\s+/u', ' ', $node->textContent) ?? '');
}

if (!class_exists(DOMDocument::class)) {
    public_posts_respond(500, ['error' => 'Ekstensi DOM PHP diperlukan untuk membaca artikel publik.']);
}

$html = public_posts_site_html();
$previousErrors = libxml_use_internal_errors(true);
$document = new DOMDocument('1.0', 'UTF-8');
$loaded = $document->loadHTML('<?xml encoding="UTF-8">' . $html, LIBXML_NONET | LIBXML_NOERROR | LIBXML_NOWARNING);
libxml_clear_errors();
libxml_use_internal_errors($previousErrors);
if (!$loaded) public_posts_respond(502, ['error' => 'Halaman blog publik tidak dapat diproses.']);

$xpath = new DOMXPath($document);
$cards = $xpath->query('//*[@id="daftar"]//*[contains(concat(" ", normalize-space(@class), " "), " cards ")]/*[@data-post]');
$posts = [];
foreach ($cards ?: [] as $card) {
    $publicId = trim($card->getAttribute('data-post'));
    if (!preg_match('/^post-([a-z0-9-]+)$/', $publicId, $match)) continue;
    $slug = $match[1];
    $template = $xpath->query('//*[@id="' . $publicId . '"]')->item(0);
    $article = $template ? $xpath->query('.//article', $template)->item(0) : null;
    if (!$article) continue;

    $minutesText = public_posts_text($xpath, './/div[contains(concat(" ", normalize-space(@class), " "), " card-foot ")]/span[1]', $card);
    preg_match('/\d+/', $minutesText, $minutesMatch);
    $body = '';
    foreach ($article->childNodes as $child) $body .= $document->saveHTML($child);
    $posts[] = [
        'slug' => $slug,
        'judul' => public_posts_text($xpath, './/h3', $card),
        'kategori' => public_posts_text($xpath, './/span[contains(concat(" ", normalize-space(@class), " "), " tag ")]', $card),
        'ringkasan' => public_posts_text($xpath, './/div[contains(concat(" ", normalize-space(@class), " "), " card-body ")]/p', $card),
        'foto' => (string)($xpath->query('.//div[contains(concat(" ", normalize-space(@class), " "), " card-photo ")]//img', $card)->item(0)?->getAttribute('src') ?? ''),
        'menit_baca' => isset($minutesMatch[0]) ? max(1, (int)$minutesMatch[0]) : 3,
        'isi' => $body,
        'terbit' => true,
    ];
}

public_posts_respond(200, ['posts' => $posts]);
