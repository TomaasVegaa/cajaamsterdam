<?php
/**
 * Gestión de Usuarios (solo Dueño) — GET | POST (crear) | PUT (editar / cambiar clave)
 */
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$owner = requireOwner();
$db = getDB();

if ($method === 'GET') {
  $rows = $db->query('SELECT id, username, name, role, branch_id, active FROM users ORDER BY FIELD(role, "owner", "cashier"), name')->fetchAll();
  $users = array_map(fn($u) => [
    'id' => (int)$u['id'],
    'username' => $u['username'],
    'name' => $u['name'],
    'role' => $u['role'],
    'branchId' => $u['branch_id'],
    'active' => (int)$u['active'] === 1
  ], $rows);
  jsonOut(['ok' => true, 'users' => $users]);
}

if ($method === 'POST') {
  $body = getJsonBody();
  $username = strtolower(trim((string)($body['username'] ?? '')));
  $password = (string)($body['password'] ?? '');
  $name = mb_substr(trim((string)($body['name'] ?? '')), 0, 100);
  $role = ($body['role'] ?? '') === 'owner' ? 'owner' : 'cashier';
  $branchId = $role === 'owner' ? null : trim((string)($body['branchId'] ?? ''));

  if (!preg_match('/^[a-z0-9._-]{3,40}$/', $username)) {
    jsonError('El usuario debe tener entre 3 y 40 caracteres (letras, números, punto, guión).', 400);
  }
  if (strlen($password) < 4) {
    jsonError('La contraseña debe tener al menos 4 caracteres.', 400);
  }
  if ($name === '') {
    jsonError('Ingresá el nombre.', 400);
  }
  if ($role === 'cashier' && $branchId === '') {
    jsonError('Seleccioná una sucursal para el cajero.', 400);
  }

  $exists = $db->prepare('SELECT id FROM users WHERE username = ? LIMIT 1');
  $exists->execute([$username]);
  if ($exists->fetch()) {
    jsonError('Ese usuario ya existe.', 409);
  }

  $hash = password_hash($password, PASSWORD_BCRYPT);
  $ins = $db->prepare('INSERT INTO users (username, password_hash, name, role, branch_id, active) VALUES (?, ?, ?, ?, ?, 1)');
  $ins->execute([$username, $hash, $name, $role, $branchId]);
  $id = (int)$db->lastInsertId();

  jsonOut([
    'ok' => true,
    'user' => [
      'id' => $id,
      'username' => $username,
      'name' => $name,
      'role' => $role,
      'branchId' => $branchId,
      'active' => true
    ]
  ], 201);
}

if ($method === 'PUT') {
  $body = getJsonBody();
  $id = (int)($body['id'] ?? 0);
  $name = mb_substr(trim((string)($body['name'] ?? '')), 0, 100);
  $role = ($body['role'] ?? '') === 'owner' ? 'owner' : 'cashier';
  $branchId = $role === 'owner' ? null : trim((string)($body['branchId'] ?? ''));
  $active = !empty($body['active']) ? 1 : 0;
  $newPassword = (string)($body['password'] ?? '');

  if ($id <= 0 || $name === '') {
    jsonError('Datos de usuario inválidos.', 400);
  }
  if ($id === $owner['id'] && ($active === 0 || $role !== 'owner')) {
    jsonError('No podés desactivar ni quitar el rol dueño a tu propia cuenta.', 400);
  }
  if ($role === 'cashier' && $branchId === '') {
    jsonError('Seleccioná una sucursal.', 400);
  }

  if ($newPassword !== '') {
    if (strlen($newPassword) < 4) {
      jsonError('La nueva contraseña debe tener al menos 4 caracteres.', 400);
    }
    $hash = password_hash($newPassword, PASSWORD_BCRYPT);
    $upd = $db->prepare('UPDATE users SET name = ?, role = ?, branch_id = ?, active = ?, password_hash = ? WHERE id = ?');
    $upd->execute([$name, $role, $branchId, $active, $hash, $id]);
  } else {
    $upd = $db->prepare('UPDATE users SET name = ?, role = ?, branch_id = ?, active = ? WHERE id = ?');
    $upd->execute([$name, $role, $branchId, $active, $id]);
  }

  jsonOut(['ok' => true, 'id' => $id]);
}

jsonError('Método no permitido.', 405);
