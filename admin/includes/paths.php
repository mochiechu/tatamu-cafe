<?php
declare(strict_types=1);

function tatamu_base_path(): string
{
    static $basePath;
    if (isset($basePath)) return $basePath;

    $projectRoot = realpath(dirname(__DIR__));
    $documentRoot = realpath((string)($_SERVER['DOCUMENT_ROOT'] ?? ''));
    if ($projectRoot === false || $documentRoot === false) return $basePath = '';

    $projectRoot = rtrim(str_replace('\\', '/', $projectRoot), '/');
    $documentRoot = rtrim(str_replace('\\', '/', $documentRoot), '/');
    if (strcasecmp($projectRoot, $documentRoot) === 0) return $basePath = '';

    $documentPrefix = $documentRoot . '/';
    if (stripos($projectRoot, $documentPrefix) !== 0) return $basePath = '';
    return $basePath = '/' . trim(substr($projectRoot, strlen($documentPrefix)), '/');
}

function tatamu_url(string $path): string
{
    $url = tatamu_base_path() . '/' . ltrim($path, '/');
    return htmlspecialchars($url, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
