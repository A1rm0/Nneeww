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
    $stmt = $pdo->prepare("SELECT * FROM videos WHERE user_id = ? ORDER BY created_at DESC");
    $stmt->execute([$user_id]);
    $videos = $stmt->fetchAll();
    
    foreach ($videos as &$v) {
        $v['hashtags'] = $v['hashtags'] ? explode(',', $v['hashtags']) : [];
        $v['previewUrl'] = $v['file_path'];
    }
    
    ob_clean();
    echo json_encode($videos);
    exit;
} elseif ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $stmt = $pdo->prepare("INSERT INTO videos (id, user_id, filename, file_path, caption, hashtags, status, scheduled_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([
        $data['id'],
        $user_id,
        $data['filename'],
        $data['file_path'],
        $data['caption'],
        implode(',', $data['hashtags']),
        $data['status'],
        $data['scheduled_date'] ?? null
    ]);
    ob_clean();
    echo json_encode(['success' => true]);
    exit;
} elseif ($method === 'PUT') {
    $data = json_decode(file_get_contents('php://input'), true);
    $stmt = $pdo->prepare("UPDATE videos SET caption = ?, hashtags = ?, status = ?, scheduled_date = ? WHERE id = ? AND user_id = ?");
    $stmt->execute([
        $data['caption'],
        implode(',', $data['hashtags']),
        $data['status'],
        $data['scheduled_date'],
        $data['id'],
        $user_id
    ]);
    ob_clean();
    echo json_encode(['success' => true]);
    exit;
} elseif ($method === 'DELETE') {
    $id = $_GET['id'] ?? '';
    $stmt = $pdo->prepare("DELETE FROM videos WHERE id = ? AND user_id = ?");
    $stmt->execute([$id, $user_id]);
    ob_clean();
    echo json_encode(['success' => true]);
    exit;
}
