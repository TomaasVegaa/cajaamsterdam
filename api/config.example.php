<?php
/**
 * Plantilla de configuración para Hostinger
 * Copiá este archivo como api/config.php y completá tus credenciales de hPanel.
 */

if (basename(__FILE__) === basename($_SERVER['SCRIPT_FILENAME'] ?? '')) {
  http_response_code(403);
  exit('Forbidden');
}

define('DB_HOST', 'localhost');
define('DB_NAME', 'u123456789_amsterdam');
define('DB_USER', 'u123456789_admin');
define('DB_PASS', 'TU_CLAVE_SEGURA');
define('APP_TIMEZONE', 'America/Argentina/Tucuman');
