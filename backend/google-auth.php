<?php
// backend/google-auth.php
require_once 'config.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!empty($data['token'])) {
    // Verify Google token with Google's API
    $google_token = $data['token'];
    
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, "https://oauth2.googleapis.com/tokeninfo?id_token=" . $google_token);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
    $response = curl_exec($ch);
    $http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    
    if ($http_code == 200) {
        $google_user = json_decode($response, true);
        
        if (isset($google_user['email'])) {
            // Check if user exists
            $check_stmt = $conn->prepare("SELECT id, full_name, email, provider FROM users WHERE email = ?");
            $check_stmt->execute([$google_user['email']]);
            
            if ($check_stmt->rowCount() > 0) {
                // Existing user - login
                $row = $check_stmt->fetch(PDO::FETCH_ASSOC);
                
                // Update provider to google if needed
                if ($row['provider'] == 'local') {
                    $update = $conn->prepare("UPDATE users SET provider = 'google' WHERE id = ?");
                    $update->execute([$row['id']]);
                }
                
                $user_id = $row['id'];
                $full_name = $row['full_name'];
            } else {
                // New user - register with Google
                $full_name = $google_user['name'] ?? $google_user['email'];
                $email = $google_user['email'];
                
                $query = "INSERT INTO users (full_name, email, password, provider, email_verified) VALUES (?, ?, ?, 'google', 1)";
                $stmt = $conn->prepare($query);
                $stmt->execute([$full_name, $email, '']);
                
                $user_id = $conn->lastInsertId();
            }
            
            // Create session token
            $token = bin2hex(random_bytes(32));
            $expires_at = date('Y-m-d H:i:s', strtotime('+7 days'));
            
            $insert = $conn->prepare("INSERT INTO sessions (user_id, token, expires_at) VALUES (?, ?, ?)");
            $insert->execute([$user_id, $token, $expires_at]);
            
            // Set session
            $_SESSION['user_id'] = $user_id;
            
            http_response_code(200);
            echo json_encode([
                "message" => "Google login successful.",
                "token" => $token,
                "user" => [
                    "id" => $user_id,
                    "full_name" => $full_name,
                    "email" => $google_user['email'],
                    "provider" => "google"
                ]
            ]);
        } else {
            http_response_code(400);
            echo json_encode(["message" => "Invalid Google token - no email found."]);
        }
    } else {
        http_response_code(400);
        echo json_encode(["message" => "Invalid Google token."]);
    }
} else {
    http_response_code(400);
    echo json_encode(["message" => "Please provide Google token."]);
}
?>