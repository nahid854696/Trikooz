<?php
// backend/orders.php
require_once 'config.php';

$data = json_decode(file_get_contents("php://input"));

if (!empty($data->customer_name) && !empty($data->phone) && !empty($data->total_amount)) {
    try {
        $conn->beginTransaction();

        // 1. Create the order
        $query = "INSERT INTO orders (customer_name, phone, address, total_amount, payment_method) VALUES (?, ?, ?, ?, ?)";
        $stmt = $conn->prepare($query);
        $stmt->execute([
            $data->customer_name,
            $data->phone,
            $data->address,
            $data->total_amount,
            $data->payment_method
        ]);
        
        $order_id = $conn->lastInsertId();

        // 2. Note: in a full system we would insert items into order_items table here
        
        $conn->commit();
        
        http_response_code(201);
        echo json_encode([
            "message" => "Order placed successfully.",
            "order_id" => $order_id
        ]);
    } catch (Exception $e) {
        $conn->rollBack();
        http_response_code(500);
        echo json_encode(["message" => "Failed to place order: " . $e->getMessage()]);
    }
} else {
    http_response_code(400);
    echo json_encode(["message" => "Incomplete order data."]);
}
?>
