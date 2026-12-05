<?php
require_once 'db.php';
header('Content-Type: application/json; charset=UTF-8');

$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);
if (!is_array($data)) {
    $data = $_POST;
}

$name     = trim($data['name'] ?? '');
$phone    = trim($data['phone'] ?? '');
$password = trim($data['password'] ?? '');
$address  = trim($data['address'] ?? '');

if (empty($name) || empty($phone) || empty($password)) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'Vui lòng điền đầy đủ Họ tên, Số điện thoại và Mật khẩu!'
    ], JSON_UNESCAPED_UNICODE);
    exit();
}

try {
    $checkStmt = $conn->prepare("SELECT id FROM users WHERE phone = ?");
    $checkStmt->execute([$phone]);
    if ($checkStmt->fetch()) {
        http_response_code(400);
        echo json_encode([
            'status' => 'error',
            'message' => 'Số điện thoại này đã được đăng ký tài khoản!'
        ], JSON_UNESCAPED_UNICODE);
        exit();
    }

    $hashedPassword = password_hash($password, PASSWORD_BCRYPT);

    $stmt = $conn->prepare("INSERT INTO users (name, phone, password, address) VALUES (?, ?, ?, ?)");
    $stmt->execute([$name, $phone, $hashedPassword, $address]);
    $newId = $conn->lastInsertId();

    http_response_code(201);
    echo json_encode([
        'status' => 'success',
        'message' => 'Đăng ký tài khoản thành công! Bạn có thể đăng nhập ngay.',
        'user' => [
            'id' => (int)$newId,
            'name' => $name,
            'phone' => $phone,
            'address' => $address
        ]
    ], JSON_UNESCAPED_UNICODE);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Lỗi máy chủ khi đăng ký tài khoản.'
    ], JSON_UNESCAPED_UNICODE);
}
