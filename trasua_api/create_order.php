<?php
require_once "db.php";
header("Content-Type: application/json; charset=UTF-8");

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Phương thức không được hỗ trợ."], JSON_UNESCAPED_UNICODE);
    exit();
}

$data = json_decode(file_get_contents("php://input"), true);

if (
    !is_array($data) ||
    empty(trim($data['customer_name'] ?? '')) ||
    empty(trim($data['customer_phone'] ?? '')) ||
    empty(trim($data['delivery_address'] ?? '')) ||
    empty($data['cart']) ||
    !is_array($data['cart'])
) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Dữ liệu đơn hàng không hợp lệ hoặc còn thiếu thông tin."], JSON_UNESCAPED_UNICODE);
    exit();
}

// Bảng phụ thu size chuẩn phía Backend (không tin tưởng giá từ Frontend)
$SIZE_PRICES = [
    'S' => 0,
    'M' => 0,
    'L' => 10000,
];

try {
    // Tải bảng giá topping thật từ Database
    $topStmt = $conn->query("SELECT name, price FROM toppings");
    $toppingPriceMap = [];
    foreach ($topStmt->fetchAll(PDO::FETCH_ASSOC) as $t) {
        $toppingPriceMap[mb_strtolower(trim($t['name']), 'UTF-8')] = floatval($t['price']);
    }

    $prodByIdStmt = $conn->prepare("SELECT id, name, base_price FROM products WHERE id = ? LIMIT 1");
    $prodByNameStmt = $conn->prepare("SELECT id, name, base_price FROM products WHERE name = ? LIMIT 1");

    $verifiedItems = [];
    $serverSubtotal = 0;

    foreach ($data['cart'] as $item) {
        $qty = intval($item['quantity'] ?? 0);
        if ($qty <= 0 || $qty > 99) {
            http_response_code(400);
            echo json_encode(["status" => "error", "message" => "Số lượng sản phẩm không hợp lệ."], JSON_UNESCAPED_UNICODE);
            exit();
        }

        $productId = intval($item['product_id'] ?? $item['productId'] ?? 0);
        $productName = trim($item['name'] ?? '');

        $dbProduct = null;
        if ($productId > 0) {
            $prodByIdStmt->execute([$productId]);
            $dbProduct = $prodByIdStmt->fetch(PDO::FETCH_ASSOC);
        }
        if (!$dbProduct && $productName !== '') {
            $prodByNameStmt->execute([$productName]);
            $dbProduct = $prodByNameStmt->fetch(PDO::FETCH_ASSOC);
        }

        if (!$dbProduct) {
            http_response_code(404);
            echo json_encode([
                "status" => "error",
                "message" => "Không tìm thấy sản phẩm '" . ($productName ?: "#$productId") . "' trong thực đơn."
            ], JSON_UNESCAPED_UNICODE);
            exit();
        }

        $size = strtoupper(trim($item['size'] ?? 'M'));
        if (!array_key_exists($size, $SIZE_PRICES)) {
            http_response_code(400);
            echo json_encode(["status" => "error", "message" => "Kích cỡ ly '$size' không hợp lệ."], JSON_UNESCAPED_UNICODE);
            exit();
        }

        $toppingsSum = 0;
        $validToppings = [];
        if (!empty($item['toppings']) && is_array($item['toppings'])) {
            foreach ($item['toppings'] as $topName) {
                $cleanTop = trim((string)$topName);
                if ($cleanTop === '') continue;
                $key = mb_strtolower($cleanTop, 'UTF-8');
                if (!array_key_exists($key, $toppingPriceMap)) {
                    http_response_code(400);
                    echo json_encode(["status" => "error", "message" => "Topping '$cleanTop' không tồn tại."], JSON_UNESCAPED_UNICODE);
                    exit();
                }
                $toppingsSum += $toppingPriceMap[$key];
                $validToppings[] = $cleanTop;
            }
        }

        $verifiedUnitPrice = floatval($dbProduct['base_price']) + $SIZE_PRICES[$size] + $toppingsSum;
        $verifiedSubtotal = $verifiedUnitPrice * $qty;
        $serverSubtotal += $verifiedSubtotal;

        $options_info = [];
        if (!empty($item['sugar'])) $options_info[] = "Đường: " . trim((string)$item['sugar']);
        if (!empty($item['ice'])) $options_info[] = "Đá: " . trim((string)$item['ice']);
        if (!empty($validToppings)) $options_info[] = "Topping: " . implode(", ", $validToppings);
        if (!empty($item['item_note'])) $options_info[] = "Ghi chú: " . trim((string)$item['item_note']);

        $verifiedItems[] = [
            'name' => $dbProduct['name'],
            'size' => $size,
            'toppings_text' => !empty($options_info) ? implode(" | ", $options_info) : "Mặc định",
            'quantity' => $qty,
            'unit_price' => $verifiedUnitPrice,
            'subtotal' => $verifiedSubtotal,
        ];
    }

    // Xác thực mức giảm giá ở Backend (chống sửa discount âm hoặc giảm 100%)
    $couponCode = strtoupper(trim($data['coupon_code'] ?? ''));
    $verifiedDiscount = 0;
    if ($couponCode === 'GIAM15K') {
        $verifiedDiscount = ($serverSubtotal >= 60000) ? 15000 : 0;
    } elseif ($couponCode === 'BANMOI') {
        $verifiedDiscount = round($serverSubtotal * 0.2);
    } elseif ($couponCode === 'FREESHIP') {
        $verifiedDiscount = 15000;
    } elseif ($couponCode === 'GIAM20K') {
        $verifiedDiscount = 20000;
    } elseif ($couponCode === 'TRASUA10') {
        $verifiedDiscount = 10000;
    } else {
        // Giữ tương thích nếu Frontend chỉ gửi số discount (giới hạn tối đa 25% hoặc 25.000đ)
        $rawDiscount = floatval($data['discount'] ?? 0);
        if ($rawDiscount < 0) {
            http_response_code(400);
            echo json_encode(["status" => "error", "message" => "Giá trị giảm giá không hợp lệ."], JSON_UNESCAPED_UNICODE);
            exit();
        }
        $maxAllowed = max(25000, round($serverSubtotal * 0.25));
        $verifiedDiscount = min($rawDiscount, $maxAllowed, $serverSubtotal);
    }

    $serverTotal = max(0, $serverSubtotal - $verifiedDiscount);

    $conn->beginTransaction();

    $stmt = $conn->prepare("INSERT INTO orders (customer_name, customer_phone, delivery_address, note, total_amount, discount) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([
        trim($data['customer_name']),
        trim($data['customer_phone']),
        trim($data['delivery_address']),
        trim($data['note'] ?? ''),
        $serverTotal,
        $verifiedDiscount
    ]);
    $order_id = $conn->lastInsertId();

    $stmt_item = $conn->prepare("INSERT INTO order_items (order_id, product_name, size, toppings_text, quantity, unit_price, subtotal) VALUES (?, ?, ?, ?, ?, ?, ?)");
    foreach ($verifiedItems as $vItem) {
        $stmt_item->execute([
            $order_id,
            $vItem['name'],
            $vItem['size'],
            $vItem['toppings_text'],
            $vItem['quantity'],
            $vItem['unit_price'],
            $vItem['subtotal']
        ]);
    }

    $conn->commit();
    http_response_code(200);
    echo json_encode([
        "status" => "success",
        "message" => "Đặt hàng thành công!",
        "order_id" => $order_id,
        "verified_total" => $serverTotal
    ], JSON_UNESCAPED_UNICODE);
} catch (Exception $e) {
    if ($conn->inTransaction()) {
        $conn->rollBack();
    }
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Lỗi máy chủ khi tạo đơn hàng."], JSON_UNESCAPED_UNICODE);
}
