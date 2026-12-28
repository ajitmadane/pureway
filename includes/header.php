<?php
require_once __DIR__.'/config.php';
require_once __DIR__.'/lang.php';
$lang = $lang ?? resolve_lang();
?>
<!doctype html>
<html lang="<?= $lang ?>">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= htmlspecialchars(t('meta_title', $lang)) ?></title>
<meta name="description" content="<?= htmlspecialchars(t('meta_desc', $lang)) ?>">
<meta name="keywords" content="dehydrated vegetables, dehydrated fruits, vegetable powder, onion powder, turmeric powder, dhaniya powder, bulk dehydrated vegetables Pune, custom dehydration processing, PureWay">
<meta name="theme-color" content="#174A25">
<link rel="icon" href="<?= asset_url('assets/img/logo.jpg') ?>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Mulish:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="<?= asset_url('assets/css/style.css') ?>">
</head>
<body data-add-label="<?= htmlspecialchars(t('btn_add', $lang)) ?>" data-added-label="<?= htmlspecialchars(t('btn_added', $lang)) ?>" data-toast-added="<?= htmlspecialchars(t('toast_added', $lang)) ?>" data-toast-sel="<?= htmlspecialchars(t('toast_sel', $lang)) ?>">
<header class="top">
  <a class="brand" href="index.php?lang=<?= $lang ?>"><img src="<?= asset_url('assets/img/logo.jpg') ?>" alt="PureWay logo" width="48" height="48"><span>PureWay</span></a>
  <nav id="nav" aria-label="Main">
    <a href="#about"><?= htmlspecialchars(t('nav_about', $lang)) ?></a>
    <a href="#products"><?= htmlspecialchars(t('nav_products', $lang)) ?></a>
    <a href="#bulk"><?= htmlspecialchars(t('nav_bulk', $lang)) ?></a>
    <a href="#quote"><?= htmlspecialchars(t('nav_quote', $lang)) ?></a>
    <a href="#contact"><?= htmlspecialchars(t('nav_contact', $lang)) ?></a>
  </nav>
  <div class="top-actions">
    <div class="lang-sw" role="group" aria-label="Language">
      <a href="?lang=en" class="<?= $lang === 'en' ? 'on' : '' ?>" hreflang="en">EN</a>
      <a href="?lang=mr" class="<?= $lang === 'mr' ? 'on' : '' ?>" hreflang="mr">मराठी</a>
    </div>
    <button class="burger" type="button" aria-label="<?= htmlspecialchars(t('menu_label', $lang)) ?>" aria-expanded="false" onclick="const n=document.getElementById('nav');const o=n.classList.toggle('open');this.setAttribute('aria-expanded',o)">☰</button>
  </div>
</header>
