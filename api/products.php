<?php
/**
 * Productos — POST (dueño y cajeros pueden agregar) | PUT (solo dueño edita precio)
 */
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'] ?? '';
$db = getDB();

if ($method === 'POST') {
  requireAuth();
  $body = getJsonBody();
  $name = mb_substr(trim((string)($body['name'] ?? '')), 0, 160);
  $category = mb_substr(trim((string)($body['category'] ?? 'Accesorios')), 0, 60);
  $price = max(0, (int)($body['price'] ?? 0));

  if ($name === '' || $price <= 0) {
    jsonError('Ingresá nombre y precio mayor a 0.', 400);
  }

  $ins = $db->prepare('INSERT INTO products (name, category, price) VALUES (?, ?, ?)');
  $ins->execute([$name, $category, $price]);
  $id = (int)$db->lastInsertId();

  jsonOut([
    'ok' => true,
    'product' => [
      'id' => $id,
      'name' => $name,
      'category' => $category,
      'price' => $price
    ]
  ], 201);
}

if ($method === 'PUT') {
  requireOwner();
  $body = getJsonBody();
  $id = (int)($body['id'] ?? 0);
  $price = max(0, (int)($body['price'] ?? 0));

  if ($id <= 0 || $price <= 0) {
    jsonError('Producto o precio inválido.', 400);
  }

  $upd = $db->prepare('UPDATE products SET price = ? WHERE id = ?');
  $upd->execute([$price, $id]);

  jsonOut(['ok' => true, 'id' => $id, 'price' => $price]);
}

jsonError('Método no permitido.', 405);
