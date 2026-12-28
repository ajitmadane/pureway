<?php
$file = __DIR__ . '/assets/PureWay-Product-Catalogue.pdf';
if (!is_file($file)) {
  http_response_code(404);
  exit('Catalog PDF not found.');
}
header('Content-Type: application/pdf');
header('Content-Disposition: attachment; filename="PureWay-Product-Catalogue.pdf"');
header('Content-Length: ' . filesize($file));
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-cache, must-revalidate');
readfile($file);
exit;
