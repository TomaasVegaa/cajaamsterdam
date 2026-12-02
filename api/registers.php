<?php
/**
 * Cajas — POST ?action=open | POST ?action=close (Arqueo transaccional)
 */
require_once __DIR__ . '/db.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
  jsonError('Método no permitido.', 405);
}

$user = requireAuth();
$action = $_GET['action'] ?? '';
$body = getJsonBody();
$branchId = trim((string)($body['branchId'] ?? ''));

assertBranchAccess($user, $branchId);
$db = getDB();

if ($action === 'open') {
  $openingCash = max(0, (int)($body['openingCash'] ?? 0));
  $today = date('Y-m-d');
  $nowTime = date('H:i');

  $stmt = $db->prepare('SELECT is_open FROM cash_registers WHERE branch_id = ? LIMIT 1');
  $stmt->execute([$branchId]);
  $row = $stmt->fetch();
  if (!$row) {
    jsonError('Sucursal no encontrada.', 404);
  }
  if ((int)$row['is_open'] === 1) {
    jsonError('La caja ya se encuentra abierta.', 409);
  }

  $upd = $db->prepare('UPDATE cash_registers SET is_open = 1, open_date = ?, opened_at = ?, opened_by = ?, opening_cash = ? WHERE branch_id = ?');
  $upd->execute([$today, $nowTime, $user['name'], $openingCash, $branchId]);

  jsonOut([
    'ok' => true,
    'register' => [
      'isOpen' => true,
      'date' => $today,
      'openedAt' => $nowTime,
      'openedBy' => $user['name'],
      'openingCash' => $openingCash
    ]
  ]);
}

if ($action === 'close') {
  $countedCash = max(0, (int)($body['countedCash'] ?? 0));
  $notes = mb_substr(trim((string)($body['notes'] ?? '')), 0, 255);
  $closedAt = date('H:i');

  try {
    $db->beginTransaction();

    $stmt = $db->prepare('SELECT is_open, open_date, opening_cash FROM cash_registers WHERE branch_id = ? FOR UPDATE');
    $stmt->execute([$branchId]);
    $reg = $stmt->fetch();

    if (!$reg || (int)$reg['is_open'] !== 1) {
      $db->rollBack();
      jsonError('La caja no está abierta.', 409);
    }

    $openDate = $reg['open_date'] ?: date('Y-m-d');
    $openingCash = (int)$reg['opening_cash'];

    // Calcular totales reales desde la base de datos
    $mStmt = $db->prepare('SELECT type, payment_method, amount FROM movements WHERE branch_id = ? AND mov_date = ?');
    $mStmt->execute([$branchId, $openDate]);
    $movs = $mStmt->fetchAll();

    $cashIn = 0;
    $cashOut = 0;
    $totalSales = 0;
    $totalExpenses = 0;
    $byPayment = [
      'efectivo' => 0,
      'credito' => 0,
      'debito' => 0,
      'gocuotas' => 0,
      'transferencia' => 0,
      'modo' => 0,
      'pagina' => 0,
      'mercadopago' => 0
    ];

    foreach ($movs as $m) {
      $amt = (int)$m['amount'];
      $pm = $m['payment_method'];
      if ($m['type'] === 'ingreso') {
        $totalSales += $amt;
        $byPayment[$pm] = ($byPayment[$pm] ?? 0) + $amt;
        if ($pm === 'efectivo') $cashIn += $amt;
      } else {
        $totalExpenses += $amt;
        if ($pm === 'efectivo') $cashOut += $amt;
      }
    }

    $expectedCash = $openingCash + $cashIn - $cashOut;
    $difference = $countedCash - $expectedCash;
    $netResult = $totalSales - $totalExpenses;

    $ins = $db->prepare('
      INSERT INTO closures (
        closure_date, closed_at, branch_id, user_id, user_name,
        opening_cash, cash_in, cash_out, expected_cash, counted_cash,
        difference, total_sales, total_expenses, net_result, by_payment_json, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ');
    $ins->execute([
      $openDate, $closedAt, $branchId, $user['id'], $user['name'],
      $openingCash, $cashIn, $cashOut, $expectedCash, $countedCash,
      $difference, $totalSales, $totalExpenses, $netResult,
      json_encode($byPayment, JSON_UNESCAPED_UNICODE), $notes
    ]);
    $closureId = (int)$db->lastInsertId();

    $upd = $db->prepare('UPDATE cash_registers SET is_open = 0, opened_at = NULL, opened_by = NULL, opening_cash = 0 WHERE branch_id = ?');
    $upd->execute([$branchId]);

    $db->commit();

    $cStmt = $db->prepare('SELECT * FROM closures WHERE id = ?');
    $cStmt->execute([$closureId]);
    $closureRow = $cStmt->fetch();

    jsonOut([
      'ok' => true,
      'closure' => formatClosureRow($closureRow)
    ]);
  } catch (Throwable $e) {
    if ($db->inTransaction()) $db->rollBack();
    jsonError('No se pudo cerrar la caja.', 500);
  }
}

jsonError('Acción no válida.', 400);
