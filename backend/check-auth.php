<?php
// backend/check-auth.php
require_once 'config.php';

// Check session first
if (!empty($_SESSION['user_id'])) {
    $query = "SELECT id, full_name, email FROM users WHERE id = ?";
    $stmt = $conn->prepare($query);
    $stmt->execute([$_SESSION['user_id']]);
    
    if ($stmt->rowCount() > 0) {
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        http_response_code(200);
        echo json_encode([
            "authenticated" => true,
            "user" => $user
        ]);
        exit();
    }
}

// Check token from Authorization header
$headers = getallheaders();
$auth_header = $headers['Authorization'] ?? $headers['authorization'] ?? '';

if ($auth_header && preg_match('/Bearer\s+(\S+)/', $auth_header, $matches)) {
    $token = $matches[1];
    
    $query = "SELECT s.user_id, u.full_name, u.email FROM sessions s JOIN users u ON s.user_id = u.id WHERE s.token = ? AND s.expires_at > NOW()";
    $stmt = $conn->prepare($query);
    $stmt->execute([$token]);
    
    if ($stmt->rowCount() > 0) {
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        http_response_code(200);
        echo json_encode([
            "authenticated" => true,
            "user" => $user
        ]);
        exit();
    }
}

http_response_code(401);
echo json_encode(["authenticated" => false]);
?>