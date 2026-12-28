<?php
// Receives the quote form and sends the quotation straight to WhatsApp.
require __DIR__.'/includes/config.php';
require __DIR__.'/includes/lang.php';
require __DIR__.'/includes/products.php';
session_start();
$lang = resolve_lang();

function clean(string $s, int $max = 300): string {
  $s = trim(preg_replace('/\s+/', ' ', strip_tags($s)));
  return function_exists('mb_substr') ? mb_substr($s, 0, $max) : substr($s, 0, $max);
}
function back(string $err, string $lang): never {
  header('Location: index.php?lang='.urlencode($lang).'&error='.urlencode($err).'#quote');
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: index.php?lang='.urlencode($lang).'#quote'); exit; }
if (empty($_SESSION['csrf']) || !hash_equals($_SESSION['csrf'], (string)($_POST['csrf'] ?? ''))) back(t('err_csrf', $lang), $lang);
if (!empty($_POST['website'])) { header('Location: index.php?lang='.urlencode($lang)); exit; } // honeypot

$name    = clean($_POST['name'] ?? '', 80);
$phone   = clean($_POST['phone'] ?? '', 20);
$company = clean($_POST['company'] ?? '', 100);
$email   = clean($_POST['email'] ?? '', 100);
$city    = clean($_POST['city'] ?? '', 80);
$qty     = clean($_POST['quantity'] ?? '', 60);
$pack    = clean($_POST['packaging'] ?? '', 40);
$notes   = clean($_POST['notes'] ?? '', 500);

$valid = array_column($products, 1);
$items = array_values(array_intersect($valid, (array)($_POST['items'] ?? [])));

if ($name === '' || !preg_match('/^[0-9+\-\s]{7,20}$/', $phone)) back(t('err_contact', $lang), $lang);
if (!$items) back(t('err_items', $lang), $lang);

$lines = ["*New Quote Request – ".BIZ_NAME."*", "", "*Name:* $name", "*Phone:* $phone"];
if ($company) $lines[] = "*Company:* $company";
if ($email)   $lines[] = "*Email:* $email";
if ($city)    $lines[] = "*City:* $city";
$lines[] = "";
$lines[] = "*Products:*";
foreach ($items as $i => $p) $lines[] = ($i+1).". $p";
$lines[] = "";
if ($qty)   $lines[] = "*Quantity:* $qty";
if ($pack)  $lines[] = "*Packaging:* $pack";
if ($notes) $lines[] = "*Notes:* $notes";
$message = implode("\n", $lines);

if (LOG_QUOTES) {
  @file_put_contents(__DIR__.'/data/quotes.log', "[".date('c')."]\n$message\n\n", FILE_APPEND | LOCK_EX);
}
unset($_SESSION['csrf']);
header('Location: https://wa.me/'.WA_NUMBER.'?text='.rawurlencode($message));
exit;
