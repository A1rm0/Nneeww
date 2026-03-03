<?php
require_once 'db.php';

if (!isset($_SESSION['user_id'])) {
    http_response_code(403);
    ob_clean();
    exit(json_encode(['error' => 'Unauthorized']));
}

$user_id = $_SESSION['user_id'];
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->prepare("SELECT * FROM tiktok_accounts WHERE user_id = ?");
    $stmt->execute([$user_id]);
    $account = $stmt->fetch();
    ob_clean();
    // Return empty object instead of null to avoid 'null' (4 chars) parsing issues
    echo json_encode($account ?: new stdClass());
    exit;
} elseif ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $stmt = $pdo->prepare("SELECT id FROM tiktok_accounts WHERE user_id = ?");
    $stmt->execute([$user_id]);
    $existing = $stmt->fetch();

    if ($existing) {
        $stmt = $pdo->prepare("UPDATE tiktok_accounts SET tiktok_username = ?, avatar = ?, connected = ?, is_verified = ? WHERE user_id = ?");
        $stmt->execute([$data['username'], $data['avatar'], $data['connected'], $data['is_verified'], $user_id]);
    } else {
        $stmt = $pdo->prepare("INSERT INTO tiktok_accounts (user_id, tiktok_username, avatar, connected, is_verified) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$user_id, $data['username'], $data['avatar'], $data['connected'], $data['is_verified']]);
    }
    ob_clean();
    echo json_encode(['success' => true]);
    exit;
} elseif ($method === 'DELETE') {
    $stmt = $pdo->prepare("DELETE FROM tiktok_accounts WHERE user_id = ?");
    $stmt->execute([$user_id]);
    ob_clean();
    echo json_encode(['success' => true]);
    exit;
}
