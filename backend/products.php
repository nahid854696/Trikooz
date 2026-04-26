<?php
// backend/products.php
require_once 'config.php';

$query = "SELECT * FROM products";
$stmt = $conn->prepare($query);
$stmt->execute();

$products = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($products);
?>
