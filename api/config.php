<?php
/**
 * Configuración de Base de Datos — Amsterdam Love Store
 *
 * - En XAMPP local funciona directamente con estos valores por defecto.
 * - En Hostinger: reemplazá DB_NAME, DB_USER y DB_PASS por los datos
 *   que creaste en hPanel -> Bases de datos -> Bases de datos MySQL.
 */

if (basename(__FILE__) === basename($_SERVER['SCRIPT_FILENAME'] ?? '')) {
  http_response_code(403);
  exit('Forbidden');
}

define('DB_HOST', getenv('DB_HOST') ?: '127.0.0.1');
define('DB_NAME', getenv('DB_NAME') ?: 'amsterdam_caja');
define('DB_USER', getenv('DB_USER') ?: 'root');
define('DB_PASS', getenv('DB_PASS') !== false ? getenv('DB_PASS') : '');
define('APP_TIMEZONE', 'America/Argentina/Tucuman');
