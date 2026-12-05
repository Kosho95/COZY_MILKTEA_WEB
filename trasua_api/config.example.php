<?php
// File cấu hình mẫu - Sao chép thành config.php và điền thông tin thật của bạn
return [
    'db' => [
        'host' => 'localhost',
        'name' => 'sql_nhom38_itimi',
        'user' => 'root',
        'pass' => '', // Điền mật khẩu DB tại đây
    ],
    'cors_allowed_origins' => [
        'https://cozymilktea.netlify.app',
        'http://localhost:5173',
    ],
    'admin' => [
        'api_token' => 'change-this-to-a-strong-secret-token',
        'accounts' => [
            'admin' => ['password' => 'change-me', 'name' => 'Quản Trị Viên (Admin)'],
        ],
    ],
];
