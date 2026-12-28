<?php
session_start();
if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(16));
require __DIR__.'/includes/lang.php';
$lang = resolve_lang();
require __DIR__.'/includes/products.php';
require __DIR__.'/includes/header.php';
$error = isset($_GET['error']) ? htmlspecialchars($_GET['error']) : '';
$cats = $lang === 'mr' ? $categories_mr : $categories;
$dlIcon = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
?>
<main>
<section class="hero">
  <div class="hero-text">
    <h1><?= htmlspecialchars(t('hero_h1', $lang)) ?></h1>
    <p><?= htmlspecialchars(t('hero_p', $lang)) ?></p>
    <p class="cta"><a class="btn" href="#quote"><?= htmlspecialchars(t('hero_cta1', $lang)) ?></a> <a class="btn ghost" href="#products"><?= htmlspecialchars(t('hero_cta2', $lang)) ?></a> <a class="btn ghost btn-dl" href="download-catalog.php" download="PureWay-Product-Catalogue.pdf"><?= $dlIcon ?><span><?= htmlspecialchars(t('btn_catalog', $lang)) ?></span></a></p>
  </div>
  <div class="hero-imgs" aria-hidden="true">
    <img src="<?= asset_url('assets/img/turmeric-powder.jpg') ?>" alt="" width="800" height="1000">
    <img src="<?= asset_url('assets/img/beetroot-powder.jpg') ?>" alt="" width="800" height="1000">
    <img src="<?= asset_url('assets/img/moringa-powder.jpg') ?>" alt="" width="800" height="1000">
  </div>
</section>

<section id="about" class="wrap about">
  <h2><?= htmlspecialchars(t('about_h2', $lang)) ?></h2>
  <p><?= htmlspecialchars(t('about_p', $lang)) ?></p>
  <ul class="points">
    <li><strong><?= htmlspecialchars(t('pt1_t', $lang)) ?></strong><?= htmlspecialchars(t('pt1_d', $lang)) ?></li>
    <li><strong><?= htmlspecialchars(t('pt2_t', $lang)) ?></strong><?= htmlspecialchars(t('pt2_d', $lang)) ?></li>
    <li><strong><?= htmlspecialchars(t('pt3_t', $lang)) ?></strong><?= htmlspecialchars(t('pt3_d', $lang)) ?></li>
    <li><strong><?= htmlspecialchars(t('pt4_t', $lang)) ?></strong><?= htmlspecialchars(t('pt4_d', $lang)) ?></li>
  </ul>
</section>

<section id="products" class="wrap">
  <div class="sec-head">
    <div>
      <h2><?= htmlspecialchars(t('prod_h2', $lang)) ?></h2>
      <p class="lead"><?= htmlspecialchars(t('prod_lead', $lang)) ?></p>
    </div>
    <a class="btn ghost btn-dl" href="download-catalog.php" download="PureWay-Product-Catalogue.pdf"><?= $dlIcon ?><span><?= htmlspecialchars(t('btn_catalog', $lang)) ?></span></a>
  </div>
  <div class="filters" role="tablist">
    <button class="chip on" type="button" data-cat="all"><?= htmlspecialchars(t('cat_all', $lang)) ?></button>
    <?php foreach ($cats as $k => $v): ?><button class="chip" type="button" data-cat="<?= $k ?>"><?= htmlspecialchars($v) ?></button><?php endforeach; ?>
  </div>
  <div class="grid">
  <?php foreach ($products as [$slug,$nameEn,$cat,$descEn]):
    $name = $lang === 'mr' ? ($products_mr[$slug][0] ?? $nameEn) : $nameEn;
    $desc = $lang === 'mr' ? ($products_mr[$slug][1] ?? $descEn) : $descEn;
    $catLabel = $cats[$cat] ?? '';
  ?>
    <article class="card" data-cat="<?= $cat ?>" data-slug="<?= $slug ?>" data-name="<?= htmlspecialchars($name) ?>">
      <div class="pic"><img src="<?= asset_url('assets/img/'.$slug.'.jpg') ?>" alt="<?= htmlspecialchars($name) ?>" width="800" height="1000" decoding="async"></div>
      <div class="card-body">
        <span class="cat-tag"><?= htmlspecialchars($catLabel) ?></span>
        <h3><?= htmlspecialchars($name) ?></h3>
        <p><?= htmlspecialchars($desc) ?></p>
        <button class="btn small add" type="button"><?= htmlspecialchars(t('btn_add', $lang)) ?></button>
      </div>
    </article>
  <?php endforeach; ?>
  </div>
</section>

<section id="bulk" class="band">
  <div class="wrap">
    <h2><?= htmlspecialchars(t('bulk_h2', $lang)) ?></h2>
    <p><?= htmlspecialchars(t('bulk_p', $lang)) ?></p>
    <p class="cta"><a class="btn gold" href="#quote"><?= htmlspecialchars(t('hero_cta1', $lang)) ?></a> <a class="btn ghost-light btn-dl" href="download-catalog.php" download="PureWay-Product-Catalogue.pdf"><?= $dlIcon ?><span><?= htmlspecialchars(t('btn_catalog', $lang)) ?></span></a></p>
  </div>
</section>

<section id="quote" class="wrap quote">
  <h2><?= htmlspecialchars(t('quote_h2', $lang)) ?></h2>
  <p class="lead"><?= htmlspecialchars(t('quote_lead', $lang)) ?></p>
  <?php if ($error): ?><p class="err" role="alert"><?= $error ?></p><?php endif; ?>
  <form method="post" action="quote.php" id="qform">
    <input type="hidden" name="csrf" value="<?= $_SESSION['csrf'] ?>">
    <input type="hidden" name="lang" value="<?= $lang ?>">
    <input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <fieldset>
      <legend><?= htmlspecialchars(t('quote_legend', $lang)) ?> (<span id="count">0</span> <?= htmlspecialchars(t('quote_selected', $lang)) ?>)</legend>
      <div class="picks">
      <?php foreach ($products as [$slug,$nameEn]):
        $name = $lang === 'mr' ? ($products_mr[$slug][0] ?? $nameEn) : $nameEn;
      ?>
        <label class="pick"><input type="checkbox" name="items[]" value="<?= htmlspecialchars($nameEn) ?>" data-slug="<?= $slug ?>"><span><?= htmlspecialchars($name) ?></span></label>
      <?php endforeach; ?>
      </div>
    </fieldset>
    <div class="fields">
      <label><?= htmlspecialchars(t('lbl_name', $lang)) ?><input name="name" required maxlength="80" autocomplete="name"></label>
      <label><?= htmlspecialchars(t('lbl_phone', $lang)) ?><input name="phone" required type="tel" maxlength="20" autocomplete="tel"></label>
      <label><?= htmlspecialchars(t('lbl_company', $lang)) ?><input name="company" maxlength="100" autocomplete="organization"></label>
      <label><?= htmlspecialchars(t('lbl_email', $lang)) ?><input name="email" type="email" maxlength="100" autocomplete="email"></label>
      <label><?= htmlspecialchars(t('lbl_city', $lang)) ?><input name="city" maxlength="80"></label>
      <label><?= htmlspecialchars(t('lbl_qty', $lang)) ?><input name="quantity" maxlength="60" placeholder="<?= htmlspecialchars(t('ph_qty', $lang)) ?>"></label>
      <label><?= htmlspecialchars(t('lbl_pack', $lang)) ?>
        <select name="packaging">
          <option value=""><?= htmlspecialchars(t('pack_sel', $lang)) ?></option>
          <option value="Bulk packing"><?= htmlspecialchars(t('pack_bulk', $lang)) ?></option>
          <option value="White-label packs"><?= htmlspecialchars(t('pack_wl', $lang)) ?></option>
          <option value="Not sure yet"><?= htmlspecialchars(t('pack_unsure', $lang)) ?></option>
        </select>
      </label>
      <label class="full"><?= htmlspecialchars(t('lbl_notes', $lang)) ?><textarea name="notes" rows="3" maxlength="500" placeholder="<?= htmlspecialchars(t('ph_notes', $lang)) ?>"></textarea></label>
    </div>
    <button class="btn gold" type="submit"><?= htmlspecialchars(t('btn_submit', $lang)) ?></button>
  </form>
</section>

<?php
$mapQuery = rawurlencode('Shop No. 04, Malhar Apt, Baramati, Jalochi, Pune 413102, Maharashtra, India');
$waIcon = '<svg width="18" height="18" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.01 3.2A12.74 12.74 0 0 0 3.27 15.94c0 2.24.59 4.43 1.71 6.36L3.16 28.9l6.77-1.78a12.72 12.72 0 0 0 6.08 1.55h.01c7.03 0 12.74-5.71 12.74-12.74A12.74 12.74 0 0 0 16.01 3.2Zm7.42 18.14c-.31.88-1.82 1.68-2.51 1.78-.64.1-1.45.14-2.34-.15-.54-.17-1.23-.4-2.12-.78-3.73-1.61-6.17-5.38-6.35-5.63-.19-.25-1.51-2.01-1.51-3.83 0-1.82.95-2.72 1.29-3.09.34-.37.74-.46.99-.46.25 0 .49.01.71.02.23.01.53-.09.83.63.31.74 1.05 2.57 1.14 2.75.09.19.15.4.03.65-.12.25-.19.4-.37.62-.19.22-.39.48-.56.65-.19.19-.38.39-.16.76.22.37.96 1.58 2.06 2.56 1.42 1.27 2.61 1.66 2.98 1.85.37.19.59.15.81-.09.22-.25.93-1.08 1.18-1.45.25-.37.49-.31.84-.19.34.12 2.18 1.03 2.56 1.21.37.19.62.28.71.43.09.15.09.89-.22 1.77Z"/></svg>';
?>
<section id="contact" class="wrap contact">
  <div class="contact-grid">
    <div class="contact-info">
      <h2><?= htmlspecialchars(t('contact_h2', $lang)) ?></h2>
      <p><?= htmlspecialchars(t('address', $lang)) ?></p>
      <p class="cta">
        <a class="btn" href="tel:+<?= WA_NUMBER ?>"><?= PHONE_DISP ?></a>
        <a class="btn ghost btn-dl" href="https://wa.me/<?= WA_NUMBER ?>" target="_blank" rel="noopener"><?= $waIcon ?><span><?= htmlspecialchars(t('contact_wa', $lang)) ?></span></a>
      </p>
      <p class="map-link"><a href="https://maps.google.com/?q=<?= $mapQuery ?>" target="_blank" rel="noopener"><?= htmlspecialchars(t('open_map', $lang)) ?> ↗</a></p>
    </div>
    <div class="map-box">
      <iframe title="<?= htmlspecialchars(t('map_title', $lang)) ?>" src="https://maps.google.com/maps?q=<?= $mapQuery ?>&t=&z=15&ie=UTF8&iwloc=&hl=<?= $lang ?>&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    </div>
  </div>
</section>
<a id="quote-jump" class="quote-jump" href="#quote" hidden>
  <span class="qj-badge" id="qj-count">0</span>
  <span><?= htmlspecialchars(t('go_quote', $lang)) ?></span>
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
</a>
</main>
<?php require __DIR__.'/includes/footer.php'; ?>
