<?php
/**
 * Autenticación y sesiones — GET (sesión actual), POST ?action=login|logout
 */
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? '';

if ($method === 'GET') {
  jsonOut(['ok' => true, 'user' => currentUser()]);
}

if ($method === 'POST' && $action === 'login') {
  $body = getJsonBody();
  $username = strtolower(trim((string)($body['username'] ?? '')));
  $password = (string)($body['password'] ?? '');

  if ($username === '' || $password === '') {
    jsonError('Ingresá usuario y contraseña.', 400);
  }

  $db = getDB();
  $stmt = $db->prepare('SELECT id, username, password_hash, name, role, branch_id, active FROM users WHERE username = ? LIMIT 1');
  $stmt->execute([$username]);
  $row = $stmt->fetch();

  if (!$row || (int)$row['active'] !== 1 || !password_verify($password, $row['password_hash'])) {
    jsonError('Usuario o contraseña incorrectos.', 401);
  }

  session_regenerate_id(true);
  $_SESSION['user_id'] = (int)$row['id'];

  jsonOut([
    'ok' => true,
    'user' => [
      'id' => (int)$row['id'],
      'username' => $row['username'],
      'name' => $row['name'],
      'role' => $row['role'],
      'branchId' => $row['branch_id']
    ]
  ]);
}

if ($method === 'POST' && $action === 'logout') {
  $_SESSION = [];
  if (ini_get('session.use_cookies')) {
    $params = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], $params['secure'], $params['httponly']);
  }
  session_destroy();
  jsonOut(['ok' => true]);
}

jsonError('Método o acción no válida.', 405);
