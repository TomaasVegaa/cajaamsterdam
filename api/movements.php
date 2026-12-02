<?php
/**
 * Movimientos (Ventas y Egresos) — POST (crear) | DELETE ?id= (eliminar)
 */
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'] ?? '';
$user = requireAuth();
$db = getDB();

if ($method === 'POST') {
  $body = getJsonBody();
  $branchId = trim((string)($body['branchId'] ?? ''));
  assertBranchAccess($user, $branchId);

  $type = ($body['type'] ?? '') === 'egreso' ? 'egreso' : 'ingreso';
  $productId = isset($body['productId']) && is_numeric($body['productId']) ? (int)$body['productId'] : null;
  $productName = mb_substr(trim((string)($body['productName'] ?? '')), 0, 180);
  $category = mb_substr(trim((string)($body['category'] ?? '')), 0, 80);
  $quantity = max(1, (int)($body['quantity'] ?? 1));
  $unitPrice = max(0, (int)($body['unitPrice'] ?? 0));
  $discountType = ($body['discountType'] ?? '') === 'fixed' ? 'fixed' : 'percent';
  $discountValue = max(0, (int)($body['discountValue'] ?? 0));
  $discountAmount = max(0, (int)($body['discountAmount'] ?? 0));
  $discountPct = min(100, max(0, (int)($body['discountPct'] ?? 0)));
  $amount = max(0, (int)($body['amount'] ?? 0));
  $shippingAmount = max(0, (int)($body['shippingAmount'] ?? 0));
  $paymentMethod = trim((string)($body['paymentMethod'] ?? 'efectivo'));
  $note = mb_substr(trim((string)($body['note'] ?? '')), 0, 255);

  $allowedPayments = ['efectivo', 'credito', 'debito', 'gocuotas', 'transferencia', 'modo', 'pagina', 'mercadopago'];
  if (!in_array($paymentMethod, $allowedPayments, true)) {
    jsonError('Medio de pago inválido.', 400);
  }
  if ($productName === '') {
    jsonError('Ingresá un producto o concepto.', 400);
  }
  if ($amount <= 0 && $shippingAmount <= 0) {
    jsonError('El monto debe ser mayor a 0.', 400);
  }

  // Verificar que la caja esté abierta
  $rStmt = $db->prepare('SELECT is_open, open_date FROM cash_registers WHERE branch_id = ? LIMIT 1');
  $rStmt->execute([$branchId]);
  $reg = $rStmt->fetch();
  if (!$reg || (int)$reg['is_open'] !== 1) {
    jsonError('La caja está cerrada. Abrila antes de registrar movimientos.', 409);
  }

  $movDate = $reg['open_date'] ?: date('Y-m-d');
  $movTime = date('H:i');

  // Validar product_id si se envió
  if ($productId !== null) {
    $pCheck = $db->prepare('SELECT id FROM products WHERE id = ? LIMIT 1');
    $pCheck->execute([$productId]);
    if (!$pCheck->fetch()) $productId = null;
  }

  $ins = $db->prepare('
    INSERT INTO movements (
      branch_id, mov_date, mov_time, type, product_id, product_name, category,
      quantity, unit_price, discount_type, discount_value, discount_amount, discount_pct,
      amount, shipping_amount, payment_method, note, user_id, user_name
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ');
  $ins->execute([
    $branchId, $movDate, $movTime, $type, $productId, $productName, $category,
    $quantity, $unitPrice, $discountType, $discountValue, $discountAmount, $discountPct,
    $amount, $shippingAmount, $paymentMethod, $note, $user['id'], $user['name']
  ]);

  $newId = (int)$db->lastInsertId();
  $row = $db->prepare('SELECT * FROM movements WHERE id = ?');
  $row->execute([$newId]);

  jsonOut(['ok' => true, 'movement' => formatMovementRow($row->fetch())], 201);
}

if ($method === 'DELETE') {
  $id = (int)($_GET['id'] ?? 0);
  if ($id <= 0) {
    jsonError('ID inválido.', 400);
  }

  $stmt = $db->prepare('SELECT id, branch_id, mov_date FROM movements WHERE id = ? LIMIT 1');
  $stmt->execute([$id]);
  $mov = $stmt->fetch();
  if (!$mov) {
    jsonError('Movimiento no encontrado.', 404);
  }

  assertBranchAccess($user, $mov['branch_id']);

  // Solo permitir borrar si la caja de esa fecha sigue abierta
  $rStmt = $db->prepare('SELECT is_open, open_date FROM cash_registers WHERE branch_id = ? LIMIT 1');
  $rStmt->execute([$mov['branch_id']]);
  $reg = $rStmt->fetch();
  if (!$reg || (int)$reg['is_open'] !== 1 || $reg['open_date'] !== $mov['mov_date']) {
    jsonError('No se puede eliminar un movimiento de una caja cerrada.', 409);
  }

  $del = $db->prepare('DELETE FROM movements WHERE id = ?');
  $del->execute([$id]);

  jsonOut(['ok' => true, 'deletedId' => $id]);
}

jsonError('Método no permitido.', 405);
