<?php
/**
 * Conexión PDO, Sesiones y Helpers JSON para la API
 */

if (basename(__FILE__) === basename($_SERVER['SCRIPT_FILENAME'] ?? '')) {
  http_response_code(403);
  exit('Forbidden');
}

require_once __DIR__ . '/config.php';

date_default_timezone_set(APP_TIMEZONE);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

// Configurar sesión segura (compatible con HTTP local y HTTPS Hostinger)
if (session_status() === PHP_SESSION_NONE) {
  $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
    || (($_SERVER['SERVER_PORT'] ?? '') == 443)
    || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');

  session_set_cookie_params([
    'lifetime' => 60 * 60 * 24 * 14, // 14 días
    'path' => '/',
    'httponly' => true,
    'secure' => $isHttps,
    'samesite' => 'Lax'
  ]);
  session_name('AMSTERDAM_CAJA_SESS');
  session_start();
}

function getDB(): PDO {
  static $pdo = null;
  if ($pdo !== null) return $pdo;

  $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
  try {
    $pdo = new PDO($dsn, DB_USER, DB_PASS, [
      PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
      PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
      PDO::ATTR_EMULATE_PREPARES => false
    ]);
    return $pdo;
  } catch (PDOException $e) {
    jsonError('Error de conexión con la base de datos. Verificá api/config.php y que MySQL esté activo.', 500);
  }
}

function jsonOut(array $data, int $status = 200): void {
  http_response_code($status);
  echo json_encode($data, JSON_UNESCAPED_UNICODE);
  exit;
}

function jsonError(string $message, int $status = 400): void {
  jsonOut(['ok' => false, 'error' => $message], $status);
}

function getJsonBody(): array {
  $raw = file_get_contents('php://input');
  if (!$raw) return [];
  $decoded = json_decode($raw, true);
  return is_array($decoded) ? $decoded : [];
}

function currentUser(): ?array {
  if (empty($_SESSION['user_id'])) return null;
  $db = getDB();
  $stmt = $db->prepare('SELECT id, username, name, role, branch_id, active FROM users WHERE id = ? LIMIT 1');
  $stmt->execute([(int)$_SESSION['user_id']]);
  $row = $stmt->fetch();
  if (!$row || (int)$row['active'] !== 1) {
    $_SESSION = [];
    return null;
  }
  return [
    'id' => (int)$row['id'],
    'username' => $row['username'],
    'name' => $row['name'],
    'role' => $row['role'],
    'branchId' => $row['branch_id']
  ];
}

function requireAuth(): array {
  $user = currentUser();
  if (!$user) {
    jsonError('Sesión expirada o no iniciada.', 401);
  }
  return $user;
}

function requireOwner(): array {
  $user = requireAuth();
  if ($user['role'] !== 'owner') {
    jsonError('Acceso permitido solo al dueño.', 403);
  }
  return $user;
}

function assertBranchAccess(array $user, string $branchId): void {
  if (!$branchId) {
    jsonError('Sucursal inválida.', 400);
  }
  if ($user['role'] !== 'owner' && $user['branchId'] !== $branchId) {
    jsonError('No tenés permiso para operar en esta sucursal.', 403);
  }
}

function formatMovementRow(array $row): array {
  return [
    'id' => (int)$row['id'],
    'branchId' => $row['branch_id'],
    'date' => $row['mov_date'],
    'time' => $row['mov_time'],
    'type' => $row['type'],
    'productId' => $row['product_id'] !== null ? (int)$row['product_id'] : null,
    'productName' => $row['product_name'],
    'category' => $row['category'],
    'quantity' => (int)$row['quantity'],
    'unitPrice' => (int)$row['unit_price'],
    'discountType' => $row['discount_type'] ?: 'percent',
    'discountValue' => (int)$row['discount_value'],
    'discountAmount' => (int)$row['discount_amount'],
    'discountPct' => (int)$row['discount_pct'],
    'amount' => (int)$row['amount'],
    'shippingAmount' => (int)($row['shipping_amount'] ?? 0),
    'paymentMethod' => $row['payment_method'],
    'note' => $row['note'] ?? '',
    'user' => $row['user_name']
  ];
}

function formatClosureRow(array $row): array {
  $byPay = json_decode($row['by_payment_json'] ?: '{}', true);
  if (!is_array($byPay)) $byPay = [];
  return [
    'id' => (int)$row['id'],
    'date' => $row['closure_date'],
    'closedAt' => $row['closed_at'],
    'branchId' => $row['branch_id'],
    'user' => $row['user_name'],
    'openingCash' => (int)$row['opening_cash'],
    'cashIn' => (int)$row['cash_in'],
    'cashOut' => (int)$row['cash_out'],
    'expectedCash' => (int)$row['expected_cash'],
    'countedCash' => (int)$row['counted_cash'],
    'difference' => (int)$row['difference'],
    'totalSales' => (int)$row['total_sales'],
    'totalExpenses' => (int)$row['total_expenses'],
    'netResult' => (int)$row['net_result'],
    'byPayment' => $byPay,
    'notes' => $row['notes'] ?? ''
  ];
}
