<?php
require_once 'db.php';

$action = $_GET['action'] ?? '';

if ($action === 'login') {
    $data = json_decode(file_get_contents('php://input'), true);
    $username = $data['username'] ?? '';
    $password = $data['password'] ?? '';

    if (empty($username) || empty($password)) {
        http_response_code(400);
        ob_clean();
        echo json_encode(['success' => false, 'error' => 'Missing credentials']);
        exit;
    }

    $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ?");
    $stmt->execute([$username]);
    $user = $stmt->fetch();

    if ($user && password_verify($password, $user['password'])) {
        $_SESSION['user_id'] = $user['id'];
        ob_clean();
        echo json_encode(['success' => true, 'user' => ['id' => $user['id'], 'username' => $user['username']]]);
        exit;
    } else {
        http_response_code(401);
        ob_clean();
        echo json_encode(['success' => false, 'error' => 'Invalid credentials']);
        exit;
    }
} elseif ($action === 'check') {
    ob_clean();
    if (isset($_SESSION['user_id'])) {
        echo json_encode(['authenticated' => true, 'user_id' => $_SESSION['user_id']]);
    } else {
        echo json_encode(['authenticated' => false]);
    }
    exit;
} elseif ($action === 'logout') {
    session_destroy();
    ob_clean();
    echo json_encode(['success' => true]);
    exit;
}
