<?php
require_once "db.php";
header("Content-Type: application/json; charset=UTF-8");

$phone = trim($_GET['phone'] ?? '');

try {
    if (!empty($phone)) {
        $stmt = $conn->prepare("SELECT * FROM orders WHERE customer_phone = ? ORDER BY created_at DESC");
        $stmt->execute([$phone]);
    } else {
        $stmt = $conn->prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT 50");
        $stmt->execute();
    }

    $orders = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $stmt_items = $conn->prepare("SELECT * FROM order_items WHERE order_id = ?");
    foreach ($orders as &$order) {
        $stmt_items->execute([$order['id']]);
        $order['items'] = $stmt_items->fetchAll(PDO::FETCH_ASSOC);
    }
    unset($order);

    http_response_code(200);
    echo json_encode(["status" => "success", "data" => $orders], JSON_UNESCAPED_UNICODE);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Lỗi truy vấn đơn hàng."], JSON_UNESCAPED_UNICODE);
}
