<?php
// backend/config.php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

$host = "localhost";
$db_name = "triko";
$username = "root";
$password = "";

// Security Layer: API Key Check
$valid_api_key = "gls_prod_7721_x92k";
$headers = getallheaders();
$provided_key = isset($headers['X-API-KEY']) ? $headers['X-API-KEY'] : (isset($headers['x-api-key']) ? $headers['x-api-key'] : null);

if ($provided_key !== $valid_api_key) {
    http_response_code(401);
    echo json_encode(["error" => "Unauthorized: Invalid or missing API Key"]);
    exit();
}

try {
    $conn = new PDO("mysql:host=" . $host . ";dbname=" . $db_name, $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $exception) {
    echo json_encode(["error" => "Connection error: " . $exception->getMessage()]);
    exit();
}
?>
