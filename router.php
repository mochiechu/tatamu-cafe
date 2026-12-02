<?php
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
if ($path === '/admin' || $path === '/admin/') {
    require __DIR__ . '/admin/index.php';
    return true;
}
if ($path === '/menu' || $path === '/menu/') {
    require __DIR__ . '/menu.php';
    return true;
}
if ($path === '/blog' || $path === '/blog/') {
    require __DIR__ . '/blog.php';
    return true;
}
$file = __DIR__ . $path;
if ($path !== '/' && is_file($file)) return false;
require __DIR__ . '/index.php';
