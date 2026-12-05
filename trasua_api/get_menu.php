<?php
require_once "db.php";
header("Content-Type: application/json; charset=UTF-8");

try {
    $stmt_cat = $conn->prepare("SELECT * FROM categories");
    $stmt_cat->execute();
    $categories = $stmt_cat->fetchAll(PDO::FETCH_ASSOC);

    $stmt_prod = $conn->prepare("SELECT * FROM products");
    $stmt_prod->execute();
    $products = $stmt_prod->fetchAll(PDO::FETCH_ASSOC);

    $stmt_top = $conn->prepare("SELECT * FROM toppings");
    $stmt_top->execute();
    $toppings = $stmt_top->fetchAll(PDO::FETCH_ASSOC);

    http_response_code(200);
    echo json_encode([
        "status" => "success",
        "data" => [
            "categories" => $categories,
            "products" => $products,
            "toppings" => $toppings
        ]
    ], JSON_UNESCAPED_UNICODE);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Lỗi tải thực đơn từ cơ sở dữ liệu."], JSON_UNESCAPED_UNICODE);
}
