<?php
session_start();
require_once 'db.php';
header("Content-Type: application/json; charset=UTF-8");

$rawInput = file_get_contents('php://input');
$input = json_decode($rawInput, true);
if (!is_array($input)) {
    $input = $_POST;
}

$action = $_GET['action'] ?? ($input['action'] ?? '');

$adminConfig = $appConfig['admin'] ?? [];
$expectedToken = $adminConfig['api_token'] ?? '';
$adminAccounts = $adminConfig['accounts'] ?? [];

// 0. ĐĂNG NHẬP QUẢN TRỊ VIÊN (TRẢ VỀ TOKEN + SESSION)
if ($action === 'admin_login' && ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    $username = strtolower(trim($input['username'] ?? ''));
    $password = trim($input['password'] ?? '');

    if ($username === '' || $password === '') {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Vui lòng nhập tài khoản và mật khẩu quản trị!"], JSON_UNESCAPED_UNICODE);
        exit;
    }

    if (isset($adminAccounts[$username]) && hash_equals((string)$adminAccounts[$username]['password'], $password)) {
        session_regenerate_id(true);
        $_SESSION['admin_logged_in'] = true;
        $_SESSION['admin_username'] = $adminAccounts[$username]['name'] ?? $username;

        http_response_code(200);
        echo json_encode([
            "status" => "success",
            "message" => "Đăng nhập quản trị thành công!",
            "token" => $expectedToken,
            "admin_name" => $_SESSION['admin_username']
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    http_response_code(401);
    echo json_encode(["status" => "error", "message" => "Tài khoản hoặc mật khẩu quản trị không chính xác!"], JSON_UNESCAPED_UNICODE);
    exit;
}

// HÀM XÁC THỰC QUYỀN ADMIN (SESSION HOẶC BEARER / X-ADMIN-TOKEN)
function isAdminAuthorized($expectedToken) {
    if (!empty($_SESSION['admin_logged_in'])) {
        return true;
    }
    if ($expectedToken === '') {
        return false;
    }

    $headers = function_exists('getallheaders') ? getallheaders() : [];
    $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? ($_SERVER['HTTP_AUTHORIZATION'] ?? '');
    $tokenHeader = $headers['X-Admin-Token'] ?? $headers['x-admin-token'] ?? ($_SERVER['HTTP_X_ADMIN_TOKEN'] ?? '');

    $providedToken = '';
    if (preg_match('/Bearer\s+(.+)$/i', $authHeader, $matches)) {
        $providedToken = trim($matches[1]);
    } elseif (!empty($tokenHeader)) {
        $providedToken = trim($tokenHeader);
    }

    return $providedToken !== '' && hash_equals($expectedToken, $providedToken);
}

if (!isAdminAuthorized($expectedToken)) {
    http_response_code(401);
    echo json_encode([
        "status" => "error",
        "message" => "Unauthorized: Yêu cầu đăng nhập Quản trị viên để truy cập API này."
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// Tự động nhận diện tên cột tổng tiền trong bảng orders
$total_col = 'total_price';
try {
    $cols_stmt = $conn->query("DESCRIBE orders");
    $existing_cols = $cols_stmt->fetchAll(PDO::FETCH_COLUMN);
    foreach (['final_total', 'total_price', 'total_amount', 'total'] as $candidate) {
        if (in_array($candidate, $existing_cols)) {
            $total_col = $candidate;
            break;
        }
    }
} catch (Exception $e) {
    $total_col = 'total_price';
}

// 1. LẤY TOÀN BỘ DỮ LIỆU DASHBOARD CHO REACT ADMIN
if ($action === 'get_data' || ($_SERVER['REQUEST_METHOD'] ?? '') === 'GET') {
    try {
        $total_orders = $conn->query("SELECT COUNT(*) FROM orders")->fetchColumn() ?: 0;
        $pending_orders = $conn->query("SELECT COUNT(*) FROM orders WHERE status = 'Đang xử lý'")->fetchColumn() ?: 0;
        $processing_orders = $conn->query("SELECT COUNT(*) FROM orders WHERE status = 'Đang pha chế'")->fetchColumn() ?: 0;
        $completed_orders = $conn->query("SELECT COUNT(*) FROM orders WHERE status = 'Đã hoàn thành'")->fetchColumn() ?: 0;
        $total_products = $conn->query("SELECT COUNT(*) FROM products")->fetchColumn() ?: 0;
        $total_revenue = $conn->query("SELECT SUM($total_col) FROM orders WHERE status != 'Đã hủy'")->fetchColumn() ?: 0;
        $total_users = $conn->query("SELECT COUNT(*) FROM users")->fetchColumn() ?: 0;

        $categories = $conn->query("SELECT * FROM categories ORDER BY id ASC")->fetchAll(PDO::FETCH_ASSOC) ?: [];
        $products = $conn->query("SELECT p.*, c.name as category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id ORDER BY p.id DESC")->fetchAll(PDO::FETCH_ASSOC) ?: [];
        $toppings = $conn->query("SELECT * FROM toppings ORDER BY id ASC")->fetchAll(PDO::FETCH_ASSOC) ?: [];

        $orders = $conn->query("SELECT * FROM orders ORDER BY id DESC LIMIT 100")->fetchAll(PDO::FETCH_ASSOC) ?: [];
        $stmt_it = $conn->prepare("SELECT * FROM order_items WHERE order_id = ?");
        foreach ($orders as &$order) {
            $order['total_amount'] = floatval($order[$total_col] ?? 0);
            try {
                $stmt_it->execute([$order['id']]);
                $order['items'] = $stmt_it->fetchAll(PDO::FETCH_ASSOC) ?: [];
            } catch (Exception $ex) {
                $order['items'] = [];
            }
        }
        unset($order);

        $users = $conn->query("SELECT id, name, phone, address, created_at FROM users ORDER BY id DESC LIMIT 100")->fetchAll(PDO::FETCH_ASSOC) ?: [];

        http_response_code(200);
        echo json_encode([
            "status" => "success",
            "stats" => [
                "total_orders" => intval($total_orders),
                "pending_orders" => intval($pending_orders),
                "processing_orders" => intval($processing_orders),
                "completed_orders" => intval($completed_orders),
                "total_products" => intval($total_products),
                "total_revenue" => floatval($total_revenue),
                "total_users" => intval($total_users),
            ],
            "categories" => $categories,
            "products" => $products,
            "toppings" => $toppings,
            "orders" => $orders,
            "users" => $users
        ], JSON_UNESCAPED_UNICODE);
        exit;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Lỗi tải dữ liệu quản trị."], JSON_UNESCAPED_UNICODE);
        exit;
    }
}

// 2. CẬP NHẬT TRẠNG THÁI ĐƠN HÀNG
if ($action === 'update_order_status') {
    $order_id = intval($input['order_id'] ?? 0);
    $new_status = trim($input['status'] ?? '');

    if ($order_id <= 0 || empty($new_status)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Thiếu mã đơn hoặc trạng thái."], JSON_UNESCAPED_UNICODE);
        exit;
    }

    try {
        $stmt = $conn->prepare("UPDATE orders SET status = ? WHERE id = ?");
        $stmt->execute([$new_status, $order_id]);
        if ($stmt->rowCount() === 0) {
            $check = $conn->prepare("SELECT id FROM orders WHERE id = ?");
            $check->execute([$order_id]);
            if (!$check->fetch()) {
                http_response_code(404);
                echo json_encode(["status" => "error", "message" => "Không tìm thấy đơn hàng #$order_id."], JSON_UNESCAPED_UNICODE);
                exit;
            }
        }
        http_response_code(200);
        echo json_encode(["status" => "success", "message" => "Đã cập nhật trạng thái đơn #$order_id thành '$new_status'!"], JSON_UNESCAPED_UNICODE);
        exit;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Lỗi cập nhật đơn hàng."], JSON_UNESCAPED_UNICODE);
        exit;
    }
}

// 3. THÊM MÓN MỚI VÀO THỰC ĐƠN
if ($action === 'add_product') {
    $category_id = intval($input['category_id'] ?? 0);
    $name = trim($input['name'] ?? '');
    $price = floatval($input['price'] ?? 0);
    $image_url = trim($input['image_url'] ?? '');
    $description = trim($input['description'] ?? '');

    if (empty($name) || $price <= 0) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Tên món hoặc giá tiền không hợp lệ!"], JSON_UNESCAPED_UNICODE);
        exit;
    }

    try {
        $cols_stmt = $conn->query("DESCRIBE products");
        $prod_cols = $cols_stmt->fetchAll(PDO::FETCH_COLUMN);

        $price_col = 'base_price';
        foreach (['base_price', 'price', 'product_price', 'gia'] as $p_cand) {
            if (in_array($p_cand, $prod_cols)) { $price_col = $p_cand; break; }
        }

        $img_col = 'image_url';
        foreach (['image_url', 'image', 'img', 'thumbnail'] as $i_cand) {
            if (in_array($i_cand, $prod_cols)) { $img_col = $i_cand; break; }
        }

        $has_desc = in_array('description', $prod_cols);

        if ($has_desc) {
            $sql = "INSERT INTO products (category_id, name, {$price_col}, {$img_col}, description) VALUES (?, ?, ?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$category_id, $name, $price, $image_url, $description]);
        } else {
            $sql = "INSERT INTO products (category_id, name, {$price_col}, {$img_col}) VALUES (?, ?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$category_id, $name, $price, $image_url]);
        }
        http_response_code(201);
        echo json_encode(["status" => "success", "message" => "Đã thêm món '$name' vào thực đơn thành công!"], JSON_UNESCAPED_UNICODE);
        exit;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Lỗi thêm món mới."], JSON_UNESCAPED_UNICODE);
        exit;
    }
}

// 3B. CẬP NHẬT MÓN (SỬA TÊN, GIÁ, DANH MỤC, ẢNH, MÔ TẢ)
if ($action === 'update_product') {
    $product_id = intval($input['product_id'] ?? 0);
    $category_id = intval($input['category_id'] ?? 0);
    $name = trim($input['name'] ?? '');
    $price = floatval($input['price'] ?? 0);
    $image_url = trim($input['image_url'] ?? '');
    $description = trim($input['description'] ?? '');

    if ($product_id <= 0 || empty($name) || $price <= 0) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Mã món, tên món hoặc giá tiền không hợp lệ!"], JSON_UNESCAPED_UNICODE);
        exit;
    }

    try {
        $checkStmt = $conn->prepare("SELECT id FROM products WHERE id = ?");
        $checkStmt->execute([$product_id]);
        if (!$checkStmt->fetch()) {
            http_response_code(404);
            echo json_encode(["status" => "error", "message" => "Không tìm thấy món #$product_id để cập nhật."], JSON_UNESCAPED_UNICODE);
            exit;
        }

        $cols_stmt = $conn->query("DESCRIBE products");
        $prod_cols = $cols_stmt->fetchAll(PDO::FETCH_COLUMN);

        $price_col = 'base_price';
        foreach (['base_price', 'price', 'product_price', 'gia'] as $p_cand) {
            if (in_array($p_cand, $prod_cols)) { $price_col = $p_cand; break; }
        }

        $img_col = 'image_url';
        foreach (['image_url', 'image', 'img', 'thumbnail'] as $i_cand) {
            if (in_array($i_cand, $prod_cols)) { $img_col = $i_cand; break; }
        }

        $has_desc = in_array('description', $prod_cols);

        if ($has_desc) {
            $sql = "UPDATE products SET category_id = ?, name = ?, {$price_col} = ?, {$img_col} = ?, description = ? WHERE id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$category_id, $name, $price, $image_url, $description, $product_id]);
        } else {
            $sql = "UPDATE products SET category_id = ?, name = ?, {$price_col} = ?, {$img_col} = ? WHERE id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$category_id, $name, $price, $image_url, $product_id]);
        }

        http_response_code(200);
        echo json_encode(["status" => "success", "message" => "Đã cập nhật món '$name' thành công!"], JSON_UNESCAPED_UNICODE);
        exit;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Lỗi cập nhật món."], JSON_UNESCAPED_UNICODE);
        exit;
    }
}

// 4. XÓA MÓN
if ($action === 'delete_product') {
    $del_id = intval($input['product_id'] ?? 0);
    if ($del_id <= 0) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Mã sản phẩm không hợp lệ!"], JSON_UNESCAPED_UNICODE);
        exit;
    }

    try {
        $stmt = $conn->prepare("DELETE FROM products WHERE id = ?");
        $stmt->execute([$del_id]);
        if ($stmt->rowCount() === 0) {
            http_response_code(404);
            echo json_encode(["status" => "error", "message" => "Không tìm thấy món #$del_id để xóa."], JSON_UNESCAPED_UNICODE);
            exit;
        }
        http_response_code(200);
        echo json_encode(["status" => "success", "message" => "Đã xóa món #$del_id thành công!"], JSON_UNESCAPED_UNICODE);
        exit;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Lỗi xóa món."], JSON_UNESCAPED_UNICODE);
        exit;
    }
}

// 5. THÊM TOPPING
if ($action === 'add_topping') {
    $name = trim($input['name'] ?? '');
    $price = floatval($input['price'] ?? -1);
    if (empty($name) || $price < 0) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Tên topping hoặc giá không hợp lệ!"], JSON_UNESCAPED_UNICODE);
        exit;
    }

    try {
        $stmt = $conn->prepare("INSERT INTO toppings (name, price) VALUES (?, ?)");
        $stmt->execute([$name, $price]);
        http_response_code(201);
        echo json_encode(["status" => "success", "message" => "Đã thêm topping '$name' thành công!"], JSON_UNESCAPED_UNICODE);
        exit;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Lỗi thêm topping."], JSON_UNESCAPED_UNICODE);
        exit;
    }
}

// Mặc định
http_response_code(400);
echo json_encode(["status" => "error", "message" => "Hành động không hợp lệ!"], JSON_UNESCAPED_UNICODE);
