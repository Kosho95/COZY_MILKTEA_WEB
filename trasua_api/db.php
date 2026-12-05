<?php
// Nạp cấu hình tách biệt từ config.php (không hardcode thông tin nhạy cảm)
$configPath = __DIR__ . '/config.php';
if (!file_exists($configPath)) {
    http_response_code(500);
    header('Content-Type: application/json; charset=UTF-8');
    die(json_encode([
        'status' => 'error',
        'message' => 'Thiếu file cấu hình config.php trên máy chủ.'
    ], JSON_UNESCAPED_UNICODE));
}

$appConfig = require $configPath;
$allowedOrigins = $appConfig['cors_allowed_origins'] ?? ['https://cozymilktea.netlify.app'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

// Kiểm soát CORS theo danh sách domain hợp lệ (tránh mở toang '*' trên Production)
if (!empty($origin)) {
    if (in_array($origin, $allowedOrigins, true)) {
        header("Access-Control-Allow-Origin: $origin");
        header('Vary: Origin');
    }
} else {
    // Request không có Origin (VD: Mobile app Expo/React Native hoặc server-to-server)
    header('Access-Control-Allow-Origin: https://cozymilktea.netlify.app');
}

header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Admin-Token');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Credentials: true');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

$db = $appConfig['db'];
$host = $db['host'];
$db_name = $db['name'];
$username = $db['user'];
$password = $db['pass'];

try {
    $conn = new PDO("mysql:host=$host;dbname=$db_name;charset=utf8mb4", $username, $password, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    header('Content-Type: application/json; charset=UTF-8');
    die(json_encode([
        'status' => 'error',
        'message' => 'Lỗi kết nối cơ sở dữ liệu.'
    ], JSON_UNESCAPED_UNICODE));
}
