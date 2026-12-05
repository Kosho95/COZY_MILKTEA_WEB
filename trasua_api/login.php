<?php
require_once 'db.php';
header('Content-Type: application/json; charset=UTF-8');

$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);
if (!is_array($data)) {
    $data = $_POST;
}

$phone    = trim($data['phone'] ?? '');
$password = trim($data['password'] ?? '');

if (empty($phone) || empty($password)) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'Vui lòng nhập đầy đủ Số điện thoại và Mật khẩu!'
    ], JSON_UNESCAPED_UNICODE);
    exit();
}

try {
    $stmt = $conn->prepare("SELECT * FROM users WHERE phone = ?");
    $stmt->execute([$phone]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    $isMatch = false;
    if ($user) {
        if (password_verify($password, $user['password'])) {
            $isMatch = true;
        } elseif ($password === $user['password']) {
            $isMatch = true;
            $newHash = password_hash($password, PASSWORD_BCRYPT);
            $conn->prepare("UPDATE users SET password = ? WHERE id = ?")->execute([$newHash, $user['id']]);
        }
    }

    if ($isMatch) {
        unset($user['password']);
        http_response_code(200);
        echo json_encode([
            'status' => 'success',
            'message' => 'Đăng nhập thành công!',
            'user' => $user
        ], JSON_UNESCAPED_UNICODE);
    } else {
        http_response_code(401);
        echo json_encode([
            'status' => 'error',
            'message' => 'Số điện thoại hoặc mật khẩu không chính xác!'
        ], JSON_UNESCAPED_UNICODE);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Lỗi máy chủ khi đăng nhập.'
    ], JSON_UNESCAPED_UNICODE);
}
