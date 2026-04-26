<?php
// backend/logout.php
require_once 'config.php';

$headers = getallheaders();
$auth_header = $headers['Authorization'] ?? $headers['authorization'] ?? '';

// Delete token from database if provided
if ($auth_header && preg_match('/Bearer\s+(\S+)/', $auth_header, $matches)) {
    $token = $matches[1];
    $delete = $conn->prepare("DELETE FROM sessions WHERE token = ?");
    $delete->execute([$token]);
}

// Destroy session
session_destroy();

http_response_code(200);
echo json_encode(["message" => "Logged out successfully."]);
?>