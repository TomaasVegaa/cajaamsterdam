<?php
/**
 * Bootstrap — Devuelve el estado sincronizado según el rol del usuario
 */
require_once __DIR__ . '/db.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
  jsonError('Método no permitido.', 405);
}

$user = requireAuth();
$db = getDB();
$isOwner = ($user['role'] === 'owner');

// Sucursales
$branchesRows = $db->query('SELECT id, name, short_name, address, color FROM branches WHERE active = 1 ORDER BY FIELD(id, "tucuman", "yerba_buena", "santiago", "online"), name')->fetchAll();
$branches = array_map(fn($b) => [
  'id' => $b['id'],
  'name' => $b['name'],
  'shortName' => $b['short_name'],
  'address' => $b['address'],
  'color' => $b['color']
], $branchesRows);

// Productos
$prodRows = $db->query('SELECT id, name, category, price FROM products WHERE active = 1 ORDER BY id DESC')->fetchAll();
$products = array_map(fn($p) => [
  'id' => (int)$p['id'],
  'name' => $p['name'],
  'category' => $p['category'],
  'price' => (int)$p['price']
], $prodRows);

// Cajas
if ($isOwner) {
  $regRows = $db->query('SELECT branch_id, is_open, open_date, opened_at, opened_by, opening_cash FROM cash_registers')->fetchAll();
} else {
  $stmt = $db->prepare('SELECT branch_id, is_open, open_date, opened_at, opened_by, opening_cash FROM cash_registers WHERE branch_id = ?');
  $stmt->execute([$user['branchId']]);
  $regRows = $stmt->fetchAll();
}
$registers = [];
foreach ($regRows as $r) {
  $registers[$r['branch_id']] = [
    'isOpen' => (int)$r['is_open'] === 1,
    'date' => $r['open_date'] ?: date('Y-m-d'),
    'openedAt' => $r['opened_at'],
    'openedBy' => $r['opened_by'],
    'openingCash' => (int)$r['opening_cash']
  ];
}

// Movimientos (últimos 90 días para cubrir planillas mensuales)
$sinceDate = date('Y-m-d', strtotime('-90 days'));
if ($isOwner) {
  $stmt = $db->prepare('SELECT * FROM movements WHERE mov_date >= ? ORDER BY mov_date DESC, id DESC LIMIT 2000');
  $stmt->execute([$sinceDate]);
} else {
  $stmt = $db->prepare('SELECT * FROM movements WHERE branch_id = ? AND mov_date >= ? ORDER BY mov_date DESC, id DESC LIMIT 1000');
  $stmt->execute([$user['branchId'], $sinceDate]);
}
$movements = array_map('formatMovementRow', $stmt->fetchAll());

// Arqueos / Cierres
if ($isOwner) {
  $stmt = $db->query('SELECT * FROM closures ORDER BY closure_date DESC, id DESC LIMIT 200');
} else {
  $stmt = $db->prepare('SELECT * FROM closures WHERE branch_id = ? ORDER BY closure_date DESC, id DESC LIMIT 100');
  $stmt->execute([$user['branchId']]);
}
$closures = array_map('formatClosureRow', $stmt->fetchAll());

// Usuarios (solo dueño)
$users = [];
if ($isOwner) {
  $uRows = $db->query('SELECT id, username, name, role, branch_id, active FROM users ORDER BY FIELD(role, "owner", "cashier"), name')->fetchAll();
  $users = array_map(fn($u) => [
    'id' => (int)$u['id'],
    'username' => $u['username'],
    'name' => $u['name'],
    'role' => $u['role'],
    'branchId' => $u['branch_id'],
    'active' => (int)$u['active'] === 1
  ], $uRows);
}

jsonOut([
  'ok' => true,
  'user' => $user,
  'serverDate' => date('Y-m-d'),
  'serverTime' => date('H:i'),
  'branches' => $branches,
  'products' => $products,
  'registers' => $registers,
  'movements' => $movements,
  'closures' => $closures,
  'users' => $users
]);
