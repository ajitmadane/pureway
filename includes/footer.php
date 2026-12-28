<footer class="foot">
  <div><strong>PureWay</strong><br><?= htmlspecialchars(t('tagline', $lang)) ?></div>
  <div><?= htmlspecialchars(t('address', $lang)) ?><br><a href="tel:+<?= WA_NUMBER ?>"><?= PHONE_DISP ?></a> · <a href="<?= htmlspecialchars(IG_URL) ?>" target="_blank" rel="noopener">Instagram</a></div>
  <div>© <?= date('Y') ?> PureWay. <?= htmlspecialchars(t('copyright', $lang)) ?></div>
</footer>
<div class="float-stack">
  <a class="float-btn ig-float" href="<?= htmlspecialchars(IG_URL) ?>" target="_blank" rel="noopener" aria-label="<?= htmlspecialchars(t('follow_ig', $lang)) ?>" title="<?= htmlspecialchars(t('follow_ig', $lang)) ?>">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
  </a>
  <a class="float-btn wa-float" href="https://wa.me/<?= WA_NUMBER ?>" target="_blank" rel="noopener" aria-label="<?= htmlspecialchars(t('contact_wa', $lang)) ?>" title="<?= htmlspecialchars(t('contact_wa', $lang)) ?>">
    <svg width="28" height="28" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.01 3.2A12.74 12.74 0 0 0 3.27 15.94c0 2.24.59 4.43 1.71 6.36L3.16 28.9l6.77-1.78a12.72 12.72 0 0 0 6.08 1.55h.01c7.03 0 12.74-5.71 12.74-12.74A12.74 12.74 0 0 0 16.01 3.2Zm7.42 18.14c-.31.88-1.82 1.68-2.51 1.78-.64.1-1.45.14-2.34-.15-.54-.17-1.23-.4-2.12-.78-3.73-1.61-6.17-5.38-6.35-5.63-.19-.25-1.51-2.01-1.51-3.83 0-1.82.95-2.72 1.29-3.09.34-.37.74-.46.99-.46.25 0 .49.01.71.02.23.01.53-.09.83.63.31.74 1.05 2.57 1.14 2.75.09.19.15.4.03.65-.12.25-.19.4-.37.62-.19.22-.39.48-.56.65-.19.19-.38.39-.16.76.22.37.96 1.58 2.06 2.56 1.42 1.27 2.61 1.66 2.98 1.85.37.19.59.15.81-.09.22-.25.93-1.08 1.18-1.45.25-.37.49-.31.84-.19.34.12 2.18 1.03 2.56 1.21.37.19.62.28.71.43.09.15.09.89-.22 1.77Z"/></svg>
  </a>
</div>
<script src="<?= asset_url('assets/js/app.js') ?>"></script>
</body>
</html>
